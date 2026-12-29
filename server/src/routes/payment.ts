import { Router, Request, Response } from 'express';
import Razorpay from 'razorpay';
import { Cashfree, CFEnvironment, CreateOrderRequest } from 'cashfree-pg';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const clinicPayment = [requireAuth, requireRole('CLINIC')];
const doctorPayment = [requireAuth, requireRole('DOCTOR')];
const adminPayment = [requireAuth, requireRole('ADMIN')];

// Razorpay setup
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || ''
});

// Cashfree setup
Cashfree.XClientId = process.env.CASHFREE_APP_ID || '';
Cashfree.XClientSecret = process.env.CASHFREE_API_SECRET || '';
Cashfree.XEnvironment = process.env.NODE_ENV === 'production' ? CFEnvironment.PRODUCTION : CFEnvironment.SANDBOX;
Cashfree.XApiVersion = process.env.CASHFREE_API_VERSION || '2023-08-01';

async function getClinicConsultation(consultationId: string, clinicId: string) {
  const consultation = await prisma.consultation.findUnique({
    where: { consultationId },
    include: { transaction: true }
  });

  if (!consultation || consultation.clinicId !== clinicId) {
    return null;
  }

  return consultation;
}

async function upsertHeldTransaction(data: {
  amount: number;
  gateway: string;
  gatewayOrderId: string;
  consultationId: string;
  clinicId: string;
}) {
  const existing = await prisma.transaction.findUnique({
    where: { consultationId: data.consultationId }
  });

  if (existing) {
    return prisma.transaction.update({
      where: { id: existing.id },
      data: {
        amount: data.amount,
        status: 'HELD',
        gateway: data.gateway,
        gatewayOrderId: data.gatewayOrderId
      }
    });
  }

  return prisma.transaction.create({
    data: {
      amount: data.amount,
      status: 'HELD',
      gateway: data.gateway,
      gatewayOrderId: data.gatewayOrderId,
      consultationId: data.consultationId,
      clinicId: data.clinicId
    }
  });
}

// Create Razorpay order with on_hold transfer
router.post('/razorpay/order', clinicPayment, async (req: Request, res: Response) => {
  try {
    const { amount, consultationId } = req.body;
    const clinicId = req.user!.userId;

    const consultation = await getClinicConsultation(consultationId, clinicId);
    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `consultation-${consultation.consultationId}`,
      notes: {
        consultationId: consultation.consultationId,
        clinicId,
        type: 'consultation_fee'
      },
      payment_capture: false // Don't auto-capture, enable on_hold
    };

    const order = await razorpay.orders.create(options);

    await upsertHeldTransaction({
      amount,
      gateway: 'Razorpay Route',
      gatewayOrderId: order.id,
      consultationId: consultation.id,
      clinicId
    });

    res.json({
      orderId: order.id,
      amount: Number(order.amount) / 100,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create order', message: error.message });
  }
});

// Create transfer on doctor acceptance (on_hold: true)
router.post('/razorpay/transfer', doctorPayment, async (req: Request, res: Response) => {
  try {
    const { consultationId, doctorAccountId, amount } = req.body;
    const doctorId = req.user!.userId;

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId },
      include: { transaction: true }
    });

    if (!consultation || consultation.doctorId !== doctorId) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    if (!consultation.transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Create transfer with on_hold: true
    const transfer: any = await razorpay.transfers.create({
      account: doctorAccountId,
      amount: amount * 100,
      currency: 'INR',
      notes: {
        consultationId,
        type: 'doctor_payout'
      },
      on_hold: true,
      on_hold_until: Math.floor(Date.now() / 1000) + 24 * 60 * 60 // Hold for 24 hours
    } as any);

    await prisma.transaction.update({
      where: { id: consultation.transaction.id },
      data: { razorpayTransferId: transfer.id }
    });

    res.json({ transferId: transfer.id, status: 'held' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create transfer', message: error.message });
  }
});

// Release transfer on clinic Rx confirmation (PATCH with on_hold: false)
router.patch('/razorpay/transfers/:id', clinicPayment, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { on_hold } = req.body;
    const clinicId = req.user!.userId;

    const transaction = await prisma.transaction.findFirst({
      where: { razorpayTransferId: id },
      include: { clinic: true }
    });

    if (!transaction || transaction.clinicId !== clinicId) {
      return res.status(404).json({ error: 'Transfer not found' });
    }

    if (on_hold !== false) {
      return res.status(400).json({ error: 'Invalid request' });
    }

    await razorpay.transfers.edit(id, {
      on_hold: false
    });

    await prisma.transaction.update({
      where: { id: transaction.id },
      data: { status: 'RELEASED', releasedAt: new Date() }
    });

    res.json({ message: 'Transfer released successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update transfer', message: error.message });
  }
});

// Cashfree Easy Split - scheduled settlement
router.post('/cashfree/create-order', clinicPayment, async (req: Request, res: Response) => {
  try {
    const { amount, consultationId } = req.body;
    const clinicId = req.user!.userId;

    const consultation = await getClinicConsultation(consultationId, clinicId);
    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    const user = await prisma.user.findUnique({
      where: { id: clinicId },
      select: { email: true, phone: true }
    });

    const cashfreeOrderId = `consult-${consultation.consultationId}-${Date.now()}`;
    const orderRequest: CreateOrderRequest = {
      order_id: cashfreeOrderId,
      order_amount: amount,
      order_currency: 'INR',
      customer_details: {
        customer_id: clinicId,
        customer_email: user?.email,
        customer_phone: user?.phone || '9999999999'
      },
      order_meta: {
        return_url: `${process.env.FRONTEND_URL}/payment/return`,
        notify_url: `${process.env.FRONTEND_URL}/api/payment/cashfree/webhook`
      },
      order_note: `Consultation ${consultation.consultationId}`,
      order_tags: {
        consultationId: consultation.consultationId,
        clinicId
      }
    };

    const response = await Cashfree.PGCreateOrder(Cashfree.XApiVersion, orderRequest);
    const order = response.data;

    await upsertHeldTransaction({
      amount,
      gateway: 'Cashfree Easy Split',
      gatewayOrderId: order.order_id || cashfreeOrderId,
      consultationId: consultation.id,
      clinicId
    });

    res.json({
      orderId: order.order_id || cashfreeOrderId,
      paymentSessionId: order.payment_session_id,
      amount: order.order_amount ?? amount
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create Cashfree order', message: error.message });
  }
});

// Cashfree vendor settlement (on-demand)
router.post('/cashfree/settlement', adminPayment, async (req: Request, res: Response) => {
  try {
    const { consultationId, vendorId, amount } = req.body;

    const transaction = await prisma.transaction.findFirst({
      where: {
        consultation: { is: { consultationId } }
      }
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Cashfree Easy Split settlements are managed through the merchant dashboard.
    // Mark the transaction as released for platform tracking until a direct
    // disbursement API integration is configured.
    await prisma.transaction.update({
      where: { id: transaction.id },
      data: {
        status: 'RELEASED',
        releasedAt: new Date()
      }
    });

    res.json({ vendorId, amount, status: 'released' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create settlement', message: error.message });
  }
});

// Wallet top-up for clinics
router.post('/wallet/topup', clinicPayment, async (req: Request, res: Response) => {
  try {
    const { amount } = req.body;
    const clinicId = req.user!.userId;

    const options = {
      amount: amount * 100,
      currency: 'INR',
      receipt: `wallet-topup-${clinicId}-${Date.now()}`,
      notes: {
        clinicId,
        type: 'wallet_topup'
      }
    };

    const order = await razorpay.orders.create(options);

    res.json({
      orderId: order.id,
      amount: Number(order.amount) / 100,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create top-up order', message: error.message });
  }
});

// Verify wallet top-up and update balance
router.post('/wallet/verify', clinicPayment, async (req: Request, res: Response) => {
  try {
    const { amount, razorpay_payment_id } = req.body;
    const clinicId = req.user!.userId;

    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (payment.status !== 'captured') {
      return res.status(400).json({ error: 'Payment not captured' });
    }

    const clinic = await prisma.user.update({
      where: { id: clinicId },
      data: {
        walletBalance: {
          increment: amount
        }
      },
      select: { walletBalance: true }
    });

    res.json({ message: 'Wallet top-up successful', newBalance: clinic.walletBalance });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to verify top-up', message: error.message });
  }
});

export { router as paymentRouter };

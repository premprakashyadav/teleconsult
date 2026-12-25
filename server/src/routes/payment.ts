import { Router } from 'express';
import Razorpay from 'razorpay';
import { Cashfree } from 'cashfree-pg';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// Razorpay setup
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || ''
});

// Cashfree setup
const cashfree = new Cashfree({
  clientId: process.env.CASHFREE_APP_ID || '',
  clientSecret: process.env.CASHFREE_API_SECRET || '',
  environment: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'
});

// Create Razorpay order with on_hold transfer
router.post('/razorpay/order', async (req, res) => {
  try {
    const { amount, consultationId, clinicId } = req.body;

    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `consultation-${consultationId}`,
      notes: {
        consultationId,
        clinicId,
        type: 'consultation_fee'
      },
      payment_capture: false // Don't auto-capture, enable on_hold
    };

    const order = await razorpay.orders.create(options);

    // Create transaction record
    await prisma.transaction.create({
      data: {
        amount,
        status: 'HELD',
        gateway: 'Razorpay Route',
        gatewayOrderId: order.id,
        consultationId,
        clinicId
      }
    });

    res.json({
      orderId: order.id,
      amount: order.amount / 100,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create order', message: error.message });
  }
});

// Create transfer on doctor acceptance (on_hold: true)
router.post('/razorpay/transfer', async (req, res) => {
  try {
    const { consultationId, doctorAccountId, amount } = req.body;

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId },
      include: { transaction: true }
    });

    if (!consultation || !consultation.transaction) {
      return res.status(404).json({ error: 'Consultation or transaction not found' });
    }

    // Create transfer with on_hold: true
    const transfer = await razorpay.transfers.create({
      account: doctorAccountId,
      amount: amount * 100,
      currency: 'INR',
      notes: {
        consultationId,
        type: 'doctor_payout',
        on_hold: true
      },
      on_hold: true,
      on_hold_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // Hold for 24 hours
    });

    // Update transaction with transfer ID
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
router.patch('/razorpay/transfers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { on_hold } = req.body;

    if (on_hold === false) {
      await razorpay.transfers.edit(id, {
        on_hold: false
      });

      // Update transaction status
      await prisma.transaction.updateMany({
        where: { razorpayTransferId: id },
        data: { status: 'RELEASED', releasedAt: new Date() }
      });

      res.json({ message: 'Transfer released successfully' });
    } else {
      res.status(400).json({ error: 'Invalid request' });
    }
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update transfer', message: error.message });
  }
});

// Cashfee Easy Split - scheduled settlement
router.post('/cashfree/create-order', async (req, res) => {
  try {
    const { amount, consultationId, clinicId } = req.body;

    const orderRequest = {
      order_amount: amount,
      order_currency: 'INR',
      customer_details: {
        customer_id: clinicId,
        customer_email: req.body.email,
        customer_phone: req.body.phone
      },
      order_meta: {
        return_url: `${process.env.FRONTEND_URL}/payment/return`,
        notify_url: `${process.env.FRONTEND_URL}/api/payment/cashfree/webhook`
      },
      order_note: `Consultation ${consultationId}`,
      order_tags: {
        consultationId,
        clinicId
      }
    };

    const order = await cashfree.orders.createOrder(orderRequest);

    // Create transaction record
    await prisma.transaction.create({
      data: {
        amount,
        status: 'HELD',
        gateway: 'Cashfree Easy Split',
        gatewayOrderId: order.order_id,
        consultationId,
        clinicId
      }
    });

    res.json({
      orderId: order.order_id,
      paymentSessionId: order.payment_session_id,
      amount: order.order_amount
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create Cashfree order', message: error.message });
  }
});

// Cashfee vendor settlement (on-demand)
router.post('/cashfree/settlement', async (req, res) => {
  try {
    const { consultationId, vendorId, amount } = req.body;

    const settlementRequest = {
      settlement_id: `settle-${Date.now()}`,
      amount: amount,
      bene_id: vendorId,
      transfer: true,
      transfer_mode: 'IMPS'
    };

    const settlement = await cashfine.disburse.settlement.createSettlement(settlementRequest);

    // Update transaction
    await prisma.transaction.updateMany({
      where: { consultationId },
      data: { 
        cashfreeSettlementId: settlement.settlement_id,
        status: 'RELEASED',
        releasedAt: new Date()
      }
    });

    res.json({ settlementId: settlement.settlement_id, status: 'success' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create settlement', message: error.message });
  }
});

// Wallet top-up for clinics
router.post('/wallet/topup', async (req, res) => {
  try {
    const { clinicId, amount, paymentMethod } = req.body;

    // Create Razorpay order for wallet top-up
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
      amount: order.amount / 100,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create top-up order', message: error.message });
  }
});

// Verify wallet top-up and update balance
router.post('/wallet/verify', async (req, res) => {
  try {
    const { orderId, clinicId, amount } = req.body;

    // Verify payment with Razorpay
    const payment = await razorpay.payments.fetch(req.body.razorpay_payment_id);

    if (payment.status !== 'captured') {
      return res.status(400).json({ error: 'Payment not captured' });
    }

    // Update clinic wallet balance
    await prisma.user.update({
      where: { id: clinicId },
      data: {
        walletBalance: {
          increment: amount
        }
      }
    });

    res.json({ message: 'Wallet top-up successful', newBalance: payment.walletBalance });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to verify top-up', message: error.message });
  }
});

export { router as paymentRouter };

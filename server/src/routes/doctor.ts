import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get pending consultations for doctor
router.get('/pending/:doctorId', async (req, res) => {
  try {
    const { doctorId } = req.params;
    const consultations = await prisma.consultation.findMany({
      where: {
        status: 'PENDING',
        doctorId: null // Or doctor's specialization match
      },
      include: { clinic: true },
      orderBy: { initiatedAt: 'desc' }
    });

    res.json(consultations);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch pending consultations', message: error.message });
  }
});

// Accept consultation
router.post('/accept', async (req, res) => {
  try {
    const { consultationId, doctorId } = req.body;

    const consultation = await prisma.consultation.update({
      where: { consultationId },
      data: {
        doctorId,
        status: 'ACCEPTED',
        acceptedAt: new Date()
      },
      include: { clinic: true }
    });

    // Trigger Razorpay transfer with on_hold: true
    // This would be done via payment service

    res.json(consultation);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to accept consultation', message: error.message });
  }
});

// Get doctor's consultations
router.get('/consultations/:doctorId', async (req, res) => {
  try {
    const { doctorId } = req.params;
    const consultations = await prisma.consultation.findMany({
      where: { doctorId },
      include: { clinic: true },
      orderBy: { initiatedAt: 'desc' }
    });

    res.json(consultations);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch consultations', message: error.message });
  }
});

// Add payout account
router.post('/payout-account', async (req, res) => {
  try {
    const { doctorId, type, upiId, accountNumber, ifscCode, accountHolderName, beneficiaryName } = req.body;

    const account = await prisma.payoutAccount.create({
      data: {
        type,
        upiId,
        accountNumber,
        ifscCode,
        accountHolderName,
        beneficiaryName,
        doctorId
      }
    });

    res.status(201).json(account);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add payout account', message: error.message });
  }
});

// Get payout accounts
router.get('/payout-accounts/:doctorId', async (req, res) => {
  try {
    const { doctorId } = req.params;
    const accounts = await prisma.payoutAccount.findMany({
      where: { doctorId }
    });

    res.json(accounts);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch payout accounts', message: error.message });
  }
});

export { router as doctorRouter };

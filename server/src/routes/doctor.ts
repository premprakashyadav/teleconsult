import { Response, Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthenticatedRequest, requireAuth, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const doctorOnly = [requireAuth, requireRole('DOCTOR')];

// Get pending consultations for doctor
router.get('/pending/:doctorId', doctorOnly, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { doctorId } = req.params;

    if (req.user!.userId !== doctorId) {
      return res.status(403).json({ error: 'Cannot access another doctor\'s consultations' });
    }

    const consultations = await prisma.consultation.findMany({
      where: {
        status: 'PENDING',
        doctorId: null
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
router.post('/accept', doctorOnly, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { consultationId } = req.body;
    const doctorId = req.user!.userId;

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    if (consultation.status !== 'PENDING') {
      return res.status(400).json({ error: 'Consultation is not pending' });
    }

    if (consultation.doctorId && consultation.doctorId !== doctorId) {
      return res.status(409).json({ error: 'Consultation already assigned' });
    }

    const updated = await prisma.consultation.update({
      where: { consultationId },
      data: {
        doctorId,
        status: 'ACCEPTED',
        acceptedAt: new Date()
      },
      include: { clinic: true }
    });

    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to accept consultation', message: error.message });
  }
});

// Get doctor's consultations
router.get('/consultations/:doctorId', doctorOnly, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { doctorId } = req.params;

    if (req.user!.userId !== doctorId) {
      return res.status(403).json({ error: 'Cannot access another doctor\'s consultations' });
    }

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
router.post('/payout-account', doctorOnly, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { type, upiId, accountNumber, ifscCode, accountHolderName, beneficiaryName } = req.body;

    const account = await prisma.payoutAccount.create({
      data: {
        type,
        upiId,
        accountNumber,
        ifscCode,
        accountHolderName,
        beneficiaryName,
        doctorId: req.user!.userId
      }
    });

    res.status(201).json(account);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add payout account', message: error.message });
  }
});

// Get payout accounts
router.get('/payout-accounts/:doctorId', doctorOnly, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { doctorId } = req.params;

    if (req.user!.userId !== doctorId) {
      return res.status(403).json({ error: 'Cannot access another doctor\'s payout accounts' });
    }

    const accounts = await prisma.payoutAccount.findMany({
      where: { doctorId }
    });

    res.json(accounts);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch payout accounts', message: error.message });
  }
});

export { router as doctorRouter };

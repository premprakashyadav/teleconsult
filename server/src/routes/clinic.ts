import { randomUUID } from 'crypto';
import { Request, Response, Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

class InsufficientBalanceError extends Error {
  constructor(public required: number, public available: number) {
    super('Insufficient wallet balance');
  }
}

const clinicOnly = [requireAuth, requireRole('CLINIC')];

// Create consultation (dispatch)
router.post('/dispatch', clinicOnly, async (req: Request, res: Response) => {
  try {
    const {
      patientName,
      patientAge,
      patientGender,
      patientPhone,
      symptoms,
      medicalHistory,
      type,
      isFollowup,
      followupNumber,
      previousConsultationId,
      doctorId,
      attachments,
      aiExtractedData
    } = req.body;

    const clinicId = req.user!.userId;
    const consultationFee = req.body.consultationFee || 500;
    const platformFee = Math.round(consultationFee * 0.1);
    const totalFee = consultationFee + platformFee;
    const consultationId = `CONS-${randomUUID()}`;

    const consultation = await prisma.$transaction(async (tx) => {
      const clinic = await tx.user.findUnique({
        where: { id: clinicId }
      });

      if (!clinic || clinic.walletBalance < totalFee) {
        throw new InsufficientBalanceError(totalFee, clinic?.walletBalance || 0);
      }

      const created = await tx.consultation.create({
        data: {
          consultationId,
          patientName,
          patientAge,
          patientGender,
          patientPhone,
          symptoms,
          medicalHistory,
          type: isFollowup ? 'FOLLOWUP' : 'INITIAL',
          followupNumber: isFollowup ? followupNumber : null,
          previousConsultationId: isFollowup ? previousConsultationId : null,
          status: 'PENDING',
          consultationFee,
          platformFee,
          totalFee,
          attachments: attachments || [],
          aiExtractedData,
          clinicId,
          doctorId
        }
      });

      await tx.user.update({
        where: { id: clinicId },
        data: {
          walletBalance: {
            decrement: totalFee
          }
        }
      });

      await tx.transaction.create({
        data: {
          amount: totalFee,
          status: 'HELD',
          gateway: 'WALLET',
          gatewayOrderId: consultationId,
          consultationId: created.id,
          clinicId
        }
      });

      return created;
    });

    res.status(201).json(consultation);
  } catch (error: any) {
    if (error instanceof InsufficientBalanceError) {
      return res.status(400).json({
        error: error.message,
        required: error.required,
        available: error.available
      });
    }
    res.status(500).json({ error: 'Failed to create consultation', message: error.message });
  }
});

// Get clinic consultations
router.get('/consultations/:clinicId', clinicOnly, async (req: Request, res: Response) => {
  try {
    const { clinicId } = req.params;

    if (req.user!.userId !== clinicId) {
      return res.status(403).json({ error: 'Cannot access another clinic\'s consultations' });
    }

    const consultations = await prisma.consultation.findMany({
      where: { clinicId },
      include: { doctor: true },
      orderBy: { initiatedAt: 'desc' }
    });

    res.json(consultations);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch consultations', message: error.message });
  }
});

// Get clinic wallet balance
router.get('/wallet/:clinicId', clinicOnly, async (req: Request, res: Response) => {
  try {
    const { clinicId } = req.params;

    if (req.user!.userId !== clinicId) {
      return res.status(403).json({ error: 'Cannot access another clinic\'s wallet' });
    }

    const clinic = await prisma.user.findUnique({
      where: { id: clinicId },
      select: { walletBalance: true }
    });

    res.json({ balance: clinic?.walletBalance || 0 });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch wallet balance', message: error.message });
  }
});

export { router as clinicRouter };

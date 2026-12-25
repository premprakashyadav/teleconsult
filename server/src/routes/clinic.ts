import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

// Create consultation (dispatch)
router.post('/dispatch', async (req, res) => {
  try {
    const {
      clinicId,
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

    const consultationFee = req.body.consultationFee || 500;
    const platformFee = Math.round(consultationFee * 0.1);
    const totalFee = consultationFee + platformFee;

    // Check wallet balance
    const clinic = await prisma.user.findUnique({
      where: { id: clinicId }
    });

    if (!clinic || clinic.walletBalance < totalFee) {
      return res.status(400).json({ 
        error: 'Insufficient wallet balance',
        required: totalFee,
        available: clinic?.walletBalance || 0
      });
    }

    // Generate consultation ID
    const consultationId = `CONS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create consultation
    const consultation = await prisma.consultation.create({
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

    // Deduct from wallet
    await prisma.user.update({
      where: { id: clinicId },
      data: {
        walletBalance: {
          decrement: totalFee
        }
      }
    });

    // Create held transaction
    await prisma.transaction.create({
      data: {
        amount: totalFee,
        status: 'HELD',
        gateway: 'WALLET',
        gatewayOrderId: consultationId,
        consultationId: consultation.id,
        clinicId
      }
    });

    res.status(201).json(consultation);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create consultation', message: error.message });
  }
});

// Get clinic consultations
router.get('/consultations/:clinicId', async (req, res) => {
  try {
    const { clinicId } = req.params;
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
router.get('/wallet/:clinicId', async (req, res) => {
  try {
    const { clinicId } = req.params;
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

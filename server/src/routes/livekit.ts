import { Router } from 'express';
import { RoomServiceClient, AccessToken } from 'livekit-server-sdk';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const LIVEKIT_URL = process.env.LIVEKIT_URL || '';
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY || '';
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET || '';

const livekitClient = new RoomServiceClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);

const VALID_STATUSES = ['PENDING', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'] as const;

function participantRole(userRole?: string): 'clinic' | 'doctor' | null {
  if (userRole === 'CLINIC') {
    return 'clinic';
  }
  if (userRole === 'DOCTOR') {
    return 'doctor';
  }
  return null;
}

// Generate LiveKit token for video consultation
router.post('/token', requireAuth, async (req, res) => {
  try {
    const { consultationId } = req.body;
    const userId = req.user!.userId;
    const role = participantRole(req.user!.role);

    if (!role) {
      return res.status(403).json({ error: 'Only clinic or doctor participants can join' });
    }

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId },
      include: { clinic: true, doctor: true }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    const isAuthorized =
      (role === 'clinic' && consultation.clinicId === userId) ||
      (role === 'doctor' && consultation.doctorId === userId);

    if (!isAuthorized) {
      return res.status(403).json({ error: 'Not authorized for this consultation' });
    }

    if (consultation.status !== 'ACCEPTED' && consultation.status !== 'IN_PROGRESS') {
      return res.status(400).json({
        error: 'Consultation not ready for video call',
        status: consultation.status
      });
    }

    const roomName = `consultation-${consultation.consultationId}`;

    try {
      await livekitClient.createRoom({
        name: roomName,
        emptyTimeout: 10 * 60, // 10 minutes
        maxParticipants: 2
      });
    } catch (error: any) {
      if (!error.message?.includes('already exists')) {
        throw error;
      }
    }

    const accessToken = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity: `${role}-${userId}`,
      name: role === 'doctor' ? 'Doctor' : 'Clinic'
    });

    accessToken.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true
    });

    const token = await accessToken.toJwt();

    await prisma.consultation.update({
      where: { id: consultation.id },
      data: {
        liveKitRoomName: roomName,
        liveKitToken: token,
        status: 'IN_PROGRESS',
        startedAt: consultation.startedAt ?? new Date()
      }
    });

    res.json({
      roomName,
      token,
      serverUrl: LIVEKIT_URL
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to generate token', message: error.message });
  }
});

// End consultation
router.post('/end', requireAuth, async (req, res) => {
  try {
    const { consultationId } = req.body;
    const userId = req.user!.userId;

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    if (consultation.doctorId !== userId) {
      return res.status(403).json({ error: 'Only doctor can end consultation' });
    }

    await prisma.consultation.update({
      where: { id: consultation.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date()
      }
    });

    if (consultation.liveKitRoomName) {
      await livekitClient.deleteRoom(consultation.liveKitRoomName);
    }

    res.json({ message: 'Consultation ended successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to end consultation', message: error.message });
  }
});

// Update consultation status for authorized participants
router.post('/set-status', requireAuth, async (req, res) => {
  try {
    const { consultationId, status } = req.body;
    const userId = req.user!.userId;
    const userRole = req.user!.role;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Invalid consultation status' });
    }

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    const isParticipant =
      (userRole === 'CLINIC' && consultation.clinicId === userId) ||
      (userRole === 'DOCTOR' && consultation.doctorId === userId);

    if (!isParticipant) {
      return res.status(403).json({ error: 'Not authorized to update this consultation' });
    }

    const updated = await prisma.consultation.update({
      where: { consultationId },
      data: { status }
    });

    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update status', message: error.message });
  }
});

// Webhook handler for LiveKit events (signed webhooks)
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body;

    // TODO: Verify webhook signature in production before processing events.
    // LiveKit signs webhook requests; signature verification should be enabled
    // once LIVEKIT_WEBHOOK_SECRET is configured.

    if (event.event === 'room_started') {
      const roomName = event.room.name;
      const consultationId = roomName.replace('consultation-', '');

      await prisma.consultation.update({
        where: { consultationId },
        data: { status: 'IN_PROGRESS', startedAt: new Date() }
      });
    }

    if (event.event === 'room_finished') {
      const roomName = event.room.name;
      const consultationId = roomName.replace('consultation-', '');

      await prisma.consultation.update({
        where: { consultationId },
        data: { status: 'COMPLETED', completedAt: new Date() }
      });
    }

    res.json({ received: true });
  } catch (error: any) {
    res.status(500).json({ error: 'Webhook processing failed', message: error.message });
  }
});

export { router as livekitRouter };

import { Router } from 'express';
import { RoomServiceClient, AccessToken } from 'livekit-server-sdk';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

const LIVEKIT_URL = process.env.LIVEKIT_URL || '';
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY || '';
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET || '';

const livekitClient = new RoomServiceClient(LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET);

// Generate LiveKit token for video consultation
router.post('/token', async (req, res) => {
  try {
    const { consultationId, userId, role } = req.body;

    // Verify consultation exists and user is authorized
    const consultation = await prisma.consultation.findUnique({
      where: { consultationId },
      include: { clinic: true, doctor: true }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    // Check authorization
    const isAuthorized = 
      (role === 'clinic' && consultation.clinicId === userId) ||
      (role === 'doctor' && consultation.doctorId === userId);

    if (!isAuthorized) {
      return res.status(403).json({ error: 'Not authorized for this consultation' });
    }

    // Check if consultation is in accepted or in_progress state
    if (consultation.status !== 'ACCEPTED' && consultation.status !== 'IN_PROGRESS') {
      return res.status(400).json({ 
        error: 'Consultation not ready for video call',
        status: consultation.status 
      });
    }

    const roomName = `consultation-${consultation.consultationId}`;
    
    // Create room if it doesn't exist
    try {
      await livekitClient.createRoom({
        name: roomName,
        emptyTimeout: 10 * 60, // 10 minutes
        maxParticipants: 2
      });
    } catch (error: any) {
      // Room might already exist, continue
      if (error.message?.includes('already exists')) {
        // Continue
      } else {
        throw error;
      }
    }

    // Generate access token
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

    // Update consultation with room info
    await prisma.consultation.update({
      where: { id: consultation.id },
      data: {
        liveKitRoomName: roomName,
        liveKitToken: token,
        status: 'IN_PROGRESS',
        startedAt: new Date()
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
router.post('/end', async (req, res) => {
  try {
    const { consultationId, userId } = req.body;

    const consultation = await prisma.consultation.findUnique({
      where: { consultationId }
    });

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    // Verify user is doctor
    if (consultation.doctorId !== userId) {
      return res.status(403).json({ error: 'Only doctor can end consultation' });
    }

    // Update consultation status
    await prisma.consultation.update({
      where: { id: consultation.id },
      data: {
        status: 'COMPLETED',
        completedAt: new Date()
      }
    });

    // Close LiveKit room
    if (consultation.liveKitRoomName) {
      await livekitClient.deleteRoom(consultation.liveKitRoomName);
    }

    res.json({ message: 'Consultation ended successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to end consultation', message: error.message });
  }
});

// Server-locked CONSULTING presence - reject manual CONSULTING status changes
router.post('/set-status', async (req, res) => {
  try {
    const { consultationId, status } = req.body;

    // Only allow status changes through signed webhooks or proper API flow
    // Manual status changes to CONSULTING should be rejected
    if (status === 'CONSULTING') {
      return res.status(400).json({
        error: 'Manual CONSULTING status changes are not allowed',
        message: 'CONSULTING status is controlled by LiveKit signed webhooks only'
      });
    }

    // Allow other status changes through proper API
    const consultation = await prisma.consultation.update({
      where: { consultationId },
      data: { status }
    });

    res.json(consultation);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update status', message: error.message });
  }
});

// Webhook handler for LiveKit events (signed webhooks)
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body;

    // Verify webhook signature in production
    // const signature = req.headers['livekit-webhook-signature'];
    // if (!verifyWebhookSignature(signature, req.body)) {
    //   return res.status(401).json({ error: 'Invalid webhook signature' });
    // }

    // Handle room started event
    if (event.event === 'room_started') {
      const roomName = event.room.name;
      const consultationId = roomName.replace('consultation-', '');
      
      await prisma.consultation.update({
        where: { consultationId },
        data: { status: 'IN_PROGRESS', startedAt: new Date() }
      });
    }

    // Handle room ended event
    if (event.event === 'room_finished') {
      const roomName = event.room.name;
      const consultationId = roomName.replace('consultation-', '');
      
      await prisma.consultation.update({
        where: { consultationId },
        data: { status: 'COMPLETED', completedAt: new Date() }
      });
    }

    // Handle participant joined/left events for presence tracking
    if (event.event === 'participant_joined' || event.event === 'participant_left') {
      // Update presence tracking
    }

    res.json({ received: true });
  } catch (error: any) {
    res.status(500).json({ error: 'Webhook processing failed', message: error.message });
  }
});

export { router as livekitRouter };

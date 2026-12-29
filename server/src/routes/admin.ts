import { NextFunction, Request, Response, Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const adminOnly = [
  requireAuth,
  requireRole('ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { mfaEnabled: true }
    });

    if (!user?.mfaEnabled) {
      return res.status(403).json({ error: 'MFA enrollment required' });
    }

    next();
  }
];

// Get dashboard stats
router.get('/stats', adminOnly, async (req: Request, res: Response) => {
  try {
    const [doctors, clinics, consultations] = await Promise.all([
      prisma.user.count({ where: { role: 'DOCTOR' } }),
      prisma.user.count({ where: { role: 'CLINIC' } }),
      prisma.consultation.count({ where: { status: 'COMPLETED' } })
    ]);

    const transactions = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { status: 'RELEASED' }
    });

    res.json({
      doctors,
      clinics,
      consultations,
      totalTransactions: transactions._sum.amount || 0
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch stats', message: error.message });
  }
});

// Get pending approvals
router.get('/approvals', adminOnly, async (req: Request, res: Response) => {
  try {
    const pendingDoctors = await prisma.user.findMany({
      where: { role: 'DOCTOR', isVerified: false }
    });

    const pendingClinics = await prisma.user.findMany({
      where: { role: 'CLINIC', isVerified: false }
    });

    res.json({ pendingDoctors, pendingClinics });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch approvals', message: error.message });
  }
});

// Approve doctor
router.post('/approve-doctor/:id', adminOnly, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.update({
      where: { id },
      data: { isVerified: true }
    });

    // Log audit
    await prisma.adminAuditLog.create({
      data: {
        action: 'APPROVE_DOCTOR',
        entityType: 'USER',
        entityId: id,
        newValue: { isVerified: true },
        performedBy: req.user!.userId
      }
    });

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to approve doctor', message: error.message });
  }
});

// Approve clinic
router.post('/approve-clinic/:id', adminOnly, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.update({
      where: { id },
      data: { isVerified: true }
    });

    await prisma.adminAuditLog.create({
      data: {
        action: 'APPROVE_CLINIC',
        entityType: 'USER',
        entityId: id,
        newValue: { isVerified: true },
        performedBy: req.user!.userId
      }
    });

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to approve clinic', message: error.message });
  }
});

// Get directory
router.get('/directory', adminOnly, async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isVerified: true
      }
    });

    res.json(users);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch directory', message: error.message });
  }
});

// Get connection timeline
router.get('/connection-timeline', adminOnly, async (req: Request, res: Response) => {
  try {
    const consultations = await prisma.consultation.findMany({
      include: { clinic: true, doctor: true },
      orderBy: { initiatedAt: 'desc' },
      take: 50
    });

    res.json(consultations);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch timeline', message: error.message });
  }
});

// Get escrow ledger
router.get('/escrow-ledger', adminOnly, async (req: Request, res: Response) => {
  try {
    const transactions = await prisma.transaction.findMany({
      include: { consultation: true, clinic: true },
      orderBy: { heldAt: 'desc' }
    });

    const summary = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { status: 'HELD' }
    });

    res.json({
      transactions,
      totalEscrow: summary._sum.amount || 0
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch escrow ledger', message: error.message });
  }
});

export { router as adminRouter };

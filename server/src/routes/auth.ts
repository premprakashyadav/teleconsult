import { Router } from 'express';
import argon2 from 'argon2';
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { signToken, verifyToken } from '../lib/jwt';
import { AuthenticatedRequest, requireAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const RegisterSchema = z.object({
  role: z.enum(['DOCTOR', 'CLINIC', 'PATIENT']),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^[0-9]{10}$/),
  password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
  registrationNumber: z.string().optional(),
  yearOfRegistration: z.coerce.number().optional(),
  stateMedicalCouncilCode: z.string().optional(),
  clinicName: z.string().optional(),
  clinicAddress: z.string().optional()
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

const hashPassword = (password: string) => argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 1
});

const publicUser = (user: {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'DOCTOR' | 'CLINIC' | 'PATIENT' | 'ADMIN';
  isVerified: boolean;
  mfaEnabled: boolean;
}) => ({
  id: user.id,
  email: user.email,
  name: user.name,
  role: user.role,
  phone: user.phone,
  isVerified: user.isVerified,
  mfaEnabled: user.mfaEnabled
});

// Register
router.post('/register', async (req, res) => {
  try {
    const data = RegisterSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const passwordHash = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        name: data.name,
        phone: data.phone,
        role: data.role,
        ...(data.role === 'DOCTOR' && {
          registrationNumber: data.registrationNumber,
          yearOfRegistration: data.yearOfRegistration,
          stateMedicalCouncilCode: data.stateMedicalCouncilCode
        }),
        ...(data.role === 'CLINIC' && {
          clinicName: data.clinicName,
          clinicAddress: data.clinicAddress
        })
      }
    });

    const token = signToken({ userId: user.id, role: user.role });

    res.status(201).json({
      user: publicUser(user),
      token
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid data', details: error.errors });
    }
    res.status(500).json({ error: 'Registration failed', message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = LoginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await argon2.verify(user.passwordHash, password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (user.mfaEnabled) {
      const mfaToken = signToken(
        { userId: user.id, role: user.role, purpose: 'mfa' },
        '10m'
      );

      return res.json({
        mfaRequired: true,
        user: publicUser(user),
        mfaToken
      });
    }

    const token = signToken({ userId: user.id, role: user.role });

    res.json({
      user: publicUser(user),
      token
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid data', details: error.errors });
    }
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
});

// Forgot password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.json({ message: 'If the email exists, a reset link will be sent' });
    }

    const resetToken = signToken({ userId: user.id, purpose: 'password-reset' }, '1h');

    // TODO: Send email with reset link
    console.log('Reset token:', resetToken);

    res.json({ message: 'If the email exists, a reset link will be sent' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to process request', message: error.message });
  }
});

// Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body;

    const decoded = verifyToken(token);
    if (!decoded.userId || decoded.purpose !== 'password-reset') {
      return res.status(400).json({ error: 'Invalid or expired token' });
    }

    const passwordHash = await hashPassword(password);

    await prisma.user.update({
      where: { id: decoded.userId },
      data: { passwordHash }
    });

    res.json({ message: 'Password reset successful' });
  } catch {
    res.status(400).json({ error: 'Invalid or expired token' });
  }
});

// Enable MFA
router.post('/mfa/enable', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { email: true }
    });

    const secret = speakeasy.generateSecret({
      name: `Teleconsult Hub (${user?.email || req.user!.userId})`,
      issuer: 'Teleconsult Hub'
    });

    const qrCode = await QRCode.toDataURL(secret.otpauth_url || '');

    res.json({
      secret: secret.base32,
      qrCode
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to enable MFA', message: error.message });
  }
});

// Confirm MFA
router.post('/mfa/confirm', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { secret, code } = req.body;

    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token: code
    });

    if (!verified) {
      return res.status(400).json({ error: 'Invalid code' });
    }

    await prisma.user.update({
      where: { id: req.user!.userId },
      data: { mfaEnabled: true, mfaSecret: secret }
    });

    res.json({ message: 'MFA enabled successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to confirm MFA', message: error.message });
  }
});

// Disable MFA
router.post('/mfa/disable', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { password } = req.body;
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const validPassword = await argon2.verify(user.passwordHash, password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { mfaEnabled: false, mfaSecret: null }
    });

    res.json({ message: 'MFA disabled successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to disable MFA', message: error.message });
  }
});

// Verify MFA during login
router.post('/verify-mfa', async (req, res) => {
  try {
    const { mfaToken, code } = req.body;

    const decoded = verifyToken(mfaToken);
    if (!decoded.userId || decoded.purpose !== 'mfa') {
      return res.status(401).json({ error: 'Invalid MFA session' });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user || !user.mfaSecret) {
      return res.status(400).json({ error: 'MFA not enabled' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token: code
    });

    if (!verified) {
      return res.status(400).json({ error: 'Invalid code' });
    }

    const token = signToken({ userId: user.id, role: user.role, mfaVerified: true });

    res.json({
      user: publicUser(user),
      token
    });
  } catch (error: any) {
    if (error?.name === 'JsonWebTokenError' || error?.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Invalid MFA session' });
    }
    res.status(500).json({ error: 'MFA verification failed', message: error.message });
  }
});

export { router as authRouter };

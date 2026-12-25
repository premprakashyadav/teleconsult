import { Router } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Register schema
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

// Login schema
const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

// Register
router.post('/register', async (req, res) => {
  try {
    const data = RegisterSchema.parse(req.body);
    
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password with Argon2id
    const passwordHash = await argon2.hash(data.password, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 1
    });

    // Create user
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

    // Generate token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isVerified: user.isVerified
      },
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

    // Generate token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isVerified: user.isVerified,
        mfaEnabled: user.mfaEnabled
      },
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
      // Don't reveal if user exists
      return res.json({ message: 'If the email exists, a reset link will be sent' });
    }

    // Generate reset token (in production, send email)
    const resetToken = jwt.sign(
      { userId: user.id },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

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
    
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    
    const passwordHash = await argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 1
    });

    await prisma.user.update({
      where: { id: decoded.userId },
      data: { passwordHash }
    });

    res.json({ message: 'Password reset successful' });
  } catch (error: any) {
    res.status(400).json({ error: 'Invalid or expired token' });
  }
});

// Enable MFA
router.post('/mfa/enable', async (req, res) => {
  try {
    const userId = req.body.userId; // From JWT middleware in production
    
    const secret = speakeasy.generateSecret({
      name: `Teleconsult Hub (${req.body.email})`,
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
router.post('/mfa/confirm', async (req, res) => {
  try {
    const { secret, code } = req.body;
    const userId = req.body.userId;

    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token: code
    });

    if (!verified) {
      return res.status(400).json({ error: 'Invalid code' });
    }

    await prisma.user.update({
      where: { id: userId },
      data: { mfaEnabled: true, mfaSecret: secret }
    });

    res.json({ message: 'MFA enabled successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to confirm MFA', message: error.message });
  }
});

// Verify MFA during login
router.post('/verify-mfa', async (req, res) => {
  try {
    const { code, userId } = req.body;
    
    const user = await prisma.user.findUnique({
      where: { id: userId }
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

    const token = jwt.sign(
      { userId: user.id, role: user.role, mfaVerified: true },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isVerified: user.isVerified,
        mfaEnabled: user.mfaEnabled
      },
      token
    });
  } catch (error: any) {
    res.status(500).json({ error: 'MFA verification failed', message: error.message });
  }
});

export { router as authRouter };

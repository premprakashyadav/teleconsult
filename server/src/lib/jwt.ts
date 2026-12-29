import jwt from 'jsonwebtoken';
import type { StringValue } from 'ms';

const configuredSecret = process.env.JWT_SECRET;

if (!configuredSecret && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET environment variable is required in production');
}

export const JWT_SECRET = configuredSecret || 'your-secret-key';
export const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '7d') as StringValue;

export interface TokenPayload {
  userId: string;
  role?: 'DOCTOR' | 'CLINIC' | 'PATIENT' | 'ADMIN';
  mfaVerified?: boolean;
  purpose?: string;
}

export function signToken(payload: TokenPayload, expiresIn: StringValue | number = JWT_EXPIRES_IN): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

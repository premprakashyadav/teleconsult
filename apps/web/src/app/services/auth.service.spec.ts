import { AuthResponse, isMfaChallenge, MfaChallenge } from './auth.service';

describe('isMfaChallenge', () => {
  const user = {
    id: 'user-1',
    email: 'doctor@example.com',
    name: 'Dr. Test',
    role: 'DOCTOR' as const,
    isVerified: true
  };

  it('detects an MFA challenge response', () => {
    const response: MfaChallenge = {
      mfaRequired: true,
      user,
      mfaToken: 'mfa-token'
    };

    expect(isMfaChallenge(response)).toBeTrue();
  });

  it('returns false for a standard auth response', () => {
    const response: AuthResponse = {
      user,
      token: 'access-token'
    };

    expect(isMfaChallenge(response)).toBeFalse();
  });
});

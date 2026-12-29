import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, switchMap, from, throwError, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { StorageService } from './storage.service';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'DOCTOR' | 'CLINIC' | 'PATIENT' | 'ADMIN';
  phone?: string;
  isVerified: boolean;
  mfaEnabled?: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface MfaChallenge {
  mfaRequired: true;
  user: User;
  mfaToken: string;
}

export type LoginResponse = AuthResponse | MfaChallenge;

export function isMfaChallenge(response: LoginResponse): response is MfaChallenge {
  return 'mfaRequired' in response && response.mfaRequired === true;
}

export interface RegisterData {
  role: 'DOCTOR' | 'CLINIC' | 'PATIENT';
  name: string;
  email: string;
  phone: string;
  password: string;
  registrationNumber?: string;
  yearOfRegistration?: number;
  stateMedicalCouncilCode?: string;
  clinicName?: string;
  clinicAddress?: string;
}

const STORAGE_KEYS = {
  user: 'currentUser',
  token: 'token',
  refreshToken: 'refreshToken'
} as const;

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private token: string | null = null;
  private refreshTokenValue: string | null = null;
  readonly ready: Promise<void>;

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {
    this.ready = this.initialize();
  }

  whenReady(): Promise<void> {
    return this.ready;
  }

  private async initialize(): Promise<void> {
    const [storedUser, token, refreshToken] = await Promise.all([
      this.storage.get(STORAGE_KEYS.user),
      this.storage.get(STORAGE_KEYS.token),
      this.storage.get(STORAGE_KEYS.refreshToken)
    ]);

    this.token = token;
    this.refreshTokenValue = refreshToken;

    if (!storedUser) {
      return;
    }

    try {
      this.currentUserSubject.next(JSON.parse(storedUser) as User);
    } catch {
      await this.storage.remove(STORAGE_KEYS.user);
      this.currentUserSubject.next(null);
    }
  }

  private async persistSession(response: AuthResponse): Promise<void> {
    this.token = response.token;
    this.refreshTokenValue = response.refreshToken ?? null;
    this.currentUserSubject.next(response.user);

    await Promise.all([
      this.storage.set(STORAGE_KEYS.user, JSON.stringify(response.user)),
      this.storage.set(STORAGE_KEYS.token, response.token),
      response.refreshToken
        ? this.storage.set(STORAGE_KEYS.refreshToken, response.refreshToken)
        : this.storage.remove(STORAGE_KEYS.refreshToken)
    ]);
  }

  private clearSession(): void {
    this.token = null;
    this.refreshTokenValue = null;
    this.currentUserSubject.next(null);
    void Promise.all([
      this.storage.remove(STORAGE_KEYS.user),
      this.storage.remove(STORAGE_KEYS.token),
      this.storage.remove(STORAGE_KEYS.refreshToken)
    ]);
  }

  private markMfaEnabled(): void {
    const user = this.currentUserSubject.value;
    if (user) {
      const updatedUser = { ...user, mfaEnabled: true };
      this.currentUserSubject.next(updatedUser);
      void this.storage.set(STORAGE_KEYS.user, JSON.stringify(updatedUser));
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      switchMap(async response => {
        if (isMfaChallenge(response)) {
          return response;
        }
        await this.persistSession(response);
        return response;
      })
    );
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, data);
  }

  forgotPassword(email: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/auth/forgot-password`, { email });
  }

  resetPassword(token: string, password: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/auth/reset-password`, { token, password });
  }

  logout(): void {
    this.clearSession();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value && !!this.token;
  }

  hasRole(role: string): boolean {
    return this.currentUserSubject.value?.role === role;
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.includes(this.currentUserSubject.value?.role || '');
  }

  getToken(): string | null {
    return this.token;
  }

  refreshToken(): Observable<AuthResponse> {
    return from(this.storage.get(STORAGE_KEYS.refreshToken)).pipe(
      switchMap(refreshToken => {
        if (!refreshToken) {
          return throwError(() => new Error('No refresh token available'));
        }

        return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/refresh`, { refreshToken }).pipe(
          switchMap(async response => {
            await this.persistSession(response);
            return response;
          })
        );
      })
    );
  }

  verifyMfa(mfaToken: string, code: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/verify-mfa`, { mfaToken, code }).pipe(
      switchMap(async response => {
        await this.persistSession(response);
        return response;
      })
    );
  }

  enableMfa(): Observable<{ secret: string; qrCode: string }> {
    return this.http.post<{ secret: string; qrCode: string }>(`${environment.apiUrl}/auth/mfa/enable`, {});
  }

  confirmMfa(code: string, secret: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/auth/mfa/confirm`, { code, secret }).pipe(
      tap(() => this.markMfaEnabled())
    );
  }

  disableMfa(password: string): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/auth/mfa/disable`, { password }).pipe(
      tap(() => {
        const user = this.currentUserSubject.value;
        if (user) {
          const updatedUser = { ...user, mfaEnabled: false };
          this.currentUserSubject.next(updatedUser);
          void this.storage.set(STORAGE_KEYS.user, JSON.stringify(updatedUser));
        }
      })
    );
  }
}

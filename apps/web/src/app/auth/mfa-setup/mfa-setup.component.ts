import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBack, checkmarkCircle, keypad, shieldCheckmark } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-mfa-setup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header class="auth-topbar" collapse="condense">
        <ion-toolbar>
          <ion-title size="large">TeleconsultHub</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="auth-layout">
        <main class="auth-form">
          <div class="form-card">
            <div class="form-header">
              <h2>Set up two-factor authentication</h2>
              <p>Scan the QR code with your authenticator app, then enter the 6-digit code to finish setup.</p>
            </div>

            <div class="mfa-setup" *ngIf="qrCode">
              <img [src]="qrCode" class="qr-code" alt="Scan this QR code with your authenticator app" />
              <p class="secret-label">Can't scan? Enter this key manually:</p>
              <code class="secret-code">{{ secret }}</code>
            </div>

            <div class="mfa-loading" *ngIf="isSetupLoading">
              <p>Generating secure key...</p>
            </div>

            <form [formGroup]="mfaForm" (ngSubmit)="confirm()">
              <ion-item class="auth-input">
                <ion-label position="floating">Authentication code</ion-label>
                <ion-input inputmode="numeric" autocomplete="one-time-code" maxlength="6" formControlName="code"></ion-input>
              </ion-item>

              <div class="form-actions">
                <ion-button type="submit" expand="block" shape="round" [disabled]="mfaForm.invalid || isLoading || isSetupLoading || !qrCode">
                  <ion-icon slot="start" name="checkmark-circle"></ion-icon>
                  {{ isLoading ? 'Verifying...' : 'Enable MFA' }}
                </ion-button>
              </div>
            </form>

            <div class="back-home">
              <a routerLink="/"><ion-icon name="arrow-back"></ion-icon> Back to home</a>
            </div>
          </div>
        </main>
      </div>

      <ion-loading [isOpen]="isSetupLoading || isLoading"></ion-loading>
      <ion-toast [isOpen]="showError" [message]="errorMessage" duration="3500" color="danger" (didDismiss)="showError = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .auth-topbar {
      --background: transparent;
    }
    .auth-topbar ion-toolbar {
      --background: transparent;
      --border-width: 0;
      --min-height: 56px;
    }
    .auth-topbar ion-title {
      font-size: 1.05rem;
      font-weight: 700;
      letter-spacing: -0.01em;
      color: var(--brand-ink);
    }
    .auth-layout {
      display: grid;
      grid-template-columns: 1fr;
      min-height: calc(100% - 56px);
    }
    .auth-form {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 32px 20px 48px;
      background: var(--ion-color-light);
    }
    .form-card {
      width: 100%;
      max-width: 440px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
      padding: 36px 32px;
    }
    @media (prefers-color-scheme: dark) {
      .form-card {
        background: var(--ion-color-dark);
      }
    }
    .form-header {
      margin-bottom: 24px;
    }
    .form-header h2 {
      margin: 0 0 6px;
      font-size: 1.45rem;
      color: var(--brand-ink);
    }
    .form-header p {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.95rem;
      line-height: 1.55;
    }
    .mfa-setup {
      text-align: center;
      margin-bottom: 20px;
    }
    .qr-code {
      width: 220px;
      max-width: 100%;
      height: auto;
      border-radius: 16px;
      border: 1px solid var(--brand-border);
      background: #ffffff;
      padding: 12px;
    }
    .secret-label {
      margin: 16px 0 8px;
      color: var(--brand-muted);
      font-size: 0.85rem;
    }
    .secret-code {
      display: inline-block;
      padding: 8px 14px;
      border-radius: 10px;
      background: var(--brand-surface-alt);
      color: var(--brand-ink);
      font-size: 0.95rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      word-break: break-all;
    }
    .mfa-loading {
      text-align: center;
      color: var(--brand-muted);
      padding: 24px 0;
    }
    .auth-input {
      --background: transparent;
      --border-radius: 12px;
      --padding-start: 14px;
      --inner-padding-end: 14px;
      border: 1px solid var(--brand-border);
      margin-bottom: 16px;
      border-radius: 12px;
    }
    .form-actions {
      margin-top: 8px;
    }
    .form-actions ion-button {
      --border-radius: 999px;
      height: 48px;
      font-size: 1rem;
    }
    .back-home {
      text-align: center;
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--brand-border);
    }
    .back-home a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--brand-muted);
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 500;
    }
    .back-home ion-icon {
      font-size: 16px;
    }
  `]
})
export class MfaSetupComponent implements OnInit {
  mfaForm: FormGroup;
  qrCode = '';
  secret = '';
  isSetupLoading = false;
  isLoading = false;
  showError = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ arrowBack, checkmarkCircle, keypad, shieldCheckmark });
    this.mfaForm = this.fb.group({
      code: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]]
    });
  }

  ngOnInit(): void {
    void this.authService.whenReady().then(() => {
      if (!this.authService.isAuthenticated()) {
        this.router.navigate(['/auth/login']);
        return;
      }
      this.loadMfaSecret();
    });
  }

  private loadMfaSecret(): void {
    this.isSetupLoading = true;
    this.cdr.markForCheck();

    this.authService.enableMfa().subscribe({
      next: (response) => {
        this.qrCode = response.qrCode;
        this.secret = response.secret;
        this.isSetupLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.isSetupLoading = false;
        this.errorMessage = error.error?.error || error.error?.message || 'Could not start MFA setup.';
        this.showError = true;
        this.cdr.markForCheck();
      }
    });
  }

  confirm(): void {
    if (this.mfaForm.invalid || this.isLoading || !this.qrCode) {
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.authService.confirmMfa(this.mfaForm.value.code, this.secret).subscribe({
      next: () => {
        this.isLoading = false;
        const user = this.authService.getCurrentUser();
        this.cdr.markForCheck();
        this.router.navigateByUrl(this.homeRouteForRole(user?.role));
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.error || error.error?.message || 'Invalid authentication code.';
        this.showError = true;
        this.cdr.markForCheck();
      }
    });
  }

  private homeRouteForRole(role?: string): string {
    switch (role) {
      case 'DOCTOR': return '/doctor';
      case 'CLINIC': return '/clinic';
      case 'PATIENT': return '/patient';
      case 'ADMIN': return '/admin';
      default: return '/';
    }
  }
}

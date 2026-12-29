import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBack, checkmarkCircle, keypad, shieldCheckmark } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-mfa-verify',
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
              <h2>Two-factor verification</h2>
              <p>Enter the 6-digit code from your authenticator app to finish signing in.</p>
            </div>

            <form [formGroup]="mfaForm" (ngSubmit)="verify()">
              <ion-item class="auth-input">
                <ion-label position="floating">Authentication code</ion-label>
                <ion-input inputmode="numeric" autocomplete="one-time-code" maxlength="6" formControlName="code"></ion-input>
              </ion-item>

              <div class="form-actions">
                <ion-button type="submit" expand="block" shape="round" [disabled]="mfaForm.invalid || isLoading || !mfaToken">
                  <ion-icon slot="start" name="checkmark-circle"></ion-icon>
                  {{ isLoading ? 'Verifying...' : 'Verify and continue' }}
                </ion-button>
              </div>
            </form>

            <div class="links">
              <a routerLink="/auth/login">Back to sign in</a>
            </div>

            <div class="back-home">
              <a routerLink="/"><ion-icon name="arrow-back"></ion-icon> Back to home</a>
            </div>
          </div>
        </main>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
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
    .links {
      text-align: right;
      margin-top: 14px;
      font-size: 0.9rem;
    }
    .links a {
      color: var(--ion-color-primary);
      text-decoration: none;
      font-weight: 500;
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
export class MfaVerifyComponent implements OnInit {
  mfaForm: FormGroup;
  mfaToken = '';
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
    const state = history.state as { mfaToken?: string } | null;
    this.mfaToken = state?.mfaToken ?? '';

    if (!this.mfaToken) {
      this.router.navigateByUrl('/auth/login');
      return;
    }

    this.cdr.markForCheck();
  }

  verify(): void {
    if (this.mfaForm.invalid || this.isLoading || !this.mfaToken) {
      return;
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    this.authService.verifyMfa(this.mfaToken, this.mfaForm.value.code).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.cdr.markForCheck();
        this.router.navigateByUrl(this.homeRouteForRole(response.user.role));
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

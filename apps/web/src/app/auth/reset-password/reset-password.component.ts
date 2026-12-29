import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { medkit, lockClosed, checkmarkCircle, arrowBack } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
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
        <aside class="auth-brand">
          <div class="brand-inner">
            <a routerLink="/" class="brand-logo">
              <span class="brand-mark"><ion-icon name="medkit"></ion-icon></span>
              <span class="brand-name">TeleconsultHub</span>
            </a>

            <div class="brand-copy">
              <h1>Set a strong new password</h1>
              <p>Your new password is protected with industry-standard hashing. Make it strong — a mix of cases, numbers, and symbols keeps your account safe.</p>

              <ul class="trust-list">
                <li>
                  <ion-icon name="lock-closed"></ion-icon>
                  <span>Argon2id hashed credentials</span>
                </li>
                <li>
                  <ion-icon name="checkmark-circle"></ion-icon>
                  <span>MFA available for extra security</span>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        <main class="auth-form">
          <div class="form-card">
            <div class="form-header">
              <h2>Set new password</h2>
              <p>Choose a strong password for your account</p>
            </div>

            <form [formGroup]="resetForm" (ngSubmit)="onSubmit()">
              <ion-item class="auth-input">
                <ion-label position="floating">New Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="new-password"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Confirm New Password</ion-label>
                <ion-input type="password" formControlName="confirmPassword" autocomplete="new-password"></ion-input>
              </ion-item>

              <div class="password-requirements">
                <p>Password must contain:</p>
                <ul>
                  <li>At least 8 characters</li>
                  <li>One uppercase letter</li>
                  <li>One lowercase letter</li>
                  <li>One number</li>
                  <li>One special character (@$!%*?&)</li>
                </ul>
              </div>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="resetForm.invalid || isLoading" expand="block" shape="round">
                  {{ isLoading ? 'Resetting...' : 'Reset Password' }}
                </ion-button>
              </div>

              <div class="back-link">
                <a routerLink="/auth/login">Back to Login</a>
              </div>
            </form>

            <div class="back-home">
              <a routerLink="/"><ion-icon name="arrow-back"></ion-icon> Back to home</a>
            </div>
          </div>
        </main>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
      <ion-toast [isOpen]="showSuccess" message="Password reset successful! Please login with your new password." duration="3000" color="success" (didDismiss)="showSuccess = false"></ion-toast>
      <ion-toast [isOpen]="showError" message="{{ errorMessage }}" duration="3000" color="danger" (didDismiss)="showError = false"></ion-toast>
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

    .auth-brand {
      display: none;
      background:
        radial-gradient(ellipse 70% 60% at 85% 10%, rgba(45, 212, 191, 0.35), transparent 60%),
        radial-gradient(ellipse 60% 70% at 10% 90%, rgba(56, 189, 248, 0.25), transparent 60%),
        linear-gradient(135deg, #0f766e 0%, #0d9488 45%, #0284c7 100%);
      color: #ffffff;
      padding: 48px;
    }

    .brand-inner {
      display: flex;
      flex-direction: column;
      height: 100%;
      max-width: 520px;
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      margin-bottom: 48px;
      width: fit-content;
    }

    .brand-mark {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.18);
      border: 1px solid rgba(255, 255, 255, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      color: #ffffff;
    }

    .brand-name {
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
    }

    .brand-copy {
      margin-top: auto;
    }

    .brand-copy h1 {
      color: #ffffff;
      font-size: clamp(1.5rem, 3vw, 2.2rem);
      line-height: 1.2;
      margin: 0 0 16px;
    }

    .brand-copy > p {
      color: rgba(255, 255, 255, 0.88);
      line-height: 1.65;
      font-size: 1rem;
      margin: 0 0 28px;
      max-width: 440px;
    }

    .trust-list {
      list-style: none;
      padding: 0;
      margin: 0 0 32px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .trust-list li {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.95rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.92);
    }

    .trust-list ion-icon {
      font-size: 20px;
      color: #5eead4;
      min-width: 20px;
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
      font-size: 1.6rem;
      color: var(--brand-ink);
    }

    .form-header p {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.95rem;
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

    .password-requirements {
      margin: 8px 0 4px;
      padding: 12px 14px;
      background: var(--ion-color-light);
      border: 1px solid var(--brand-border);
      border-radius: 12px;
      font-size: 0.88em;
      color: var(--brand-muted);
    }

    .password-requirements p {
      margin: 0 0 6px;
      font-weight: 600;
      color: var(--brand-ink);
    }

    .password-requirements ul {
      padding-left: 20px;
      margin: 0;
    }

    .password-requirements li {
      margin-bottom: 2px;
    }

    .form-actions {
      margin-top: 20px;
    }

    .form-actions ion-button {
      --border-radius: 999px;
      height: 48px;
      font-size: 1rem;
    }

    .back-link {
      text-align: center;
      margin-top: 16px;
    }

    .back-link a {
      color: var(--brand-muted);
      text-decoration: none;
      font-size: 0.9rem;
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

    @media (min-width: 900px) {
      .auth-layout {
        grid-template-columns: 1fr 1fr;
      }

      .auth-brand {
        display: flex;
        align-items: center;
      }

      .auth-form {
        padding: 48px 40px;
      }

      .form-card {
        max-width: 460px;
      }
    }
  `]
})
export class ResetPasswordComponent {
  resetForm: FormGroup;
  isLoading = false;
  showSuccess = false;
  showError = false;
  errorMessage = '';
  token = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ medkit, lockClosed, checkmarkCircle, arrowBack });
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      this.cdr.markForCheck();
    });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.resetForm.valid && this.token) {
      this.isLoading = true;
      const { password } = this.resetForm.value;

      this.authService.resetPassword(this.token, password).subscribe({
        next: () => {
          this.isLoading = false;
          this.showSuccess = true;
          this.cdr.markForCheck();
          setTimeout(() => {
            this.router.navigateByUrl('/auth/login');
          }, 3000);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.error || error.error?.message || 'Failed to reset password. The link may have expired.';
          this.showError = true;
          this.cdr.markForCheck();
        }
      });
    }
  }
}

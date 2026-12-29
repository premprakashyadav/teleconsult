import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { medkit, shieldCheckmark, lockClosed, star, arrowBack } from 'ionicons/icons';
import { AuthService, isMfaChallenge } from '../../services/auth.service';

@Component({
  selector: 'app-login',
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
              <h1>Healthcare expertise, dispatched in minutes</h1>
              <p>Connect your clinic with verified MBBS doctors for seamless teleconsultations — from intake to prescription.</p>

              <ul class="trust-list">
                <li>
                  <ion-icon name="shield-checkmark"></ion-icon>
                  <span>RPACPC verified doctors</span>
                </li>
                <li>
                  <ion-icon name="lock-closed"></ion-icon>
                  <span>DPDP compliant &amp; escrow-secure payments</span>
                </li>
              </ul>

              <div class="brand-testimonial">
                <div class="stars"><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon></div>
                <p>"Our clinic now reaches specialist opinions the same day — the dispatch workflow is effortless."</p>
                <span class="testimonial-author">— Dr. Meera Krishnan, CityCare Clinic</span>
              </div>
            </div>
          </div>
        </aside>

        <main class="auth-form">
          <div class="form-card">
            <div class="form-header">
              <h2>Welcome back</h2>
              <p>Sign in to your TeleconsultHub account</p>
            </div>

            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
              <ion-item class="auth-input">
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" autocomplete="email"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="current-password"></ion-input>
              </ion-item>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="loginForm.invalid || isLoading" expand="block" shape="round">
                  {{ isLoading ? 'Logging in...' : 'Login' }}
                </ion-button>
              </div>

              <div class="links">
                <a routerLink="/auth/forgot-password">Forgot password?</a>
              </div>
            </form>

            <div class="divider">
              <span>or</span>
            </div>

            <div class="register-link">
              Don't have an account? <a routerLink="/auth/register">Create one</a>
            </div>

            <div class="back-home">
              <a routerLink="/"><ion-icon name="arrow-back"></ion-icon> Back to home</a>
            </div>
          </div>
        </main>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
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
      font-size: clamp(1.6rem, 3vw, 2.3rem);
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

    .brand-testimonial {
      border-top: 1px solid rgba(255, 255, 255, 0.22);
      padding-top: 24px;
    }

    .brand-testimonial .stars {
      color: #fbbf24;
      font-size: 18px;
      letter-spacing: 2px;
      margin-bottom: 10px;
    }

    .brand-testimonial p {
      color: rgba(255, 255, 255, 0.9);
      font-style: italic;
      line-height: 1.6;
      margin: 0 0 10px;
    }

    .testimonial-author {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.75);
      font-weight: 600;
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
      margin-bottom: 28px;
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

    .divider {
      display: flex;
      align-items: center;
      margin: 24px 0;
      color: var(--brand-muted);
      font-size: 0.85rem;
    }

    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--brand-border);
    }

    .divider span {
      padding: 0 16px;
    }

    .register-link {
      text-align: center;
      color: var(--brand-muted);
      font-size: 0.92rem;
    }

    .register-link a {
      color: var(--ion-color-primary);
      text-decoration: none;
      font-weight: 600;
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
        grid-template-columns: 1.05fr 1fr;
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
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  showError = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ medkit, shieldCheckmark, lockClosed, star, arrowBack });
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { email, password } = this.loginForm.value;

      this.authService.login(email, password).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.cdr.markForCheck();

          if (isMfaChallenge(response)) {
            this.router.navigate(['/auth/mfa-verify'], {
              state: { mfaToken: response.mfaToken, user: response.user }
            });
            return;
          }

          this.redirectBasedOnRole(response.user.role);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.error || error.error?.message || 'Login failed. Please try again.';
          this.showError = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  redirectBasedOnRole(role: string) {
    switch (role) {
      case 'DOCTOR':
        this.router.navigate(['/doctor']);
        break;
      case 'CLINIC':
        this.router.navigate(['/clinic']);
        break;
      case 'PATIENT':
        this.router.navigate(['/patient']);
        break;
      case 'ADMIN':
        this.router.navigate(['/admin']);
        break;
      default:
        this.router.navigate(['/']);
    }
  }
}

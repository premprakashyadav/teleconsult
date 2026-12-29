import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon, IonSegment, IonSegmentButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { medkit, shieldCheckmark, lockClosed, briefcase, person, arrowBack } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, IonLoading, IonToast, IonIcon, IonSegment, IonSegmentButton],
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
              <h1>Join the teleconsultation network</h1>
              <p>Whether you're a clinic dispatching cases or a doctor taking consultations, TeleconsultHub handles scheduling, verification, and escrow-secure payments.</p>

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
            </div>
          </div>
        </aside>

        <main class="auth-form">
          <div class="form-card">
            <div class="form-header">
              <h2>Create your account</h2>
              <p>Choose your role and get started in minutes</p>
            </div>

            <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
              <ion-segment formControlName="role" class="role-segment" mode="ios">
                <ion-segment-button value="PATIENT">
                  <ion-icon name="person"></ion-icon>
                  <ion-label>Patient</ion-label>
                </ion-segment-button>
                <ion-segment-button value="DOCTOR">
                  <ion-icon name="medkit"></ion-icon>
                  <ion-label>Doctor</ion-label>
                </ion-segment-button>
                <ion-segment-button value="CLINIC">
                  <ion-icon name="briefcase"></ion-icon>
                  <ion-label>Clinic</ion-label>
                </ion-segment-button>
              </ion-segment>

              <ion-item class="auth-input">
                <ion-label position="floating">Full Name</ion-label>
                <ion-input type="text" formControlName="name"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" autocomplete="email"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Phone Number</ion-label>
                <ion-input type="tel" formControlName="phone"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="new-password"></ion-input>
              </ion-item>

              <ion-item class="auth-input">
                <ion-label position="floating">Confirm Password</ion-label>
                <ion-input type="password" formControlName="confirmPassword" autocomplete="new-password"></ion-input>
              </ion-item>

              <!-- Doctor-specific fields -->
              <ng-container *ngIf="registerForm.get('role')?.value === 'DOCTOR'">
                <ion-item class="auth-input">
                  <ion-label position="floating">MBBS Registration Number</ion-label>
                  <ion-input type="text" formControlName="registrationNumber"></ion-input>
                </ion-item>
                <ion-item class="auth-input">
                  <ion-label position="floating">Year of Registration</ion-label>
                  <ion-input type="number" formControlName="yearOfRegistration"></ion-input>
                </ion-item>
                <ion-item class="auth-input">
                  <ion-label position="floating">State Medical Council Code</ion-label>
                  <ion-input type="text" formControlName="stateMedicalCouncilCode"></ion-input>
                </ion-item>
              </ng-container>

              <!-- Clinic-specific fields -->
              <ng-container *ngIf="registerForm.get('role')?.value === 'CLINIC'">
                <ion-item class="auth-input">
                  <ion-label position="floating">Clinic Name</ion-label>
                  <ion-input type="text" formControlName="clinicName"></ion-input>
                </ion-item>
                <ion-item class="auth-input">
                  <ion-label position="floating">Clinic Address</ion-label>
                  <ion-input type="text" formControlName="clinicAddress"></ion-input>
                </ion-item>
              </ng-container>

              <div class="terms-row">
                <input type="checkbox" id="acceptTerms" [checked]="acceptTerms" (change)="acceptTerms = $any($event.target).checked" />
                <label for="acceptTerms" class="terms-label">
                  I agree to the <a routerLink="/termsand-conditions">Terms &amp; Conditions</a> and <a routerLink="/privacy-policy">Privacy Policy</a>
                </label>
              </div>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="registerForm.invalid || !acceptTerms || isLoading" expand="block" shape="round">
                  {{ isLoading ? 'Creating account...' : 'Register' }}
                </ion-button>
              </div>

              <div class="login-link">
                Already have an account? <a routerLink="/auth/login">Login</a>
              </div>
            </form>

            <div class="back-home">
              <a routerLink="/"><ion-icon name="arrow-back"></ion-icon> Back to home</a>
            </div>
          </div>
        </main>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
      <ion-toast [isOpen]="showError" message="{{ errorMessage }}" duration="3000" color="danger" (didDismiss)="showError = false"></ion-toast>
      <ion-toast [isOpen]="showSuccess" message="Registration successful! Please check your email to verify." duration="5000" color="success" (didDismiss)="showSuccess = false"></ion-toast>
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
      align-items: flex-start;
      justify-content: center;
      padding: 32px 20px 48px;
      background: var(--ion-color-light);
    }

    .form-card {
      width: 100%;
      max-width: 480px;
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

    .role-segment {
      margin-bottom: 20px;
      --background: var(--ion-color-light);
      border-radius: 999px;
    }

    .role-segment ion-segment-button {
      --color: var(--brand-muted);
      --color-checked: var(--ion-color-primary);
      --indicator-color: #ffffff;
      --indicator-box-shadow: 0 2px 6px rgba(15, 23, 42, 0.12);
      min-height: 44px;
      font-weight: 600;
      text-transform: none;
    }

    .role-segment ion-icon {
      font-size: 18px;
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

    .terms-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin: 8px 0 4px;
    }

    .terms-row input[type="checkbox"] {
      width: 18px;
      height: 18px;
      margin-top: 3px;
      accent-color: var(--ion-color-primary);
      flex-shrink: 0;
    }

    .terms-label {
      color: var(--brand-muted);
      font-size: 0.88rem;
      line-height: 1.5;
    }

    .terms-label a {
      color: var(--ion-color-primary);
    }

    .form-actions {
      margin-top: 8px;
    }

    .form-actions ion-button {
      --border-radius: 999px;
      height: 48px;
      font-size: 1rem;
    }

    .login-link {
      text-align: center;
      margin-top: 16px;
      color: var(--brand-muted);
      font-size: 0.92rem;
    }

    .login-link a {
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
        max-width: 500px;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  acceptTerms = false;
  isLoading = false;
  showError = false;
  showSuccess = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ medkit, shieldCheckmark, lockClosed, briefcase, person, arrowBack });
    this.registerForm = this.fb.group({
      role: ['PATIENT', Validators.required],
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: ['', Validators.required],
      registrationNumber: [''],
      yearOfRegistration: [''],
      stateMedicalCouncilCode: [''],
      clinicName: [''],
      clinicAddress: ['']
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid && this.acceptTerms) {
      this.isLoading = true;
      const formData = { ...this.registerForm.value };
      delete formData.confirmPassword;

      this.authService.register(formData).subscribe({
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
          this.errorMessage = error.error?.error || error.error?.message || 'Registration failed. Please try again.';
          this.showError = true;
          this.cdr.markForCheck();
        }
      });
    }
  }
}

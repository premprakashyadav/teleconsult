import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonText, IonLoading, IonToast, IonRadioGroup, IonRadio, IonList } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonText, IonLoading, IonToast, IonRadioGroup, IonRadio, IonList],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Register</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Create Account</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
              <ion-list>
                <ion-radio-group formControlName="role">
                  <ion-item>
                    <ion-label>I am a:</ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>Clinic</ion-label>
                    <ion-radio value="CLINIC"></ion-radio>
                  </ion-item>
                  <ion-item>
                    <ion-label>Doctor (MBBS)</ion-label>
                    <ion-radio value="DOCTOR"></ion-radio>
                  </ion-item>
                  <ion-item>
                    <ion-label>Patient</ion-label>
                    <ion-radio value="PATIENT"></ion-radio>
                  </ion-item>
                </ion-radio-group>
              </ion-list>

              <ion-item>
                <ion-label position="floating">Full Name</ion-label>
                <ion-input type="text" formControlName="name"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" autocomplete="email"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Phone Number</ion-label>
                <ion-input type="tel" formControlName="phone"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="new-password"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Confirm Password</ion-label>
                <ion-input type="password" formControlName="confirmPassword" autocomplete="new-password"></ion-input>
              </ion-item>

              <!-- Doctor-specific fields -->
              <ng-container *ngIf="registerForm.get('role')?.value === 'DOCTOR'">
                <ion-item>
                  <ion-label position="floating">MBBS Registration Number</ion-label>
                  <ion-input type="text" formControlName="registrationNumber"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Year of Registration</ion-label>
                  <ion-input type="number" formControlName="yearOfRegistration"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">State Medical Council Code</ion-label>
                  <ion-input type="text" formControlName="stateMedicalCouncilCode"></ion-input>
                </ion-item>
              </ng-container>

              <!-- Clinic-specific fields -->
              <ng-container *ngIf="registerForm.get('role')?.value === 'CLINIC'">
                <ion-item>
                  <ion-label position="floating">Clinic Name</ion-label>
                  <ion-input type="text" formControlName="clinicName"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Clinic Address</ion-label>
                  <ion-input type="text" formControlName="clinicAddress"></ion-input>
                </ion-item>
              </ng-container>

              <div class="terms-checkbox">
                <ion-item lines="none">
                  <ion-checkbox formControlName="acceptTerms"></ion-checkbox>
                  <ion-label class="ion-margin-start">
                    I agree to the <a routerLink="/termsand-conditions">Terms & Conditions</a> and <a routerLink="/privacy-policy">Privacy Policy</a>
                  </ion-label>
                </ion-item>
              </div>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="registerForm.invalid || isLoading" expand="block">
                  {{ isLoading ? 'Creating account...' : 'Register' }}
                </ion-button>
              </div>

              <div class="login-link">
                <ion-text color="medium">
                  Already have an account? <a routerLink="/auth/login">Login</a>
                </ion-text>
              </div>
            </form>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
      <ion-toast [isOpen]="showError" message="{{ errorMessage }}" duration="3000" color="danger" (didDismiss)="showError = false"></ion-toast>
      <ion-toast [isOpen]="showSuccess" message="Registration successful! Please check your email to verify." duration="5000" color="success" (didDismiss)="showSuccess = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 450px;
      margin: 20px auto;
    }
    ion-item {
      margin-bottom: 16px;
    }
    .terms-checkbox {
      margin: 16px 0;
    }
    .terms-checkbox a {
      color: var(--ion-color-primary);
    }
    .form-actions {
      margin-top: 24px;
    }
    .login-link {
      text-align: center;
      margin-top: 16px;
    }
    .login-link a {
      color: var(--ion-color-primary);
      text-decoration: none;
      font-weight: 500;
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  showError = false;
  showSuccess = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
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
      clinicAddress: [''],
      acceptTerms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const formData = { ...this.registerForm.value };
      delete formData.confirmPassword;
      delete formData.acceptTerms;
      
      this.authService.register(formData).subscribe({
        next: () => {
          this.isLoading = false;
          this.showSuccess = true;
          setTimeout(() => {
            this.router.navigate(['/auth/login']);
          }, 3000);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.message || 'Registration failed. Please try again.';
          this.showError = true;
        }
      });
    }
  }
}

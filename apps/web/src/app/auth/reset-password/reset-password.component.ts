import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Reset Password</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Set New Password</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="resetForm" (ngSubmit)="onSubmit()">
              <ion-item>
                <ion-label position="floating">New Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="new-password"></ion-input>
              </ion-item>
              
              <ion-item>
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
                <ion-button type="submit" [disabled]="resetForm.invalid || isLoading" expand="block">
                  {{ isLoading ? 'Resetting...' : 'Reset Password' }}
                </ion-button>
              </div>
            </form>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
      <ion-toast [isOpen]="showSuccess" message="Password reset successful! Please login with your new password." duration="3000" color="success" (didDismiss)="showSuccess = false"></ion-toast>
      <ion-toast [isOpen]="showError" message="{{ errorMessage }}" duration="3000" color="danger" (didDismiss)="showError = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 400px;
      margin: 40px auto;
    }
    ion-item {
      margin-bottom: 16px;
    }
    .password-requirements {
      margin: 16px 0;
      padding: 12px;
      background: var(--ion-color-light);
      border-radius: 8px;
      font-size: 0.9em;
    }
    .password-requirements ul {
      padding-left: 20px;
      margin-top: 8px;
    }
    .form-actions {
      margin-top: 24px;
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
    private route: ActivatedRoute
  ) {
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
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
          setTimeout(() => {
            this.router.navigate(['/auth/login']);
          }, 3000);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.message || 'Failed to reset password. The link may have expired.';
          this.showError = true;
        }
      });
    }
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Forgot Password</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Reset Your Password</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Enter your email address and we'll send you a link to reset your password.</p>
            
            <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()">
              <ion-item>
                <ion-label position="floating">Email Address</ion-label>
                <ion-input type="email" formControlName="email" autocomplete="email"></ion-input>
              </ion-item>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="forgotForm.invalid || isLoading" expand="block">
                  {{ isLoading ? 'Sending...' : 'Send Reset Link' }}
                </ion-button>
              </div>

              <div class="back-link">
                <ion-text color="medium">
                  <a routerLink="/auth/login">Back to Login</a>
                </ion-text>
              </div>
            </form>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
      <ion-toast [isOpen]="showSuccess" message="Reset link sent to your email" duration="3000" color="success" (didDismiss)="showSuccess = false"></ion-toast>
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
    .form-actions {
      margin-top: 24px;
    }
    .back-link {
      text-align: center;
      margin-top: 16px;
    }
    .back-link a {
      color: var(--ion-color-primary);
      text-decoration: none;
    }
  `]
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  isLoading = false;
  showSuccess = false;
  showError = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.forgotForm.valid) {
      this.isLoading = true;
      const { email } = this.forgotForm.value;
      
      this.authService.forgotPassword(email).subscribe({
        next: () => {
          this.isLoading = false;
          this.showSuccess = true;
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.message || 'Failed to send reset link. Please try again.';
          this.showError = true;
        }
      });
    }
  }
}

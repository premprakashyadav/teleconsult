import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonText, IonLoading, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Login</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Welcome Back</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
              <ion-item>
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" autocomplete="email"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Password</ion-label>
                <ion-input type="password" formControlName="password" autocomplete="current-password"></ion-input>
              </ion-item>

              <div class="form-actions">
                <ion-button type="submit" [disabled]="loginForm.invalid || isLoading" expand="block">
                  {{ isLoading ? 'Logging in...' : 'Login' }}
                </ion-button>
              </div>

              <div class="links">
                <ion-text color="medium">
                  <a routerLink="/auth/forgot-password">Forgot password?</a>
                </ion-text>
              </div>
            </form>

            <div class="divider">
              <span>or</span>
            </div>

            <div class="register-link">
              <ion-text color="medium">
                Don't have an account? <a routerLink="/auth/register">Register</a>
              </ion-text>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-loading [isOpen]="isLoading"></ion-loading>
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
    .links {
      text-align: center;
      margin-top: 16px;
    }
    .links a {
      color: var(--ion-color-primary);
      text-decoration: none;
    }
    .divider {
      display: flex;
      align-items: center;
      margin: 24px 0;
      color: var(--ion-color-medium);
    }
    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--ion-color-medium);
    }
    .divider span {
      padding: 0 16px;
    }
    .register-link {
      text-align: center;
    }
    .register-link a {
      color: var(--ion-color-primary);
      text-decoration: none;
      font-weight: 500;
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
    private router: Router
  ) {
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
          this.redirectBasedOnRole(response.role);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.message || 'Login failed. Please try again.';
          this.showError = true;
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

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { medical, callStar, shieldCheckmark, cashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton, IonGrid, IonRow, IonCol, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Teleconsult Hub</ion-title>
          <ion-buttons slot="start">
            <ion-menu-button></ion-menu-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <div class="hero-section">
        <h1>Connect Clinics with MBBS Doctors</h1>
        <p>Secure, compliant teleconsultation platform for India's healthcare ecosystem</p>
        <ion-button size="large" (click)="router.navigate(['/auth/register'])">Get Started</ion-button>
        <ion-button fill="outline" size="large" (click)="router.navigate(['/services'])">Learn More</ion-button>
      </div>

      <ion-grid>
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-card>
              <ion-card-header>
                <ion-icon name="medical" size="large" color="primary"></ion-icon>
                <ion-card-title>For Clinics</ion-card-title>
                <ion-card-subtitle>Dispatch consultations to verified MBBS doctors</ion-card-subtitle>
              </ion-card-header>
              <ion-card-content>
                <p>AI-powered patient intake, 4-step dispatch workflow, and escrow-protected payments.</p>
                <ion-button (click)="router.navigate(['/auth/register'])">Register Clinic</ion-button>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-card>
              <ion-card-header>
                <ion-icon name="call-star" size="large" color="secondary"></ion-icon>
                <ion-card-title>For Doctors</ion-card-title>
                <ion-card-subtitle>RPACPC-verified MBBS registration</ion-card-subtitle>
              </ion-card-header>
              <ion-card-content>
                <p>Accept consultations, manage schedules, and receive secure payouts to verified accounts.</p>
                <ion-button (click)="router.navigate(['/auth/register'])">Register as Doctor</ion-button>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
        <ion-row>
          <ion-col size="12" size-md="4">
            <ion-card>
              <ion-card-header>
                <ion-icon name="shield-checkmark" size="large" color="success"></ion-icon>
                <ion-card-title>DPDP Compliant</ion-card-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>Full compliance with Digital Personal Data Protection Act. Your data stays secure.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-card>
              <ion-card-header>
                <ion-icon name="cash-outline" size="large" color="warning"></ion-icon>
                <ion-card-title>Secure Payments</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>Escrow-protected transactions via Razorpay Route and Cashfree Easy Split.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-card>
              <ion-card-header>
                <ion-icon name="call-star" size="large" color="tertiary"></ion-icon>
                <ion-card-title>Real-time Video</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>High-quality video consultations powered by LiveKit with server-locked presence.</p>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  `,
  styles: [`
    .hero-section {
      padding: 60px 20px;
      text-align: center;
      background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-secondary) 100%);
      color: white;
      margin: -16px -16px 32px -16px;
    }
    .hero-section h1 {
      font-size: 2.5rem;
      margin-bottom: 16px;
    }
    .hero-section p {
      font-size: 1.2rem;
      margin-bottom: 32px;
      opacity: 0.9;
    }
    .hero-section ion-button {
      margin: 0 8px;
      --color: white;
      --background: rgba(255,255,255,0.2);
    }
    ion-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
  `]
})
export class HomeComponent {
  constructor(private router: Router) {
    addIcons({ medical, callStar, shieldCheckmark, cashOutline });
  }
}

import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { medical, documentText, videocam, shieldCheckmark, card, calendar } from 'ionicons/icons';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Our Services</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <h2>Platform Services</h2>
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="medical" size="large" color="primary"></ion-icon>
                  <ion-card-title>Clinic Dispatch System</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>4-step dispatch workflow: Intake → Doctors → Preview → Sent. AI-powered patient data extraction with zero-re-entry followup tracking.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="videocam" size="large" color="secondary"></ion-icon>
                  <ion-card-title>Video Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>High-quality real-time video consultations powered by LiveKit. Server-locked presence ensures secure connections.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="document-text" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Medical Records</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Secure storage of consultation records with statutory retention compliance. Episode tracking for initial and followup visits.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="card" size="large" color="success"></ion-icon>
                  <ion-card-title>Payment Processing</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Razorpay Route with on-hold transfers and Cashfree Easy Split for vendor settlements. Clinic prepaid wallets and verified doctor payouts.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="shield-checkmark" size="large" color="warning"></ion-icon>
                  <ion-card-title>Doctor Verification</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>AI prompt-driven MBBS registration verification via RPACPC API. Consent-based verification with state medical council codes.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card>
                <ion-card-header>
                  <ion-icon name="calendar" size="large" color="danger"></ion-icon>
                  <ion-card-title>Schedule Management</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Doctor availability management, clinic appointment scheduling, and automated connection timeline tracking.</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <div class="cta-section">
          <h3>Ready to get started?</h3>
          <ion-button (click)="router.navigate(['/auth/register'])">Register Now</ion-button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }
    h2 {
      text-align: center;
      margin-bottom: 32px;
      color: var(--ion-color-primary);
    }
    ion-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    .cta-section {
      text-align: center;
      margin-top: 48px;
      padding: 32px;
      background: var(--ion-color-light);
      border-radius: 12px;
    }
  `]
})
export class ServicesComponent {
  constructor(private router: Router) {
    addIcons({ medical, documentText, videocam, shieldCheckmark, card, calendar });
  }
}

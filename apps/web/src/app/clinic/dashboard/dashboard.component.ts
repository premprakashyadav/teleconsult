import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { wallet, medical, documentText, arrowForward, time, checkmarkCircle } from 'ionicons/icons';

@Component({
  selector: 'app-clinic-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Clinic Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card class="wallet-card">
                <ion-card-header>
                  <ion-icon name="wallet" size="large" color="primary"></ion-icon>
                  <ion-card-title>Wallet Balance</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="balance">₹{{ walletBalance.toLocaleString() }}</ion-label>
                  <ion-button fill="outline" size="small" (click)="router.navigate(['/clinic/wallet'])">
                    Top Up
                  </ion-button>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="medical" size="large" color="secondary"></ion-icon>
                  <ion-card-title>Active Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ activeConsultations }}</ion-label>
                  <ion-text color="medium">Currently in progress</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Quick Actions</h3>
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/clinic/dispatch'])">
                <ion-card-header>
                  <ion-icon name="medical" size="large" color="primary"></ion-icon>
                  <ion-card-title>New Consultation</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Dispatch a new consultation to available doctors</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/clinic/history'])">
                <ion-card-header>
                  <ion-icon name="document-text" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Consultation History</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>View past consultations and records</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Recent Activity</h3>
        <ion-card>
          <ion-card-content>
            <div class="activity-item" *ngFor="let activity of recentActivities">
              <ion-icon [name]="activity.icon" [color]="activity.color"></ion-icon>
              <div class="activity-details">
                <h4>{{ activity.title }}</h4>
                <p>{{ activity.description }}</p>
              </div>
              <ion-text color="medium">{{ activity.time }}</ion-text>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    h3 {
      margin: 32px 0 16px;
      color: var(--ion-color-primary);
    }
    .wallet-card {
      text-align: center;
    }
    .balance {
      font-size: 2rem;
      font-weight: bold;
      display: block;
      margin-bottom: 12px;
    }
    .stat-card {
      text-align: center;
    }
    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      display: block;
      margin-bottom: 8px;
    }
    .activity-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--ion-color-light);
    }
    .activity-item:last-child {
      border-bottom: none;
    }
    .activity-details {
      flex: 1;
    }
    .activity-details h4 {
      margin: 0 0 4px 0;
    }
    .activity-details p {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 0.9em;
    }
  `]
})
export class ClinicDashboardComponent {
  walletBalance = 15000;
  activeConsultations = 3;
  recentActivities = [
    { icon: 'checkmark-circle', color: 'success', title: 'Consultation Completed', description: 'Dr. Rajesh Kumar - Patient: Suresh Gupta', time: '10 min ago' },
    { icon: 'time', color: 'warning', title: 'Consultation Pending', description: 'Dr. Priya Sharma - Patient: Anita Desai', time: '25 min ago' },
    { icon: 'wallet', color: 'primary', title: 'Wallet Top-up', description: '₹5,000 added to wallet', time: '2 hours ago' }
  ];

  constructor(private router: Router) {
    addIcons({ wallet, medical, documentText, arrowForward, time, checkmarkCircle });
  }
}

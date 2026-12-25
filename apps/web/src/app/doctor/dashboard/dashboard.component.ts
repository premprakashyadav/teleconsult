import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { videocam, wallet, calendar, person, checkmarkCircle, time } from 'ionicons/icons';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Doctor Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="wallet" size="large" color="success"></ion-icon>
                  <ion-card-title>Earnings This Month</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">₹{{ earnings.toLocaleString() }}</ion-label>
                  <ion-text color="medium">{{ consultationsCompleted }} consultations</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="videocam" size="large" color="primary"></ion-icon>
                  <ion-card-title>Pending Requests</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ pendingRequests }}</ion-label>
                  <ion-text color="medium">Awaiting your response</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Quick Actions</h3>
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/doctor/consultations'])">
                <ion-card-header>
                  <ion-icon name="videocam" size="large" color="primary"></ion-icon>
                  <ion-card-title>Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>View and manage consultation requests</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/doctor/payouts'])">
                <ion-card-header>
                  <ion-icon name="wallet" size="large" color="success"></ion-icon>
                  <ion-card-title>Payouts</ion-ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Manage your payout accounts and withdrawals</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/doctor/profile'])">
                <ion-card-header>
                  <ion-icon name="person" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Profile</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Update your profile and availability</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Availability Status</h3>
        <ion-card>
          <ion-card-content>
            <div class="availability-toggle">
              <ion-label>
                <h3>{{ isAvailable ? 'Available' : 'Unavailable' }}</h3>
                <p>{{ isAvailable ? 'You are accepting new consultations' : 'You are not accepting new consultations' }}</p>
              </ion-label>
              <ion-button [color]="isAvailable ? 'success' : 'danger'" (click)="toggleAvailability()">
                {{ isAvailable ? 'Go Offline' : 'Go Online' }}
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>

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
    .stat-card {
      text-align: center;
    }
    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      display: block;
      margin-bottom: 8px;
    }
    .availability-toggle {
      display: flex;
      justify-content: space-between;
      align-items: center;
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
export class DoctorDashboardComponent {
  earnings = 45000;
  consultationsCompleted = 23;
  pendingRequests = 3;
  isAvailable = true;
  recentActivities = [
    { icon: 'checkmark-circle', color: 'success', title: 'Consultation Completed', description: 'Patient: Suresh Gupta (City Care Clinic)', time: '10 min ago' },
    { icon: 'time', color: 'warning', title: 'New Request', description: 'Patient: Anita Desai (Health Plus Clinic)', time: '25 min ago' },
    { icon: 'wallet', color: 'success', title: 'Payout Processed', description: '₹15,000 transferred to UPI', time: '2 hours ago' }
  ];

  constructor(private router: Router) {
    addIcons({ videocam, wallet, calendar, person, checkmarkCircle, time });
  }

  toggleAvailability() {
    this.isAvailable = !this.isAvailable;
  }
}

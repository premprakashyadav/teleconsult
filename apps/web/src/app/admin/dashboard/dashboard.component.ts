import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText } from '@ionic/angular/standalone';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { people, medkit, business, cash, time, checkmarkCircle } from 'ionicons/icons';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Admin Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <h2>Platform Overview</h2>
        
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="people" size="large" color="primary"></ion-icon>
                  <ion-card-title>Doctors</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ stats.doctors }}</ion-label>
                  <ion-text color="medium">Total registered</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="business" size="large" color="secondary"></ion-icon>
                  <ion-card-title>Clinics</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ stats.clinics }}</ion-label>
                  <ion-text color="medium">Total registered</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="medkit" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ stats.consultations }}</ion-label>
                  <ion-text color="medium">This month</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6" size-lg="3">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="cash" size="large" color="success"></ion-icon>
                  <ion-card-title>Transactions</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">₹{{ stats.transactions.toLocaleString() }}</ion-label>
                  <ion-text color="medium">This month</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Pending Approvals</h3>
        <ion-card>
          <ion-card-content>
            <div class="pending-item">
              <ion-icon name="time" color="warning"></ion-icon>
              <span>{{ stats.pendingDoctors }} pending doctor verifications</span>
            </div>
            <div class="pending-item">
              <ion-icon name="time" color="warning"></ion-icon>
              <span>{{ stats.pendingClinics }} pending clinic approvals</span>
            </div>
          </ion-card-content>
        </ion-card>

        <h3>Quick Actions</h3>
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="navigateTo('approvals')">
                <ion-card-header>
                  <ion-icon name="checkmark-circle" size="large" color="success"></ion-icon>
                  <ion-card-title>Approvals</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Review pending doctor and clinic registrations</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="navigateTo('directory')">
                <ion-card-header>
                  <ion-icon name="people" size="large" color="primary"></ion-icon>
                  <ion-card-title>Directory</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>View and manage registered users</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="navigateTo('connection-timeline')">
                <ion-card-header>
                  <ion-icon name="time" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Connection Timeline</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Track consultation connections and status</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="navigateTo('escrow-ledger')">
                <ion-card-header>
                  <ion-icon name="cash" size="large" color="warning"></ion-icon>
                  <ion-card-title>Escrow Ledger</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>View escrow transactions and settlements</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    h2, h3 {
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
    .pending-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--ion-color-light);
    }
    .pending-item:last-child {
      border-bottom: none;
    }
  `]
})
export class AdminDashboardComponent {
  stats = {
    doctors: 156,
    clinics: 89,
    consultations: 1243,
    transactions: 4567890,
    pendingDoctors: 12,
    pendingClinics: 5
  };

  constructor() {
    addIcons({ people, medkit, business, cash, time, checkmarkCircle });
  }

  navigateTo(route: string) {
    console.log('Navigate to:', route);
  }
}

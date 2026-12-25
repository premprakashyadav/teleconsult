import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { medical, documentText, videocam, calendar, checkmarkCircle } from 'ionicons/icons';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonLabel, IonText, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Patient Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="medical" size="large" color="primary"></ion-icon>
                  <ion-card-title>Total Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ totalConsultations }}</ion-label>
                  <ion-text color="medium">All time</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card class="stat-card">
                <ion-card-header>
                  <ion-icon name="checkmark-circle" size="large" color="success"></ion-icon>
                  <ion-card-title>Upcoming</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="stat-value">{{ upcomingConsultations }}</ion-label>
                  <ion-text color="medium">Scheduled</ion-text>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Quick Actions</h3>
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/patient/consultations'])">
                <ion-card-header>
                  <ion-icon name="medical" size="large" color="primary"></ion-icon>
                  <ion-card-title>My Consultations</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>View your consultation history</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card button (click)="router.navigate(['/patient/records'])">
                <ion-card-header>
                  <ion-icon name="document-text" size="large" color="tertiary"></ion-icon>
                  <ion-card-title>Medical Records</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>Access your medical history</p>
                  <ion-icon name="arrow-forward" slot="end"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3>Recent Consultations</h3>
        <ion-card>
          <ion-card-content>
            <div class="consult-item" *ngFor="let consult of recentConsultations">
              <ion-icon name="checkmark-circle" color="success"></ion-icon>
              <div class="consult-details">
                <h4>{{ consult.doctorName }}</h4>
                <p>{{ consult.clinicName }} - {{ consult.date }}</p>
              </div>
              <ion-badge color="success">{{ consult.status }}</ion-badge>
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
    .consult-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--ion-color-light);
    }
    .consult-item:last-child {
      border-bottom: none;
    }
    .consult-details {
      flex: 1;
    }
    .consult-details h4 {
      margin: 0 0 4px 0;
    }
    .consult-details p {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 0.9em;
    }
  `]
})
export class PatientDashboardComponent {
  totalConsultations = 12;
  upcomingConsultations = 2;
  recentConsultations = [
    { doctorName: 'Dr. Rajesh Kumar', clinicName: 'City Care Clinic', date: '2026-12-23', status: 'Completed' },
    { doctorName: 'Dr. Priya Sharma', clinicName: 'Health Plus Clinic', date: '2026-12-20', status: 'Completed' }
  ];

  constructor(private router: Router) {
    addIcons({ medical, documentText, videocam, calendar, checkmarkCircle });
  }
}

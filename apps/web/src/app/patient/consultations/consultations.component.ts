import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, time, videocam, documentText } from 'ionicons/icons';

@Component({
  selector: 'app-patient-consultations',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>My Consultations</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card *ngFor="let consult of consultations" class="consult-card">
          <ion-card-content>
            <div class="consult-header">
              <div>
                <h3>{{ consult.doctorName }}</h3>
                <p>{{ consult.clinicName }}</p>
              </div>
              <ion-badge [color]="getStatusColor(consult.status)">{{ consult.status }}</ion-badge>
            </div>
            <ion-list>
              <ion-item lines="none">
                <ion-icon name="time" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Date & Time</h3>
                  <p>{{ consult.dateTime }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="document-text" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Type</h3>
                  <p>{{ consult.type }} {{ consult.isFollowup ? '(Follow-up #' + consult.followupNumber + ')' : '' }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div class="consult-actions">
              <ion-button size="small" fill="outline" *ngIf="consult.status === 'COMPLETED'">
                View Records
              </ion-button>
              <ion-button size="small" *ngIf="consult.status === 'SCHEDULED'">
                <ion-icon slot="start" name="videocam"></ion-icon>
                Join Call
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .consult-card {
      margin-bottom: 16px;
    }
    .consult-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }
    .consult-header h3 {
      margin: 0 0 4px 0;
    }
    .consult-header p {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 0.9em;
    }
    .consult-actions {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }
  `]
})
export class PatientConsultationsComponent {
  consultations = [
    {
      id: '1',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'COMPLETED',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      dateTime: '2026-12-23 10:15'
    },
    {
      id: '2',
      doctorName: 'Dr. Priya Sharma',
      clinicName: 'Health Plus Clinic',
      status: 'SCHEDULED',
      type: 'Follow-up',
      isFollowup: true,
      followupNumber: 2,
      dateTime: '2026-12-24 14:00'
    }
  ];

  constructor() {
    addIcons({ checkmarkCircle, time, videocam, documentText });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'SCHEDULED': return 'primary';
      case 'CANCELLED': return 'danger';
      default: return 'medium';
    }
  }
}

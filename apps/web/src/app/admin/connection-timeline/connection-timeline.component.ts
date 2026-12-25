import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonButton, IonDatetime } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { time, checkmarkCircle, closeCircle, arrowForward } from 'ionicons/icons';

@Component({
  selector: 'app-connection-timeline',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonButton, IonDatetime],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Connection Timeline</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-content>
            <ion-datetime presentation="date" [(ngModel)]="selectedDate"></ion-datetime>
          </ion-card-content>
        </ion-card>

        <ion-card *ngFor="let connection of connections" class="connection-card">
          <ion-card-header>
            <div class="card-header">
              <ion-card-title>{{ connection.clinicName }} → {{ connection.doctorName }}</ion-card-title>
              <ion-badge [color]="getStatusColor(connection.status)">{{ connection.status }}</ion-badge>
            </div>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item lines="none">
                <ion-icon name="time" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Initiated</h3>
                  <p>{{ connection.initiatedAt }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="arrow-forward" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Doctor Accepted</h3>
                  <p>{{ connection.acceptedAt || 'Pending' }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="arrow-forward" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Consultation Started</h3>
                  <p>{{ connection.startedAt || 'Pending' }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="arrow-forward" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Completed</h3>
                  <p>{{ connection.completedAt || 'Pending' }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div class="connection-details">
              <p><strong>Patient:</strong> {{ connection.patientName }}</p>
              <p><strong>Consultation Type:</strong> {{ connection.consultationType }}</p>
              <p><strong>Fee:</strong> ₹{{ connection.fee }}</p>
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
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .connection-card {
      margin-bottom: 16px;
    }
    .connection-details {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid var(--ion-color-light);
    }
    .connection-details p {
      margin: 8px 0;
    }
  `]
})
export class ConnectionTimelineComponent {
  selectedDate = new Date().toISOString();
  connections = [
    {
      id: '1',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      patientName: 'Suresh Gupta',
      status: 'COMPLETED',
      consultationType: 'Initial',
      fee: 500,
      initiatedAt: '2026-12-23 09:30',
      acceptedAt: '2026-12-23 09:35',
      startedAt: '2026-12-23 09:40',
      completedAt: '2026-12-23 10:15'
    },
    {
      id: '2',
      clinicName: 'Health Plus Clinic',
      doctorName: 'Dr. Priya Sharma',
      patientName: 'Anita Desai',
      status: 'IN_PROGRESS',
      consultationType: 'Followup',
      fee: 300,
      initiatedAt: '2026-12-23 11:00',
      acceptedAt: '2026-12-23 11:05',
      startedAt: '2026-12-23 11:10',
      completedAt: null
    },
    {
      id: '3',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      patientName: 'Vikram Singh',
      status: 'PENDING',
      consultationType: 'Initial',
      fee: 500,
      initiatedAt: '2026-12-23 12:00',
      acceptedAt: null,
      startedAt: null,
      completedAt: null
    }
  ];

  constructor() {
    addIcons({ time, checkmarkCircle, closeCircle, arrowForward });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'primary';
      case 'PENDING': return 'warning';
      case 'CANCELLED': return 'danger';
      default: return 'medium';
    }
  }
}

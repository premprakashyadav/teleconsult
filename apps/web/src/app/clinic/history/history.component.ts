import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonSearchbar, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, time, closeCircle, documentText } from 'ionicons/icons';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonSearchbar, IonSelect, IonSelectOption],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Consultation History</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-content>
            <ion-searchbar placeholder="Search consultations..."></ion-searchbar>
            <ion-item>
              <ion-label>Filter by Status</ion-label>
              <ion-select [(ngModel)]="statusFilter" placeholder="All Status">
                <ion-select-option value="">All Status</ion-select-option>
                <ion-select-option value="COMPLETED">Completed</ion-select-option>
                <ion-select-option value="IN_PROGRESS">In Progress</ion-select-option>
                <ion-select-option value="CANCELLED">Cancelled</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <ion-card *ngFor="let consult of filteredConsultations" class="consult-card">
          <ion-card-content>
            <div class="consult-header">
              <div>
                <h3>{{ consult.patientName }}</h3>
                <p>{{ consult.consultationId }}</p>
              </div>
              <ion-badge [color]="getStatusColor(consult.status)">{{ consult.status }}</ion-badge>
            </div>
            <ion-list>
              <ion-item lines="none">
                <ion-icon name="medical" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Doctor</h3>
                  <p>{{ consult.doctorName }}</p>
                </ion-label>
              </ion-item>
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
              <ion-item lines="none">
                <ion-icon name="cash" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Fee</h3>
                  <p>₹{{ consult.fee }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div class="consult-actions">
              <ion-button size="small" fill="outline" *ngIf="consult.status === 'COMPLETED'">
                View Records
              </ion-button>
              <ion-button size="small" fill="outline" *ngIf="consult.status === 'IN_PROGRESS'">
                Join Consultation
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
export class HistoryComponent {
  statusFilter = '';
  consultations = [
    {
      id: '1',
      consultationId: 'CONS-001',
      patientName: 'Suresh Gupta',
      doctorName: 'Dr. Rajesh Kumar',
      status: 'COMPLETED',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      dateTime: '2026-12-23 10:15',
      fee: 550
    },
    {
      id: '2',
      consultationId: 'CONS-002',
      patientName: 'Anita Desai',
      doctorName: 'Dr. Priya Sharma',
      status: 'IN_PROGRESS',
      type: 'Follow-up',
      isFollowup: true,
      followupNumber: 2,
      dateTime: '2026-12-23 11:30',
      fee: 385
    },
    {
      id: '3',
      consultationId: 'CONS-003',
      patientName: 'Vikram Singh',
      doctorName: 'Dr. Rajesh Kumar',
      status: 'CANCELLED',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      dateTime: '2026-12-22 15:00',
      fee: 0
    }
  ];

  get filteredConsultations() {
    if (!this.statusFilter) return this.consultations;
    return this.consultations.filter(c => c.status === this.statusFilter);
  }

  constructor() {
    addIcons({ checkmarkCircle, time, closeCircle, documentText });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'primary';
      case 'CANCELLED': return 'danger';
      default: return 'medium';
    }
  }
}

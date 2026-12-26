import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircle, time, videocam, documentText, calendarOutline, arrowForward, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-patient-consultations',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>My Consultations</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>My consultations</h1>
          <p>Track upcoming and past visits with your doctors.</p>
        </div>

        <div *ngIf="consultations.length === 0" class="empty-state">
          <ion-icon name="videocam"></ion-icon>
          <p>No consultations yet. When you book a visit it will appear here.</p>
        </div>

        <ion-card *ngFor="let consult of consultations" class="consult-card">
          <ion-card-content>
            <div class="consult-header">
              <div class="consult-title-wrap">
                <div class="consult-avatar">
                  <ion-icon name="person-outline"></ion-icon>
                </div>
                <div>
                  <h3>{{ consult.doctorName }}</h3>
                  <p>{{ consult.clinicName }}</p>
                </div>
              </div>
              <span class="status-badge" [class.success]="consult.status === 'COMPLETED'" [class.info]="consult.status === 'SCHEDULED'" [class.danger]="consult.status === 'CANCELLED'">
                {{ consult.status === 'COMPLETED' ? 'Completed' : consult.status === 'SCHEDULED' ? 'Scheduled' : 'Cancelled' }}
              </span>
            </div>

            <div class="consult-meta">
              <div class="meta-item">
                <ion-icon name="calendar-outline"></ion-icon>
                <div>
                  <div class="meta-label">Date &amp; time</div>
                  <div class="meta-value">{{ consult.dateTime }}</div>
                </div>
              </div>
              <div class="meta-item">
                <ion-icon name="document-text"></ion-icon>
                <div>
                  <div class="meta-label">Type</div>
                  <div class="meta-value">{{ consult.type }}{{ consult.isFollowup ? ' #' + consult.followupNumber : '' }}</div>
                </div>
              </div>
            </div>

            <div class="consult-actions">
              <ion-button size="small" fill="outline" *ngIf="consult.status === 'COMPLETED'">
                View records
              </ion-button>
              <ion-button size="small" *ngIf="consult.status === 'SCHEDULED'">
                <ion-icon slot="start" name="videocam"></ion-icon>
                Join call
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-header { padding: 24px 0 4px; }
    .page-header h1 { font-size: 1.6rem; margin: 0 0 4px; }
    .page-header p { color: var(--brand-muted); margin: 0; font-size: 0.95rem; }
    .consult-card { margin: 12px 0; }
    .consult-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      flex-wrap: wrap;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--brand-border);
    }
    .consult-title-wrap { display: flex; align-items: center; gap: 12px; }
    .consult-avatar {
      width: 44px; height: 44px; min-width: 44px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(13, 148, 136, 0.12);
      color: var(--ion-color-primary);
      font-size: 22px;
    }
    .consult-header h3 { margin: 0 0 2px; font-size: 1.05rem; }
    .consult-header p { margin: 0; color: var(--brand-muted); font-size: 0.85rem; }
    .consult-meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
      padding: 14px 0;
    }
    .meta-item { display: flex; align-items: center; gap: 10px; }
    .meta-item ion-icon { font-size: 20px; color: var(--ion-color-primary); }
    .meta-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--brand-muted); }
    .meta-value { font-size: 0.92rem; font-weight: 600; color: var(--brand-ink); }
    .consult-actions { display: flex; gap: 8px; flex-wrap: wrap; padding-top: 4px; }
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
    addIcons({ checkmarkCircle, time, videocam, documentText, calendarOutline, personOutline, arrowForward });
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

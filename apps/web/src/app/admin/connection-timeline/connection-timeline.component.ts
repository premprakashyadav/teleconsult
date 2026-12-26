import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCardContent, IonIcon } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { checkmarkCircle, videocam, cash, time, business, medical } from 'ionicons/icons';

@Component({
  selector: 'app-connection-timeline',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCardContent, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Connection Timeline</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Connection Timeline</h1>
          <p>Track the full lifecycle of consultations across the platform.</p>
        </div>

        <div class="panel timeline-card">
          <ion-card-content>
            <div *ngFor="let event of timeline; let last = last" class="timeline-item">
              <div class="timeline-marker" [ngClass]="getStatusColor(event.status)">
                <div class="timeline-dot"></div>
                <div class="timeline-line" *ngIf="!last"></div>
              </div>
              <div class="timeline-body">
                <div class="timeline-header">
                  <div class="timeline-title-wrap">
                    <span class="timeline-icon">
                      <ion-icon [name]="getEventIcon(event.event)"></ion-icon>
                    </span>
                    <span class="timeline-title">{{ event.event }}</span>
                  </div>
                  <span class="status-badge" [ngClass]="getStatusColor(event.status)">{{ event.status }}</span>
                </div>
                <div class="timeline-meta">
                  <span>{{ event.doctorName }} ↔ {{ event.clinicName }}</span>
                  <span>{{ event.timestamp }}</span>
                </div>
                <p class="timeline-desc">{{ event.description }}</p>
              </div>
            </div>
          </ion-card-content>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-container {
      padding-bottom: 32px;
    }
    .panel {
      background: var(--brand-surface);
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
      overflow: hidden;
    }
    .timeline-card ion-card-content {
      padding: 24px 20px;
    }
    .timeline-item {
      display: flex;
      gap: 16px;
    }
    .timeline-marker {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .timeline-dot {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 4px;
      border: 3px solid var(--brand-surface);
      box-shadow: 0 0 0 2px currentColor;
    }
    .timeline-marker.success .timeline-dot { background: var(--ion-color-success); color: var(--ion-color-success); }
    .timeline-marker.primary .timeline-dot { background: var(--ion-color-secondary); color: var(--ion-color-secondary); }
    .timeline-marker.warning .timeline-dot { background: var(--ion-color-warning); color: var(--ion-color-warning); }
    .timeline-marker.danger .timeline-dot { background: var(--ion-color-danger); color: var(--ion-color-danger); }
    .timeline-marker.medium .timeline-dot { background: var(--brand-muted); color: var(--brand-muted); }
    .timeline-line {
      width: 2px;
      flex: 1;
      background: var(--brand-border);
      margin: 6px 0;
    }
    .timeline-body {
      flex: 1;
      min-width: 0;
      padding-bottom: 28px;
    }
    .timeline-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 6px;
    }
    .timeline-title-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      color: var(--brand-ink);
    }
    .timeline-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--brand-surface-alt);
      color: var(--ion-color-primary);
      font-size: 16px;
    }
    .timeline-meta {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
      font-size: 0.85rem;
      color: var(--brand-muted);
      margin-bottom: 6px;
    }
    .timeline-desc {
      margin: 0;
      font-size: 0.9rem;
      color: var(--brand-muted);
      line-height: 1.5;
    }
    .status-badge.success { background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success); }
    .status-badge.primary { background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary); }
    .status-badge.warning { background: rgba(217, 119, 6, 0.12); color: var(--ion-color-warning); }
    .status-badge.danger { background: rgba(220, 38, 38, 0.12); color: var(--ion-color-danger); }
    .status-badge.medium { background: var(--brand-surface-alt); color: var(--brand-muted); }
  `]
})
export class ConnectionTimelineComponent {
  timeline = [
    {
      id: '1',
      event: 'Consultation Requested',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'COMPLETED',
      timestamp: '2026-12-23 09:00',
      description: 'Clinic dispatched consultation request to doctor'
    },
    {
      id: '2',
      event: 'Doctor Accepted',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'COMPLETED',
      timestamp: '2026-12-23 09:02',
      description: 'Doctor accepted the consultation request'
    },
    {
      id: '3',
      event: 'Video Call Started',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'COMPLETED',
      timestamp: '2026-12-23 09:05',
      description: 'Video consultation session initiated via LiveKit'
    },
    {
      id: '4',
      event: 'Consultation Completed',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'COMPLETED',
      timestamp: '2026-12-23 09:15',
      description: 'Consultation completed successfully'
    },
    {
      id: '5',
      event: 'Payment Processed',
      doctorName: 'Dr. Rajesh Kumar',
      clinicName: 'City Care Clinic',
      status: 'PENDING',
      timestamp: '2026-12-23 09:16',
      description: 'Payment transfer initiated to doctor account'
    }
  ];

  constructor() {
    addIcons({ checkmarkCircle, videocam, cash, time, business, medical });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'primary';
      case 'PENDING': return 'warning';
      case 'FAILED': return 'danger';
      default: return 'medium';
    }
  }

  getEventIcon(event: string): string {
    switch (event) {
      case 'Consultation Requested': return 'time';
      case 'Doctor Accepted': return 'checkmark-circle';
      case 'Video Call Started': return 'videocam';
      case 'Consultation Completed': return 'medical';
      case 'Payment Processed': return 'cash';
      default: return 'time';
    }
  }
}

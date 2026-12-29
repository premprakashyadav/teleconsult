import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonButton, IonIcon, IonToast } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { videocam, checkmarkCircle, close, time, documentText, cash } from 'ionicons/icons';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonButton, IonIcon, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Consultations</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Consultations</h1>
          <p>Review incoming requests and join active video consultations.</p>
        </div>

        <ion-segment [(ngModel)]="selectedSegment" class="segment-wrap">
          <ion-segment-button value="pending">
            <ion-label>Pending ({{ pendingConsultations.length }})</ion-label>
          </ion-segment-button>
          <ion-segment-button value="active">
            <ion-label>Active ({{ activeConsultations.length }})</ion-label>
          </ion-segment-button>
          <ion-segment-button value="completed">
            <ion-label>Completed</ion-label>
          </ion-segment-button>
        </ion-segment>

        <div [ngSwitch]="selectedSegment">
          <div *ngSwitchCase="'pending'">
            <ion-card *ngFor="let consult of pendingConsultations" class="consult-card">
              <ion-card-content>
                <div class="consult-header">
                  <div class="consult-patient">
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <span class="status-badge warning">Pending</span>
                </div>
                <div class="detail-row">
                  <div class="item-icon" style="background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary)">
                    <ion-icon name="time"></ion-icon>
                  </div>
                  <div class="item-body">
                    <div class="item-title">Type</div>
                    <div class="item-subtitle">{{ consult.type }} {{ consult.isFollowup ? '(Follow-up #' + consult.followupNumber + ')' : '' }}</div>
                  </div>
                </div>
                <div class="detail-row">
                  <div class="item-icon" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary)">
                    <ion-icon name="document-text"></ion-icon>
                  </div>
                  <div class="item-body">
                    <div class="item-title">Symptoms</div>
                    <div class="item-subtitle">{{ consult.symptoms }}</div>
                  </div>
                </div>
                <div class="detail-row">
                  <div class="item-icon" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success)">
                    <ion-icon name="cash"></ion-icon>
                  </div>
                  <div class="item-body">
                    <div class="item-title">Fee</div>
                    <div class="item-subtitle">₹{{ consult.fee }}</div>
                  </div>
                </div>
                <div class="consult-actions">
                  <ion-button color="success" (click)="acceptConsultation(consult.id)">
                    <ion-icon slot="start" name="checkmark-circle"></ion-icon>
                    Accept
                  </ion-button>
                  <ion-button color="danger" fill="outline" (click)="rejectConsultation(consult.id)">
                    <ion-icon slot="start" name="close"></ion-icon>
                    Decline
                  </ion-button>
                </div>
              </ion-card-content>
            </ion-card>
            <div class="empty-state" *ngIf="pendingConsultations.length === 0">
              <ion-icon name="time"></ion-icon>
              <p>No pending consultation requests.</p>
            </div>
          </div>

          <div *ngSwitchCase="'active'">
            <ion-card *ngFor="let consult of activeConsultations" class="consult-card">
              <ion-card-content>
                <div class="consult-header">
                  <div class="consult-patient">
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <span class="status-badge info">In Progress</span>
                </div>
                <div class="consult-actions">
                  <ion-button color="primary" expand="block" (click)="joinConsultation(consult.id)">
                    <ion-icon slot="start" name="videocam"></ion-icon>
                    Join Video Call
                  </ion-button>
                </div>
              </ion-card-content>
            </ion-card>
            <div class="empty-state" *ngIf="activeConsultations.length === 0">
              <ion-icon name="videocam"></ion-icon>
              <p>No active consultations right now.</p>
            </div>
          </div>

          <div *ngSwitchCase="'completed'">
            <ion-card *ngFor="let consult of completedConsultations" class="consult-card">
              <ion-card-content>
                <div class="consult-header">
                  <div class="consult-patient">
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <span class="status-badge success">Completed</span>
                </div>
                <div class="detail-row">
                  <div class="item-icon" style="background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary)">
                    <ion-icon name="time"></ion-icon>
                  </div>
                  <div class="item-body">
                    <div class="item-title">Completed At</div>
                    <div class="item-subtitle">{{ consult.completedAt }}</div>
                  </div>
                </div>
                <div class="detail-row">
                  <div class="item-icon" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success)">
                    <ion-icon name="cash"></ion-icon>
                  </div>
                  <div class="item-body">
                    <div class="item-title">Earned</div>
                    <div class="item-subtitle">₹{{ consult.earned }}</div>
                  </div>
                </div>
              </ion-card-content>
            </ion-card>
            <div class="empty-state" *ngIf="completedConsultations.length === 0">
              <ion-icon name="checkmark-circle"></ion-icon>
              <p>No completed consultations yet.</p>
            </div>
          </div>
        </div>
      </div>
      <ion-toast [isOpen]="showToast" [message]="toastMessage" duration="2500" (didDismiss)="showToast = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .segment-wrap {
      margin: 8px 0 20px;
      max-width: 480px;
    }
    .consult-card {
      margin-bottom: 16px;
    }
    .consult-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }
    .consult-patient h3 {
      margin: 0 0 4px 0;
    }
    .consult-patient p {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.9rem;
    }
    .detail-row {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 10px 0;
      border-bottom: 1px solid var(--brand-border);
    }
    .detail-row:last-of-type {
      border-bottom: none;
    }
    .detail-row .item-body {
      flex: 1;
      min-width: 0;
    }
    .consult-actions {
      display: flex;
      gap: 12px;
      margin-top: 16px;
    }
    .consult-actions ion-button {
      flex: 1;
    }
    @media (max-width: 480px) {
      .consult-actions {
        flex-direction: column;
      }
      .consult-actions ion-button {
        flex: none;
      }
    }
  `]
})
export class ConsultationsComponent {
  selectedSegment = 'pending';
  showToast = false;
  toastMessage = '';
  pendingConsultations = [
    {
      id: '1',
      patientName: 'Anita Desai',
      clinicName: 'Health Plus Clinic',
      type: 'Follow-up',
      isFollowup: true,
      followupNumber: 2,
      symptoms: 'Continued fever and weakness',
      fee: 350
    },
    {
      id: '2',
      patientName: 'Vikram Singh',
      clinicName: 'City Care Clinic',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      symptoms: 'Severe headache and dizziness',
      fee: 500
    }
  ];
  activeConsultations = [
    {
      id: '3',
      patientName: 'Suresh Gupta',
      clinicName: 'City Care Clinic'
    }
  ];
  completedConsultations = [
    {
      id: '4',
      patientName: 'Ramesh Patel',
      clinicName: 'Health Plus Clinic',
      completedAt: '2026-12-23 10:15',
      earned: 550
    }
  ];

  constructor() {
    addIcons({ videocam, checkmarkCircle, close, time, documentText, cash });
  }

  acceptConsultation(id: string): void {
    const consultation = this.pendingConsultations.find(item => item.id === id);
    if (!consultation) {
      return;
    }

    this.pendingConsultations = this.pendingConsultations.filter(item => item.id !== id);
    this.activeConsultations = [
      ...this.activeConsultations,
      {
        id: consultation.id,
        patientName: consultation.patientName,
        clinicName: consultation.clinicName
      }
    ];
    this.selectedSegment = 'active';
  }

  rejectConsultation(id: string): void {
    this.pendingConsultations = this.pendingConsultations.filter(item => item.id !== id);
  }

  joinConsultation(id: string): void {
    const consultation = this.activeConsultations.find(item => item.id === id);
    if (!consultation) {
      return;
    }

    this.toastMessage = 'Video call integration is not configured yet.';
    this.showToast = true;
  }
}

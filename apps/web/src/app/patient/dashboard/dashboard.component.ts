import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { medical, documentText, videocam, calendar, checkmarkCircle, arrowForward, personOutline, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Patient Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Welcome back</h1>
          <p>Your health journey at a glance.</p>
        </div>

        <div class="stat-card-row">
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary);">
              <ion-icon name="medical"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ totalConsultations }}</div>
              <div class="stat-label">Total consultations</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success);">
              <ion-icon name="checkmark-circle"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ upcomingConsultations }}</div>
              <div class="stat-label">Upcoming visits</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary);">
              <ion-icon name="calendar"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ upcomingConsultations }}</div>
              <div class="stat-label">Next appointment</div>
            </div>
          </div>
        </div>

        <h2 class="section-heading">Quick actions</h2>
        <div class="action-grid">
          <ion-card button (click)="router.navigate(['/patient/consultations'])">
            <ion-card-content class="action-card">
              <div class="stat-icon-wrap" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary);">
                <ion-icon name="videocam"></ion-icon>
              </div>
              <div>
                <div class="action-title">Book a consult</div>
                <div class="action-sub">See a doctor online</div>
              </div>
              <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
            </ion-card-content>
          </ion-card>
          <ion-card button (click)="router.navigate(['/patient/consultations'])">
            <ion-card-content class="action-card">
              <div class="stat-icon-wrap" style="background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary);">
                <ion-icon name="medical"></ion-icon>
              </div>
              <div>
                <div class="action-title">My consultations</div>
                <div class="action-sub">View history & status</div>
              </div>
              <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
            </ion-card-content>
          </ion-card>
          <ion-card button (click)="router.navigate(['/patient/records'])">
            <ion-card-content class="action-card">
              <div class="stat-icon-wrap" style="background: rgba(124, 58, 237, 0.12); color: var(--ion-color-tertiary);">
                <ion-icon name="document-text"></ion-icon>
              </div>
              <div>
                <div class="action-title">Medical records</div>
                <div class="action-sub">Reports & prescriptions</div>
              </div>
              <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
            </ion-card-content>
          </ion-card>
          <ion-card button>
            <ion-card-content class="action-card">
              <div class="stat-icon-wrap" style="background: rgba(217, 119, 6, 0.12); color: var(--ion-color-warning);">
                <ion-icon name="person-outline"></ion-icon>
              </div>
              <div>
                <div class="action-title">My profile</div>
                <div class="action-sub">Personal details</div>
              </div>
              <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
            </ion-card-content>
          </ion-card>
        </div>

        <h2 class="section-heading">Recent activity</h2>
        <ion-card>
          <ion-card-content>
            <div *ngIf="recentConsultations.length === 0" class="empty-state">
              <ion-icon name="medical"></ion-icon>
              <p>No consultations yet. Book your first visit to get started.</p>
            </div>
            <div class="list-item-card" *ngFor="let consult of recentConsultations">
              <div class="item-icon">
                <ion-icon name="checkmark-circle"></ion-icon>
              </div>
              <div class="item-body">
                <div class="item-title">{{ consult.doctorName }}</div>
                <div class="item-subtitle">{{ consult.clinicName }} · {{ consult.date }}</div>
              </div>
              <span class="status-badge" [class.success]="consult.status === 'Completed'" [class.info]="consult.status !== 'Completed'">
                {{ consult.status }}
              </span>
            </div>
            <div class="card-footer">
              <ion-button fill="clear" size="small" (click)="router.navigate(['/patient/consultations'])">
                View all consultations
                <ion-icon slot="end" name="arrow-forward"></ion-icon>
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-header { padding: 24px 0 4px; }
    .page-header h1 { font-size: 1.7rem; margin: 0 0 4px; }
    .page-header p { color: var(--brand-muted); margin: 0; }
    .section-heading { font-size: 1.15rem; margin: 28px 0 12px; }
    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 12px;
      margin-bottom: 8px;
    }
    .action-grid ion-card { margin: 0; cursor: pointer; transition: transform 0.15s ease, box-shadow 0.15s ease; }
    .action-grid ion-card:hover { transform: translateY(-2px); box-shadow: var(--brand-shadow); }
    .action-card { display: flex; align-items: center; gap: 14px; }
    .action-card .stat-icon-wrap {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
    }
    .action-card .action-title { font-weight: 600; color: var(--brand-ink); }
    .action-card .action-sub { font-size: 0.82rem; color: var(--brand-muted); }
    .action-arrow { margin-left: auto; color: var(--brand-muted); font-size: 18px; }
    .card-footer { display: flex; justify-content: center; padding-top: 8px; }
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
    addIcons({ medical, documentText, videocam, calendar, checkmarkCircle, arrowForward, personOutline, timeOutline });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { documentText, download, eye, shieldCheckmarkOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Medical Records</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Medical records</h1>
          <p>Your consultations, diagnoses and reports in one place.</p>
        </div>

        <ion-card class="notice-card">
          <ion-card-content class="notice-content">
            <ion-icon name="shield-checkmark-outline"></ion-icon>
            <p>
              Your medical records are stored securely in compliance with DPDP regulations.
              Records are retained as per statutory requirements.
            </p>
          </ion-card-content>
        </ion-card>

        <div *ngIf="records.length === 0" class="empty-state">
          <ion-icon name="document-text"></ion-icon>
          <p>No records yet. Records from your consultations will appear here.</p>
        </div>

        <ion-card *ngFor="let record of records" class="record-card">
          <ion-card-content>
            <div class="record-header">
              <div class="record-title-wrap">
                <div class="record-icon">
                  <ion-icon name="document-text"></ion-icon>
                </div>
                <div>
                  <h3>{{ record.title }}</h3>
                  <p>{{ record.doctorName }} · {{ record.date }}</p>
                </div>
              </div>
              <span class="status-badge info">{{ record.type }}</span>
            </div>

            <div class="record-body">
              <div class="record-field">
                <div class="record-field-label">Consultation type</div>
                <div class="record-field-value">{{ record.type }}</div>
              </div>
              <div class="record-field">
                <div class="record-field-label">Diagnosis</div>
                <div class="record-field-value">{{ record.diagnosis }}</div>
              </div>
            </div>

            <div class="record-actions">
              <ion-button size="small" fill="outline">
                <ion-icon slot="start" name="eye"></ion-icon>
                View
              </ion-button>
              <ion-button size="small" fill="outline">
                <ion-icon slot="start" name="download"></ion-icon>
                Download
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
    .notice-card { margin-bottom: 16px; }
    .notice-content {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 4px;
    }
    .notice-content ion-icon { font-size: 26px; color: var(--ion-color-primary); flex-shrink: 0; }
    .notice-content p { margin: 0; font-size: 0.88rem; color: var(--brand-muted); line-height: 1.5; }
    .record-card { margin: 12px 0; }
    .record-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      flex-wrap: wrap;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--brand-border);
    }
    .record-title-wrap { display: flex; align-items: center; gap: 12px; }
    .record-icon {
      width: 44px; height: 44px; min-width: 44px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(2, 132, 199, 0.12);
      color: var(--ion-color-secondary);
      font-size: 22px;
    }
    .record-header h3 { margin: 0 0 2px; font-size: 1.05rem; }
    .record-header p { margin: 0; color: var(--brand-muted); font-size: 0.85rem; }
    .record-body {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
      padding: 14px 0;
    }
    .record-field-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--brand-muted);
      margin-bottom: 4px;
    }
    .record-field-value { font-size: 0.92rem; font-weight: 600; color: var(--brand-ink); }
    .record-actions { display: flex; gap: 8px; flex-wrap: wrap; padding-top: 4px; }
  `]
})
export class RecordsComponent {
  records = [
    {
      id: '1',
      title: 'General Consultation',
      doctorName: 'Dr. Rajesh Kumar',
      date: '2026-12-23',
      type: 'Initial',
      diagnosis: 'Viral fever with mild dehydration'
    },
    {
      id: '2',
      title: 'Follow-up Consultation',
      doctorName: 'Dr. Priya Sharma',
      date: '2026-12-20',
      type: 'Follow-up #1',
      diagnosis: 'Recovering well, continue medication'
    }
  ];

  constructor() {
    addIcons({ documentText, download, eye, shieldCheckmarkOutline, personOutline });
  }
}

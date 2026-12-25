import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { documentText, download, eye } from 'ionicons/icons';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonIcon, IonButton],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Medical Records</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Your Medical Records</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p class="notice">
              Your medical records are stored securely in compliance with DPDP regulations. 
              Records are retained as per statutory requirements.
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card *ngFor="let record of records" class="record-card">
          <ion-card-content>
            <div class="record-header">
              <div>
                <h3>{{ record.title }}</h3>
                <p>{{ record.doctorName }} - {{ record.date }}</p>
              </div>
            </div>
            <ion-list>
              <ion-item lines="none">
                <ion-icon name="document-text" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Consultation Type</h3>
                  <p>{{ record.type }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="document-text" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Diagnosis</h3>
                  <p>{{ record.diagnosis }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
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
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .notice {
      background: var(--ion-color-light);
      padding: 12px;
      border-radius: 8px;
      font-size: 0.9em;
    }
    .record-card {
      margin-bottom: 16px;
    }
    .record-header h3 {
      margin: 0 0 4px 0;
    }
    .record-header p {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 0.9em;
    }
    .record-actions {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }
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
    addIcons({ documentText, download, eye });
  }
}

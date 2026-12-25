import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonBadge, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { videocam, checkmarkCircle, close, time, documentText } from 'ionicons/icons';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonBadge, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Consultations</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-segment [(ngModel)]="selectedSegment">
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
                  <div>
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <ion-badge color="warning">Pending</ion-badge>
                </div>
                <ion-list>
                  <ion-item lines="none">
                    <ion-icon name="time" slot="start" color="medium"></ion-icon>
                    <ion-label>
                      <h3>Type</h3>
                      <p>{{ consult.type }} {{ consult.isFollowup ? '(Follow-up #' + consult.followupNumber + ')' : '' }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item lines="none">
                    <ion-icon name="document-text" slot="start" color="medium"></ion-icon>
                    <ion-label>
                      <h3>Symptoms</h3>
                      <p>{{ consult.symptoms }}</p>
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
          </div>

          <div *ngSwitchCase="'active'">
            <ion-card *ngFor="let consult of activeConsultations" class="consult-card">
              <ion-card-content>
                <div class="consult-header">
                  <div>
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <ion-badge color="primary">In Progress</ion-badge>
                </div>
                <div class="consult-actions">
                  <ion-button color="primary" (click)="joinConsultation(consult.id)">
                    <ion-icon slot="start" name="videocam"></ion-icon>
                    Join Video Call
                  </ion-button>
                </div>
              </ion-card-content>
            </ion-card>
          </div>

          <div *ngSwitchCase="'completed'">
            <ion-card *ngFor="let consult of completedConsultations" class="consult-card">
              <ion-card-content>
                <div class="consult-header">
                  <div>
                    <h3>{{ consult.patientName }}</h3>
                    <p>{{ consult.clinicName }}</p>
                  </div>
                  <ion-badge color="success">Completed</ion-badge>
                </div>
                <ion-list>
                  <ion-item lines="none">
                    <ion-icon name="time" slot="start" color="medium"></ion-icon>
                    <ion-label>
                      <h3>Completed At</h3>
                      <p>{{ consult.completedAt }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item lines="none">
                    <ion-icon name="cash" slot="start" color="medium"></ion-icon>
                    <ion-label>
                      <h3>Earned</h3>
                      <p>₹{{ consult.earned }}</p>
                    </ion-label>
                  </ion-item>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    ion-segment {
      margin: 20px 0;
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
      gap: 12px;
      margin-top: 16px;
    }
    .consult-actions ion-button {
      flex: 1;
    }
  `]
})
export class ConsultationsComponent {
  selectedSegment = 'pending';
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
    addIcons({ videocam, checkmarkCircle, close, time, documentText });
  }

  acceptConsultation(id: string) {
    console.log('Accept consultation:', id);
  }

  rejectConsultation(id: string) {
    console.log('Reject consultation:', id);
  }

  joinConsultation(id: string) {
    console.log('Join consultation:', id);
  }
}

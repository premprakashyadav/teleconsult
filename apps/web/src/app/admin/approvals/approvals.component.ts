import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonItem, IonList, IonButton, IonIcon, IonChip, IonSearchbar, IonBadge } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmark, close, medical, business } from 'ionicons/icons';

@Component({
  selector: 'app-approvals',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonLabel, IonItem, IonList, IonButton, IonIcon, IonChip, IonSearchbar, IonBadge],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Approvals</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-searchbar placeholder="Search applications..."></ion-searchbar>

        <ion-segment [(ngModel)]="selectedSegment">
          <ion-segment-button value="doctors">
            <ion-label>Doctors ({{ pendingDoctors.length }})</ion-label>
          </ion-segment-button>
          <ion-segment-button value="clinics">
            <ion-label>Clinics ({{ pendingClinics.length }})</ion-label>
          </ion-segment-button>
        </ion-segment>

        <div [ngSwitch]="selectedSegment">
          <div *ngSwitchCase="'doctors'">
            <ion-card *ngFor="let doctor of pendingDoctors" class="approval-card">
              <ion-card-header>
                <div class="card-header">
                  <ion-icon name="medical" size="large" color="primary"></ion-icon>
                  <div>
                    <ion-card-title>{{ doctor.name }}</ion-card-title>
                    <ion-label>MBBS Registration: {{ doctor.registrationNumber }}</ion-label>
                  </div>
                </div>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <ion-item>
                    <ion-label>
                      <h3>Year of Registration</h3>
                      <p>{{ doctor.yearOfRegistration }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>State Medical Council</h3>
                      <p>{{ doctor.stateCouncil }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>Email</h3>
                      <p>{{ doctor.email }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>Phone</h3>
                      <p>{{ doctor.phone }}</p>
                    </ion-label>
                  </ion-item>
                </ion-list>
                <div class="approval-actions">
                  <ion-button color="success" (click)="approveDoctor(doctor.id)">
                    <ion-icon slot="icon-only" name="checkmark"></ion-icon>
                    Approve
                  </ion-button>
                  <ion-button color="danger" (click)="rejectDoctor(doctor.id)">
                    <ion-icon slot="icon-only" name="close"></ion-icon>
                    Reject
                  </ion-button>
                </div>
              </ion-card-content>
            </ion-card>
          </div>

          <div *ngSwitchCase="'clinics'">
            <ion-card *ngFor="let clinic of pendingClinics" class="approval-card">
              <ion-card-header>
                <div class="card-header">
                  <ion-icon name="business" size="large" color="secondary"></ion-icon>
                  <div>
                    <ion-card-title>{{ clinic.name }}</ion-card-title>
                    <ion-label>{{ clinic.address }}</ion-label>
                  </div>
                </div>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <ion-item>
                    <ion-label>
                      <h3>Contact Person</h3>
                      <p>{{ clinic.contactPerson }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>Email</h3>
                      <p>{{ clinic.email }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>Phone</h3>
                      <p>{{ clinic.phone }}</p>
                    </ion-label>
                  </ion-item>
                  <ion-item>
                    <ion-label>
                      <h3>Registration Documents</h3>
                      <p>{{ clinic.documentsCount }} files uploaded</p>
                    </ion-label>
                  </ion-item>
                </ion-list>
                <div class="approval-actions">
                  <ion-button color="success" (click)="approveClinic(clinic.id)">
                    <ion-icon slot="icon-only" name="checkmark"></ion-icon>
                    Approve
                  </ion-button>
                  <ion-button color="danger" (click)="rejectClinic(clinic.id)">
                    <ion-icon slot="icon-only" name="close"></ion-icon>
                    Reject
                  </ion-button>
                </div>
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
    .approval-card {
      margin-bottom: 16px;
    }
    .card-header {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .approval-actions {
      display: flex;
      gap: 12px;
      margin-top: 16px;
    }
    .approval-actions ion-button {
      flex: 1;
    }
  `]
})
export class ApprovalsComponent {
  selectedSegment = 'doctors';
  pendingDoctors = [
    { id: '1', name: 'Dr. Rajesh Kumar', registrationNumber: 'SMC-12345', yearOfRegistration: '2018', stateCouncil: 'Maharashtra Medical Council', email: 'rajesh.kumar@email.com', phone: '+91 98765 43210' },
    { id: '2', name: 'Dr. Priya Sharma', registrationNumber: 'DMC-67890', yearOfRegistration: '2019', stateCouncil: 'Delhi Medical Council', email: 'priya.sharma@email.com', phone: '+91 87654 32109' }
  ];
  pendingClinics = [
    { id: '1', name: 'City Care Clinic', address: '123 Main Street, Mumbai', contactPerson: 'Amit Patel', email: 'citycare@email.com', phone: '+91 76543 21098', documentsCount: 3 }
  ];

  constructor() {
    addIcons({ checkmark, close, medical, business });
  }

  approveDoctor(id: string) {
    console.log('Approve doctor:', id);
  }

  rejectDoctor(id: string) {
    console.log('Reject doctor:', id);
  }

  approveClinic(id: string) {
    console.log('Approve clinic:', id);
  }

  rejectClinic(id: string) {
    console.log('Reject clinic:', id);
  }
}

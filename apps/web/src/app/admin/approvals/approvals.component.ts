import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonButton, IonIcon, IonToast } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { checkmark, close, medical, business } from 'ionicons/icons';

@Component({
  selector: 'app-approvals',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonButton, IonIcon, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Approvals</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Pending Approvals</h1>
          <p>Review and verify new doctor and clinic registrations.</p>
        </div>

        <div class="panel filter-panel">
          <ion-searchbar placeholder="Search applications..." [(ngModel)]="searchQuery" showCancelButton="focus"></ion-searchbar>
          <ion-segment [(ngModel)]="selectedSegment" class="segment-block">
            <ion-segment-button value="doctors">
              <ion-label>Doctors ({{ pendingDoctors.length }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="clinics">
              <ion-label>Clinics ({{ pendingClinics.length }})</ion-label>
            </ion-segment-button>
          </ion-segment>
        </div>

        <div [ngSwitch]="selectedSegment">
          <div *ngSwitchCase="'doctors'">
            <div *ngFor="let doctor of filteredDoctors" class="panel approval-card">
              <div class="approval-card-header">
                <div class="applicant">
                  <div class="item-icon tint-primary">
                    <ion-icon name="medical"></ion-icon>
                  </div>
                  <div>
                    <div class="applicant-name">{{ doctor.name }}</div>
                    <div class="applicant-sub">MBBS Reg: {{ doctor.registrationNumber }}</div>
                  </div>
                </div>
                <span class="status-badge warning">Pending Review</span>
              </div>
              <div class="detail-grid">
                <div class="detail-item">
                  <span class="detail-label">Year of Registration</span>
                  <span class="detail-value">{{ doctor.yearOfRegistration }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">State Medical Council</span>
                  <span class="detail-value">{{ doctor.stateCouncil }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Email</span>
                  <span class="detail-value">{{ doctor.email }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Phone</span>
                  <span class="detail-value">{{ doctor.phone }}</span>
                </div>
              </div>
              <div class="approval-actions">
                <ion-button color="success" (click)="approveDoctor(doctor.id)">
                  <ion-icon slot="start" name="checkmark"></ion-icon>
                  Approve
                </ion-button>
                <ion-button color="danger" fill="outline" (click)="rejectDoctor(doctor.id)">
                  <ion-icon slot="start" name="close"></ion-icon>
                  Reject
                </ion-button>
              </div>
            </div>
            <div class="empty-state" *ngIf="filteredDoctors.length === 0">
              <ion-icon name="medical"></ion-icon>
              <p>No doctor applications match your search.</p>
            </div>
          </div>

          <div *ngSwitchCase="'clinics'">
            <div *ngFor="let clinic of filteredClinics" class="panel approval-card">
              <div class="approval-card-header">
                <div class="applicant">
                  <div class="item-icon tint-secondary">
                    <ion-icon name="business"></ion-icon>
                  </div>
                  <div>
                    <div class="applicant-name">{{ clinic.name }}</div>
                    <div class="applicant-sub">{{ clinic.address }}</div>
                  </div>
                </div>
                <span class="status-badge warning">Pending Review</span>
              </div>
              <div class="detail-grid">
                <div class="detail-item">
                  <span class="detail-label">Contact Person</span>
                  <span class="detail-value">{{ clinic.contactPerson }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Email</span>
                  <span class="detail-value">{{ clinic.email }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Phone</span>
                  <span class="detail-value">{{ clinic.phone }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Registration Documents</span>
                  <span class="detail-value">{{ clinic.documentsCount }} files uploaded</span>
                </div>
              </div>
              <div class="approval-actions">
                <ion-button color="success" (click)="approveClinic(clinic.id)">
                  <ion-icon slot="start" name="checkmark"></ion-icon>
                  Approve
                </ion-button>
                <ion-button color="danger" fill="outline" (click)="rejectClinic(clinic.id)">
                  <ion-icon slot="start" name="close"></ion-icon>
                  Reject
                </ion-button>
              </div>
            </div>
            <div class="empty-state" *ngIf="filteredClinics.length === 0">
              <ion-icon name="business"></ion-icon>
              <p>No clinic applications match your search.</p>
            </div>
          </div>
        </div>
        <ion-toast [isOpen]="showToast" [message]="toastMessage" duration="2500" color="success" (didDismiss)="showToast = false"></ion-toast>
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
      margin-bottom: 20px;
      overflow: hidden;
    }
    .filter-panel {
      padding: 12px 16px;
    }
    ion-searchbar {
      padding: 0;
      --box-shadow: none;
    }
    .segment-block {
      display: block;
      padding: 0 4px 8px;
    }
    .approval-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--brand-border);
      flex-wrap: wrap;
    }
    .applicant {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }
    .applicant-name {
      font-weight: 600;
      color: var(--brand-ink);
    }
    .applicant-sub {
      font-size: 0.85rem;
      color: var(--brand-muted);
    }
    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0;
    }
    .detail-item {
      padding: 12px 20px;
      border-bottom: 1px solid var(--brand-border);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .detail-item:nth-child(odd) {
      border-right: 1px solid var(--brand-border);
    }
    .detail-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--brand-muted);
      font-weight: 600;
    }
    .detail-value {
      font-size: 0.92rem;
      color: var(--brand-ink);
    }
    .approval-actions {
      display: flex;
      gap: 12px;
      padding: 16px 20px;
      justify-content: flex-end;
    }
    .item-icon {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }
    .tint-primary { background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary); }
    .tint-secondary { background: rgba(124, 58, 237, 0.12); color: var(--ion-color-tertiary); }
    @media (max-width: 560px) {
      .approval-actions ion-button {
        flex: 1;
      }
    }
  `]
})
export class ApprovalsComponent {
  selectedSegment = 'doctors';
  searchQuery = '';
  showToast = false;
  toastMessage = '';
  pendingDoctors = [
    { id: '1', name: 'Dr. Rajesh Kumar', registrationNumber: 'SMC-12345', yearOfRegistration: '2018', stateCouncil: 'Maharashtra Medical Council', email: 'rajesh.kumar@email.com', phone: '+91 98765 43210' },
    { id: '2', name: 'Dr. Priya Sharma', registrationNumber: 'DMC-67890', yearOfRegistration: '2019', stateCouncil: 'Delhi Medical Council', email: 'priya.sharma@email.com', phone: '+91 87654 32109' }
  ];
  pendingClinics = [
    { id: '1', name: 'City Care Clinic', address: '123 Main Street, Mumbai', contactPerson: 'Amit Patel', email: 'citycare@email.com', phone: '+91 76543 21098', documentsCount: 3 }
  ];

  get filteredDoctors() {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      return this.pendingDoctors;
    }

    return this.pendingDoctors.filter(doctor =>
      [doctor.name, doctor.email, doctor.registrationNumber, doctor.stateCouncil]
        .some(value => value.toLowerCase().includes(query))
    );
  }

  get filteredClinics() {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      return this.pendingClinics;
    }

    return this.pendingClinics.filter(clinic =>
      [clinic.name, clinic.address, clinic.contactPerson, clinic.email]
        .some(value => value.toLowerCase().includes(query))
    );
  }

  constructor() {
    addIcons({ checkmark, close, medical, business });
  }

  approveDoctor(id: string): void {
    this.pendingDoctors = this.pendingDoctors.filter(doctor => doctor.id !== id);
    this.toastMessage = 'Doctor approved';
    this.showToast = true;
  }

  rejectDoctor(id: string): void {
    this.pendingDoctors = this.pendingDoctors.filter(doctor => doctor.id !== id);
    this.toastMessage = 'Doctor application rejected';
    this.showToast = true;
  }

  approveClinic(id: string): void {
    this.pendingClinics = this.pendingClinics.filter(clinic => clinic.id !== id);
    this.toastMessage = 'Clinic approved';
    this.showToast = true;
  }

  rejectClinic(id: string): void {
    this.pendingClinics = this.pendingClinics.filter(clinic => clinic.id !== id);
    this.toastMessage = 'Clinic application rejected';
    this.showToast = true;
  }
}

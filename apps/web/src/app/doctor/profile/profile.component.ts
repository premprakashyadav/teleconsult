import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonIcon, IonToast } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { ribbon, checkmarkCircle, cash } from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonIcon, IonToast],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Profile</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Doctor Profile</h1>
          <p>Manage your professional details, credentials, and consultation fees.</p>
        </div>

        <ion-card>
          <ion-card-content>
            <div class="verification-row">
              <div class="verification-icon">
                <ion-icon name="ribbon"></ion-icon>
              </div>
              <div class="verification-body">
                <div class="verification-title">
                  MBBS Verification
                  <span class="status-badge success">Verified</span>
                </div>
                <div class="verification-details">
                  <span><strong>Registration Number:</strong> SMC-12345</span>
                  <span><strong>Year of Registration:</strong> 2018</span>
                  <span><strong>State Medical Council:</strong> Maharashtra Medical Council</span>
                </div>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Profile Information</h2>
        <ion-card>
          <ion-card-content>
            <form [formGroup]="profileForm" (ngSubmit)="saveProfile()">
              <ion-item>
                <ion-label position="floating">Full Name</ion-label>
                <ion-input type="text" formControlName="name"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" [disabled]="true"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Phone Number</ion-label>
                <ion-input type="tel" formControlName="phone"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Specialization</ion-label>
                <ion-input type="text" formControlName="specialization"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Qualifications</ion-label>
                <ion-textarea rows="3" formControlName="qualifications"></ion-textarea>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Experience (years)</ion-label>
                <ion-input type="number" formControlName="experience"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Clinic/Hospital Address</ion-label>
                <ion-textarea rows="2" formControlName="address"></ion-textarea>
              </ion-item>

              <ion-button type="submit" expand="block">
                Save Changes
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Consultation Fees</h2>
        <ion-card>
          <ion-card-content>
            <form [formGroup]="feesForm" (ngSubmit)="saveFees()">
              <ion-item>
                <ion-label position="floating">Initial Consultation Fee (₹)</ion-label>
                <ion-input type="number" formControlName="initialFee"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Follow-up Consultation Fee (₹)</ion-label>
                <ion-input type="number" formControlName="followupFee"></ion-input>
              </ion-item>

              <ion-button type="submit" expand="block" color="secondary">
                <ion-icon slot="start" name="cash"></ion-icon>
                Update Fees
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>
      </div>
      <ion-toast [isOpen]="showToast" [message]="toastMessage" duration="2500" color="success" (didDismiss)="showToast = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .section-heading {
      font-size: 1.1rem;
      margin: 28px 0 12px;
    }
    .verification-row {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }
    .verification-icon {
      width: 48px;
      height: 48px;
      min-width: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      background: rgba(13, 148, 136, 0.12);
      color: var(--ion-color-primary);
    }
    .verification-body {
      flex: 1;
      min-width: 0;
    }
    .verification-title {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      font-weight: 600;
      color: var(--brand-ink);
      margin-bottom: 8px;
    }
    .verification-details {
      display: flex;
      flex-direction: column;
      gap: 4px;
      color: var(--brand-muted);
      font-size: 0.9rem;
    }
    ion-item {
      margin-bottom: 8px;
    }
  `]
})
export class ProfileComponent {
  profileForm: FormGroup;
  feesForm: FormGroup;
  showToast = false;
  toastMessage = '';

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      name: ['Dr. Rajesh Kumar', Validators.required],
      email: ['rajesh.kumar@email.com', Validators.required],
      phone: ['+91 98765 43210', Validators.required],
      specialization: ['General Physician', Validators.required],
      qualifications: ['MBBS, MD (General Medicine)', Validators.required],
      experience: [8, Validators.required],
      address: ['123 Medical Center, Mumbai', Validators.required]
    });

    this.feesForm = this.fb.group({
      initialFee: [500, Validators.required],
      followupFee: [300, Validators.required]
    });

    addIcons({ ribbon, checkmarkCircle, cash });
  }

  saveProfile(): void {
    if (!this.profileForm.valid) {
      return;
    }

    this.toastMessage = 'Profile saved';
    this.showToast = true;
  }

  saveFees(): void {
    if (!this.feesForm.valid) {
      return;
    }

    this.toastMessage = 'Consultation fees updated';
    this.showToast = true;
  }
}

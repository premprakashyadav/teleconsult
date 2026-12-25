import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonBadge } from '@ionic/angular/standalone';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonBadge],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Doctor Profile</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>MBBS Verification Status</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="verification-status">
              <ion-badge color="success">Verified</ion-badge>
              <p><strong>Registration Number:</strong> SMC-12345</p>
              <p><strong>Year of Registration:</strong> 2018</p>
              <p><strong>State Medical Council:</strong> Maharashtra Medical Council</p>
            </div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Profile Information</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="profileForm" (ngSubmit)="saveProfile()">
              <ion-item>
                <ion-label position="floating">Full Name</ion-label>
                <ion-input type="text" formControlName="name"></ion-input>
              </ion-item>

              <ion-item>
                <ion-label position="floating">Email</ion-label>
                <ion-input type="email" formControlName="email" disabled></ion-input>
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

        <ion-card>
          <ion-card-header>
            <ion-card-title>Consultation Fees</ion-card-title>
          </ion-card-header>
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

              <ion-button type="submit" expand="block">
                Update Fees
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    .verification-status {
      text-align: center;
      padding: 16px;
    }
    .verification-status ion-badge {
      font-size: 1.2em;
      margin-bottom: 16px;
    }
    .verification-status p {
      margin: 8px 0;
    }
    ion-item {
      margin-bottom: 8px;
    }
  `]
})
export class ProfileComponent {
  profileForm: FormGroup;
  feesForm: FormGroup;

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
  }

  saveProfile() {
    console.log('Save profile:', this.profileForm.value);
  }

  saveFees() {
    console.log('Save fees:', this.feesForm.value);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonCheckbox, IonAlert, IonToast } from '@ionic/angular/standalone';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-account-deletion',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonCheckbox, IonAlert, IonToast, ReactiveFormsModule],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Account Deletion</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card color="warning">
          <ion-card-header>
            <ion-card-title>Important Notice</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>This action cannot be undone.</strong></p>
            <p>Before proceeding, please note:</p>
            <ul>
              <li>Your account will be permanently deleted</li>
              <li>Medical records will be retained in accordance with statutory requirements</li>
              <li>Any pending consultations or payments will be affected</li>
              <li>You will lose access to all platform features</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Request Account Deletion</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="deletionForm" (ngSubmit)="submitDeletion()">
              <ion-item>
                <ion-label position="floating">Email Address</ion-label>
                <ion-input type="email" formControlName="email"></ion-input>
              </ion-item>
              
              <ion-item>
                <ion-label position="floating">Password</ion-label>
                <ion-input type="password" formControlName="password"></ion-input>
              </ion-item>

              <ion-item lines="none">
                <ion-checkbox formControlName="confirmUnderstand"></ion-checkbox>
                <ion-label class="ion-margin-start">
                  I understand that this action cannot be undone
                </ion-label>
              </ion-item>

              <ion-item lines="none">
                <ion-checkbox formControlName="confirmRecords"></ion-checkbox>
                <ion-label class="ion-margin-start">
                  I understand that medical records will be retained as per legal requirements
                </ion-label>
              </ion-item>

              <ion-item lines="none">
                <ion-checkbox formControlName="confirmPending"></ion-checkbox>
                <ion-label class="ion-margin-start">
                  I understand that pending consultations/payments will be affected
                </ion-label>
              </ion-item>

              <ion-button 
                type="submit" 
                [disabled]="deletionForm.invalid" 
                expand="block" 
                color="danger"
                (click)="showConfirmAlert = true">
                Delete My Account
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Medical Record Retention</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>In accordance with Indian medical regulations and the DPDP Act:</p>
            <ul>
              <li><strong>Consultation Records:</strong> Retained for 3 years from date of consultation</li>
              <li><strong>Surgical Cases:</strong> Retained for 5 years from date of procedure</li>
              <li><strong> Serious/Complex Cases:</strong> Retained for 7 years or as legally required</li>
              <li><strong>Financial Records:</strong> Retained for 7 years per tax regulations</li>
            </ul>
            <p>These records are stored securely and are only accessible for:</p>
            <ul>
              <li>Medical audit purposes</li>
              <li>Legal compliance requirements</li>
              <li>Patient follow-up care (within retention period)</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Data Export Option</ion-card-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Before deleting your account, you may request a complete export of your personal data.</p>
            <ion-button (click)="requestExport()" expand="block" fill="outline">
              Request Data Export
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-alert 
        [isOpen]="showConfirmAlert"
        header="Confirm Account Deletion"
        message="Are you absolutely sure you want to delete your account? This action cannot be undone."
        [buttons]="[
          { text: 'Cancel', role: 'cancel' },
          { text: 'Delete Account', role: 'destructive', handler: () => confirmDeletion() }
        ]"
        (didDismiss)="showConfirmAlert = false">
      </ion-alert>

      <ion-toast [isOpen]="showSuccessToast" message="Account deletion request submitted. You will receive a confirmation email." duration="5000" (didDismiss)="showSuccessToast = false"></ion-toast>
      <ion-toast [isOpen]="showExportToast" message="Data export request submitted. You will receive your data within 7 business days." duration="5000" (didDismiss)="showExportToast = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    form {
      margin-top: 20px;
    }
    ion-item {
      margin-bottom: 16px;
    }
    ul {
      padding-left: 20px;
    }
    li {
      margin-bottom: 8px;
    }
  `]
})
export class AccountDeletionComponent {
  deletionForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
    confirmUnderstand: new FormControl(false, [Validators.requiredTrue]),
    confirmRecords: new FormControl(false, [Validators.requiredTrue]),
    confirmPending: new FormControl(false, [Validators.requiredTrue])
  });
  showConfirmAlert = false;
  showSuccessToast = false;
  showExportToast = false;

  submitDeletion() {
    this.showConfirmAlert = true;
  }

  confirmDeletion() {
    console.log('Account deletion requested for:', this.deletionForm.value.email);
    this.showSuccessToast = true;
    this.deletionForm.reset();
  }

  requestExport() {
    console.log('Data export requested');
    this.showExportToast = true;
  }
}

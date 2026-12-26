import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent, IonItem, IonLabel, IonInput, IonButton, IonCheckbox, IonAlert, IonToast, IonIcon } from '@ionic/angular';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { addIcons } from 'ionicons';
import { arrowForward, mail, alertCircle, downloadOutline, documentText } from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-account-deletion',
  standalone: true,
  imports: [
    CommonModule, IonContent, IonItem, IonLabel, IonInput, IonButton,
    IonCheckbox, IonAlert, IonToast, IonIcon, ReactiveFormsModule, RouterLink,
    MarketingHeaderComponent, MarketingFooterComponent
  ],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">Account Management</span>
          <h1>Account Deletion</h1>
          <p>Request permanent deletion of your Teleconsult Hub account and understand how your data is handled.</p>
        </div>
      </section>

      <section class="section">
        <div class="page-container deletion-grid">
          <!-- Left column -->
          <div class="deletion-main">
            <!-- Important notice -->
            <div class="notice-card">
              <div class="notice-header">
                <span class="notice-icon"><ion-icon name="alert-circle"></ion-icon></span>
                <h2 class="notice-title">Important Notice</h2>
              </div>
              <p class="notice-strong">This action cannot be undone.</p>
              <p class="notice-text">Before proceeding, please note:</p>
              <ul class="notice-list">
                <li>Your account will be permanently deleted</li>
                <li>Medical records will be retained in accordance with statutory requirements</li>
                <li>Any pending consultations or payments will be affected</li>
                <li>You will lose access to all platform features</li>
              </ul>
            </div>

            <!-- Deletion form -->
            <div class="form-card">
              <h2 class="card-title">Request Account Deletion</h2>
              <form [formGroup]="deletionForm" (ngSubmit)="submitDeletion()">
                <ion-item>
                  <ion-label position="floating">Email Address</ion-label>
                  <ion-input type="email" formControlName="email"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Password</ion-label>
                  <ion-input type="password" formControlName="password"></ion-input>
                </ion-item>
                <ion-item lines="none" class="checkbox-item">
                  <ion-checkbox formControlName="confirmUnderstand"></ion-checkbox>
                  <ion-label class="ion-margin-start">
                    I understand that this action cannot be undone
                  </ion-label>
                </ion-item>
                <ion-item lines="none" class="checkbox-item">
                  <ion-checkbox formControlName="confirmRecords"></ion-checkbox>
                  <ion-label class="ion-margin-start">
                    I understand that medical records will be retained as per legal requirements
                  </ion-label>
                </ion-item>
                <ion-item lines="none" class="checkbox-item">
                  <ion-checkbox formControlName="confirmPending"></ion-checkbox>
                  <ion-label class="ion-margin-start">
                    I understand that pending consultations/payments will be affected
                  </ion-label>
                </ion-item>
                <ion-button
                  type="submit"
                  [disabled]="deletionForm.invalid"
                  expand="block"
                  color="danger">
                  Delete My Account
                </ion-button>
              </form>
            </div>

            <!-- Data export -->
            <div class="form-card">
              <div class="export-head">
                <span class="export-icon"><ion-icon name="download-outline"></ion-icon></span>
                <div>
                  <h2 class="card-title">Data Export Option</h2>
                  <p class="card-sub">Before deleting your account, you may request a complete export of your personal data.</p>
                </div>
              </div>
              <ion-button (click)="requestExport()" expand="block" fill="outline">
                Request Data Export
              </ion-button>
            </div>
          </div>

          <!-- Right column -->
          <div class="deletion-side">
            <div class="side-card">
              <div class="side-icon"><ion-icon name="document-text"></ion-icon></div>
              <h3 class="side-title">Medical Record Retention</h3>
              <p class="side-text">In accordance with Indian medical regulations and the DPDP Act:</p>
              <ul class="retention-list">
                <li><strong>Consultation Records:</strong> Retained for 3 years from date of consultation</li>
                <li><strong>Surgical Cases:</strong> Retained for 5 years from date of procedure</li>
                <li><strong>Serious/Complex Cases:</strong> Retained for 7 years or as legally required</li>
                <li><strong>Financial Records:</strong> Retained for 7 years per tax regulations</li>
              </ul>
              <p class="side-text">These records are stored securely and are only accessible for:</p>
              <ul class="retention-list">
                <li>Medical audit purposes</li>
                <li>Legal compliance requirements</li>
                <li>Patient follow-up care (within retention period)</li>
              </ul>
            </div>

            <div class="side-card help-card">
              <div class="side-icon"><ion-icon name="mail"></ion-icon></div>
              <h3 class="side-title">Changed your mind or need help?</h3>
              <p class="side-text">Our team can assist with account recovery or answer questions before you proceed.</p>
              <a routerLink="/contact" class="side-link">
                Contact Support <ion-icon name="arrow-forward"></ion-icon>
              </a>
            </div>
          </div>
        </div>
      </section>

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

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .deletion-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 32px;
      align-items: start;
    }
    @media (max-width: 900px) {
      .deletion-grid { grid-template-columns: 1fr; }
    }
    .deletion-main,
    .form-card,
    .side-card {
      padding: 28px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
      margin-bottom: 24px;
    }
    @media (prefers-color-scheme: dark) {
      .form-card, .side-card { background: var(--ion-color-dark); }
    }
    .notice-card {
      padding: 28px;
      margin-bottom: 24px;
      background: rgba(217, 119, 6, 0.08);
      border: 1px solid rgba(217, 119, 6, 0.35);
      border-radius: var(--brand-radius);
    }
    .notice-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }
    .notice-icon {
      width: 40px;
      height: 40px;
      min-width: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(217, 119, 6, 0.15);
      color: var(--ion-color-warning);
      font-size: 22px;
    }
    .notice-title {
      font-size: 1.15rem;
      margin: 0;
    }
    .notice-strong {
      font-weight: 700;
      color: var(--brand-ink);
      margin: 0 0 8px;
    }
    .notice-text {
      color: var(--brand-muted);
      margin: 0 0 12px;
      font-size: 0.95rem;
    }
    .notice-list,
    .retention-list {
      padding-left: 20px;
      margin: 0 0 12px;
    }
    .notice-list li,
    .retention-list li {
      color: var(--brand-muted);
      font-size: 0.92rem;
      margin-bottom: 8px;
    }
    .card-title {
      font-size: 1.15rem;
      margin: 0 0 16px;
    }
    .card-sub {
      color: var(--brand-muted);
      margin: 0;
      font-size: 0.92rem;
      line-height: 1.6;
    }
    form {
      margin-top: 4px;
    }
    ion-item {
      --background: transparent;
      --border-color: var(--brand-border);
      margin-bottom: 8px;
      border-radius: 10px;
    }
    .checkbox-item {
      --padding-start: 4px;
      align-items: flex-start;
    }
    .export-head {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 16px;
    }
    .export-icon {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
      font-size: 22px;
    }
    .side-card {
      margin-bottom: 0;
    }
    .deletion-side .side-card + .side-card {
      margin-top: 24px;
    }
    .side-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
      font-size: 24px;
      margin-bottom: 16px;
    }
    .side-title {
      font-size: 1.05rem;
      margin: 0 0 10px;
    }
    .side-text {
      color: var(--brand-muted);
      font-size: 0.92rem;
      line-height: 1.6;
      margin: 0 0 12px;
    }
    .help-card .side-icon {
      background: rgba(2, 132, 199, 0.1);
      color: var(--ion-color-secondary);
    }
    .side-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--ion-color-primary);
      font-weight: 700;
      font-size: 0.92rem;
      text-decoration: none;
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

  constructor() {
    addIcons({ arrowForward, mail, alertCircle, downloadOutline, documentText });
  }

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

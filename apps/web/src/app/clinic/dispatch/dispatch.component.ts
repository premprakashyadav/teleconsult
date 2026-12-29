import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonItem, IonLabel, IonInput, IonTextarea, IonSelect, IonSelectOption, IonIcon, IonGrid, IonRow, IonCol, IonChip, IonRadioGroup, IonRadio, IonCheckbox } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { documentText, medical, checkmarkCircle, send, camera, arrowBack, arrowForward, close, star, cash } from 'ionicons/icons';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  availability: string;
  consultationFee: number;
  followupFee: number;
}

export interface PatientData {
  name: string;
  age: number;
  gender: string;
  phone: string;
  symptoms: string;
  medicalHistory: string;
  attachments: string[];
}

@Component({
  selector: 'app-dispatch',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonItem, IonLabel, IonInput, IonTextarea, IonSelect, IonSelectOption, IonIcon, IonGrid, IonRow, IonCol, IonChip, IonRadioGroup, IonRadio, IonCheckbox],
  template: `
    <ion-header collapse="condense">
      <ion-toolbar>
        <ion-title>New Consultation Dispatch</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content [fullscreen]="true">
      <div class="page-container dispatch-container">
        <div class="page-header">
          <h1>Dispatch Consultation</h1>
          <p>Complete the steps below to send a consultation request to a doctor.</p>
        </div>

        <div class="wizard-steps">
          <button type="button" class="wizard-step" *ngFor="let label of wizardLabels; let i = index"
                  [class.active]="currentStep === i + 1" [class.completed]="isStepCompleted(i + 1)"
                  [disabled]="!canGoToStep(i + 1)" (click)="goToStep(i + 1)">
            <span class="wizard-dot">
              <ion-icon *ngIf="isStepCompleted(i + 1)" name="checkmark-circle"></ion-icon>
              <span *ngIf="!isStepCompleted(i + 1)">{{ i + 1 }}</span>
            </span>
            <span class="wizard-label">{{ label }}</span>
          </button>
        </div>

        <div class="dispatch-wizard">
          <!-- Step 1: Intake -->
          <div *ngIf="currentStep === 1" class="wizard-panel">
            <ion-card class="step-card">
              <ion-card-header>
                <ion-card-title>
                  <span class="step-title-icon"><ion-icon name="document-text"></ion-icon></span>
                  Patient Information
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <div class="ai-extract-banner">
                  <ion-icon name="document-text"></ion-icon>
                  <span>AI will extract patient data from uploaded documents</span>
                </div>

                <form [formGroup]="intakeForm">
                  <ion-item>
                    <ion-label position="floating">Patient Name</ion-label>
                    <ion-input type="text" formControlName="patientName"></ion-input>
                  </ion-item>

                  <ion-grid>
                    <ion-row>
                      <ion-col size="12" size-md="6">
                        <ion-item>
                          <ion-label position="floating">Age</ion-label>
                          <ion-input type="number" formControlName="age"></ion-input>
                        </ion-item>
                      </ion-col>
                      <ion-col size="12" size-md="6">
                        <ion-item>
                          <ion-label position="floating">Gender</ion-label>
                          <ion-select formControlName="gender">
                            <ion-select-option value="male">Male</ion-select-option>
                            <ion-select-option value="female">Female</ion-select-option>
                            <ion-select-option value="other">Other</ion-select-option>
                          </ion-select>
                        </ion-item>
                      </ion-col>
                    </ion-row>
                  </ion-grid>

                  <ion-item>
                    <ion-label position="floating">Phone Number</ion-label>
                    <ion-input type="tel" formControlName="phone"></ion-input>
                  </ion-item>

                  <ion-item>
                    <ion-label position="floating">Symptoms / Chief Complaint</ion-label>
                    <ion-textarea rows="3" formControlName="symptoms"></ion-textarea>
                  </ion-item>

                  <ion-item>
                    <ion-label position="floating">Medical History</ion-label>
                    <ion-textarea rows="3" formControlName="medicalHistory"></ion-textarea>
                  </ion-item>

                  <div class="episode-section">
                    <ion-item lines="none">
                      <ion-checkbox formControlName="isFollowup"></ion-checkbox>
                      <ion-label class="ion-margin-start">
                        This is a follow-up consultation
                      </ion-label>
                    </ion-item>

                    <ion-item *ngIf="intakeForm.get('isFollowup')?.value">
                      <ion-label position="floating">Follow-up Number</ion-label>
                      <ion-input type="number" formControlName="followupNumber" readonly></ion-input>
                    </ion-item>

                    <ion-item *ngIf="intakeForm.get('isFollowup')?.value">
                      <ion-label position="floating">Previous Consultation ID</ion-label>
                      <ion-input type="text" formControlName="previousConsultationId"></ion-input>
                    </ion-item>
                  </div>

                  <div class="attachments-section">
                    <h4>Attachments</h4>
                    <ion-button fill="outline" (click)="uploadAttachment()">
                      <ion-icon slot="start" name="camera"></ion-icon>
                      Upload Documents/Reports
                    </ion-button>
                    <div class="attachment-list">
                      <ion-chip *ngFor="let file of attachments" (click)="removeAttachment(file)">
                        <ion-label>{{ file }}</ion-label>
                        <ion-icon name="close"></ion-icon>
                      </ion-chip>
                    </div>
                  </div>
                </form>
              </ion-card-content>
            </ion-card>

            <div class="step-actions">
              <ion-button expand="block" (click)="nextStep()" [disabled]="!canGoToStep(2)">
                Next: Select Doctor
                <ion-icon slot="end" name="arrow-forward"></ion-icon>
              </ion-button>
            </div>
          </div>

          <!-- Step 2: Select Doctor -->
          <div *ngIf="currentStep === 2" class="wizard-panel">
            <ion-card class="step-card">
              <ion-card-header>
                <ion-card-title>
                  <span class="step-title-icon"><ion-icon name="medical"></ion-icon></span>
                  Available Doctors
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-radio-group [(ngModel)]="selectedDoctorId">
                  <ion-card *ngFor="let doctor of availableDoctors" class="doctor-card" [class.selected]="selectedDoctorId === doctor.id" button (click)="selectedDoctorId = doctor.id">
                    <ion-card-content>
                      <ion-item lines="none">
                        <ion-radio [value]="doctor.id" slot="start"></ion-radio>
                        <ion-label>
                          <h2>{{ doctor.name }}</h2>
                          <p>{{ doctor.specialization }}</p>
                        </ion-label>
                        <span class="availability-badge">{{ doctor.availability }}</span>
                      </ion-item>
                      <div class="doctor-details">
                        <div class="detail-item">
                          <ion-icon name="star"></ion-icon>
                          <span>{{ doctor.rating }}/5</span>
                        </div>
                        <div class="detail-item">
                          <ion-icon name="cash"></ion-icon>
                          <span>Initial: ₹{{ doctor.consultationFee }} | Follow-up: ₹{{ doctor.followupFee }}</span>
                        </div>
                      </div>
                    </ion-card-content>
                  </ion-card>
                </ion-radio-group>
              </ion-card-content>
            </ion-card>

            <div class="step-actions">
              <ion-button fill="outline" (click)="prevStep()">
                <ion-icon slot="start" name="arrow-back"></ion-icon>
                Back
              </ion-button>
              <ion-button expand="block" (click)="nextStep()" [disabled]="!canGoToStep(3)">
                Next: Preview
                <ion-icon slot="end" name="arrow-forward"></ion-icon>
              </ion-button>
            </div>
          </div>

          <!-- Step 3: Preview -->
          <div *ngIf="currentStep === 3" class="wizard-panel">
            <ion-card class="step-card">
              <ion-card-header>
                <ion-card-title>
                  <span class="step-title-icon"><ion-icon name="checkmark-circle"></ion-icon></span>
                  Consultation Summary
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <div class="preview-section">
                  <h4>Patient Information</h4>
                  <p><strong>Name:</strong> {{ intakeForm.value.patientName }}</p>
                  <p><strong>Age:</strong> {{ intakeForm.value.age }} | <strong>Gender:</strong> {{ intakeForm.value.gender }}</p>
                  <p><strong>Phone:</strong> {{ intakeForm.value.phone }}</p>
                  <p><strong>Symptoms:</strong> {{ intakeForm.value.symptoms }}</p>
                  <p><strong>Medical History:</strong> {{ intakeForm.value.medicalHistory }}</p>
                  <p *ngIf="intakeForm.value.isFollowup">
                    <strong>Follow-up #{{ intakeForm.value.followupNumber }}</strong> (Previous: {{ intakeForm.value.previousConsultationId }})
                  </p>
                </div>

                <div class="preview-section">
                  <h4>Selected Doctor</h4>
                  <p><strong>Name:</strong> {{ selectedDoctor?.name }}</p>
                  <p><strong>Specialization:</strong> {{ selectedDoctor?.specialization }}</p>
                </div>

                <div class="preview-section fee-section">
                  <h4>Fee Preview</h4>
                  <div class="fee-breakdown">
                    <div class="fee-row">
                      <span>Consultation Type:</span>
                      <span>{{ intakeForm.value.isFollowup ? 'Follow-up' : 'Initial' }}</span>
                    </div>
                    <div class="fee-row">
                      <span>Doctor Fee:</span>
                      <span>₹{{ consultationFee }}</span>
                    </div>
                    <div class="fee-row">
                      <span>Platform Fee:</span>
                      <span>₹{{ platformFee }}</span>
                    </div>
                    <div class="fee-row total">
                      <span>Total:</span>
                      <span>₹{{ totalFee }}</span>
                    </div>
                  </div>
                </div>

                <div class="preview-section">
                  <h4>Attachments ({{ attachments.length }})</h4>
                  <div class="attachment-list">
                    <ion-chip *ngFor="let file of attachments">{{ file }}</ion-chip>
                  </div>
                </div>
              </ion-card-content>
            </ion-card>

            <div class="step-actions">
              <ion-button fill="outline" (click)="prevStep()">
                <ion-icon slot="start" name="arrow-back"></ion-icon>
                Back
              </ion-button>
              <ion-button expand="block" (click)="confirmAndSend()" [disabled]="isSending">
                <ion-icon slot="start" name="send"></ion-icon>
                {{ isSending ? 'Sending...' : 'Confirm & Send' }}
              </ion-button>
            </div>
          </div>

          <!-- Step 4: Sent -->
          <div *ngIf="currentStep === 4" class="wizard-panel">
            <ion-card class="success-card">
              <ion-card-content>
                <div class="success-icon-wrap">
                  <ion-icon name="checkmark-circle"></ion-icon>
                </div>
                <h2>Consultation Dispatched!</h2>
                <p>Your consultation request has been sent to {{ selectedDoctor?.name }}.</p>
                <div class="dispatch-details">
                  <p><strong>Consultation ID:</strong> {{ consultationId }}</p>
                  <p><strong>Status:</strong> <span class="status-badge warning">Pending Doctor Acceptance</span></p>
                  <p><strong>Estimated Response Time:</strong> Within 15 minutes</p>
                </div>
                <ion-button (click)="startNewDispatch()">
                  Start New Dispatch
                </ion-button>
              </ion-card-content>
            </ion-card>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .dispatch-container {
      max-width: 860px;
      padding-bottom: 40px;
    }
    .dispatch-wizard {
      background: transparent;
    }
    .wizard-steps {
      display: flex;
      gap: 8px;
      margin: 8px 0 24px;
      overflow-x: auto;
      padding-bottom: 4px;
    }
    .wizard-step {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 999px;
      border: 1px solid var(--brand-border);
      background: var(--brand-surface);
      color: var(--brand-muted);
      font: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
    }
    .wizard-step.active {
      border-color: var(--ion-color-primary);
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
    }
    .wizard-step.completed {
      border-color: rgba(22, 163, 74, 0.4);
      color: var(--ion-color-success);
    }
    .wizard-dot {
      width: 26px;
      height: 26px;
      min-width: 26px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.78rem;
      font-weight: 700;
      background: var(--brand-surface-alt);
      color: var(--brand-muted);
    }
    .wizard-step.active .wizard-dot {
      background: var(--ion-color-primary);
      color: #ffffff;
    }
    .wizard-step.completed .wizard-dot {
      background: var(--ion-color-success);
      color: #ffffff;
    }
    .wizard-dot ion-icon {
      font-size: 18px;
    }
    .wizard-panel {
      animation: wizard-fade 0.25s ease;
    }
    @keyframes wizard-fade {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .step-card {
      margin: 0 0 16px;
    }
    .step-title-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: rgba(13, 148, 136, 0.12);
      color: var(--ion-color-primary);
      margin-right: 10px;
      vertical-align: middle;
    }
    .ai-extract-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      background: rgba(13, 148, 136, 0.08);
      border: 1px solid rgba(13, 148, 136, 0.2);
      border-radius: var(--brand-radius);
      margin-bottom: 16px;
      color: var(--ion-color-primary);
      font-size: 0.9rem;
    }
    .episode-section {
      margin: 16px 0;
      padding: 12px 16px;
      background: var(--brand-surface);
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
    }
    .attachments-section {
      margin-top: 20px;
    }
    .attachments-section h4 {
      margin: 0 0 10px;
    }
    .attachment-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    .doctor-card {
      margin-bottom: 12px;
      cursor: pointer;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .doctor-card:hover {
      box-shadow: var(--brand-shadow);
    }
    .doctor-card.selected {
      border: 2px solid var(--ion-color-primary);
      box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.12);
    }
    .doctor-details {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-top: 10px;
      padding-left: 32px;
    }
    .detail-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.88rem;
      color: var(--brand-muted);
    }
    .detail-item ion-icon {
      color: var(--ion-color-warning);
      font-size: 16px;
    }
    .detail-item ion-icon[name="cash"] {
      color: var(--ion-color-primary);
    }
    .availability-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      background: rgba(22, 163, 74, 0.12);
      color: var(--ion-color-success);
      white-space: nowrap;
    }
    .step-actions {
      display: flex;
      gap: 12px;
      margin-top: 8px;
    }
    .preview-section {
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--brand-border);
    }
    .preview-section:last-child {
      border-bottom: none;
    }
    .preview-section h4 {
      margin: 0 0 10px;
      font-size: 0.95rem;
      color: var(--brand-ink);
    }
    .preview-section p {
      margin: 8px 0;
      color: var(--brand-muted);
    }
    .preview-section strong {
      color: var(--brand-ink);
    }
    .fee-section {
      background: var(--brand-surface);
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      padding: 16px;
    }
    .fee-breakdown {
      margin-top: 8px;
    }
    .fee-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      color: var(--brand-muted);
    }
    .fee-row.total {
      font-weight: 700;
      font-size: 1.05rem;
      color: var(--brand-ink);
      border-top: 1px solid var(--brand-border);
      margin-top: 8px;
      padding-top: 12px;
    }
    .success-card {
      text-align: center;
      padding: 32px 20px;
    }
    .success-icon-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: rgba(22, 163, 74, 0.12);
      margin-bottom: 16px;
    }
    .success-icon-wrap ion-icon {
      font-size: 48px;
      color: var(--ion-color-success);
    }
    .success-card h2 {
      color: var(--ion-color-success);
      margin-bottom: 8px;
    }
    .success-card p {
      color: var(--brand-muted);
    }
    .dispatch-details {
      margin: 24px 0;
      text-align: left;
      background: var(--brand-surface);
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      padding: 16px;
    }
    .dispatch-details p {
      margin: 12px 0;
      color: var(--brand-muted);
    }
    .dispatch-details strong {
      color: var(--brand-ink);
    }
  `]
})
export class DispatchComponent {
  currentStep = 1;
  wizardLabels = ['Patient Intake', 'Select Doctor', 'Preview & Confirm', 'Sent'];
  selectedDoctorId = '';
  isSending = false;
  consultationId = '';
  attachments: string[] = [];
  private assignedFollowupNumber = 0;

  intakeForm: FormGroup;
  availableDoctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      specialization: 'General Physician',
      rating: 4.8,
      availability: 'Available Now',
      consultationFee: 500,
      followupFee: 300
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      specialization: 'General Physician',
      rating: 4.9,
      availability: 'Available in 5 min',
      consultationFee: 600,
      followupFee: 350
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      specialization: 'Internal Medicine',
      rating: 4.7,
      availability: 'Available in 10 min',
      consultationFee: 700,
      followupFee: 400
    }
  ];

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.intakeForm = this.fb.group({
      patientName: ['', [Validators.required, Validators.minLength(2)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(120)]],
      gender: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      symptoms: ['', [Validators.required, Validators.minLength(10)]],
      medicalHistory: [''],
      isFollowup: [false],
      followupNumber: [{ value: '', disabled: true }],
      previousConsultationId: ['']
    });

    this.intakeForm.get('isFollowup')?.valueChanges.subscribe(isFollowup => {
      if (isFollowup) {
        this.intakeForm.patchValue({ followupNumber: this.nextFollowupNumber() });
      } else {
        this.intakeForm.patchValue({ followupNumber: '', previousConsultationId: '' });
      }
      this.cdr.markForCheck();
    });

    addIcons({ documentText, medical, checkmarkCircle, send, camera, arrowBack, arrowForward, close, star, cash });
  }

  get selectedDoctor(): Doctor | undefined {
    return this.availableDoctors.find(d => d.id === this.selectedDoctorId);
  }

  get consultationFee(): number {
    const isFollowup = this.intakeForm.value.isFollowup;
    return isFollowup ? this.selectedDoctor?.followupFee || 0 : this.selectedDoctor?.consultationFee || 0;
  }

  get platformFee(): number {
    return Math.round(this.consultationFee * 0.1);
  }

  get totalFee(): number {
    return this.consultationFee + this.platformFee;
  }

  private nextFollowupNumber(): number {
    if (!this.assignedFollowupNumber) {
      this.assignedFollowupNumber = 1;
    }
    return this.assignedFollowupNumber;
  }

  uploadAttachment() {
    const fileName = `report_${Date.now()}.pdf`;
    this.attachments.push(fileName);
  }

  removeAttachment(file: string) {
    this.attachments = this.attachments.filter(f => f !== file);
  }

  private completedSteps = new Set<number>();

  isStepCompleted(step: number): boolean {
    return this.completedSteps.has(step);
  }

  private isCurrentStepValid(): boolean {
    if (this.currentStep === 1) {
      const followupRequiresPreviousId = this.intakeForm.value.isFollowup && !this.intakeForm.value.previousConsultationId;
      return this.intakeForm.valid && !followupRequiresPreviousId;
    }

    if (this.currentStep === 2) {
      return !!this.selectedDoctorId;
    }

    return this.currentStep === 3;
  }

  canGoToStep(step: number): boolean {
    if (step === this.currentStep) {
      return true;
    }

    if (step < this.currentStep) {
      return true;
    }

    return step === this.currentStep + 1 && step <= 3 && this.isCurrentStepValid();
  }

  goToStep(step: number) {
    if (this.canGoToStep(step)) {
      this.currentStep = step;
      this.cdr.markForCheck();
    }
  }

  nextStep() {
    if (this.currentStep < 4 && this.isCurrentStepValid()) {
      this.completedSteps.add(this.currentStep);
      this.currentStep++;
      this.cdr.markForCheck();
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.cdr.markForCheck();
    }
  }

  confirmAndSend() {
    if (!this.intakeForm.valid || !this.selectedDoctorId) {
      return;
    }

    this.isSending = true;
    this.cdr.markForCheck();

    setTimeout(() => {
      this.consultationId = `CONS-${Date.now()}`;
      this.completedSteps.add(3);
      this.isSending = false;
      this.currentStep = 4;
      this.cdr.markForCheck();
    }, 1500);
  }

  startNewDispatch() {
    this.currentStep = 1;
    this.selectedDoctorId = '';
    this.consultationId = '';
    this.isSending = false;
    this.attachments = [];
    this.assignedFollowupNumber = 0;
    this.completedSteps.clear();
    this.intakeForm.reset();
    this.intakeForm.patchValue({ isFollowup: false });
    this.cdr.markForCheck();
  }
}

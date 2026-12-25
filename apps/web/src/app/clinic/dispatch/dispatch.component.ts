import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonStepper, IonStep, IonButton, IonItem, IonLabel, IonInput, IonTextarea, IonSelect, IonSelectOption, IonList, IonIcon, IonGrid, IonRow, IonCol, IonChip, IonBadge, IonRadioGroup, IonRadio, IonCheckbox } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { documentText, medical, checkmarkCircle, send, camera, arrowBack, arrowForward } from 'ionicons/icons';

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
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonStepper, IonStep, IonButton, IonItem, IonLabel, IonInput, IonTextarea, IonSelect, IonSelectOption, IonList, IonIcon, IonGrid, IonRow, IonCol, IonChip, IonBadge, IonRadioGroup, IonRadio, IonCheckbox],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>New Consultation Dispatch</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-stepper [linear]="true" #stepper>
          <!-- Step 1: Intake -->
          <ion-step [label]="'Patient Intake'" [completed]="step1Complete">
            <ion-card>
              <ion-card-header>
                <ion-card-title>
                  <ion-icon name="document-text" color="primary"></ion-icon>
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
                      <ion-col size="6">
                        <ion-item>
                          <ion-label position="floating">Age</ion-label>
                          <ion-input type="number" formControlName="age"></ion-input>
                        </ion-item>
                      </ion-col>
                      <ion-col size="6">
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

            <ion-button (click)="nextStep()" [disabled]="!intakeForm.valid">
              Next: Select Doctor
              <ion-icon slot="end" name="arrow-forward"></ion-icon>
            </ion-button>
          </ion-step>

          <!-- Step 2: Select Doctor -->
          <ion-step [label]="'Select Doctor'" [completed]="step2Complete">
            <ion-card>
              <ion-card-header>
                <ion-card-title>
                  <ion-icon name="medical" color="secondary"></ion-icon>
                  Available Doctors
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-radio-group [(ngModel)]="selectedDoctorId">
                  <ion-card *ngFor="let doctor of availableDoctors" class="doctor-card" [class.selected]="selectedDoctorId === doctor.id">
                    <ion-card-content>
                      <ion-item lines="none">
                        <ion-radio [value]="doctor.id" slot="start"></ion-radio>
                        <ion-label>
                          <h2>{{ doctor.name }}</h2>
                          <p>{{ doctor.specialization }}</p>
                        </ion-label>
                        <ion-badge color="success" slot="end">{{ doctor.availability }}</ion-badge>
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
              <ion-button (click)="nextStep()" [disabled]="!selectedDoctorId">
                Next: Preview
                <ion-icon slot="end" name="arrow-forward"></ion-icon>
              </ion-button>
            </div>
          </ion-step>

          <!-- Step 3: Preview -->
          <ion-step [label]="'Preview & Confirm'" [completed]="step3Complete">
            <ion-card>
              <ion-card-header>
                <ion-card-title>
                  <ion-icon name="checkmark-circle" color="tertiary"></ion-icon>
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
              <ion-button (click)="confirmAndSend()" [disabled]="isSending">
                <ion-icon slot="start" name="send"></ion-icon>
                {{ isSending ? 'Sending...' : 'Confirm & Send' }}
              </ion-button>
            </div>
          </ion-step>

          <!-- Step 4: Sent -->
          <ion-step [label]="'Sent'">
            <ion-card class="success-card">
              <ion-card-content>
                <ion-icon name="checkmark-circle" size="large" color="success"></ion-icon>
                <h2>Consultation Dispatched!</h2>
                <p>Your consultation request has been sent to {{ selectedDoctor?.name }}.</p>
                <div class="dispatch-details">
                  <p><strong>Consultation ID:</strong> {{ consultationId }}</p>
                  <p><strong>Status:</strong> <ion-badge color="warning">Pending Doctor Acceptance</ion-badge></p>
                  <p><strong>Estimated Response Time:</strong> Within 15 minutes</p>
                </div>
                <ion-button (click)="startNewDispatch()">
                  Start New Dispatch
                </ion-button>
              </ion-card-content>
            </ion-card>
          </ion-step>
        </ion-stepper>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .ai-extract-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: var(--ion-color-light);
      border-radius: 8px;
      margin-bottom: 16px;
      color: var(--ion-color-primary);
    }
    ion-item {
      margin-bottom: 8px;
    }
    .episode-section {
      margin: 16px 0;
      padding: 12px;
      background: var(--ion-color-light);
      border-radius: 8px;
    }
    .attachments-section {
      margin-top: 16px;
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
    }
    .doctor-card.selected {
      border: 2px solid var(--ion-color-primary);
    }
    .doctor-details {
      display: flex;
      gap: 16px;
      margin-top: 8px;
      padding-left: 32px;
    }
    .detail-item {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.9em;
    }
    .step-actions {
      display: flex;
      gap: 12px;
      margin-top: 16px;
    }
    .step-actions ion-button {
      flex: 1;
    }
    .preview-section {
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--ion-color-light);
    }
    .preview-section:last-child {
      border-bottom: none;
    }
    .preview-section h4 {
      margin-bottom: 12px;
      color: var(--ion-color-primary);
    }
    .preview-section p {
      margin: 8px 0;
    }
    .fee-section {
      background: var(--ion-color-light);
      padding: 16px;
      border-radius: 8px;
    }
    .fee-breakdown {
      margin-top: 12px;
    }
    .fee-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
    }
    .fee-row.total {
      font-weight: bold;
      font-size: 1.1em;
      border-top: 1px solid var(--ion-color-medium);
      margin-top: 8px;
      padding-top: 12px;
    }
    .success-card {
      text-align: center;
      padding: 40px 20px;
    }
    .success-card ion-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }
    .success-card h2 {
      color: var(--ion-color-success);
      margin-bottom: 8px;
    }
    .dispatch-details {
      margin: 24px 0;
      text-align: left;
    }
    .dispatch-details p {
      margin: 12px 0;
    }
  `]
})
export class DispatchComponent {
  step1Complete = false;
  step2Complete = false;
  step3Complete = false;
  selectedDoctorId = '';
  isSending = false;
  consultationId = '';
  attachments: string[] = [];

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

  constructor(private fb: FormBuilder) {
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
        this.intakeForm.patchValue({ followupNumber: this.getNextFollowupNumber() });
      } else {
        this.intakeForm.patchValue({ followupNumber: '', previousConsultationId: '' });
      }
    });

    addIcons({ documentText, medical, checkmarkCircle, send, camera, arrowBack, arrowForward });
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

  getNextFollowupNumber(): number {
    return Math.floor(Math.random() * 10) + 1;
  }

  uploadAttachment() {
    const fileName = `report_${Date.now()}.pdf`;
    this.attachments.push(fileName);
  }

  removeAttachment(file: string) {
    this.attachments = this.attachments.filter(f => f !== file);
  }

  nextStep() {
    if (this.step1Complete && this.step2Complete) {
      this.step3Complete = true;
    } else if (this.step1Complete) {
      this.step2Complete = true;
    } else {
      this.step1Complete = true;
    }
  }

  prevStep() {
    if (this.step3Complete) {
      this.step3Complete = false;
    } else if (this.step2Complete) {
      this.step2Complete = false;
    } else {
      this.step1Complete = false;
    }
  }

  confirmAndSend() {
    this.isSending = true;
    setTimeout(() => {
      this.consultationId = `CONS-${Date.now()}`;
      this.isSending = false;
      this.nextStep();
    }, 1500);
  }

  startNewDispatch() {
    this.step1Complete = false;
    this.step2Complete = false;
    this.step3Complete = false;
    this.selectedDoctorId = '';
    this.intakeForm.reset();
    this.attachments = [];
  }
}

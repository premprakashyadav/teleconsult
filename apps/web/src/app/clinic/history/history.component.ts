import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonSearchbar, IonSelect, IonSelectOption, IonItem, IonLabel } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircle, time, closeCircle, documentText, medical, cash, receipt } from 'ionicons/icons';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonSearchbar, IonSelect, IonSelectOption, IonItem, IonLabel],
  template: `
    <ion-header collapse="condense">
      <ion-toolbar>
        <ion-title>Consultation History</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content [fullscreen]="true">
      <div class="page-container">
        <div class="page-header">
          <h1>Consultation History</h1>
          <p>Review past consultations, records and fees.</p>
        </div>

        <ion-card class="filter-card">
          <ion-card-content>
            <ion-searchbar placeholder="Search consultations..." class="history-searchbar"></ion-searchbar>
            <ion-item lines="none">
              <ion-label>Filter by Status</ion-label>
              <ion-select [(ngModel)]="statusFilter" placeholder="All Status">
                <ion-select-option value="">All Status</ion-select-option>
                <ion-select-option value="COMPLETED">Completed</ion-select-option>
                <ion-select-option value="IN_PROGRESS">In Progress</ion-select-option>
                <ion-select-option value="CANCELLED">Cancelled</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <div class="consult-list">
          <ion-card *ngFor="let consult of filteredConsultations" class="consult-card">
            <ion-card-content>
              <div class="consult-header">
                <div>
                  <h3>{{ consult.patientName }}</h3>
                  <p>{{ consult.consultationId }}</p>
                </div>
                <span class="status-badge" [ngClass]="getStatusBadgeClass(consult.status)">{{ consult.status.replace('_', ' ') }}</span>
              </div>

              <div class="list-item-card">
                <div class="item-icon"><ion-icon name="medical"></ion-icon></div>
                <div class="item-body">
                  <div class="item-title">Doctor</div>
                  <div class="item-subtitle">{{ consult.doctorName }}</div>
                </div>
              </div>
              <div class="list-item-card">
                <div class="item-icon"><ion-icon name="time"></ion-icon></div>
                <div class="item-body">
                  <div class="item-title">Date & Time</div>
                  <div class="item-subtitle">{{ consult.dateTime }}</div>
                </div>
              </div>
              <div class="list-item-card">
                <div class="item-icon"><ion-icon name="document-text"></ion-icon></div>
                <div class="item-body">
                  <div class="item-title">Type</div>
                  <div class="item-subtitle">{{ consult.type }} {{ consult.isFollowup ? '(Follow-up #' + consult.followupNumber + ')' : '' }}</div>
                </div>
              </div>
              <div class="list-item-card">
                <div class="item-icon"><ion-icon name="cash"></ion-icon></div>
                <div class="item-body">
                  <div class="item-title">Fee</div>
                  <div class="item-subtitle">₹{{ consult.fee }}</div>
                </div>
              </div>

              <div class="consult-actions">
                <ion-button size="small" fill="outline" *ngIf="consult.status === 'COMPLETED'">
                  <ion-icon slot="start" name="receipt"></ion-icon>
                  View Records
                </ion-button>
                <ion-button size="small" fill="outline" *ngIf="consult.status === 'IN_PROGRESS'">
                  Join Consultation
                </ion-button>
              </div>
            </ion-card-content>
          </ion-card>

          <div class="empty-state" *ngIf="!filteredConsultations.length">
            <ion-icon name="document-text"></ion-icon>
            <h3>No consultations found</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-container {
      padding-bottom: 32px;
    }
    .filter-card {
      margin-bottom: 20px;
    }
    .history-searchbar {
      padding: 0;
      margin-bottom: 4px;
    }
    .consult-card {
      margin-bottom: 16px;
    }
    .consult-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }
    .consult-header h3 {
      margin: 0 0 4px;
      font-size: 1.05rem;
    }
    .consult-header p {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.85rem;
    }
    .consult-card .list-item-card {
      padding: 10px 0;
    }
    .consult-actions {
      display: flex;
      gap: 8px;
      margin-top: 16px;
      justify-content: flex-end;
    }
    .empty-state h3 {
      margin: 8px 0 4px;
      font-size: 1rem;
      color: var(--brand-ink);
    }
    .empty-state p {
      margin: 0;
    }
  `]
})
export class HistoryComponent {
  statusFilter = '';
  consultations = [
    {
      id: '1',
      consultationId: 'CONS-001',
      patientName: 'Suresh Gupta',
      doctorName: 'Dr. Rajesh Kumar',
      status: 'COMPLETED',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      dateTime: '2026-12-23 10:15',
      fee: 550
    },
    {
      id: '2',
      consultationId: 'CONS-002',
      patientName: 'Anita Desai',
      doctorName: 'Dr. Priya Sharma',
      status: 'IN_PROGRESS',
      type: 'Follow-up',
      isFollowup: true,
      followupNumber: 2,
      dateTime: '2026-12-23 11:30',
      fee: 385
    },
    {
      id: '3',
      consultationId: 'CONS-003',
      patientName: 'Vikram Singh',
      doctorName: 'Dr. Rajesh Kumar',
      status: 'CANCELLED',
      type: 'Initial',
      isFollowup: false,
      followupNumber: null,
      dateTime: '2026-12-22 15:00',
      fee: 0
    }
  ];

  get filteredConsultations() {
    if (!this.statusFilter) return this.consultations;
    return this.consultations.filter(c => c.status === this.statusFilter);
  }

  constructor() {
    addIcons({ checkmarkCircle, time, closeCircle, documentText, medical, cash, receipt });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'primary';
      case 'CANCELLED': return 'danger';
      default: return 'medium';
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'CANCELLED': return 'danger';
      default: return '';
    }
  }
}

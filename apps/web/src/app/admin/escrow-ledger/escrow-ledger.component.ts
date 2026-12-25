import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cash, arrowUp, arrowDown, wallet } from 'ionicons/icons';

@Component({
  selector: 'app-escrow-ledger',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonIcon, IonSelect, IonSelectOption],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Escrow Ledger</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="4">
              <ion-card class="summary-card">
                <ion-card-header>
                  <ion-icon name="wallet" size="large" color="primary"></ion-icon>
                  <ion-card-title>Total Escrow</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="amount">₹{{ totalEscrow.toLocaleString() }}</ion-label>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="4">
              <ion-card class="summary-card">
                <ion-card-header>
                  <ion-icon name="arrow-down" size="large" color="success"></ion-icon>
                  <ion-card-title>Released Today</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="amount">₹{{ releasedToday.toLocaleString() }}</ion-label>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="4">
              <ion-card class="summary-card">
                <ion-card-header>
                  <ion-icon name="arrow-up" size="large" color="warning"></ion-icon>
                  <ion-card-title>Pending Release</ion-ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <ion-label class="amount">₹{{ pendingRelease.toLocaleString() }}</ion-label>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Transactions</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item>
              <ion-label>Filter by Status</ion-label>
              <ion-select [(ngModel)]="statusFilter" placeholder="All Status">
                <ion-select-option value="">All Status</ion-select-option>
                <ion-select-option value="HELD">Held</ion-select-option>
                <ion-select-option value="RELEASED">Released</ion-select-option>
                <ion-select-option value="REFUNDED">Refunded</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <ion-card *ngFor="let transaction of filteredTransactions" class="transaction-card">
          <ion-card-content>
            <div class="transaction-header">
              <div>
                <h3>{{ transaction.consultationId }}</h3>
                <p>{{ transaction.clinicName }} → {{ transaction.doctorName }}</p>
              </div>
              <ion-badge [color]="getStatusColor(transaction.status)">{{ transaction.status }}</ion-badge>
            </div>
            <ion-list>
              <ion-item lines="none">
                <ion-icon name="cash" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Amount</h3>
                  <p>₹{{ transaction.amount }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="wallet" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Payment Gateway</h3>
                  <p>{{ transaction.gateway }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none">
                <ion-icon name="time" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Held At</h3>
                  <p>{{ transaction.heldAt }}</p>
                </ion-label>
              </ion-item>
              <ion-item lines="none" *ngIf="transaction.releasedAt">
                <ion-icon name="checkmark-circle" slot="start" color="success"></ion-icon>
                <ion-label>
                  <h3>Released At</h3>
                  <p>{{ transaction.releasedAt }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    .summary-card {
      text-align: center;
    }
    .amount {
      font-size: 1.5rem;
      font-weight: bold;
      display: block;
    }
    .transaction-card {
      margin-bottom: 16px;
    }
    .transaction-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;
    }
    .transaction-header h3 {
      margin: 0 0 4px 0;
    }
    .transaction-header p {
      margin: 0;
      color: var(--ion-color-medium);
    }
  `]
})
export class EscrowLedgerComponent {
  statusFilter = '';
  totalEscrow = 2450000;
  releasedToday = 125000;
  pendingRelease = 89000;
  transactions = [
    {
      id: '1',
      consultationId: 'CONS-001',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      amount: 500,
      status: 'RELEASED',
      gateway: 'Razorpay Route',
      heldAt: '2026-12-23 09:30',
      releasedAt: '2026-12-23 10:20'
    },
    {
      id: '2',
      consultationId: 'CONS-002',
      clinicName: 'Health Plus Clinic',
      doctorName: 'Dr. Priya Sharma',
      amount: 300,
      status: 'HELD',
      gateway: 'Razorpay Route',
      heldAt: '2026-12-23 11:00',
      releasedAt: null
    },
    {
      id: '3',
      consultationId: 'CONS-003',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      amount: 500,
      status: 'HELD',
      gateway: 'Cashfree Easy Split',
      heldAt: '2026-12-23 12:00',
      releasedAt: null
    }
  ];

  get filteredTransactions() {
    if (!this.statusFilter) return this.transactions;
    return this.transactions.filter(t => t.status === this.statusFilter);
  }

  constructor() {
    addIcons({ cash, arrowUp, arrowDown, wallet });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'RELEASED': return 'success';
      case 'HELD': return 'warning';
      case 'REFUNDED': return 'danger';
      default: return 'medium';
    }
  }
}

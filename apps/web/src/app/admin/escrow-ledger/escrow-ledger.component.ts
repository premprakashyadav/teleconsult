import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCardContent, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonSelect, IonSelectOption, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cash, business, medical, checkmarkCircle, time, arrowForward, wallet, receipt } from 'ionicons/icons';

@Component({
  selector: 'app-escrow-ledger',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCardContent, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonSelect, IonSelectOption, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Escrow Ledger</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Escrow Ledger</h1>
          <p>Track all escrow transactions and settlements on the platform.</p>
        </div>

        <div class="panel filter-panel">
          <ion-searchbar placeholder="Search transactions..." [(ngModel)]="searchQuery" showCancelButton="focus"></ion-searchbar>
          <ion-segment [(ngModel)]="selectedSegment" class="segment-block">
            <ion-segment-button value="all">
              <ion-label>All ({{ transactions.length }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="pending">
              <ion-label>Pending ({{ countByStatus('PENDING') }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="completed">
              <ion-label>Completed ({{ countByStatus('COMPLETED') }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="failed">
              <ion-label>Failed ({{ countByStatus('FAILED') }})</ion-label>
            </ion-segment-button>
          </ion-segment>
          <ion-select [(ngModel)]="statusFilter" placeholder="All Statuses" interface="popover" class="status-select">
            <ion-select-option value="">All Statuses</ion-select-option>
            <ion-select-option value="PENDING">Pending</ion-select-option>
            <ion-select-option value="COMPLETED">Completed</ion-select-option>
            <ion-select-option value="FAILED">Failed</ion-select-option>
          </ion-select>
        </div>

        <div class="panel summary-card">
          <ion-card-content>
            <div class="summary-grid">
              <div class="summary-item">
                <span class="summary-label">Total Transactions</span>
                <span class="summary-value">{{ filteredTransactions.length }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Total Amount</span>
                <span class="summary-value">₹{{ filteredTotal.toLocaleString() }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Completed</span>
                <span class="summary-value text-success">{{ filteredCompletedCount }}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Pending</span>
                <span class="summary-value text-warning">{{ filteredPendingCount }}</span>
              </div>
            </div>
          </ion-card-content>
        </div>

        <div class="panel">
          <ion-card-content class="table-content">
            <div class="table-scroll">
              <table class="ledger-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Consultation ID</th>
                    <th>Clinic</th>
                    <th>Doctor</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let tx of filteredTransactions">
                    <td class="mono">{{ tx.id }}</td>
                    <td class="mono">{{ tx.consultationId }}</td>
                    <td>
                      <div class="cell-entity">
                        <span class="entity-icon tint-secondary"><ion-icon name="business"></ion-icon></span>
                        {{ tx.clinicName }}
                      </div>
                    </td>
                    <td>
                      <div class="cell-entity">
                        <span class="entity-icon tint-primary"><ion-icon name="medical"></ion-icon></span>
                        {{ tx.doctorName }}
                      </div>
                    </td>
                    <td class="amount">₹{{ tx.amount.toLocaleString() }}</td>
                    <td>
                      <span class="status-badge" [ngClass]="getStatusBadgeClass(tx.status)">{{ tx.status }}</span>
                    </td>
                    <td class="date">{{ tx.date }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div *ngIf="filteredTransactions.length === 0" class="empty-state">
              <ion-icon name="receipt"></ion-icon>
              <h3>No transactions found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          </ion-card-content>
        </div>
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
    .status-select {
      padding: 0 4px;
    }
    .summary-card ion-card-content {
      padding: 20px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 16px;
    }
    .summary-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .summary-label {
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--brand-muted);
      font-weight: 600;
    }
    .summary-value {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--brand-ink);
    }
    .text-success { color: var(--ion-color-success); }
    .text-warning { color: var(--ion-color-warning); }
    .table-content {
      padding: 0;
    }
    .table-scroll {
      overflow-x: auto;
    }
    .ledger-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      min-width: 760px;
    }
    .ledger-table th {
      text-align: left;
      padding: 14px 16px;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--brand-muted);
      font-weight: 700;
      border-bottom: 1px solid var(--brand-border);
      background: var(--brand-surface-alt);
      white-space: nowrap;
    }
    .ledger-table td {
      padding: 14px 16px;
      border-bottom: 1px solid var(--brand-border);
      color: var(--brand-ink);
      vertical-align: middle;
    }
    .ledger-table tr:last-child td {
      border-bottom: none;
    }
    .ledger-table tbody tr:hover {
      background: var(--brand-surface-alt);
    }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.82rem;
      white-space: nowrap;
    }
    .cell-entity {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .entity-icon {
      width: 32px;
      height: 32px;
      min-width: 32px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }
    .tint-primary { background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary); }
    .tint-secondary { background: rgba(124, 58, 237, 0.12); color: var(--ion-color-tertiary); }
    .amount {
      font-weight: 700;
      white-space: nowrap;
    }
    .date {
      color: var(--brand-muted);
      white-space: nowrap;
    }
    .empty-state {
      padding: 48px 20px;
      text-align: center;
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
export class EscrowLedgerComponent {
  selectedSegment = 'all';
  searchQuery = '';
  statusFilter = '';
  transactions = [
    {
      id: 'TXN-001',
      consultationId: 'CONS-001',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      amount: 550,
      status: 'COMPLETED',
      date: '2026-12-23 10:15'
    },
    {
      id: 'TXN-002',
      consultationId: 'CONS-002',
      clinicName: 'Health Plus Clinic',
      doctorName: 'Dr. Priya Sharma',
      amount: 660,
      status: 'PENDING',
      date: '2026-12-23 11:30'
    },
    {
      id: 'TXN-003',
      consultationId: 'CONS-003',
      clinicName: 'City Care Clinic',
      doctorName: 'Dr. Amit Patel',
      amount: 770,
      status: 'FAILED',
      date: '2026-12-22 15:00'
    },
    {
      id: 'TXN-004',
      consultationId: 'CONS-004',
      clinicName: 'Health Plus Clinic',
      doctorName: 'Dr. Rajesh Kumar',
      amount: 550,
      status: 'COMPLETED',
      date: '2026-12-22 14:30'
    }
  ];

  constructor() {
    addIcons({ cash, business, medical, checkmarkCircle, time, arrowForward, wallet, receipt });
  }

  countByStatus(status: string): number {
    return this.transactions.filter(t => t.status === status).length;
  }

  get filteredTransactions() {
    let result = this.transactions;

    if (this.selectedSegment !== 'all') {
      const status = this.selectedSegment.toUpperCase();
      result = result.filter(t => t.status === status);
    }

    if (this.statusFilter) {
      result = result.filter(t => t.status === this.statusFilter);
    }

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(t =>
        t.id.toLowerCase().includes(q) ||
        t.consultationId.toLowerCase().includes(q) ||
        t.clinicName.toLowerCase().includes(q) ||
        t.doctorName.toLowerCase().includes(q)
      );
    }

    return result;
  }

  get filteredTotal(): number {
    return this.filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  }

  get filteredCompletedCount(): number {
    return this.filteredTransactions.filter(t => t.status === 'COMPLETED').length;
  }

  get filteredPendingCount(): number {
    return this.filteredTransactions.filter(t => t.status === 'PENDING').length;
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'PENDING': return 'warning';
      case 'FAILED': return 'danger';
      default: return '';
    }
  }
}

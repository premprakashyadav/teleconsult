import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { people, medkit, business, cash, time, checkmarkCircle, chevronForward } from 'ionicons/icons';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Admin Dashboard</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Platform Overview</h1>
          <p>Key metrics across doctors, clinics, consultations and payments.</p>
        </div>

        <div class="stat-card-row">
          <div class="dashboard-stat">
            <div class="stat-icon-wrap tint-primary">
              <ion-icon name="people"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ stats.doctors }}</div>
              <div class="stat-label">Doctors — total registered</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap tint-secondary">
              <ion-icon name="business"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ stats.clinics }}</div>
              <div class="stat-label">Clinics — total registered</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap tint-tertiary">
              <ion-icon name="medkit"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ stats.consultations }}</div>
              <div class="stat-label">Consultations — this month</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap tint-success">
              <ion-icon name="cash"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">₹{{ stats.transactions.toLocaleString() }}</div>
              <div class="stat-label">Transactions — this month</div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2>Pending Approvals</h2>
            <span class="status-badge warning">{{ stats.pendingDoctors + stats.pendingClinics }} total</span>
          </div>
          <div class="list-item-card">
            <div class="item-icon tint-warning">
              <ion-icon name="time"></ion-icon>
            </div>
            <div class="item-body">
              <div class="item-title">{{ stats.pendingDoctors }} pending doctor verifications</div>
              <div class="item-subtitle">Awaiting MBBS / council review</div>
            </div>
            <span class="status-badge warning">Pending</span>
          </div>
          <div class="list-item-card">
            <div class="item-icon tint-warning">
              <ion-icon name="time"></ion-icon>
            </div>
            <div class="item-body">
              <div class="item-title">{{ stats.pendingClinics }} pending clinic approvals</div>
              <div class="item-subtitle">Awaiting registration document review</div>
            </div>
            <span class="status-badge warning">Pending</span>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2>Quick Actions</h2>
          </div>
          <div class="quick-grid">
            <button type="button" class="quick-action" (click)="navigateTo('approvals')">
              <div class="item-icon tint-success">
                <ion-icon name="checkmark-circle"></ion-icon>
              </div>
              <div class="quick-body">
                <div class="item-title">Approvals</div>
                <div class="item-subtitle">Review pending doctor and clinic registrations</div>
              </div>
              <ion-icon name="chevron-forward" class="quick-chevron"></ion-icon>
            </button>
            <button type="button" class="quick-action" (click)="navigateTo('directory')">
              <div class="item-icon tint-primary">
                <ion-icon name="people"></ion-icon>
              </div>
              <div class="quick-body">
                <div class="item-title">Directory</div>
                <div class="item-subtitle">View and manage registered users</div>
              </div>
              <ion-icon name="chevron-forward" class="quick-chevron"></ion-icon>
            </button>
            <button type="button" class="quick-action" (click)="navigateTo('connection-timeline')">
              <div class="item-icon tint-tertiary">
                <ion-icon name="time"></ion-icon>
              </div>
              <div class="quick-body">
                <div class="item-title">Connection Timeline</div>
                <div class="item-subtitle">Track consultation connections and status</div>
              </div>
              <ion-icon name="chevron-forward" class="quick-chevron"></ion-icon>
            </button>
            <button type="button" class="quick-action" (click)="navigateTo('escrow-ledger')">
              <div class="item-icon tint-warning">
                <ion-icon name="cash"></ion-icon>
              </div>
              <div class="quick-body">
                <div class="item-title">Escrow Ledger</div>
                <div class="item-subtitle">View escrow transactions and settlements</div>
              </div>
              <ion-icon name="chevron-forward" class="quick-chevron"></ion-icon>
            </button>
          </div>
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
      margin-bottom: 24px;
      overflow: hidden;
    }
    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid var(--brand-border);
    }
    .panel-header h2 {
      font-size: 1rem;
      margin: 0;
    }
    .panel .list-item-card {
      padding-left: 20px;
      padding-right: 20px;
    }
    .tint-primary { background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary); }
    .tint-secondary { background: rgba(124, 58, 237, 0.12); color: var(--ion-color-tertiary); }
    .tint-tertiary { background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary); }
    .tint-success { background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success); }
    .tint-warning { background: rgba(217, 119, 6, 0.12); color: var(--ion-color-warning); }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    }
    .quick-action {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 16px 20px;
      background: none;
      border: none;
      border-bottom: 1px solid var(--brand-border);
      border-right: 1px solid var(--brand-border);
      cursor: pointer;
      text-align: left;
      font: inherit;
      color: inherit;
      transition: background 0.15s ease;
    }
    .quick-action:hover {
      background: var(--ion-color-light);
    }
    .quick-body {
      flex: 1;
      min-width: 0;
    }
    .quick-action .item-icon {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
    }
    .quick-body .item-title {
      font-weight: 600;
      color: var(--brand-ink);
    }
    .quick-body .item-subtitle {
      font-size: 0.85rem;
      color: var(--brand-muted);
    }
    .quick-chevron {
      color: var(--brand-muted);
      font-size: 18px;
    }
  `]
})
export class AdminDashboardComponent {
  stats = {
    doctors: 156,
    clinics: 89,
    consultations: 1243,
    transactions: 4567890,
    pendingDoctors: 12,
    pendingClinics: 5
  };

  constructor(private router: Router) {
    addIcons({ people, medkit, business, cash, time, checkmarkCircle, chevronForward });
  }

  navigateTo(route: string): void {
    this.router.navigateByUrl(`/admin/${route}`);
  }
}

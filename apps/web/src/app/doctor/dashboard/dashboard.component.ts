import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonButtons } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { videocam, wallet, calendar, person, checkmarkCircle, time, arrowForward } from 'ionicons/icons';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonButton, IonIcon, IonButtons],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Dashboard</ion-title>
          <ion-buttons slot="end">
            <ion-button fill="clear" (click)="router.navigate(['/doctor/profile'])">
              <ion-icon slot="icon-only" name="person"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Welcome back, Doctor</h1>
          <p>Here is what is happening with your consultations today.</p>
        </div>

        <div class="stat-card-row">
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success)">
              <ion-icon name="wallet"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">₹{{ earnings.toLocaleString() }}</div>
              <div class="stat-label">Earnings this month · {{ consultationsCompleted }} consultations</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary)">
              <ion-icon name="videocam"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ pendingRequests }}</div>
              <div class="stat-label">Pending requests awaiting your response</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary)">
              <ion-icon name="calendar"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ consultationsCompleted }}</div>
              <div class="stat-label">Consultations completed</div>
            </div>
          </div>
        </div>

        <h2 class="section-heading">Quick Actions</h2>
        <ion-card>
          <div class="quick-action list-item-card" button (click)="router.navigate(['/doctor/consultations'])">
            <div class="item-icon" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary)">
              <ion-icon name="videocam"></ion-icon>
            </div>
            <div class="item-body">
              <div class="item-title">Consultations</div>
              <div class="item-subtitle">View and manage consultation requests</div>
            </div>
            <ion-icon name="arrow-forward" class="row-chevron"></ion-icon>
          </div>
          <div class="quick-action list-item-card" button (click)="router.navigate(['/doctor/payouts'])">
            <div class="item-icon" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success)">
              <ion-icon name="wallet"></ion-icon>
            </div>
            <div class="item-body">
              <div class="item-title">Payouts</div>
              <div class="item-subtitle">Manage payout accounts and withdrawals</div>
            </div>
            <ion-icon name="arrow-forward" class="row-chevron"></ion-icon>
          </div>
          <div class="quick-action list-item-card" button (click)="router.navigate(['/doctor/profile'])">
            <div class="item-icon" style="background: rgba(99, 102, 241, 0.12); color: var(--ion-color-tertiary)">
              <ion-icon name="person"></ion-icon>
            </div>
            <div class="item-body">
              <div class="item-title">Profile</div>
              <div class="item-subtitle">Update your profile and availability</div>
            </div>
            <ion-icon name="arrow-forward" class="row-chevron"></ion-icon>
          </div>
        </ion-card>

        <h2 class="section-heading">Availability</h2>
        <ion-card>
          <ion-card-content>
            <div class="availability-row">
              <div class="availability-info">
                <span class="status-badge" [class.success]="isAvailable" [class.danger]="!isAvailable">
                  {{ isAvailable ? 'Available' : 'Unavailable' }}
                </span>
                <p class="availability-desc">
                  {{ isAvailable ? 'You are accepting new consultations' : 'You are not accepting new consultations' }}
                </p>
              </div>
              <ion-button [color]="isAvailable ? 'danger' : 'success'" fill="outline" (click)="toggleAvailability()">
                {{ isAvailable ? 'Go Offline' : 'Go Online' }}
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Recent Activity</h2>
        <ion-card>
          <ion-card-content>
            <div class="list-item-card" *ngFor="let activity of recentActivities">
              <div class="item-icon" [style.background]="activity.bg" [style.color]="activity.fg">
                <ion-icon [name]="activity.icon"></ion-icon>
              </div>
              <div class="item-body">
                <div class="item-title">{{ activity.title }}</div>
                <div class="item-subtitle">{{ activity.description }}</div>
              </div>
              <div class="activity-time">{{ activity.time }}</div>
            </div>
            <div class="empty-state" *ngIf="recentActivities.length === 0">
              <ion-icon name="time"></ion-icon>
              <p>No recent activity yet.</p>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .section-heading {
      font-size: 1.1rem;
      margin: 28px 0 12px;
    }
    .quick-action {
      cursor: pointer;
      padding: 16px 4px;
      transition: background 0.15s ease;
    }
    .quick-action:hover {
      background: var(--brand-surface);
    }
    .row-chevron {
      color: var(--brand-muted);
      font-size: 18px;
    }
    .availability-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .availability-info {
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: flex-start;
    }
    .availability-desc {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.9rem;
    }
    .activity-time {
      color: var(--brand-muted);
      font-size: 0.8rem;
      white-space: nowrap;
    }
    @media (max-width: 480px) {
      .stat-card-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DoctorDashboardComponent {
  earnings = 45000;
  consultationsCompleted = 23;
  pendingRequests = 3;
  isAvailable = true;
  recentActivities = [
    { icon: 'checkmark-circle', bg: 'rgba(22, 163, 74, 0.12)', fg: 'var(--ion-color-success)', title: 'Consultation Completed', description: 'Patient: Suresh Gupta (City Care Clinic)', time: '10 min ago' },
    { icon: 'time', bg: 'rgba(217, 119, 6, 0.12)', fg: 'var(--ion-color-warning)', title: 'New Request', description: 'Patient: Anita Desai (Health Plus Clinic)', time: '25 min ago' },
    { icon: 'wallet', bg: 'rgba(22, 163, 74, 0.12)', fg: 'var(--ion-color-success)', title: 'Payout Processed', description: '₹15,000 transferred to UPI', time: '2 hours ago' }
  ];

  constructor(private router: Router) {
    addIcons({ videocam, wallet, calendar, person, checkmarkCircle, time, arrowForward });
  }

  toggleAvailability() {
    this.isAvailable = !this.isAvailable;
  }
}

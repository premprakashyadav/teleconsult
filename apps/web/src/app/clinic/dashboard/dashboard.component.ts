import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonText } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { wallet, medical, documentText, arrowForward, time, checkmarkCircle, pulse } from 'ionicons/icons';

@Component({
  selector: 'app-clinic-dashboard',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonIcon, IonText],
  template: `
    <ion-header collapse="condense">
      <ion-toolbar>
        <ion-title>Clinic Dashboard</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="router.navigate(['/clinic/dispatch'])">
            <ion-icon slot="start" name="medical"></ion-icon>
            New Consultation
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content [fullscreen]="true">
      <div class="page-container">
        <div class="page-header">
          <h1>Welcome back</h1>
          <p>Here's what's happening with your clinic today.</p>
        </div>

        <div class="stat-card-row">
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(13,148,136,0.12); color: var(--ion-color-primary);">
              <ion-icon name="wallet"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">₹{{ walletBalance.toLocaleString() }}</div>
              <div class="stat-label">Wallet Balance</div>
            </div>
            <ion-button fill="outline" size="small" (click)="router.navigate(['/clinic/wallet'])">Top Up</ion-button>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(2,132,199,0.12); color: var(--ion-color-secondary);">
              <ion-icon name="pulse"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">{{ activeConsultations }}</div>
              <div class="stat-label">Active Consultations</div>
            </div>
          </div>
          <div class="dashboard-stat">
            <div class="stat-icon-wrap" style="background: rgba(217,119,6,0.12); color: var(--ion-color-warning);">
              <ion-icon name="time"></ion-icon>
            </div>
            <div class="stat-body">
              <div class="stat-value">3</div>
              <div class="stat-label">Pending Approvals</div>
            </div>
          </div>
        </div>

        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6">
              <ion-card class="action-card" button (click)="router.navigate(['/clinic/dispatch'])">
                <ion-card-content>
                  <div class="action-icon" style="background: rgba(13,148,136,0.12); color: var(--ion-color-primary);">
                    <ion-icon name="medical"></ion-icon>
                  </div>
                  <div class="action-body">
                    <h3>New Consultation</h3>
                    <p>Dispatch a consultation to available doctors</p>
                  </div>
                  <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="12" size-md="6">
              <ion-card class="action-card" button (click)="router.navigate(['/clinic/history'])">
                <ion-card-content>
                  <div class="action-icon" style="background: rgba(45,212,191,0.14); color: var(--ion-color-tertiary);">
                    <ion-icon name="document-text"></ion-icon>
                  </div>
                  <div class="action-body">
                    <h3>Consultation History</h3>
                    <p>View past consultations and records</p>
                  </div>
                  <ion-icon name="arrow-forward" class="action-arrow"></ion-icon>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <h3 class="section-title">Recent Activity</h3>
        <ion-card>
          <ion-card-content>
            <div class="activity-item list-item-card" *ngFor="let activity of recentActivities">
              <div class="item-icon" [style.background]="activity.tintBg" [style.color]="activity.tintColor">
                <ion-icon [name]="activity.icon"></ion-icon>
              </div>
              <div class="item-body">
                <div class="item-title">{{ activity.title }}</div>
                <div class="item-subtitle">{{ activity.description }}</div>
              </div>
              <ion-text color="medium" class="activity-time">{{ activity.time }}</ion-text>
            </div>
            <div class="empty-state" *ngIf="!recentActivities.length">
              <ion-icon name="checkmark-circle"></ion-icon>
              <p>No recent activity</p>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-container {
      padding-bottom: 32px;
    }
    .section-title {
      font-size: 1.05rem;
      margin: 24px 0 12px;
    }
    .dashboard-stat ion-button {
      margin-left: auto;
      flex-shrink: 0;
    }
    .action-card ion-card-content {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px;
    }
    .action-icon {
      width: 48px;
      height: 48px;
      min-width: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    .action-body {
      flex: 1;
      min-width: 0;
    }
    .action-body h3 {
      margin: 0 0 4px;
      font-size: 1rem;
    }
    .action-body p {
      margin: 0;
      color: var(--brand-muted);
      font-size: 0.88rem;
    }
    .action-arrow {
      color: var(--brand-muted);
      font-size: 20px;
    }
    .activity-item {
      padding: 12px 4px;
    }
    .activity-time {
      font-size: 0.8rem;
      white-space: nowrap;
    }
    @media (max-width: 520px) {
      .dashboard-stat ion-button {
        display: none;
      }
    }
  `]
})
export class ClinicDashboardComponent {
  walletBalance = 15000;
  activeConsultations = 3;
  recentActivities = [
    { icon: 'checkmark-circle', tintBg: 'rgba(22,163,74,0.12)', tintColor: 'var(--ion-color-success)', title: 'Consultation Completed', description: 'Dr. Rajesh Kumar - Patient: Suresh Gupta', time: '10 min ago' },
    { icon: 'time', tintBg: 'rgba(217,119,6,0.12)', tintColor: 'var(--ion-color-warning)', title: 'Consultation Pending', description: 'Dr. Priya Sharma - Patient: Anita Desai', time: '25 min ago' },
    { icon: 'wallet', tintBg: 'rgba(13,148,136,0.12)', tintColor: 'var(--ion-color-primary)', title: 'Wallet Top-up', description: '₹5,000 added to wallet', time: '2 hours ago' }
  ];

  constructor(private router: Router) {
    addIcons({ wallet, medical, documentText, arrowForward, time, checkmarkCircle, pulse });
  }
}

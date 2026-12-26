import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonItem, IonIcon } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { person, business, medical, checkmarkCircle } from 'ionicons/icons';

@Component({
  selector: 'app-directory',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonItem, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>User Directory</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>User Directory</h1>
          <p>Browse registered doctors, clinics and patients.</p>
        </div>

        <div class="panel filter-panel">
          <ion-searchbar placeholder="Search users..." [(ngModel)]="searchQuery" showCancelButton="focus"></ion-searchbar>
          <ion-segment [(ngModel)]="selectedSegment" class="segment-block">
            <ion-segment-button value="all">
              <ion-label>All ({{ users.length }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="doctors">
              <ion-label>Doctors ({{ countByRole('DOCTOR') }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="clinics">
              <ion-label>Clinics ({{ countByRole('CLINIC') }})</ion-label>
            </ion-segment-button>
            <ion-segment-button value="patients">
              <ion-label>Patients ({{ countByRole('PATIENT') }})</ion-label>
            </ion-segment-button>
          </ion-segment>
        </div>

        <div class="user-list">
          <ion-item *ngFor="let user of filteredUsers" lines="none" class="panel user-card">
            <div slot="start" class="user-avatar" [ngClass]="user.role.toLowerCase()">
              <ion-icon [name]="getRoleIcon(user.role)"></ion-icon>
            </div>
            <ion-label>
              <h2>{{ user.name }}</h2>
              <p>{{ user.email }}</p>
              <p>{{ user.phone }}</p>
            </ion-label>
            <div slot="end" class="user-meta">
              <span class="status-badge" [ngClass]="user.status === 'ACTIVE' ? 'success' : 'warning'">{{ user.status }}</span>
              <span class="role-chip" [ngClass]="user.role.toLowerCase()">{{ user.role }}</span>
              <span class="joined">{{ user.joinedDate }}</span>
            </div>
          </ion-item>

          <div *ngIf="filteredUsers.length === 0" class="panel empty-panel">
            <div class="empty-state">
              <ion-icon name="person"></ion-icon>
              <h3>No users found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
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
      margin-bottom: 12px;
      overflow: hidden;
    }
    .filter-panel {
      padding: 12px 16px;
      margin-bottom: 20px;
    }
    ion-searchbar {
      padding: 0;
      --box-shadow: none;
    }
    .segment-block {
      display: block;
      padding: 0 4px 8px;
    }
    .user-card {
      --padding-start: 16px;
      --inner-padding-end: 16px;
      --background: var(--brand-surface);
    }
    .user-avatar {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      margin-right: 14px;
    }
    .user-avatar.doctor {
      background: rgba(2, 132, 199, 0.12);
      color: var(--ion-color-secondary);
    }
    .user-avatar.clinic {
      background: rgba(124, 58, 237, 0.12);
      color: var(--ion-color-tertiary);
    }
    .user-avatar.patient {
      background: rgba(13, 148, 136, 0.12);
      color: var(--ion-color-primary);
    }
    .user-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
    }
    .role-chip {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .role-chip.doctor { background: rgba(2, 132, 199, 0.12); color: var(--ion-color-secondary); }
    .role-chip.clinic { background: rgba(124, 58, 237, 0.12); color: var(--ion-color-tertiary); }
    .role-chip.patient { background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary); }
    .joined {
      font-size: 0.78rem;
      color: var(--brand-muted);
    }
    .empty-panel {
      padding: 40px 20px;
    }
    .empty-state h3 {
      margin: 8px 0 4px;
      font-size: 1rem;
      color: var(--brand-ink);
    }
    .empty-state p {
      margin: 0;
    }
    @media (max-width: 640px) {
      .user-meta {
        display: none;
      }
    }
  `]
})
export class DirectoryComponent {
  selectedSegment = 'all';
  searchQuery = '';
  users = [
    { id: '1', name: 'Dr. Rajesh Kumar', role: 'DOCTOR', status: 'ACTIVE', email: 'rajesh.kumar@email.com', phone: '+91 98765 43210', joinedDate: '2026-11-15' },
    { id: '2', name: 'Dr. Priya Sharma', role: 'DOCTOR', status: 'ACTIVE', email: 'priya.sharma@email.com', phone: '+91 87654 32109', joinedDate: '2026-11-20' },
    { id: '3', name: 'City Care Clinic', role: 'CLINIC', status: 'ACTIVE', email: 'citycare@email.com', phone: '+91 76543 21098', joinedDate: '2026-11-10' },
    { id: '4', name: 'Health Plus Clinic', role: 'CLINIC', status: 'PENDING', email: 'healthplus@email.com', phone: '+91 65432 10987', joinedDate: '2026-12-01' },
    { id: '5', name: 'Suresh Gupta', role: 'PATIENT', status: 'ACTIVE', email: 'suresh.gupta@email.com', phone: '+91 54321 09876', joinedDate: '2026-11-25' },
    { id: '6', name: 'Anita Desai', role: 'PATIENT', status: 'ACTIVE', email: 'anita.desai@email.com', phone: '+91 43210 98765', joinedDate: '2026-12-05' }
  ];

  constructor() {
    addIcons({ person, business, medical, checkmarkCircle });
  }

  countByRole(role: string): number {
    return this.users.filter(u => u.role === role).length;
  }

  get filteredUsers() {
    let result = this.users;
    if (this.selectedSegment !== 'all') {
      const role = this.selectedSegment.toUpperCase();
      result = result.filter(u => u.role === role);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.includes(q)
      );
    }
    return result;
  }

  getRoleIcon(role: string): string {
    switch (role) {
      case 'DOCTOR': return 'medical';
      case 'CLINIC': return 'business';
      case 'PATIENT': return 'person';
      default: return 'person';
    }
  }
}

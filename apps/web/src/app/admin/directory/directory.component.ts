import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSearchbar, IonList, IonItem, IonLabel, IonAvatar, IonBadge, IonButton, IonSelect, IonSelectOption } from '@ionic/angular/standalone';

@Component({
  selector: 'app-directory',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSearchbar, IonList, IonItem, IonLabel, IonAvatar, IonBadge, IonButton, IonSelect, IonSelectOption],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>User Directory</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-content>
            <ion-searchbar placeholder="Search users..."></ion-searchbar>
            <ion-item>
              <ion-label>Filter by Role</ion-label>
              <ion-select [(ngModel)]="roleFilter" placeholder="All Roles">
                <ion-select-option value="">All Roles</ion-select-option>
                <ion-select-option value="DOCTOR">Doctors</ion-select-option>
                <ion-select-option value="CLINIC">Clinics</ion-select-option>
                <ion-select-option value="PATIENT">Patients</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Registered Users ({{ filteredUsers.length }})</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item *ngFor="let user of filteredUsers" button>
                <ion-avatar slot="start">
                  <div class="avatar-placeholder">{{ user.name.charAt(0) }}</div>
                </ion-avatar>
                <ion-label>
                  <h2>{{ user.name }}</h2>
                  <p>{{ user.email }}</p>
                  <p>{{ user.role }}</p>
                </ion-label>
                <ion-badge [color]="user.isVerified ? 'success' : 'warning'" slot="end">
                  {{ user.isVerified ? 'Verified' : 'Pending' }}
                </ion-badge>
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
    .avatar-placeholder {
      width: 100%;
      height: 100%;
      background: var(--ion-color-primary);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      border-radius: 50%;
    }
  `]
})
export class DirectoryComponent {
  roleFilter = '';
  users = [
    { id: '1', name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@email.com', role: 'DOCTOR', isVerified: true },
    { id: '2', name: 'Dr. Priya Sharma', email: 'priya.sharma@email.com', role: 'DOCTOR', isVerified: false },
    { id: '3', name: 'City Care Clinic', email: 'citycare@email.com', role: 'CLINIC', isVerified: true },
    { id: '4', name: 'Amit Patel', email: 'amit.patel@email.com', role: 'PATIENT', isVerified: true },
    { id: '5', name: 'Health Plus Clinic', email: 'healthplus@email.com', role: 'CLINIC', isVerified: false }
  ];

  get filteredUsers() {
    if (!this.roleFilter) return this.users;
    return this.users.filter(u => u.role === this.roleFilter);
  }
}

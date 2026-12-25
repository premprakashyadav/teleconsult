import { Routes } from '@angular/router';

export const DOCTOR_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DoctorDashboardComponent)
  },
  {
    path: 'consultations',
    loadComponent: () => import('./consultations/consultations.component').then(m => m.ConsultationsComponent)
  },
  {
    path: 'payouts',
    loadComponent: () => import('./payouts/payouts.component').then(m => m.PayoutsComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent)
  }
];

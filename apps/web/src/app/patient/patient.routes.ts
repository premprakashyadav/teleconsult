import { Routes } from '@angular/router';

export const PATIENT_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.PatientDashboardComponent)
  },
  {
    path: 'consultations',
    loadComponent: () => import('./consultations/consultations.component').then(m => m.PatientConsultationsComponent)
  },
  {
    path: 'records',
    loadComponent: () => import('./records/records.component').then(m => m.RecordsComponent)
  }
];

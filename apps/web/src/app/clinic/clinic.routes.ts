import { Routes } from '@angular/router';

export const CLINIC_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.ClinicDashboardComponent)
  },
  {
    path: 'dispatch',
    loadComponent: () => import('./dispatch/dispatch.component').then(m => m.DispatchComponent)
  },
  {
    path: 'wallet',
    loadComponent: () => import('./wallet/wallet.component').then(m => m.WalletComponent)
  },
  {
    path: 'history',
    loadComponent: () => import('./history/history.component').then(m => m.HistoryComponent)
  }
];

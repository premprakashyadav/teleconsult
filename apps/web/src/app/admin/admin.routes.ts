import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'approvals',
    loadComponent: () => import('./approvals/approvals.component').then(m => m.ApprovalsComponent)
  },
  {
    path: 'directory',
    loadComponent: () => import('./directory/directory.component').then(m => m.DirectoryComponent)
  },
  {
    path: 'connection-timeline',
    loadComponent: () => import('./connection-timeline/connection-timeline.component').then(m => m.ConnectionTimelineComponent)
  },
  {
    path: 'escrow-ledger',
    loadComponent: () => import('./escrow-ledger/escrow-ledger.component').then(m => m.EscrowLedgerComponent)
  }
];

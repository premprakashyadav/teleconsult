import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'termsand-conditions',
    loadComponent: () => import('./pages/legal/terms.component').then(m => m.TermsComponent)
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/legal/privacy.component').then(m => m.PrivacyComponent)
  },
  {
    path: 'account-deletion',
    loadComponent: () => import('./pages/legal/account-deletion.component').then(m => m.AccountDeletionComponent)
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'doctor',
    loadChildren: () => import('./doctor/doctor.routes').then(m => m.DOCTOR_ROUTES),
    canActivate: () => import('./guards/role.guard').then(m => m.roleGuard(['DOCTOR']))
  },
  {
    path: 'clinic',
    loadChildren: () => import('./clinic/clinic.routes').then(m => m.CLINIC_ROUTES),
    canActivate: () => import('./guards/role.guard').then(m => m.roleGuard(['CLINIC']))
  },
  {
    path: 'patient',
    loadChildren: () => import('./patient/patient.routes').then(m => m.PATIENT_ROUTES),
    canActivate: () => import('./guards/role.guard').then(m => m.roleGuard(['PATIENT']))
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: () => import('./guards/admin.guard').then(m => m.adminGuard())
  },
  {
    path: '**',
    redirectTo: ''
  }
];

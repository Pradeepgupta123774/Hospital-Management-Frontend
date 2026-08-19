import { Routes } from '@angular/router';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  // =========================
  // DEFAULT
  // =========================

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },


  // =========================
  // PUBLIC
  // =========================

  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login')
        .then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./components/register/register')
        .then(m => m.Register)
  },


  // =========================
  // PROTECTED
  // =========================

  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  {
    path: 'patients',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/patients/patients')
        .then(m => m.Patients)
  },

  {
    path: 'doctors',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/doctors/doctors')
        .then(m => m.Doctors)
  },

  {
    path: 'appointments',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/appointments/appointments')
        .then(m => m.Appointments)
  },

  {
    path: 'billing',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/billing/billing')
        .then(m => m.Billing)
  },

  {
    path: 'pharmacy',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/pharmacy/pharmacy')
        .then(m => m.Pharmacy)
  },

  {
    path: 'laboratory',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/laboratory/laboratory')
        .then(m => m.Laboratory)
  },

  {
    path: 'reports',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/reports/reports')
        .then(m => m.Reports)
  },

  {
    path: 'beds',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/beds/beds')
        .then(m => m.Beds)
  },

  {
    path: 'departments',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/departments/departments')
        .then(m => m.Departments)
  },


  // =========================
  // FALLBACK
  // =========================

  {
    path: '**',
    redirectTo: 'login'
  }

];
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./auth/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'data-ingestion', 
    loadComponent: () => import('./data-integration/data-ingestion.component').then(m => m.DataIngestionComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'reports', 
    loadComponent: () => import('./data-integration/reports.component').then(m => m.ReportsComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'portfolios', 
    loadComponent: () => import('./portfolio-management/portfolio-list.component').then(m => m.PortfolioListComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'portfolios/create', 
    loadComponent: () => import('./portfolio-management/portfolio-create.component').then(m => m.PortfolioCreateComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'optimization', 
    loadComponent: () => import('./portfolio-management/optimization.component').then(m => m.OptimizationComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'analytics', 
    loadComponent: () => import('./portfolio-management/analytics.component').then(m => m.AnalyticsComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'access-control', 
    loadComponent: () => import('./security/access-control.component').then(m => m.AccessControlComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'security', 
    loadComponent: () => import('./security/security-settings.component').then(m => m.SecuritySettingsComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'audit', 
    loadComponent: () => import('./security/audit-log.component').then(m => m.AuditLogComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];
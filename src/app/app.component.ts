import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <div class="app-container">
      <nav class="navbar" *ngIf="authService.isAuthenticated()">
        <div class="nav-brand">Portfolio Management System</div>
        <ul class="nav-menu">
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/data-ingestion" routerLinkActive="active">Data Ingestion</a></li>
          <li><a routerLink="/reports" routerLinkActive="active">Reports</a></li>
          <li><a routerLink="/portfolios" routerLinkActive="active">Portfolios</a></li>
          <li><a routerLink="/optimization" routerLinkActive="active">Optimization</a></li>
          <li><a routerLink="/analytics" routerLinkActive="active">Analytics</a></li>
          <li><a routerLink="/access-control" routerLinkActive="active">Access Control</a></li>
          <li><a routerLink="/security" routerLinkActive="active">Security</a></li>
          <li><a routerLink="/audit" routerLinkActive="active">Audit</a></li>
          <li><a (click)="logout()" class="logout-btn">Logout</a></li>
        </ul>
      </nav>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container { min-height: 100vh; display: flex; flex-direction: column; }
    .navbar { background: #1976d2; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
    .nav-brand { font-size: 1.5rem; font-weight: bold; }
    .nav-menu { display: flex; list-style: none; gap: 1.5rem; margin: 0; padding: 0; }
    .nav-menu a { color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 4px; transition: background 0.3s; }
    .nav-menu a:hover, .nav-menu a.active { background: rgba(255,255,255,0.2); }
    .logout-btn { cursor: pointer; }
    .main-content { flex: 1; padding: 2rem; background: #f5f5f5; }
  `]
})
export class AppComponent {
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
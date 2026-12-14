import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PortfolioService, Portfolio } from '../services/portfolio.service';

@Component({
  selector: 'app-portfolio-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="portfolio-list">
      <div class="header">
        <h1>Portfolios</h1>
        <button class="btn btn-primary" routerLink="/portfolios/create">Create New Portfolio</button>
      </div>

      <div class="card">
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Objective</th>
              <th>Status</th>
              <th>Created Date</th>
              <th>Last Modified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let portfolio of portfolios">
              <td>{{ portfolio.name }}</td>
              <td>{{ portfolio.objective }}</td>
              <td><span [class]="'badge-' + portfolio.status.toLowerCase()">{{ portfolio.status }}</span></td>
              <td>{{ portfolio.createdDate | date:'short' }}</td>
              <td>{{ portfolio.lastModifiedDate | date:'short' }}</td>
              <td>
                <button class="btn btn-sm btn-primary" (click)="viewPortfolio(portfolio.id)">View</button>
                <button class="btn btn-sm btn-success" (click)="optimizePortfolio(portfolio.id)">Optimize</button>
                <button class="btn btn-sm btn-danger" (click)="deletePortfolio(portfolio.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .portfolio-list { }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .badge-active { background: #4caf50; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .badge-inactive { background: #9e9e9e; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.875rem; margin-right: 0.25rem; }
  `]
})
export class PortfolioListComponent implements OnInit {
  portfolios: Portfolio[] = [];
  successMessage = '';
  errorMessage = '';

  constructor(
    private portfolioService: PortfolioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPortfolios();
  }

  loadPortfolios(): void {
    this.portfolioService.getPortfolios().subscribe(portfolios => {
      this.portfolios = portfolios;
    });
  }

  viewPortfolio(id: number): void {
    this.router.navigate(['/portfolios', id]);
  }

  optimizePortfolio(id: number): void {
    this.router.navigate(['/optimization'], { queryParams: { portfolioId: id } });
  }

  deletePortfolio(id: number): void {
    if (confirm('Are you sure you want to delete this portfolio?')) {
      this.portfolioService.deletePortfolio(id).subscribe({
        next: () => {
          this.successMessage = 'Portfolio deleted successfully';
          this.loadPortfolios();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete portfolio';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }
}
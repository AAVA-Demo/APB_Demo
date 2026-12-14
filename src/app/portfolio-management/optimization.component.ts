import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PortfolioService, Portfolio, OptimizationRequest, OptimizationResult } from '../services/portfolio.service';

@Component({
  selector: 'app-optimization',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="optimization">
      <h1>Portfolio Optimization</h1>

      <div class="card">
        <h2>Run Optimization</h2>
        <form (ngSubmit)="runOptimization()" #optForm="ngForm">
          <div class="form-group">
            <label>Portfolio</label>
            <select class="form-control" [(ngModel)]="optimizationRequest.portfolioId" name="portfolio" required>
              <option value="">Select a portfolio</option>
              <option *ngFor="let portfolio of portfolios" [value]="portfolio.id">{{ portfolio.name }}</option>
            </select>
          </div>

          <div class="form-group">
            <label>Optimization Algorithm</label>
            <select class="form-control" [(ngModel)]="optimizationRequest.algorithm" name="algorithm" required>
              <option value="mean-variance">Mean-Variance</option>
              <option value="factor-based">Factor-Based</option>
              <option value="risk-parity">Risk Parity</option>
              <option value="black-litterman">Black-Litterman</option>
            </select>
          </div>

          <div class="form-group">
            <label>Objective</label>
            <select class="form-control" [(ngModel)]="optimizationRequest.objective" name="objective" required>
              <option value="maximize-return">Maximize Return</option>
              <option value="minimize-risk">Minimize Risk</option>
              <option value="maximize-sharpe">Maximize Sharpe Ratio</option>
            </select>
          </div>

          <button type="submit" class="btn btn-primary" [disabled]="!optForm.valid || optimizing">{{ optimizing ? 'Optimizing...' : 'Run Optimization' }}</button>
        </form>
      </div>

      <div class="card" *ngIf="currentResult">
        <h2>Optimization Result</h2>
        <div class="result-info">
          <p><strong>Algorithm:</strong> {{ currentResult.algorithm }}</p>
          <p><strong>Timestamp:</strong> {{ currentResult.timestamp | date:'short' }}</p>
          <p><strong>Reproducible:</strong> {{ currentResult.reproducible ? 'Yes' : 'No' }}</p>
        </div>
        <h3>Optimized Allocations</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Weight</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let allocation of currentResult.optimizedAllocations">
              <td>{{ allocation.instrumentName }}</td>
              <td>{{ allocation.weight }}%</td>
              <td>{{ allocation.quantity }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h2>Optimization History</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Algorithm</th>
              <th>Portfolio</th>
              <th>Reproducible</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let result of optimizationHistory">
              <td>{{ result.timestamp | date:'short' }}</td>
              <td>{{ result.algorithm }}</td>
              <td>Portfolio #{{ result.portfolioId }}</td>
              <td>{{ result.reproducible ? 'Yes' : 'No' }}</td>
              <td>
                <button class="btn btn-sm btn-primary" (click)="viewResult(result)">View</button>
                <button class="btn btn-sm btn-success" (click)="reproduceOptimization(result.id)">Reproduce</button>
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
    .optimization h1 { margin-bottom: 2rem; }
    .result-info p { margin: 0.5rem 0; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.875rem; margin-right: 0.25rem; }
  `]
})
export class OptimizationComponent implements OnInit {
  portfolios: Portfolio[] = [];
  optimizationRequest: OptimizationRequest = {
    portfolioId: 0,
    algorithm: 'mean-variance',
    constraints: [],
    objective: 'maximize-sharpe'
  };
  currentResult: OptimizationResult | null = null;
  optimizationHistory: OptimizationResult[] = [];
  optimizing = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private portfolioService: PortfolioService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadData();
    
    this.route.queryParams.subscribe(params => {
      if (params['portfolioId']) {
        this.optimizationRequest.portfolioId = +params['portfolioId'];
        this.loadOptimizationHistory(this.optimizationRequest.portfolioId);
      }
    });
  }

  loadData(): void {
    this.portfolioService.getPortfolios().subscribe(portfolios => {
      this.portfolios = portfolios;
    });
  }

  loadOptimizationHistory(portfolioId: number): void {
    this.portfolioService.getOptimizationHistory(portfolioId).subscribe(history => {
      this.optimizationHistory = history;
    });
  }

  runOptimization(): void {
    this.optimizing = true;
    this.portfolioService.optimizePortfolio(this.optimizationRequest).subscribe({
      next: (result) => {
        this.currentResult = result;
        this.successMessage = 'Optimization completed successfully';
        this.optimizing = false;
        this.loadOptimizationHistory(this.optimizationRequest.portfolioId);
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Optimization failed';
        this.optimizing = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  viewResult(result: OptimizationResult): void {
    this.currentResult = result;
  }

  reproduceOptimization(resultId: number): void {
    this.portfolioService.reproduceOptimization(resultId).subscribe({
      next: (result) => {
        this.currentResult = result;
        this.successMessage = 'Optimization reproduced successfully';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to reproduce optimization';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
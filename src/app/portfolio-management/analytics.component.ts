import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalyticsService, AnalyticsRequest, AnalyticsResult, Scenario, ScenarioAnalysisRequest } from '../services/analytics.service';
import { PortfolioService, Portfolio } from '../services/portfolio.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="analytics">
      <h1>Portfolio Analytics</h1>

      <div class="card">
        <h2>Calculate Analytics</h2>
        <form (ngSubmit)="calculateAnalytics()" #analyticsForm="ngForm">
          <div class="form-group">
            <label>Portfolio</label>
            <select class="form-control" [(ngModel)]="analyticsRequest.portfolioId" name="portfolio" required>
              <option value="">Select a portfolio</option>
              <option *ngFor="let portfolio of portfolios" [value]="portfolio.id">{{ portfolio.name }}</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!analyticsForm.valid || calculating">{{ calculating ? 'Calculating...' : 'Calculate Analytics' }}</button>
        </form>
      </div>

      <div class="card" *ngIf="analyticsResult">
        <h2>Analytics Results</h2>
        <div class="grid grid-3">
          <div class="metric-card">
            <h3>Risk Metrics</h3>
            <p><strong>Volatility:</strong> {{ analyticsResult.risk.volatility }}%</p>
            <p><strong>VaR:</strong> {{ analyticsResult.risk.var }}</p>
            <p><strong>CVaR:</strong> {{ analyticsResult.risk.cvar }}</p>
            <p><strong>Sharpe Ratio:</strong> {{ analyticsResult.risk.sharpeRatio }}</p>
          </div>
          <div class="metric-card">
            <h3>Performance Metrics</h3>
            <p><strong>Returns:</strong> {{ analyticsResult.performance.returns }}%</p>
            <p><strong>Cumulative Returns:</strong> {{ analyticsResult.performance.cumulativeReturns }}%</p>
            <p><strong>Alpha:</strong> {{ analyticsResult.performance.alpha }}</p>
            <p><strong>Beta:</strong> {{ analyticsResult.performance.beta }}</p>
          </div>
          <div class="metric-card">
            <h3>Exposures</h3>
            <div *ngFor="let sector of objectKeys(analyticsResult.exposures.sectorExposure)">
              <p><strong>{{ sector }}:</strong> {{ analyticsResult.exposures.sectorExposure[sector] }}%</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Scenario Analysis</h2>
        <form (ngSubmit)="runScenarioAnalysis()" #scenarioForm="ngForm">
          <div class="form-group">
            <label>Portfolio</label>
            <select class="form-control" [(ngModel)]="scenarioRequest.portfolioId" name="scenarioPortfolio" required>
              <option value="">Select a portfolio</option>
              <option *ngFor="let portfolio of portfolios" [value]="portfolio.id">{{ portfolio.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Scenarios</label>
            <div *ngFor="let scenario of scenarios" class="checkbox-item">
              <input type="checkbox" [id]="'scenario_' + scenario.id" [value]="scenario.id" (change)="toggleScenario(scenario.id, $event)">
              <label [for]="'scenario_' + scenario.id">{{ scenario.name }} - {{ scenario.description }}</label>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!scenarioForm.valid || runningScenario">{{ runningScenario ? 'Running...' : 'Run Scenario Analysis' }}</button>
        </form>
      </div>

      <div class="card" *ngIf="scenarioResults.length > 0">
        <h2>Scenario Analysis Results</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Scenario</th>
              <th>Impact</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let result of scenarioResults">
              <td>{{ result.scenarioName }}</td>
              <td>{{ result.impact | json }}</td>
              <td>{{ result.timestamp | date:'short' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .analytics h1 { margin-bottom: 2rem; }
    .metric-card { background: #f9f9f9; padding: 1rem; border-radius: 4px; }
    .metric-card h3 { margin-bottom: 1rem; color: #1976d2; }
    .metric-card p { margin: 0.5rem 0; }
    .checkbox-item { margin: 0.5rem 0; }
    .checkbox-item input { margin-right: 0.5rem; }
  `]
})
export class AnalyticsComponent implements OnInit {
  portfolios: Portfolio[] = [];
  scenarios: Scenario[] = [];
  analyticsRequest: AnalyticsRequest = {
    portfolioId: 0,
    metrics: ['risk', 'performance', 'exposures']
  };
  scenarioRequest: ScenarioAnalysisRequest = {
    portfolioId: 0,
    scenarioIds: []
  };
  analyticsResult: AnalyticsResult | null = null;
  scenarioResults: any[] = [];
  calculating = false;
  runningScenario = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private analyticsService: AnalyticsService,
    private portfolioService: PortfolioService
  ) {}

  objectKeys = Object.keys;

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.portfolioService.getPortfolios().subscribe(portfolios => {
      this.portfolios = portfolios;
    });

    this.analyticsService.getScenarios().subscribe(scenarios => {
      this.scenarios = scenarios;
    });
  }

  calculateAnalytics(): void {
    this.calculating = true;
    this.analyticsService.getAnalytics(this.analyticsRequest).subscribe({
      next: (result) => {
        this.analyticsResult = result;
        this.successMessage = 'Analytics calculated successfully';
        this.calculating = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to calculate analytics';
        this.calculating = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  toggleScenario(scenarioId: number, event: any): void {
    if (event.target.checked) {
      this.scenarioRequest.scenarioIds.push(scenarioId);
    } else {
      const index = this.scenarioRequest.scenarioIds.indexOf(scenarioId);
      if (index > -1) {
        this.scenarioRequest.scenarioIds.splice(index, 1);
      }
    }
  }

  runScenarioAnalysis(): void {
    this.runningScenario = true;
    this.analyticsService.runScenarioAnalysis(this.scenarioRequest).subscribe({
      next: (results) => {
        this.scenarioResults = results;
        this.successMessage = 'Scenario analysis completed successfully';
        this.runningScenario = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to run scenario analysis';
        this.runningScenario = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
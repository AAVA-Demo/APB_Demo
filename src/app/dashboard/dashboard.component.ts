import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../services/report.service';
import { PortfolioService } from '../services/portfolio.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <h1>Dashboard</h1>
      <div class="grid grid-4">
        <div class="card stat-card">
          <h3>Total Portfolios</h3>
          <p class="stat-value">{{ stats.totalPortfolios }}</p>
        </div>
        <div class="card stat-card">
          <h3>Active Pipelines</h3>
          <p class="stat-value">{{ stats.activePipelines }}</p>
        </div>
        <div class="card stat-card">
          <h3>Reports Generated</h3>
          <p class="stat-value">{{ stats.reportsGenerated }}</p>
        </div>
        <div class="card stat-card">
          <h3>Optimizations Run</h3>
          <p class="stat-value">{{ stats.optimizationsRun }}</p>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3>Recent Activity</h3>
          <div class="activity-list">
            <div class="activity-item" *ngFor="let activity of recentActivity">
              <span class="activity-time">{{ activity.timestamp | date:'short' }}</span>
              <span class="activity-desc">{{ activity.description }}</span>
            </div>
          </div>
        </div>
        <div class="card">
          <h3>Consolidated Portfolio View</h3>
          <div *ngIf="consolidatedData">
            <p><strong>Total AUM:</strong> {{ consolidatedData.totalAUM | currency }}</p>
            <p><strong>Average Return:</strong> {{ consolidatedData.avgReturn }}%</p>
            <p><strong>Risk Score:</strong> {{ consolidatedData.riskScore }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard h1 { margin-bottom: 2rem; }
    .stat-card { text-align: center; }
    .stat-card h3 { color: #666; font-size: 0.9rem; margin-bottom: 0.5rem; }
    .stat-value { font-size: 2rem; font-weight: bold; color: #1976d2; }
    .activity-list { max-height: 300px; overflow-y: auto; }
    .activity-item { padding: 0.5rem 0; border-bottom: 1px solid #eee; display: flex; gap: 1rem; }
    .activity-time { color: #999; font-size: 0.85rem; min-width: 120px; }
    .activity-desc { flex: 1; }
  `]
})
export class DashboardComponent implements OnInit {
  stats = {
    totalPortfolios: 0,
    activePipelines: 0,
    reportsGenerated: 0,
    optimizationsRun: 0
  };
  recentActivity: any[] = [];
  consolidatedData: any = null;

  constructor(
    private reportService: ReportService,
    private portfolioService: PortfolioService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.portfolioService.getPortfolios().subscribe(portfolios => {
      this.stats.totalPortfolios = portfolios.length;
    });

    this.reportService.getConsolidatedView().subscribe(data => {
      this.consolidatedData = data;
    });

    // Mock recent activity
    this.recentActivity = [
      { timestamp: new Date(), description: 'Portfolio optimization completed' },
      { timestamp: new Date(Date.now() - 3600000), description: 'Report generated: Monthly Performance' },
      { timestamp: new Date(Date.now() - 7200000), description: 'Data ingestion pipeline executed' },
      { timestamp: new Date(Date.now() - 10800000), description: 'New portfolio created' }
    ];
  }
}
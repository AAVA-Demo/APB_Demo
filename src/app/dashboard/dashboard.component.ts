import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../services/dashboard.service';
import { KpiData } from '../models/kpi.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="kpi-section">
      <h2 class="section-title">Dashboard KPIs</h2>
      
      <div class="loading" *ngIf="loading">Loading dashboard data...</div>
      <div class="error" *ngIf="error">{{ error }}</div>
      
      <div class="kpi-grid" *ngIf="!loading && !error">
        <div class="kpi-card">
          <h3>Monthly Spend</h3>
          <div class="value">{{ kpiData?.monthlySpend | currency }}</div>
          <p class="subtitle">Current month spending</p>
        </div>
        
        <div class="kpi-card">
          <h3>Total Credit Limit</h3>
          <div class="value">{{ kpiData?.totalCreditLimit | currency }}</div>
          <p class="subtitle">Combined limit across all cards</p>
        </div>
        
        <div class="kpi-card">
          <h3>Available Credit</h3>
          <div class="value">{{ kpiData?.availableCredit | currency }}</div>
          <p class="subtitle">Total available credit</p>
        </div>
        
        <div class="kpi-card">
          <h3>Outstanding Amount</h3>
          <div class="value">{{ kpiData?.outstandingAmount | currency }}</div>
          <p class="subtitle">Total amount owed</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .kpi-section {
      margin-bottom: 40px;
    }
    
    .subtitle {
      font-size: 0.85rem;
      opacity: 0.8;
      margin-top: 5px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  kpiData: KpiData | null = null;
  loading = true;
  error = '';

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadKpiData();
  }

  loadKpiData() {
    this.loading = true;
    this.dashboardService.getKpiData().subscribe({
      next: (data) => {
        this.kpiData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load KPI data';
        this.loading = false;
        console.error('Error loading KPI data:', err);
      }
    });
  }
}
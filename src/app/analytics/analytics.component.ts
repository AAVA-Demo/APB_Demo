import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../services/analytics.service';
import { MonthlyTrend, CategorySpend, CardSpend } from '../models/analytics.model';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analytics-section">
      <h2 class="section-title">Spend Analytics</h2>
      
      <div class="loading" *ngIf="loading">Loading analytics...</div>
      <div class="error" *ngIf="error">{{ error }}</div>
      
      <div *ngIf="!loading && !error">
        <!-- Monthly Spend Trends -->
        <div class="chart-container">
          <h3>Monthly Spend Trends</h3>
          <div class="chart-wrapper">
            <div class="trend-chart">
              <div *ngFor="let trend of monthlyTrends" class="trend-bar-wrapper">
                <div class="trend-bar" 
                     [style.height.%]="(trend.amount / maxMonthlySpend) * 100"
                     [title]="trend.month + ': ' + (trend.amount | currency)">
                  <span class="bar-label">{{ trend.amount | currency:'USD':'symbol':'1.0-0' }}</span>
                </div>
                <div class="trend-label">{{ trend.month }}</div>
                <div class="trend-outstanding" *ngIf="trend.outstandingBalance">
                  Outstanding: {{ trend.outstandingBalance | currency:'USD':'symbol':'1.0-0' }}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Card-Wise Spend Analysis -->
        <div class="chart-container">
          <h3>Card-Wise Spend Analysis</h3>
          <div class="card-spend-grid">
            <div *ngFor="let cardSpend of cardSpends" class="card-spend-item">
              <div class="card-spend-name">{{ cardSpend.cardName }}</div>
              <div class="card-spend-bar">
                <div class="bar-fill" 
                     [style.width.%]="(cardSpend.amount / maxCardSpend) * 100"
                     [style.background]="cardSpend.color"></div>
              </div>
              <div class="card-spend-amount">{{ cardSpend.amount | currency }}</div>
            </div>
          </div>
        </div>
        
        <!-- Category-Wise Spending -->
        <div class="chart-container">
          <h3>Category-Wise Spending</h3>
          <p class="chart-description">Click on a category to see detailed information</p>
          <div class="category-grid">
            <div *ngFor="let category of categorySpends" 
                 class="category-item"
                 [class.selected]="selectedCategory?.category === category.category"
                 (click)="selectCategory(category)">
              <div class="category-icon">{{ getCategoryIcon(category.category) }}</div>
              <div class="category-name">{{ category.category }}</div>
              <div class="category-amount">{{ category.amount | currency }}</div>
              <div class="category-percentage">{{ category.percentage }}%</div>
            </div>
          </div>
          
          <div class="category-detail" *ngIf="selectedCategory">
            <h4>{{ selectedCategory.category }} Details</h4>
            <p>Total Spend: {{ selectedCategory.amount | currency }}</p>
            <p>Percentage of Total: {{ selectedCategory.percentage }}%</p>
            <p>Transaction Count: {{ selectedCategory.transactionCount }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .analytics-section {
      margin-top: 40px;
    }
    
    .chart-description {
      color: #6c757d;
      font-size: 0.9rem;
      margin-bottom: 15px;
    }
    
    .trend-chart {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      height: 350px;
      padding: 20px;
      border-bottom: 2px solid #e9ecef;
    }
    
    .trend-bar-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      max-width: 100px;
    }
    
    .trend-bar {
      width: 60px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px 8px 0 0;
      position: relative;
      transition: all 0.3s ease;
      cursor: pointer;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding-top: 10px;
    }
    
    .trend-bar:hover {
      opacity: 0.8;
      transform: translateY(-5px);
    }
    
    .bar-label {
      color: white;
      font-size: 0.75rem;
      font-weight: bold;
    }
    
    .trend-label {
      margin-top: 10px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #2c3e50;
    }
    
    .trend-outstanding {
      margin-top: 5px;
      font-size: 0.75rem;
      color: #6c757d;
    }
    
    .card-spend-grid {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding: 20px;
    }
    
    .card-spend-item {
      display: grid;
      grid-template-columns: 150px 1fr 120px;
      align-items: center;
      gap: 15px;
    }
    
    .card-spend-name {
      font-weight: 600;
      color: #2c3e50;
    }
    
    .card-spend-bar {
      background: #e9ecef;
      height: 30px;
      border-radius: 15px;
      overflow: hidden;
    }
    
    .bar-fill {
      height: 100%;
      transition: width 0.5s ease;
      border-radius: 15px;
    }
    
    .card-spend-amount {
      font-weight: bold;
      color: #667eea;
      text-align: right;
    }
    
    .category-icon {
      font-size: 2rem;
      margin-bottom: 10px;
    }
    
    .category-percentage {
      font-size: 0.9rem;
      color: #6c757d;
      margin-top: 5px;
    }
    
    .category-detail {
      margin-top: 30px;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 10px;
    }
    
    .category-detail h4 {
      margin-bottom: 15px;
      font-size: 1.3rem;
    }
    
    .category-detail p {
      margin-bottom: 8px;
      font-size: 1rem;
    }
    
    @media (max-width: 768px) {
      .trend-chart {
        height: 250px;
        padding: 10px;
      }
      
      .trend-bar {
        width: 40px;
      }
      
      .card-spend-item {
        grid-template-columns: 1fr;
        gap: 10px;
      }
      
      .card-spend-amount {
        text-align: left;
      }
    }
  `]
})
export class AnalyticsComponent implements OnInit {
  monthlyTrends: MonthlyTrend[] = [];
  categorySpends: CategorySpend[] = [];
  cardSpends: CardSpend[] = [];
  selectedCategory: CategorySpend | null = null;
  loading = true;
  error = '';
  maxMonthlySpend = 0;
  maxCardSpend = 0;

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit() {
    this.loadAnalytics();
  }

  loadAnalytics() {
    this.loading = true;
    
    this.analyticsService.getMonthlyTrends().subscribe({
      next: (data) => {
        this.monthlyTrends = data;
        this.maxMonthlySpend = Math.max(...data.map(t => t.amount));
      },
      error: (err) => console.error('Error loading monthly trends:', err)
    });
    
    this.analyticsService.getCategorySpends().subscribe({
      next: (data) => {
        this.categorySpends = data;
      },
      error: (err) => console.error('Error loading category spends:', err)
    });
    
    this.analyticsService.getCardSpends().subscribe({
      next: (data) => {
        this.cardSpends = data;
        this.maxCardSpend = Math.max(...data.map(c => c.amount));
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load analytics';
        this.loading = false;
        console.error('Error loading card spends:', err);
      }
    });
  }

  selectCategory(category: CategorySpend) {
    this.selectedCategory = category;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'Food & Dining': '🍽️',
      'Fuel': '⛽',
      'Shopping': '🛍️',
      'Travel': '✈️',
      'Entertainment': '🎬',
      'Utilities': '💡',
      'Healthcare': '🏥',
      'Education': '📚',
      'Miscellaneous': '📦'
    };
    return icons[category] || '📦';
  }
}
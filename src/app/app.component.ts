import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CardsComponent } from './cards/cards.component';
import { AnalyticsComponent } from './analytics/analytics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DashboardComponent, CardsComponent, AnalyticsComponent],
  template: `
    <div class="container">
      <div class="dashboard-header">
        <h1>Credit Card Analysis Dashboard</h1>
        <p>Monitor your credit cards, spending, and financial insights</p>
      </div>
      
      <app-dashboard></app-dashboard>
      <app-cards></app-cards>
      <app-analytics></app-analytics>
    </div>
  `
})
export class AppComponent implements OnInit {
  ngOnInit() {
    console.log('Credit Card Analysis Dashboard initialized');
  }
}
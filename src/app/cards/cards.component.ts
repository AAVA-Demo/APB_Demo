import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardService } from '../services/card.service';
import { CreditCard } from '../models/card.model';

@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cards-section">
      <h2 class="section-title">My Credit Cards</h2>
      
      <div class="loading" *ngIf="loading">Loading cards...</div>
      <div class="error" *ngIf="error">{{ error }}</div>
      
      <div class="consolidated-overview" *ngIf="!loading && !error && cards.length > 1">
        <h3>Consolidated Overview</h3>
        <p>Managing {{ cards.length }} credit cards</p>
        <div class="overview-stats">
          <div class="stat">
            <span class="label">Total Limit:</span>
            <span class="value">{{ getTotalLimit() | currency }}</span>
          </div>
          <div class="stat">
            <span class="label">Total Available:</span>
            <span class="value">{{ getTotalAvailable() | currency }}</span>
          </div>
          <div class="stat">
            <span class="label">Total Outstanding:</span>
            <span class="value">{{ getTotalOutstanding() | currency }}</span>
          </div>
        </div>
      </div>
      
      <div class="card-list" *ngIf="!loading && !error">
        <div 
          *ngFor="let card of cards" 
          class="credit-card"
          [class.selected]="selectedCard?.id === card.id"
          (click)="selectCard(card)"
          [style.background]="card.gradient">
          <div class="card-header">
            <div>
              <div class="card-name">{{ card.name }}</div>
              <div class="card-type">{{ card.type }}</div>
            </div>
            <div class="card-logo">💳</div>
          </div>
          
          <div class="card-number">•••• •••• •••• {{ card.lastFourDigits }}</div>
          
          <div class="card-details">
            <div class="card-detail-row">
              <span class="card-detail-label">Credit Limit</span>
              <span class="card-detail-value">{{ card.creditLimit | currency }}</span>
            </div>
            <div class="card-detail-row">
              <span class="card-detail-label">Available Credit</span>
              <span class="card-detail-value">{{ card.availableCredit | currency }}</span>
            </div>
            <div class="card-detail-row">
              <span class="card-detail-label">Outstanding</span>
              <span class="card-detail-value">{{ card.outstandingAmount | currency }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="card-summary" *ngIf="!loading && !error && cards.length > 0">
        <h3>Card-Wise Summary</h3>
        <table class="summary-table">
          <thead>
            <tr>
              <th>Card Name</th>
              <th>Credit Limit</th>
              <th>Available Credit</th>
              <th>Outstanding Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let card of cards">
              <td>{{ card.name }}</td>
              <td>{{ card.creditLimit | currency }}</td>
              <td>{{ card.availableCredit | currency }}</td>
              <td>{{ card.outstandingAmount | currency }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .cards-section {
      margin-bottom: 40px;
    }
    
    .consolidated-overview {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 25px;
      border-radius: 10px;
      margin-bottom: 30px;
    }
    
    .consolidated-overview h3 {
      margin-bottom: 10px;
      font-size: 1.5rem;
    }
    
    .overview-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-top: 20px;
    }
    
    .stat {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    
    .stat .label {
      font-size: 0.9rem;
      opacity: 0.9;
    }
    
    .stat .value {
      font-size: 1.5rem;
      font-weight: bold;
    }
    
    .card-number {
      font-size: 1.2rem;
      letter-spacing: 2px;
      margin: 15px 0;
    }
    
    .card-summary {
      margin-top: 30px;
      background: #f8f9fa;
      padding: 25px;
      border-radius: 10px;
    }
    
    .card-summary h3 {
      margin-bottom: 20px;
      color: #2c3e50;
    }
    
    .summary-table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      border-radius: 8px;
      overflow: hidden;
    }
    
    .summary-table th,
    .summary-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e9ecef;
    }
    
    .summary-table th {
      background: #667eea;
      color: white;
      font-weight: 600;
    }
    
    .summary-table tr:last-child td {
      border-bottom: none;
    }
    
    .summary-table tr:hover {
      background: #f8f9fa;
    }
    
    @media (max-width: 768px) {
      .summary-table {
        font-size: 0.85rem;
      }
      
      .summary-table th,
      .summary-table td {
        padding: 8px;
      }
    }
  `]
})
export class CardsComponent implements OnInit {
  cards: CreditCard[] = [];
  selectedCard: CreditCard | null = null;
  loading = true;
  error = '';

  constructor(private cardService: CardService) {}

  ngOnInit() {
    this.loadCards();
  }

  loadCards() {
    this.loading = true;
    this.cardService.getCards().subscribe({
      next: (data) => {
        this.cards = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load cards';
        this.loading = false;
        console.error('Error loading cards:', err);
      }
    });
  }

  selectCard(card: CreditCard) {
    this.selectedCard = card;
    console.log('Selected card:', card);
  }

  getTotalLimit(): number {
    return this.cards.reduce((sum, card) => sum + card.creditLimit, 0);
  }

  getTotalAvailable(): number {
    return this.cards.reduce((sum, card) => sum + card.availableCredit, 0);
  }

  getTotalOutstanding(): number {
    return this.cards.reduce((sum, card) => sum + card.outstandingAmount, 0);
  }
}
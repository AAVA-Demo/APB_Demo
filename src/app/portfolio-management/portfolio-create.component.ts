import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PortfolioService, Portfolio, Allocation, Constraint } from '../services/portfolio.service';

@Component({
  selector: 'app-portfolio-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="portfolio-create">
      <h1>Create New Portfolio</h1>

      <div class="card">
        <form (ngSubmit)="createPortfolio()" #portfolioForm="ngForm">
          <div class="form-group">
            <label>Portfolio Name</label>
            <input type="text" class="form-control" [(ngModel)]="portfolio.name" name="name" required>
          </div>

          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" [(ngModel)]="portfolio.description" name="description" rows="3"></textarea>
          </div>

          <div class="form-group">
            <label>Investment Objective</label>
            <select class="form-control" [(ngModel)]="portfolio.objective" name="objective" required>
              <option value="growth">Growth</option>
              <option value="income">Income</option>
              <option value="balanced">Balanced</option>
              <option value="conservative">Conservative</option>
            </select>
          </div>

          <h3>Allocations</h3>
          <div class="allocations-section">
            <div *ngFor="let allocation of portfolio.allocations; let i = index" class="allocation-row">
              <input type="text" class="form-control" [(ngModel)]="allocation.instrumentName" [name]="'instrument_' + i" placeholder="Instrument Name">
              <input type="number" class="form-control" [(ngModel)]="allocation.weight" [name]="'weight_' + i" placeholder="Weight %" min="0" max="100">
              <input type="number" class="form-control" [(ngModel)]="allocation.quantity" [name]="'quantity_' + i" placeholder="Quantity" min="0">
              <button type="button" class="btn btn-sm btn-danger" (click)="removeAllocation(i)">Remove</button>
            </div>
            <button type="button" class="btn btn-secondary" (click)="addAllocation()">Add Allocation</button>
          </div>

          <h3>Constraints</h3>
          <div class="constraints-section">
            <div *ngFor="let constraint of portfolio.constraints; let i = index" class="constraint-row">
              <select class="form-control" [(ngModel)]="constraint.type" [name]="'constraintType_' + i">
                <option value="weight">Weight</option>
                <option value="risk">Risk</option>
                <option value="sector">Sector</option>
              </select>
              <input type="text" class="form-control" [(ngModel)]="constraint.parameter" [name]="'parameter_' + i" placeholder="Parameter">
              <select class="form-control" [(ngModel)]="constraint.operator" [name]="'operator_' + i">
                <option value="<="><=</option>
                <option value=">=">>=</option>
                <option value="=">=</option>
              </select>
              <input type="number" class="form-control" [(ngModel)]="constraint.value" [name]="'value_' + i" placeholder="Value">
              <button type="button" class="btn btn-sm btn-danger" (click)="removeConstraint(i)">Remove</button>
            </div>
            <button type="button" class="btn btn-secondary" (click)="addConstraint()">Add Constraint</button>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-success" [disabled]="!portfolioForm.valid || creating">{{ creating ? 'Creating...' : 'Create Portfolio' }}</button>
            <button type="button" class="btn btn-secondary" (click)="cancel()">Cancel</button>
          </div>
        </form>
      </div>

      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .portfolio-create h1 { margin-bottom: 2rem; }
    .allocation-row, .constraint-row { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; align-items: center; }
    .allocation-row input, .constraint-row input, .constraint-row select { flex: 1; }
    .allocations-section, .constraints-section { margin-bottom: 2rem; }
    .form-actions { display: flex; gap: 1rem; margin-top: 2rem; }
  `]
})
export class PortfolioCreateComponent implements OnInit {
  portfolio: Partial<Portfolio> = {
    name: '',
    description: '',
    objective: 'balanced',
    allocations: [],
    constraints: []
  };
  creating = false;
  errorMessage = '';

  constructor(
    private portfolioService: PortfolioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.addAllocation();
    this.addConstraint();
  }

  addAllocation(): void {
    this.portfolio.allocations!.push({
      instrumentId: 0,
      instrumentName: '',
      weight: 0,
      quantity: 0
    });
  }

  removeAllocation(index: number): void {
    this.portfolio.allocations!.splice(index, 1);
  }

  addConstraint(): void {
    this.portfolio.constraints!.push({
      type: 'weight',
      parameter: '',
      value: 0,
      operator: '<='
    });
  }

  removeConstraint(index: number): void {
    this.portfolio.constraints!.splice(index, 1);
  }

  createPortfolio(): void {
    this.creating = true;
    this.portfolioService.createPortfolio(this.portfolio).subscribe({
      next: (portfolio) => {
        this.router.navigate(['/portfolios']);
      },
      error: (err) => {
        this.errorMessage = 'Failed to create portfolio';
        this.creating = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/portfolios']);
  }
}
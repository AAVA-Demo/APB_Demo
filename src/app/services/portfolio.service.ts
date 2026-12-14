import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Portfolio {
  id: number;
  name: string;
  description: string;
  objective: string;
  createdDate: string;
  lastModifiedDate: string;
  status: string;
  allocations: Allocation[];
  constraints: Constraint[];
}

export interface Allocation {
  instrumentId: number;
  instrumentName: string;
  weight: number;
  quantity: number;
}

export interface Constraint {
  type: string;
  parameter: string;
  value: number;
  operator: string;
}

export interface OptimizationRequest {
  portfolioId: number;
  algorithm: string;
  constraints: Constraint[];
  objective: string;
}

export interface OptimizationResult {
  id: number;
  portfolioId: number;
  algorithm: string;
  timestamp: string;
  optimizedAllocations: Allocation[];
  metrics: any;
  reproducible: boolean;
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private apiUrl = 'http://localhost:5000/api/portfolios';

  constructor(private http: HttpClient) {}

  getPortfolios(): Observable<Portfolio[]> {
    return this.http.get<Portfolio[]>(`${this.apiUrl}`);
  }

  getPortfolio(id: number): Observable<Portfolio> {
    return this.http.get<Portfolio>(`${this.apiUrl}/${id}`);
  }

  createPortfolio(portfolio: Partial<Portfolio>): Observable<Portfolio> {
    return this.http.post<Portfolio>(`${this.apiUrl}`, portfolio);
  }

  updatePortfolio(id: number, portfolio: Partial<Portfolio>): Observable<Portfolio> {
    return this.http.put<Portfolio>(`${this.apiUrl}/${id}`, portfolio);
  }

  deletePortfolio(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  optimizePortfolio(request: OptimizationRequest): Observable<OptimizationResult> {
    return this.http.post<OptimizationResult>(`${this.apiUrl}/optimize`, request);
  }

  getOptimizationHistory(portfolioId: number): Observable<OptimizationResult[]> {
    return this.http.get<OptimizationResult[]>(`${this.apiUrl}/${portfolioId}/optimization-history`);
  }

  reproduceOptimization(resultId: number): Observable<OptimizationResult> {
    return this.http.post<OptimizationResult>(`${this.apiUrl}/optimization/${resultId}/reproduce`, {});
  }
}
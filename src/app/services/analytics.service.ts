import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonthlyTrend, CategorySpend, CardSpend } from '../models/analytics.model';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getMonthlyTrends(): Observable<MonthlyTrend[]> {
    return this.http.get<MonthlyTrend[]>(`${this.apiUrl}/analytics/monthly-trends`);
  }

  getCategorySpends(): Observable<CategorySpend[]> {
    return this.http.get<CategorySpend[]>(`${this.apiUrl}/analytics/category-spends`);
  }

  getCardSpends(): Observable<CardSpend[]> {
    return this.http.get<CardSpend[]>(`${this.apiUrl}/analytics/card-spends`);
  }
}
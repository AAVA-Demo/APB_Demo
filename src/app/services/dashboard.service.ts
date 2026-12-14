import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { KpiData } from '../models/kpi.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getKpiData(): Observable<KpiData> {
    return this.http.get<KpiData>(`${this.apiUrl}/dashboard/kpi`);
  }
}
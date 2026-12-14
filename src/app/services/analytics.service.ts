import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnalyticsRequest {
  portfolioId: number;
  metrics: string[];
  startDate?: string;
  endDate?: string;
}

export interface AnalyticsResult {
  portfolioId: number;
  timestamp: string;
  risk: RiskMetrics;
  performance: PerformanceMetrics;
  exposures: ExposureMetrics;
}

export interface RiskMetrics {
  volatility: number;
  var: number;
  cvar: number;
  sharpeRatio: number;
}

export interface PerformanceMetrics {
  returns: number;
  cumulativeReturns: number;
  alpha: number;
  beta: number;
}

export interface ExposureMetrics {
  sectorExposure: { [key: string]: number };
  geographicExposure: { [key: string]: number };
  assetClassExposure: { [key: string]: number };
}

export interface Scenario {
  id: number;
  name: string;
  description: string;
  parameters: any;
}

export interface ScenarioAnalysisRequest {
  portfolioId: number;
  scenarioIds: number[];
}

export interface ScenarioAnalysisResult {
  portfolioId: number;
  scenarioId: number;
  scenarioName: string;
  impact: any;
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private apiUrl = 'http://localhost:5000/api/analytics';

  constructor(private http: HttpClient) {}

  getAnalytics(request: AnalyticsRequest): Observable<AnalyticsResult> {
    return this.http.post<AnalyticsResult>(`${this.apiUrl}/calculate`, request);
  }

  getScenarios(): Observable<Scenario[]> {
    return this.http.get<Scenario[]>(`${this.apiUrl}/scenarios`);
  }

  runScenarioAnalysis(request: ScenarioAnalysisRequest): Observable<ScenarioAnalysisResult[]> {
    return this.http.post<ScenarioAnalysisResult[]>(`${this.apiUrl}/scenario-analysis`, request);
  }

  generateScenarioReport(portfolioId: number, scenarioIds: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/scenario-report`, { portfolioId, scenarioIds });
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ReportTemplate {
  id: number;
  name: string;
  description: string;
  category: string;
  requiredRole: string;
  parameters: ReportParameter[];
}

export interface ReportParameter {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: any;
}

export interface Report {
  id: number;
  templateId: number;
  name: string;
  generatedDate: string;
  generatedBy: string;
  status: string;
  data: any;
}

export interface ExportRequest {
  reportId: number;
  format: string;
  destination: string;
}

@Injectable({ providedIn: 'root' })
export class ReportService {
  private apiUrl = 'http://localhost:5000/api/reports';

  constructor(private http: HttpClient) {}

  getTemplates(): Observable<ReportTemplate[]> {
    return this.http.get<ReportTemplate[]>(`${this.apiUrl}/templates`);
  }

  generateReport(templateId: number, parameters: any): Observable<Report> {
    return this.http.post<Report>(`${this.apiUrl}/generate`, { templateId, parameters });
  }

  getReports(): Observable<Report[]> {
    return this.http.get<Report[]>(`${this.apiUrl}`);
  }

  getReport(id: number): Observable<Report> {
    return this.http.get<Report>(`${this.apiUrl}/${id}`);
  }

  exportReport(request: ExportRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/export`, request);
  }

  getConsolidatedView(): Observable<any> {
    return this.http.get(`${this.apiUrl}/consolidated`);
  }
}
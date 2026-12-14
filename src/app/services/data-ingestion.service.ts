import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DataSource {
  id: number;
  name: string;
  type: string;
  connectionString: string;
  isActive: boolean;
  lastIngestionDate?: string;
}

export interface IngestionPipeline {
  id: number;
  sourceId: number;
  name: string;
  schedule: string;
  status: string;
  validationRules: string[];
  transformationRules: string[];
}

export interface IngestionResult {
  pipelineId: number;
  recordsProcessed: number;
  recordsValid: number;
  recordsInvalid: number;
  errors: string[];
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class DataIngestionService {
  private apiUrl = 'http://localhost:5000/api/data-ingestion';

  constructor(private http: HttpClient) {}

  getDataSources(): Observable<DataSource[]> {
    return this.http.get<DataSource[]>(`${this.apiUrl}/sources`);
  }

  createDataSource(source: Partial<DataSource>): Observable<DataSource> {
    return this.http.post<DataSource>(`${this.apiUrl}/sources`, source);
  }

  updateDataSource(id: number, source: Partial<DataSource>): Observable<DataSource> {
    return this.http.put<DataSource>(`${this.apiUrl}/sources/${id}`, source);
  }

  deleteDataSource(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sources/${id}`);
  }

  getPipelines(): Observable<IngestionPipeline[]> {
    return this.http.get<IngestionPipeline[]>(`${this.apiUrl}/pipelines`);
  }

  createPipeline(pipeline: Partial<IngestionPipeline>): Observable<IngestionPipeline> {
    return this.http.post<IngestionPipeline>(`${this.apiUrl}/pipelines`, pipeline);
  }

  activatePipeline(id: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/pipelines/${id}/activate`, {});
  }

  runPipeline(id: number): Observable<IngestionResult> {
    return this.http.post<IngestionResult>(`${this.apiUrl}/pipelines/${id}/run`, {});
  }

  getIngestionHistory(pipelineId: number): Observable<IngestionResult[]> {
    return this.http.get<IngestionResult[]>(`${this.apiUrl}/pipelines/${pipelineId}/history`);
  }
}
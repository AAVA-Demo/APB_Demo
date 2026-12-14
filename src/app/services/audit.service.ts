import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AuditLog {
  id: number;
  timestamp: string;
  userId: number;
  username: string;
  action: string;
  resourceType: string;
  resourceId: number;
  details: string;
  ipAddress: string;
  userAgent: string;
}

export interface AuditFilter {
  startDate?: string;
  endDate?: string;
  userId?: number;
  action?: string;
  resourceType?: string;
}

@Injectable({ providedIn: 'root' })
export class AuditService {
  private apiUrl = 'http://localhost:5000/api/audit';

  constructor(private http: HttpClient) {}

  getAuditLogs(filter?: AuditFilter): Observable<AuditLog[]> {
    return this.http.get<AuditLog[]>(`${this.apiUrl}/logs`, { params: filter as any });
  }

  getAuditLog(id: number): Observable<AuditLog> {
    return this.http.get<AuditLog>(`${this.apiUrl}/logs/${id}`);
  }

  exportAuditLogs(filter?: AuditFilter): Observable<Blob> {
    return this.http.post(`${this.apiUrl}/export`, filter, { responseType: 'blob' });
  }
}
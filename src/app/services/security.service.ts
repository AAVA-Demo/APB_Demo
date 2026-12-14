import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SSOConfiguration {
  id: number;
  provider: string;
  clientId: string;
  authority: string;
  redirectUri: string;
  isEnabled: boolean;
}

export interface EncryptionSettings {
  encryptionProtocol: string;
  certificatePath: string;
  enforceHttps: boolean;
  dataAtRestEncryption: boolean;
}

export interface AccessAttempt {
  id: number;
  userId: number;
  username: string;
  resourceId: number;
  resourceType: string;
  action: string;
  result: string;
  timestamp: string;
  ipAddress: string;
}

@Injectable({ providedIn: 'root' })
export class SecurityService {
  private apiUrl = 'http://localhost:5000/api/security';

  constructor(private http: HttpClient) {}

  getSSOConfiguration(): Observable<SSOConfiguration> {
    return this.http.get<SSOConfiguration>(`${this.apiUrl}/sso`);
  }

  updateSSOConfiguration(config: Partial<SSOConfiguration>): Observable<SSOConfiguration> {
    return this.http.put<SSOConfiguration>(`${this.apiUrl}/sso`, config);
  }

  getEncryptionSettings(): Observable<EncryptionSettings> {
    return this.http.get<EncryptionSettings>(`${this.apiUrl}/encryption`);
  }

  updateEncryptionSettings(settings: Partial<EncryptionSettings>): Observable<EncryptionSettings> {
    return this.http.put<EncryptionSettings>(`${this.apiUrl}/encryption`, settings);
  }

  getAccessAttempts(filters?: any): Observable<AccessAttempt[]> {
    return this.http.get<AccessAttempt[]>(`${this.apiUrl}/access-attempts`, { params: filters });
  }

  verifyEncryptedConnection(): Observable<{ isEncrypted: boolean; protocol: string }> {
    return this.http.get<{ isEncrypted: boolean; protocol: string }>(`${this.apiUrl}/verify-encryption`);
  }
}
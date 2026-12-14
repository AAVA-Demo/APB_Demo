import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SecurityService, SSOConfiguration, EncryptionSettings, AccessAttempt } from '../services/security.service';

@Component({
  selector: 'app-security-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="security-settings">
      <h1>Security Settings</h1>

      <div class="card">
        <h2>SSO Configuration</h2>
        <form (ngSubmit)="updateSSOConfiguration()" #ssoForm="ngForm" *ngIf="ssoConfig">
          <div class="form-group">
            <label>Provider</label>
            <input type="text" class="form-control" [(ngModel)]="ssoConfig.provider" name="provider" required>
          </div>
          <div class="form-group">
            <label>Client ID</label>
            <input type="text" class="form-control" [(ngModel)]="ssoConfig.clientId" name="clientId" required>
          </div>
          <div class="form-group">
            <label>Authority</label>
            <input type="text" class="form-control" [(ngModel)]="ssoConfig.authority" name="authority" required>
          </div>
          <div class="form-group">
            <label>Redirect URI</label>
            <input type="text" class="form-control" [(ngModel)]="ssoConfig.redirectUri" name="redirectUri" required>
          </div>
          <div class="form-group">
            <label>
              <input type="checkbox" [(ngModel)]="ssoConfig.isEnabled" name="isEnabled">
              Enable SSO
            </label>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!ssoForm.valid">Update SSO Configuration</button>
        </form>
      </div>

      <div class="card">
        <h2>Encryption Settings</h2>
        <form (ngSubmit)="updateEncryptionSettings()" #encForm="ngForm" *ngIf="encryptionSettings">
          <div class="form-group">
            <label>Encryption Protocol</label>
            <select class="form-control" [(ngModel)]="encryptionSettings.encryptionProtocol" name="protocol" required>
              <option value="TLS1.2">TLS 1.2</option>
              <option value="TLS1.3">TLS 1.3</option>
            </select>
          </div>
          <div class="form-group">
            <label>Certificate Path</label>
            <input type="text" class="form-control" [(ngModel)]="encryptionSettings.certificatePath" name="certPath" required>
          </div>
          <div class="form-group">
            <label>
              <input type="checkbox" [(ngModel)]="encryptionSettings.enforceHttps" name="enforceHttps">
              Enforce HTTPS
            </label>
          </div>
          <div class="form-group">
            <label>
              <input type="checkbox" [(ngModel)]="encryptionSettings.dataAtRestEncryption" name="dataAtRest">
              Data at Rest Encryption
            </label>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!encForm.valid">Update Encryption Settings</button>
        </form>

        <div class="encryption-status" *ngIf="encryptionStatus">
          <h3>Connection Status</h3>
          <p><strong>Encrypted:</strong> <span [class]="encryptionStatus.isEncrypted ? 'status-success' : 'status-error'">{{ encryptionStatus.isEncrypted ? 'Yes' : 'No' }}</span></p>
          <p><strong>Protocol:</strong> {{ encryptionStatus.protocol }}</p>
        </div>
      </div>

      <div class="card">
        <h2>Access Attempts</h2>
        <button class="btn btn-primary" (click)="loadAccessAttempts()">Refresh</button>
        <table class="table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Resource</th>
              <th>Action</th>
              <th>Result</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let attempt of accessAttempts" [class.denied]="attempt.result === 'denied'">
              <td>{{ attempt.timestamp | date:'short' }}</td>
              <td>{{ attempt.username }}</td>
              <td>{{ attempt.resourceType }} #{{ attempt.resourceId }}</td>
              <td>{{ attempt.action }}</td>
              <td><span [class]="'badge-' + attempt.result">{{ attempt.result }}</span></td>
              <td>{{ attempt.ipAddress }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .security-settings h1 { margin-bottom: 2rem; }
    .encryption-status { margin-top: 1rem; padding: 1rem; background: #f9f9f9; border-radius: 4px; }
    .status-success { color: #4caf50; font-weight: bold; }
    .status-error { color: #f44336; font-weight: bold; }
    .denied { background: #ffebee; }
    .badge-allowed { background: #4caf50; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .badge-denied { background: #f44336; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
  `]
})
export class SecuritySettingsComponent implements OnInit {
  ssoConfig: SSOConfiguration | null = null;
  encryptionSettings: EncryptionSettings | null = null;
  encryptionStatus: { isEncrypted: boolean; protocol: string } | null = null;
  accessAttempts: AccessAttempt[] = [];
  successMessage = '';
  errorMessage = '';

  constructor(private securityService: SecurityService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.securityService.getSSOConfiguration().subscribe(config => {
      this.ssoConfig = config;
    });

    this.securityService.getEncryptionSettings().subscribe(settings => {
      this.encryptionSettings = settings;
    });

    this.securityService.verifyEncryptedConnection().subscribe(status => {
      this.encryptionStatus = status;
    });

    this.loadAccessAttempts();
  }

  loadAccessAttempts(): void {
    this.securityService.getAccessAttempts().subscribe(attempts => {
      this.accessAttempts = attempts;
    });
  }

  updateSSOConfiguration(): void {
    if (!this.ssoConfig) return;

    this.securityService.updateSSOConfiguration(this.ssoConfig).subscribe({
      next: () => {
        this.successMessage = 'SSO configuration updated successfully';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to update SSO configuration';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  updateEncryptionSettings(): void {
    if (!this.encryptionSettings) return;

    this.securityService.updateEncryptionSettings(this.encryptionSettings).subscribe({
      next: () => {
        this.successMessage = 'Encryption settings updated successfully';
        this.loadData();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to update encryption settings';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditService, AuditLog, AuditFilter } from '../services/audit.service';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="audit-log">
      <h1>Audit Log</h1>

      <div class="card">
        <h2>Filter Audit Logs</h2>
        <form (ngSubmit)="applyFilter()" #filterForm="ngForm">
          <div class="grid grid-3">
            <div class="form-group">
              <label>Start Date</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="filter.startDate" name="startDate">
            </div>
            <div class="form-group">
              <label>End Date</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="filter.endDate" name="endDate">
            </div>
            <div class="form-group">
              <label>User ID</label>
              <input type="number" class="form-control" [(ngModel)]="filter.userId" name="userId">
            </div>
          </div>
          <div class="grid grid-2">
            <div class="form-group">
              <label>Action</label>
              <select class="form-control" [(ngModel)]="filter.action" name="action">
                <option value="">All Actions</option>
                <option value="create">Create</option>
                <option value="update">Update</option>
                <option value="delete">Delete</option>
                <option value="access">Access</option>
                <option value="permission_change">Permission Change</option>
              </select>
            </div>
            <div class="form-group">
              <label>Resource Type</label>
              <select class="form-control" [(ngModel)]="filter.resourceType" name="resourceType">
                <option value="">All Resources</option>
                <option value="portfolio">Portfolio</option>
                <option value="report">Report</option>
                <option value="user">User</option>
                <option value="role">Role</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">Apply Filter</button>
          <button type="button" class="btn btn-secondary" (click)="resetFilter()">Reset</button>
          <button type="button" class="btn btn-success" (click)="exportLogs()">Export</button>
        </form>
      </div>

      <div class="card">
        <h2>Audit Logs</h2>
        <div class="table-container">
          <table class="table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Details</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let log of auditLogs">
                <td>{{ log.timestamp | date:'short' }}</td>
                <td>{{ log.username }} (ID: {{ log.userId }})</td>
                <td><span class="badge-action">{{ log.action }}</span></td>
                <td>{{ log.resourceType }} #{{ log.resourceId }}</td>
                <td>{{ log.details }}</td>
                <td>{{ log.ipAddress }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .audit-log h1 { margin-bottom: 2rem; }
    .table-container { max-height: 600px; overflow-y: auto; }
    .badge-action { background: #2196f3; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.85rem; }
  `]
})
export class AuditLogComponent implements OnInit {
  auditLogs: AuditLog[] = [];
  filter: AuditFilter = {};
  successMessage = '';
  errorMessage = '';

  constructor(private auditService: AuditService) {}

  ngOnInit(): void {
    this.loadAuditLogs();
  }

  loadAuditLogs(): void {
    this.auditService.getAuditLogs(this.filter).subscribe({
      next: (logs) => {
        this.auditLogs = logs;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load audit logs';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  applyFilter(): void {
    this.loadAuditLogs();
  }

  resetFilter(): void {
    this.filter = {};
    this.loadAuditLogs();
  }

  exportLogs(): void {
    this.auditService.exportAuditLogs(this.filter).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `audit-logs-${new Date().getTime()}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        this.successMessage = 'Audit logs exported successfully';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to export audit logs';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
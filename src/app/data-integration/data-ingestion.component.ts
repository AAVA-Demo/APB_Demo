import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataIngestionService, DataSource, IngestionPipeline } from '../services/data-ingestion.service';

@Component({
  selector: 'app-data-ingestion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="data-ingestion">
      <h1>Data Ingestion Management</h1>
      
      <div class="card">
        <h2>Data Sources</h2>
        <button class="btn btn-primary" (click)="showSourceForm = !showSourceForm">Add Data Source</button>
        
        <div class="form-container" *ngIf="showSourceForm">
          <form (ngSubmit)="createSource()" #sourceForm="ngForm">
            <div class="form-group">
              <label>Name</label>
              <input type="text" class="form-control" [(ngModel)]="newSource.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Type</label>
              <select class="form-control" [(ngModel)]="newSource.type" name="type" required>
                <option value="API">API</option>
                <option value="Database">Database</option>
                <option value="File">File</option>
              </select>
            </div>
            <div class="form-group">
              <label>Connection String</label>
              <input type="text" class="form-control" [(ngModel)]="newSource.connectionString" name="connectionString" required>
            </div>
            <button type="submit" class="btn btn-success" [disabled]="!sourceForm.valid">Create Source</button>
            <button type="button" class="btn btn-secondary" (click)="showSourceForm = false">Cancel</button>
          </form>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Last Ingestion</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let source of dataSources">
              <td>{{ source.name }}</td>
              <td>{{ source.type }}</td>
              <td><span [class]="source.isActive ? 'badge-success' : 'badge-inactive'">{{ source.isActive ? 'Active' : 'Inactive' }}</span></td>
              <td>{{ source.lastIngestionDate | date:'short' }}</td>
              <td>
                <button class="btn btn-sm btn-danger" (click)="deleteSource(source.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h2>Ingestion Pipelines</h2>
        <button class="btn btn-primary" (click)="showPipelineForm = !showPipelineForm">Create Pipeline</button>
        
        <div class="form-container" *ngIf="showPipelineForm">
          <form (ngSubmit)="createPipeline()" #pipelineForm="ngForm">
            <div class="form-group">
              <label>Name</label>
              <input type="text" class="form-control" [(ngModel)]="newPipeline.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Source</label>
              <select class="form-control" [(ngModel)]="newPipeline.sourceId" name="sourceId" required>
                <option *ngFor="let source of dataSources" [value]="source.id">{{ source.name }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Schedule</label>
              <input type="text" class="form-control" [(ngModel)]="newPipeline.schedule" name="schedule" placeholder="e.g., 0 0 * * *" required>
            </div>
            <button type="submit" class="btn btn-success" [disabled]="!pipelineForm.valid">Create Pipeline</button>
            <button type="button" class="btn btn-secondary" (click)="showPipelineForm = false">Cancel</button>
          </form>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Schedule</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let pipeline of pipelines">
              <td>{{ pipeline.name }}</td>
              <td>{{ pipeline.schedule }}</td>
              <td>{{ pipeline.status }}</td>
              <td>
                <button class="btn btn-sm btn-primary" (click)="runPipeline(pipeline.id)">Run</button>
                <button class="btn btn-sm btn-success" (click)="activatePipeline(pipeline.id)">Activate</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .data-ingestion h1 { margin-bottom: 2rem; }
    .form-container { margin: 1rem 0; padding: 1rem; background: #f9f9f9; border-radius: 4px; }
    .badge-success { background: #4caf50; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .badge-inactive { background: #9e9e9e; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.875rem; margin-right: 0.25rem; }
  `]
})
export class DataIngestionComponent implements OnInit {
  dataSources: DataSource[] = [];
  pipelines: IngestionPipeline[] = [];
  showSourceForm = false;
  showPipelineForm = false;
  newSource: Partial<DataSource> = {};
  newPipeline: Partial<IngestionPipeline> = {};
  successMessage = '';
  errorMessage = '';

  constructor(private dataIngestionService: DataIngestionService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.dataIngestionService.getDataSources().subscribe(sources => {
      this.dataSources = sources;
    });

    this.dataIngestionService.getPipelines().subscribe(pipelines => {
      this.pipelines = pipelines;
    });
  }

  createSource(): void {
    this.dataIngestionService.createDataSource(this.newSource).subscribe({
      next: () => {
        this.successMessage = 'Data source created successfully';
        this.showSourceForm = false;
        this.newSource = {};
        this.loadData();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to create data source';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  deleteSource(id: number): void {
    if (confirm('Are you sure you want to delete this data source?')) {
      this.dataIngestionService.deleteDataSource(id).subscribe({
        next: () => {
          this.successMessage = 'Data source deleted successfully';
          this.loadData();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete data source';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  createPipeline(): void {
    this.dataIngestionService.createPipeline(this.newPipeline).subscribe({
      next: () => {
        this.successMessage = 'Pipeline created successfully';
        this.showPipelineForm = false;
        this.newPipeline = {};
        this.loadData();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to create pipeline';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  activatePipeline(id: number): void {
    this.dataIngestionService.activatePipeline(id).subscribe({
      next: () => {
        this.successMessage = 'Pipeline activated successfully';
        this.loadData();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to activate pipeline';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  runPipeline(id: number): void {
    this.dataIngestionService.runPipeline(id).subscribe({
      next: (result) => {
        this.successMessage = `Pipeline executed: ${result.recordsValid} valid records, ${result.recordsInvalid} invalid records`;
        this.loadData();
        setTimeout(() => this.successMessage = '', 5000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to run pipeline';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
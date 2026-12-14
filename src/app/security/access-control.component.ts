import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccessControlService, Role, Permission, UserPermission } from '../services/access-control.service';

@Component({
  selector: 'app-access-control',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="access-control">
      <h1>Access Control Management</h1>

      <div class="card">
        <h2>Roles</h2>
        <button class="btn btn-primary" (click)="showRoleForm = !showRoleForm">Create Role</button>
        
        <div class="form-container" *ngIf="showRoleForm">
          <form (ngSubmit)="createRole()" #roleForm="ngForm">
            <div class="form-group">
              <label>Role Name</label>
              <input type="text" class="form-control" [(ngModel)]="newRole.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea class="form-control" [(ngModel)]="newRole.description" name="description" rows="2"></textarea>
            </div>
            <div class="form-group">
              <label>Permissions</label>
              <div *ngFor="let permission of permissions" class="checkbox-item">
                <input type="checkbox" [id]="'perm_' + permission.id" [value]="permission.id" (change)="togglePermission(permission.name, $event)">
                <label [for]="'perm_' + permission.id">{{ permission.name }} ({{ permission.resource }}/{{ permission.action }})</label>
              </div>
            </div>
            <button type="submit" class="btn btn-success" [disabled]="!roleForm.valid">Create Role</button>
            <button type="button" class="btn btn-secondary" (click)="showRoleForm = false">Cancel</button>
          </form>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Permissions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let role of roles">
              <td>{{ role.name }}</td>
              <td>{{ role.description }}</td>
              <td>{{ role.permissions.length }} permissions</td>
              <td>
                <button class="btn btn-sm btn-primary" (click)="editRole(role)">Edit</button>
                <button class="btn btn-sm btn-danger" (click)="deleteRole(role.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h2>User Permissions</h2>
        <form (ngSubmit)="loadUserPermissions()" #userForm="ngForm">
          <div class="form-group">
            <label>User ID</label>
            <input type="number" class="form-control" [(ngModel)]="selectedUserId" name="userId" required>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!userForm.valid">Load User Permissions</button>
        </form>

        <div *ngIf="userPermissions" class="user-permissions-detail">
          <h3>User: {{ userPermissions.username }}</h3>
          <div class="permission-section">
            <h4>Assigned Roles</h4>
            <ul>
              <li *ngFor="let role of userPermissions.roles">{{ role }}</li>
            </ul>
          </div>
          <div class="permission-section">
            <h4>Direct Permissions</h4>
            <ul>
              <li *ngFor="let perm of userPermissions.directPermissions">{{ perm }}</li>
            </ul>
          </div>
          <div class="permission-section">
            <h4>Effective Permissions</h4>
            <ul>
              <li *ngFor="let perm of userPermissions.effectivePermissions">{{ perm }}</li>
            </ul>
          </div>
          <button class="btn btn-primary" (click)="showUpdatePermissionsForm = true">Update Permissions</button>
        </div>

        <div class="form-container" *ngIf="showUpdatePermissionsForm && userPermissions">
          <h3>Update User Permissions</h3>
          <form (ngSubmit)="updateUserPermissions()">
            <div class="form-group">
              <label>Roles</label>
              <div *ngFor="let role of roles" class="checkbox-item">
                <input type="checkbox" [id]="'role_' + role.id" [checked]="userPermissions.roles.includes(role.name)" (change)="toggleUserRole(role.name, $event)">
                <label [for]="'role_' + role.id">{{ role.name }}</label>
              </div>
            </div>
            <button type="submit" class="btn btn-success">Update</button>
            <button type="button" class="btn btn-secondary" (click)="showUpdatePermissionsForm = false">Cancel</button>
          </form>
        </div>
      </div>

      <div class="alert alert-success" *ngIf="successMessage">{{ successMessage }}</div>
      <div class="alert alert-error" *ngIf="errorMessage">{{ errorMessage }}</div>
    </div>
  `,
  styles: [`
    .access-control h1 { margin-bottom: 2rem; }
    .form-container { margin: 1rem 0; padding: 1rem; background: #f9f9f9; border-radius: 4px; }
    .checkbox-item { margin: 0.5rem 0; }
    .checkbox-item input { margin-right: 0.5rem; }
    .user-permissions-detail { margin-top: 1rem; padding: 1rem; background: #f9f9f9; border-radius: 4px; }
    .permission-section { margin: 1rem 0; }
    .permission-section h4 { margin-bottom: 0.5rem; color: #1976d2; }
    .permission-section ul { list-style: none; padding-left: 0; }
    .permission-section li { padding: 0.25rem 0; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.875rem; margin-right: 0.25rem; }
  `]
})
export class AccessControlComponent implements OnInit {
  roles: Role[] = [];
  permissions: Permission[] = [];
  userPermissions: UserPermission | null = null;
  showRoleForm = false;
  showUpdatePermissionsForm = false;
  newRole: Partial<Role> = { permissions: [] };
  selectedUserId: number = 0;
  updatedUserRoles: string[] = [];
  successMessage = '';
  errorMessage = '';

  constructor(private accessControlService: AccessControlService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.accessControlService.getRoles().subscribe(roles => {
      this.roles = roles;
    });

    this.accessControlService.getPermissions().subscribe(permissions => {
      this.permissions = permissions;
    });
  }

  togglePermission(permissionName: string, event: any): void {
    if (event.target.checked) {
      this.newRole.permissions!.push(permissionName);
    } else {
      const index = this.newRole.permissions!.indexOf(permissionName);
      if (index > -1) {
        this.newRole.permissions!.splice(index, 1);
      }
    }
  }

  createRole(): void {
    this.accessControlService.createRole(this.newRole).subscribe({
      next: () => {
        this.successMessage = 'Role created successfully';
        this.showRoleForm = false;
        this.newRole = { permissions: [] };
        this.loadData();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to create role';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  editRole(role: Role): void {
    this.newRole = { ...role };
    this.showRoleForm = true;
  }

  deleteRole(id: number): void {
    if (confirm('Are you sure you want to delete this role?')) {
      this.accessControlService.deleteRole(id).subscribe({
        next: () => {
          this.successMessage = 'Role deleted successfully';
          this.loadData();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete role';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  loadUserPermissions(): void {
    this.accessControlService.getUserPermissions(this.selectedUserId).subscribe({
      next: (permissions) => {
        this.userPermissions = permissions;
        this.updatedUserRoles = [...permissions.roles];
      },
      error: (err) => {
        this.errorMessage = 'Failed to load user permissions';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  toggleUserRole(roleName: string, event: any): void {
    if (event.target.checked) {
      if (!this.updatedUserRoles.includes(roleName)) {
        this.updatedUserRoles.push(roleName);
      }
    } else {
      const index = this.updatedUserRoles.indexOf(roleName);
      if (index > -1) {
        this.updatedUserRoles.splice(index, 1);
      }
    }
  }

  updateUserPermissions(): void {
    if (!this.userPermissions) return;

    this.accessControlService.updateUserPermissions(
      this.userPermissions.userId,
      this.updatedUserRoles,
      this.userPermissions.directPermissions
    ).subscribe({
      next: () => {
        this.successMessage = 'User permissions updated successfully';
        this.showUpdatePermissionsForm = false;
        this.loadUserPermissions();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to update user permissions';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}
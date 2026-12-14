import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string[];
}

export interface Permission {
  id: number;
  name: string;
  resource: string;
  action: string;
}

export interface UserPermission {
  userId: number;
  username: string;
  roles: string[];
  directPermissions: string[];
  effectivePermissions: string[];
}

@Injectable({ providedIn: 'root' })
export class AccessControlService {
  private apiUrl = 'http://localhost:5000/api/access-control';

  constructor(private http: HttpClient) {}

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.apiUrl}/roles`);
  }

  createRole(role: Partial<Role>): Observable<Role> {
    return this.http.post<Role>(`${this.apiUrl}/roles`, role);
  }

  updateRole(id: number, role: Partial<Role>): Observable<Role> {
    return this.http.put<Role>(`${this.apiUrl}/roles/${id}`, role);
  }

  deleteRole(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/roles/${id}`);
  }

  getPermissions(): Observable<Permission[]> {
    return this.http.get<Permission[]>(`${this.apiUrl}/permissions`);
  }

  assignRolePermissions(roleId: number, permissionIds: number[]): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/roles/${roleId}/permissions`, { permissionIds });
  }

  getUserPermissions(userId: number): Observable<UserPermission> {
    return this.http.get<UserPermission>(`${this.apiUrl}/users/${userId}/permissions`);
  }

  updateUserPermissions(userId: number, roles: string[], permissions: string[]): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/users/${userId}/permissions`, { roles, permissions });
  }
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AuthUser {
  id: number;
  emri: string;
  mbiemri?: string;
  email?: string;
  roli: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = '${environment.apiUrl}/auth';

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`,{ email, password }).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  register(data: {
    emri: string;
    mbiemri: string;
    email: string;
    password: string;
  }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/register`,data );
  }

  /** perdoruesi i kycur sipas serverit */
  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${this.apiUrl}/me`);
  }

  /** Ndrysho profilin tim (emri, mbiemri, telefoni, adresa) */
  updateMe(data: Partial<Pick<AuthUser, 'emri' | 'mbiemri'>> & { numriitelefoni?: string; adresa?: string }) {
    return this.http.patch<AuthUser>(`${this.apiUrl}/me`, data).pipe(
      tap((user) => localStorage.setItem('user', JSON.stringify(user)))
    );
  }

  getCurrentUser(): AuthUser | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) as AuthUser : null;
  }

  getUserId(): number | null {
    return this.getCurrentUser()?.id ?? null;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

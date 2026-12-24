import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface AuthUser {
  id: number;
  emri: string;
  mbiemri?: string;
  email?: string;
  roli: string;
  numriitelefoni?: string;
  adresa?: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auth`;

  // gjendja reaktive e perdoruesit te kycur
  private _user = signal<AuthUser | null>(this.lexoUser());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => !!this._user());
  readonly isAdmin = computed(() => this._user()?.roli === 'admin');

  private lexoUser(): AuthUser | null {
    try {
      const u = localStorage.getItem('user');
      return u ? (JSON.parse(u) as AuthUser) : null;
    } catch {
      return null;
    }
  }


  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`,{ email, password }).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        this._user.set(response.user);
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
  updateMe(
    data: Partial<Pick<AuthUser, 'emri' | 'mbiemri'>> & { numriitelefoni?: string; adresa?: string },
  ) {
    return this.http.patch<AuthUser>(`${this.apiUrl}/me`, data).pipe(
      tap((user) => {
        localStorage.setItem('user', JSON.stringify(user));
        this._user.set(user);
      }),
    );
  }

  getCurrentUser(): AuthUser | null {
    return this._user();
  }

  getUserId(): number | null {
    return this._user()?.id ?? null;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this._user.set(null);
  }
}

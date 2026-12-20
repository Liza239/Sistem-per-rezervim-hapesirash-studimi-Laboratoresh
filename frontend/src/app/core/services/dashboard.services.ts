import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking } from '../model/booking.model';
import { Room } from '../model/room.model';

export interface Stats {
  hapesira: number;
  rezervime: number;
  nePritje: number;
  perdorues: number;
}

export interface HomeData {
  stats: Stats;
  hapesirat: Room[];
  rezervimetEFundit: Booking[];
}

export interface AdminData {
  stats: Stats;
  kerkesatNePritje: Booking[];
  hapesirat: Room[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/dashboard`;

  stats(): Observable<Stats> {
    return this.http.get<Stats>(`${this.apiUrl}/stats`);
  }

  home(): Observable<HomeData> {
    return this.http.get<HomeData>(`${this.apiUrl}/home`);
  }

  /** vetëm admin */
  admin(): Observable<AdminData> {
    return this.http.get<AdminData>(`${this.apiUrl}/admin`);
  }
}

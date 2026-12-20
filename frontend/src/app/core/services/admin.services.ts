import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking } from '../model/booking.model';
import { AdminData } from './dashboard.services';

/** Endpoint-et e panelit të adminit (kërkojnë rol 'admin') */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/admin`;

  kerkesatNePritje(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/kerkesat`);
  }

  panel(): Observable<AdminData> {
    return this.http.get<AdminData>(`${this.apiUrl}/panel`);
  }
}
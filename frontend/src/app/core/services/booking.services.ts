import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking, CreateBookingDto } from '../model/booking.model';

@Injectable({ 
    providedIn: 'root'
})
export class BookingService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/api/v1/booking';

    getAll(): Observable<Booking[]> {
        return this.http.get<Booking[]>(this.apiUrl);
    }

    getById(id: number): Observable<Booking> {
        return this.http.get<Booking>(`${this.apiUrl}/${id}`);
    }

    create(data: CreateBookingDto): Observable<Booking> {
        return this.http.post<Booking>(this.apiUrl, data);
    }

    remove(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
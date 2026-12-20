import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking, CreateBookingDto, StatusiRezervimit } from '../model/booking.model';


@Injectable({ 
    providedIn: 'root'
})
export class BookingService {
    private http = inject(HttpClient);
    private apiUrl = '${environment.apiUrl}/bookings';

    /** perdoruesi sheh vetem te vetat; admini te gjitha */
    getAll(filtrat: { statusi?: StatusiRezervimit; hapesiraId?: number} = {}): Observable<Booking[]> {
        let params = new HttpParams();
        if (filtrat.statusi) params = params.set('statusi', filtrat.statusi);
         if (filtrat.hapesiraId) params = params.set('hapesiraId', filtrat.hapesiraId);
        return this.http.get<Booking[]>(this.apiUrl, { params});
    }

    getById(id: number): Observable<Booking> {
        return this.http.get<Booking>(`${this.apiUrl}/${id}`);
    }

    create(data: CreateBookingDto): Observable<Booking> {
        return this.http.post<Booking>(this.apiUrl, data);
    }

    /**vetem admini */
    approve(id: number): Observable<Booking> {
        return this.http.patch<Booking>(`${this.apiUrl}/${id}/approve`, {});
    }

    /** vetem admini */
    reject(id: number): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/reject`, {});
    }

    remove(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
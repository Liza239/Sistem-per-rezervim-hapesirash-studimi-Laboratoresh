import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { Room, CreateRoomDto } from '../model/room.model';
import { Booking } from '../model/booking.model';

@Injectable({ providedIn: 'root'})
export class RoomService {
  room() {
    throw new Error('Method not implemented.');
  }
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/rooms`;

  getAll(q = ''): Observable<Room[]> {
    const params = q ? new HttpParams().set('q', q) : new HttpParams();
    return this.http.get<Room[]>(this.apiUrl, { params});
  }

  getById(id: number): Observable<Room> {
    return this.http.get<Room>(`${this.apiUrl}/${id}`);
  }

  calendar(id: number): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/${id}/calendar`);
  }

  // vetem admini
  create(data: CreateRoomDto): Observable<Room> {
    return this.http.post<Room>(this.apiUrl, data);
  }

  update(id: number, data: Partial<CreateRoomDto>): Observable<Room> {
    return this.http.put<Room>(`${this.apiUrl}/${id}`, data);
  }

  block(id: number): Observable<Room> {
    return this.http.patch<Room>(`${this.apiUrl}/${id}/block`, {});
  }

  unblock(id: number): Observable<Room> {
    return this.http.patch<Room>(`${this.apiUrl}/${id}/unblock`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

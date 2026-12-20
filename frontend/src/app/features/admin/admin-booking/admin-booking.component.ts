import { Component, signal } from '@angular/core';
import { StatusBadgeComponent } from '../../../shared/status-badge/status-badge.component';

export type BookingStatus = 'pending' | 'approved' | 'rejected';

export interface Booking {
  id: number;
  user: string;
  room: string;
  status: BookingStatus;
}

@Component({
  selector: 'app-admin-bookings',
  imports: [StatusBadgeComponent],
  templateUrl: './admin-booking.component.html',
  styleUrl: './admin-booking.component.scss',
})
export class AdminBookingComponent {
  bookings = signal<Booking[]>([
    { id: 1, user: 'Studenti 1', room: 'Dhoma e grupit A', status: 'pending' },
    { id: 2, user: 'Studenti 2', room: 'Salla e konferencave', status: 'pending' },
  ]);

  decide(id: number, status: Exclude<BookingStatus, 'pending'>) {
    this.bookings.update((list) => list.map((b) => (b.id === id ? { ...b, status } : b)));
  }
}


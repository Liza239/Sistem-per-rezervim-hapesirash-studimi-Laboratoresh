import { Component } from '@angular/core';
import { StatusBadgeComponent } from '../../../shared/status-badge/status-badge.component';

@Component({
  selector: 'app-admin-bookings',
  imports: [StatusBadgeComponent],
  templateUrl: './admin-booking.component.html',
  styleUrl: './admin-booking.component.scss',
})
export class AdminBookingComponent {
  bookings = [
    { id: 1, user: 'Studenti 1', room: 'Dhoma e grupit A', status: 'pending' },
    { id: 2, user: 'Studenti 2', room: 'Salla e konferencave', status: 'pending' },
  ];

  decide(booking: { status: string }, status: string) {
    booking.status = status;
  }
}


export class AdminRoomComponent {
  rooms = [
    { id: 1, name: 'Kabina e Fizikës', capacity: 30, blocked: false },
    { id: 2, name: 'Laboratori i Informatikës 1', capacity: 25, blocked: true },
  ];
}

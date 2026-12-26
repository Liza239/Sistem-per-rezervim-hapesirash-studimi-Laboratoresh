import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { StatusBadgeComponent } from '../../../shared/status-badge/status-badge.component';
import { BookingService } from '../../../core/services/booking.services';
import { Booking, StatusiRezervimit } from '../../../core/model/booking.model';

@Component({
  selector: 'app-admin-bookings',
  imports: [DatePipe, StatusBadgeComponent],
  templateUrl: './admin-booking.component.html',
  styleUrl: './admin-booking.component.scss',
})
export class AdminBookingComponent {
 private bookingService = inject(BookingService);

 bookings = signal<Booking[]>([]);
 gabim = signal('');

 readonly badge = {
  ne_pritje: 'pending',
  aktiv: 'approved',
  refuzuar: 'rejected',
 } as const satisfies Record<StatusiRezervimit, string>;

 ngOnInit(): void {
  this.bookingService.getAll().subscribe({
    next: (data) => 
      this.bookings.set([...data].sort((a,b) => this.emri(a).localeCompare(this.emri(b)))),
    error: (err) => this.gabim.set(err.error?.error?.message ?? 'Rezervimet nuk u ngarkuan.')
  });
 }

 emri(b: Booking): string {
  return b.User ? `${b.User.emri} ${b.User.mbiemri}` : 'I panjohur';
 }

 decide(id: number, veprimi: 'approve' | 'reject'): void {
  this.gabim.set('');
  this.bookingService[veprimi](id).subscribe({
    next: (i_ri) => this.bookings.update((lista) => lista.map((b) => (b.id === id ? i_ri : b))),
    error: (err) => this.gabim.set(err?.error?.error?.message ?? 'Veprimi deshtoi'),
  });
 }
}


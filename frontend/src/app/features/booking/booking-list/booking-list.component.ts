import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { combineLatest } from 'rxjs';
import { BookingService } from '../../../core/services/booking.services';
import { RoomService } from '../../../core/services/room.services';
import { AuthService } from '../../../core/services/auth.services';
import { Booking, ETIKETAT_STATUSI } from '../../../core/model/booking.model';

type Rreshti = Booking & { hapesira?: string };

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [DatePipe, RouterLink, ButtonModule, TableModule, TagModule],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent implements OnInit {
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);
  private authService = inject(AuthService);

  rezervimet = signal<Rreshti[]>([]);
  gabim = signal('');

  etiketat: Record<string, string> = ETIKETAT_STATUSI;
  ngjyrat: Record<string, 'success' | 'warn' | 'danger'> = {
    aktiv: 'success',
    ne_pritje: 'warn',
    refuzuar: 'danger',
  };

  ngOnInit(): void {
    const userId = Number(this.authService.getUserId());

    combineLatest([this.bookingService.getAll(), this.roomService.getAll()]).subscribe({
      next: ([bookings, rooms]) =>
        this.rezervimet.set(
          bookings
            .filter((b) => b.userId === userId)
            .map((b) => ({ ...b, hapesira: rooms.find((r) => r.id === b.hapesiraId)?.emri }))
            .sort((a, b) => b.id - a.id),
        ),
      error: () => this.gabim.set('Rezervimet nuk u ngarkuan.'),
    });
  }

  fshij(id: number): void {
    if (!confirm('A dëshiron ta fshish këtë rezervim?')) return;

    this.gabim.set('');
    this.bookingService.remove(id).subscribe({
      next: () => this.rezervimet.update((lista) => lista.filter((b) => b.id !== id)),
      error: (err) => this.gabim.set(err.error?.error?.message ?? 'Fshirja dështoi.'),
    });
  }
}
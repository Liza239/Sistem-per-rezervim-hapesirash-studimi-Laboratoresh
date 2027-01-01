import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { catchError, combineLatest, map, of } from 'rxjs';
import { BookingService } from '../../../core/services/booking.services';
import { RoomService } from '../../../core/services/room.services';
import { ETIKETAT_STATUSI } from '../../../core/model/booking.model';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [AsyncPipe, DatePipe, RouterLink, ButtonModule, TagModule],
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss',
})
export class BookingDetailComponent {
  private route = inject(ActivatedRoute);
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);

  private id = Number(this.route.snapshot.paramMap.get('id'));

  etiketat = ETIKETAT_STATUSI;
  ngjyrat: Record<string, 'success' | 'warn' | 'danger'> = {
    aktiv: 'success',
    ne_pritje: 'warn',
    refuzuar: 'danger',
  };

  vm$ = combineLatest([
    this.bookingService.getAll(),
    this.roomService.getAll(),
  ]).pipe(
    map(([bookings, rooms]) => {
      const booking = bookings.find((b) => b.id === this.id);
      return {
        booking,
        hapesira: rooms.find((r) => r.id === booking?.hapesiraId),
      };
    }),
    catchError(() => of({ booking: undefined, hapesira: undefined })),
  );
}
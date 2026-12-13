import { Component, inject, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { BookingService } from '../../../core/services/booking.services';

// TODO (studentët): merrni rezervimin nga backend-i sipas id (shih bookingDetailComponent)
@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, ButtonModule],
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss',
})
export class BookingDetailComponent {
  private route = inject(ActivatedRoute);
  private bookingService = inject(BookingService);

  booking = this.bookingService.getById(
    Number(this.route.snapshot.paramMap.get('id'))
  );
}
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { BookingService } from '../../../core/services/booking.services';
import { ButtonModule } from 'primeng/button';
import { AsyncPipe, DatePipe } from '@angular/common';

// TODO (studentët): krijoni BookingService dhe shfaqni listën
@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe, RouterLink, TableModule, ButtonModule],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent {
  private bookingService = inject(BookingService);

  booking$ = this.bookingService.getAll();
}
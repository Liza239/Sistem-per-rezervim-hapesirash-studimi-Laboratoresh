import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { BookingService } from '../../../core/services/booking.services';
import { ButtonModule } from 'primeng/button';

// TODO (studentët): krijoni BookingService dhe shfaqni listën
@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [DatePipe, RouterLink, TableModule, ButtonModule],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent {
  booking = inject(BookingService).booking;
}
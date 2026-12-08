import { Component, Input } from '@angular/core';

// TODO (studentët): merrni rezervimin nga backend-i sipas id (shih StudentDetailComponent)
@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [],
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss',
})
export class BookingDetailComponent {
  @Input() id!: string;
}
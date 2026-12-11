import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink} from '@angular/router';
import { DatePickerModule } from 'primeng/datepicker';
import { FluidModule } from 'primeng/fluid';
import { ButtonModule} from 'primeng/button';
import { Clock } from '@primeicons/angular/clock';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePickerModule, FluidModule, ButtonModule],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
})
export class BookingFormComponent {
  private router = inject(Router);

  bookingDate: Date | null = null;
  bookingTime: Date | null = null;
  minDate = new Date();

  onSubmit(): void {
    if (!this.bookingDate || !this.bookingTime) {
      return;
    }

    // Bashko datën dhe orën në një objekt Date
    const start = new Date(this.bookingDate);
    start.setHours(this.bookingTime.getHours(), this.bookingTime.getMinutes(), 0, 0);

    console.log('Rezervimi:', start.toISOString());
    // TODO: thirr BookingService.create({...}) kur ta krijosh
    this.router.navigate(['/booking']);
  }
}
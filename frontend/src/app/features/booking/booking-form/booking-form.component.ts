import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink} from '@angular/router';
import { DatePickerModule } from 'primeng/datepicker';
import { FluidModule } from 'primeng/fluid';
import { ButtonModule} from 'primeng/button';
import { InputMaskModule } from 'primeng/inputmask';

import { BookingService } from '../../../core/services/booking.services';
import { RoomService } from '../../../core/services/room.services';
import { AuthService } from '../../../core/services/auth.services';

import { Room } from '../../../core/model/room.model';
import { CreateBookingDto } from '../../../core/model/booking.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, DatePickerModule, FluidModule, ButtonModule, InputMaskModule],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
})
export class BookingFormComponent {
  private router = inject(Router);
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);
  private authService = inject(AuthService);

  rooms: Room[] = [];

  roomId: number | null = null;
  date: Date | undefined;
  ngaOra: Date | undefined;
  deriOra: Date | undefined;

  sot = new Date();
  loading = false;
  errorMessage = '';
  

  ngOnInit(): void {
    this.roomService.getAll().subscribe({
      next: (rooms) => {
        //hapesirat e bllokuara nuk mund te rezervohen
        this.rooms = rooms.filter((r) => r.statusi !== 'bllokuar');
      },
      error: () => {
        this.errorMessage = 'Nuk u arritën të merren hapësirat.';
      },
    });
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.roomId || !this.date || !this.ngaOra || !this.deriOra) {
      this.errorMessage = 'Plotëso të gjitha fushat.';
      return;
    }

    const userId = this.authService.getUserId();

    if (!userId) {
      this.errorMessage = 'Duhet të kycesh për të bërë rezervim.';
      return;
    }

    const start = new Date(this.date);
    start.setHours(this.ngaOra.getHours(),this.ngaOra.getMinutes(), 0, 0);

    const end = new Date(this.date);
    end.setHours( this.deriOra.getHours(),this.deriOra.getMinutes(), 0, 0);

    if (start < this.sot) {
      this.errorMessage = 'Nuk mund të rezervos në të kaluarën';
      return;
    }

    if (end <= start) {
      this.errorMessage = 'Ora e mbarimit duhet të jetë pas orës së fillimit.';
      return;
    }

    //userId dhe statusi nuk vendosen: backendi i vendos vet
    const bookingData: CreateBookingDto = {
      hapesiraId: this.roomId,
      fillimi: start.toISOString(),
      fundi: end.toISOString(),
    };

    this.loading = true;

    this.bookingService.create(bookingData).subscribe({
      next: () => {
        this.loading = false;
        alert("Rezervimi u krijua me sukses.");
        this.router.navigate(['/booking']);
      },
      error: (error) => {
        this.loading = false;

        this.errorMessage =
          error.error?.error?.message ||
          error.error?.message ||
          'Ndodhi nje gabim gjatë krijimit të rezervimit.';
      }
    });
  }
}

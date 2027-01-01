import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DatePickerModule } from 'primeng/datepicker';
import { FluidModule } from 'primeng/fluid';
import { BookingService } from '../../../core/services/booking.services';
import { RoomService } from '../../../core/services/room.services';
import { Room } from '../../../core/model/room.model';
import { CreateBookingDto } from '../../../core/model/booking.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, DatePickerModule, FluidModule],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
})
export class BookingFormComponent implements OnInit {
  private router = inject(Router);
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);

  rooms = signal<Room[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  roomId: number | null = null;
  date: Date | undefined;
  ngaOra: Date | undefined;
  deriOra: Date | undefined;
  sot = new Date();

  get hapesira(): Room | undefined {
    return this.rooms().find((r) => r.id === this.roomId);
  }

  ngOnInit(): void {
    this.roomService.getAll().subscribe({
      next: (rooms) => this.rooms.set(rooms.filter((r) => r.statusi !== 'bllokuar')),
      error: () => this.errorMessage.set('Nuk u arritën të merren hapësirat.'),
    });
  }

  onSubmit(): void {
    this.errorMessage.set('');

    if (!this.roomId || !this.date || !this.ngaOra || !this.deriOra) {
      this.errorMessage.set('Plotëso të gjitha fushat.');
      return;
    }

    const start = new Date(this.date);
    start.setHours(this.ngaOra.getHours(), this.ngaOra.getMinutes(), 0, 0);
    const end = new Date(this.date);
    end.setHours(this.deriOra.getHours(), this.deriOra.getMinutes(), 0, 0);

    if (start < new Date()) {
      this.errorMessage.set('Nuk mund të rezervosh në të kaluarën.');
      return;
    }
    if (end <= start) {
      this.errorMessage.set('Ora e mbarimit duhet të jetë pas orës së fillimit.');
      return;
    }

    const data: CreateBookingDto = {
      hapesiraId: this.roomId,
      fillimi: start.toISOString(),
      fundi: end.toISOString(),
    };

    this.loading.set(true);
    this.bookingService.create(data).subscribe({
      next: () => {
        this.loading.set(false);
        alert('Rezervimi u krijua me sukses.');
        this.router.navigate(['/booking']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.error?.error?.message ?? 'Ndodhi një gabim gjatë rezervimit.');
      },
    });
  }
}

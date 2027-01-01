import { Component, inject } from '@angular/core';
import { FullCalendarModule, CalendarOptions } from '@fullcalendar/angular';
import themePlugin from '@fullcalendar/angular/themes/classic';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import timeGridPlugin from '@fullcalendar/angular/timegrid';
import { combineLatest } from 'rxjs';
import { BookingService } from '../../core/services/booking.services';
import { RoomService } from '../../core/services/room.services';
import { AuthService } from '../../core/services/auth.services';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
})
export class CalendarComponent {
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);
  private authService = inject(AuthService);

  calendarOptions: CalendarOptions = {
    plugins: [themePlugin, dayGridPlugin, timeGridPlugin],
    initialView: 'dayGridMonth',
    firstDay: 1,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay',
    },
    events: (_info, success, failure) => {
      const userId = Number(this.authService.getUserId());

      combineLatest([this.bookingService.getAll(), this.roomService.getAll()]).subscribe({
        next: ([bookings, rooms]) =>
          success(
            bookings
              .filter((b) => b.userId === userId && b.statusi !== 'refuzuar')
              .map((b) => ({
                id: String(b.id),
                title: rooms.find((r) => r.id === b.hapesiraId)?.emri ?? 'Hapësirë',
                start: b.fillimi,
                end: b.fundi,
                color: b.statusi === 'aktiv' ? '#10b981' : '#f59e0b',
              })),
          ),
        error: failure,
      });
    },
  };
}
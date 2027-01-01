import { Component, inject } from '@angular/core';
import { FullCalendarModule, CalendarOptions } from '@fullcalendar/angular';
import themePlugin from '@fullcalendar/angular/themes/classic';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import timeGridPlugin from '@fullcalendar/angular/timegrid';
import { combineLatest } from 'rxjs';
import { BookingService } from '../../../core/services/booking.services';
import { RoomService } from '../../../core/services/room.services';

@Component({
  selector: 'app-admin-calendar',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './admin-calendar.component.html',
  styleUrl: './admin-calendar.component.scss',
})
export class AdminCalendarComponent {
  private bookingService = inject(BookingService);
  private roomService = inject(RoomService);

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
      combineLatest([this.bookingService.getAll(), this.roomService.getAll()]).subscribe({
        next: ([bookings, rooms]) =>
          success(
            bookings
              .filter((b) => b.statusi !== 'refuzuar')
              .map((b) => {
                const hapesira = rooms.find((r) => r.id === b.hapesiraId)?.emri ?? 'Hapësirë';
                return {
                  id: String(b.id),
                  title: b.User ? `${hapesira} - ${b.User.emri} ${b.User.mbiemri}` : hapesira,
                  start: b.fillimi,
                  end: b.fundi,
                  color: b.statusi === 'aktiv' ? '#10b981' : '#f59e0b',
                };
              }),
          ),
        error: failure,
      });
    },
  };
}
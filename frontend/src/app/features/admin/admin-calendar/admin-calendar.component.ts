import { Component } from '@angular/core';
import { FullCalendarModule, CalendarOptions } from '@fullcalendar/angular';
import themePlugin from '@fullcalendar/angular/themes/classic';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import timeGridPlugin from '@fullcalendar/angular/timegrid';

@Component({
  selector: 'app-admin-calendar',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './admin-calendar.component.html',
  styleUrl: './admin-calendar.component.scss',
})
export class AdminCalendarComponent {
  calendarOptions: CalendarOptions = {
    plugins: [themePlugin, dayGridPlugin, timeGridPlugin],
    initialView: 'dayGridMonth',
    firstDay: 1,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay',
    },
    events: [
      {
        title: 'Rezervim - Laboratori 1',
        start: '2026-12-30T10:00:00',
        end: '2026-12-30T12:00:00',
        color: '#10b981',
      },
    ],
  };
}
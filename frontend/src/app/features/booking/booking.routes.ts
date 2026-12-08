import { Routes } from '@angular/router';

export const BOOKING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./booking-list/booking-list.component').then((m) => m.BookingListComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./booking-detail/booking-detail.component').then((m) => m.BookingDetailComponent),
  },
];
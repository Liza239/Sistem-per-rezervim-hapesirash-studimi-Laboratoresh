import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () => import('./admin-dashboard/admin-dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'bookings',
    loadComponent: () => import('./admin-booking/admin-booking.component').then((m) => m.AdminBookingComponent),
  },
  {
    path: 'rooms',
    loadComponent: () => import('./admin-room/admin-room.component').then((m) => m.AdminRoomsComponent),
  },
  {
    path: 'calendar',
    loadComponent: () => import('./admin-calendar/admin-calendar.component').then((m) => m.AdminCalendarComponent),
  },
  {
    path: 'user',
    loadChildren: () => import('../user/user.routes').then((m) => m.USER_ROUTES),
  },
  {
    path: 'account',
    loadComponent: () => import('./admin-account/admin-account.component').then((m) => m.AdminAccountComponent),
  },
];
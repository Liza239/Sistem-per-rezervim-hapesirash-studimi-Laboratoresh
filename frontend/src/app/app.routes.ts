import { Routes } from '@angular/router';

/**
 * Routes kryesore.
 * Çdo feature ngarkohet me LAZY LOADING:
 *  - loadComponent -> ngarkon një komponent të vetëm
 *  - loadChildren  -> ngarkon një skedar me routes të feature-it
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'room',
    loadChildren: () =>
      import('./features/room/room.routes').then((m) => m.ROOM_ROUTES),
  },
  {
    path: 'booking',
    loadChildren: () =>
      import('./features/booking/booking.routes').then((m) =>
        Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
      ),
  },
  {
    path: 'user',
    loadChildren: () =>
      import('./features/user/user.routes').then((m) =>
        Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
      ),
  },
];

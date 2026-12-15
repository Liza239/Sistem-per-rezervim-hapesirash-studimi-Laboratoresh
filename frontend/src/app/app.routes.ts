import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guards';
import { adminGuard } from './core/guards/admin.guards';

/**
 * Routes kryesore.
 * Çdo feature ngarkohet me LAZY LOADING:
 *  - loadComponent -> ngarkon një komponent të vetëm
 *  - loadChildren  -> ngarkon një skedar me routes të feature-it
 */
export const routes: Routes = [
  // admin me layout të vet, veç nga ai publik
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    loadChildren: () =>
      import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/public-layout/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component').then((m) => m.HomeComponent),
      },
      { path: 'home', redirectTo: '', pathMatch: 'full'},
      {
        path: 'room',
        loadChildren: () =>
          import('./features/room/room.routes').then((m) => m.ROOM_ROUTES),
      },
      {
        path: 'booking',
        loadChildren: () =>
          import('./features/booking/booking.routes').then(
            (m) => Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
          ),
      },
      {
        path: 'user',
        canActivate: [authGuard, adminGuard],
        loadChildren: () =>
          import('./features/user/user.routes').then(
            (m) => Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
          ),
      },
      {
        path: 'auth',
        loadChildren: () =>
          import('./features/auth/auth.routes').then(
            (m) => Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
          ),
      },
    ],
  },
];

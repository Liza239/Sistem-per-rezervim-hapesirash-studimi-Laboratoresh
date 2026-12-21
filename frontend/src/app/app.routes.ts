import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guards';
import { adminGuard } from './core/guards/admin.guards';

export const routes: Routes = [
  // login / register: pa navbar e footer
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then(
        (m) => Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
      ),
  },

  // admin me layout të vet
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    loadChildren: () =>
      import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },

  // pjesa publike (por e kyçur): navbar majtas + footer
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/public-layout/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/home/home.component').then((m) => m.HomeComponent),
      },
      { path: 'home', redirectTo: '', pathMatch: 'full' },
      {
        path: 'llogaria',
        loadComponent: () =>
          import('./features/account/account.component').then((m) => m.AccountComponent),
      },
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
        canActivate: [adminGuard],
        loadChildren: () =>
          import('./features/user/user.routes').then(
            (m) => Object.values(m).find((value): value is Routes => Array.isArray(value)) ?? [],
          ),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
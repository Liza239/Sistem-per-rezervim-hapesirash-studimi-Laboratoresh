import { Routes } from '@angular/router';

/** Routes e feature-it "Studentët" — secila faqe ngarkohet me lazy loading */
export const USER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./user-list/user-list.component').then((m) => m.UserListComponent),
  },
  {
    path: 'shto',
    loadComponent: () => import('./user-form/user-form.component').then((m) => m.UserFormComponent),
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./user-form/user-form.component').then((m) => m.UserFormComponent), 
  },
  {
    path: ':id',
    loadComponent: () => import('./user-detail/user-detail.component').then((m) => m.UserDetailComponent),
  },
];

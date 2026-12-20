import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";

// auth.guards.ts
export const authGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  if (localStorage.getItem('token')) return true;
  return router.createUrlTree(['/auth/login'], { queryParams: { returnUrl: state.url } });
};

// admin.guards.ts
export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = JSON.parse(localStorage.getItem('user') ?? 'null');
  return user?.roli === 'admin' ? true : router.createUrlTree(['/home']);
};

// guest.guards.ts
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  const user = JSON.parse(localStorage.getItem('user') ?? 'null');
  if (!user) return true;
  return router.createUrlTree([user.roli === 'admin' ? '/admin/dashboard' : '/home']);
};
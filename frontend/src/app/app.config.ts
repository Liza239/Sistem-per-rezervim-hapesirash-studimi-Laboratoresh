import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    providePrimeNG({
      license: 'eyJpZCI6IjRkMmYwYjMyLWM0NjUtNGEzMC1hZTJmLTYxMmI2ODAwNDJkZSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTcxNTQxODIsImV4cCI6MTgyODY5MDE4Mn0.iVtmRRtlO-GAWjGqyHCe9614wY9zySib5EASIyt7ZgtU2zWmzIrTXPQfBU7AE3QP2GXylggCpXX-cFi1L1ySAA',
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false
        },
      },
    }),
  ],
};



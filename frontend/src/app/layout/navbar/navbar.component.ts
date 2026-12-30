import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SidebarModule } from 'primeng/sidebar'
import { AuthService } from '../../core/services/auth.services';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ButtonModule, SidebarModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
    
})
export class NavbarComponent {
  isMobile = signal(false);
  auth = inject(AuthService);
  private router = inject(Router);

  menu = computed(() => [
    { emri: 'Ballina', link: '/home', ikona: 'pi-home' },
    { emri: 'Hapësirat e studimit', link: '/room', ikona: 'pi-desktop'  },
    { emri: 'Rezervimet e mia', link: '/booking', ikona: 'pi-calendar' },
    { emri: 'Kalendari', link: '/calendar', ikona: 'pi-calendar-clock'},
  ]);

  eshteTeHapesirat(): boolean { 
    return this.router.url.startsWith('/room');
  }

  constructor() {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(max-width: 700px)');
    this.isMobile.set(mql.matches);
    mql.addEventListener('change', (e) => this.isMobile.set(e.matches));
  }

  dil(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
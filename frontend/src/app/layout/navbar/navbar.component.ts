import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.services';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
    
})
export class NavbarComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  menu = computed(() => [
    { 
      emri: 'Ballina', 
      link: '/home', 
      ikona: 'pi-home' 
    },
    { 
      emri: 'Hapësirat e studimit', 
      link: '/room', 
      ikona: 'pi-desktop' 
    },
    { 
      emri: 'Rezervimet e mia', 
      link: '/booking', 
      ikona: 'pi-calendar' 
    },

    ...(this.auth.isAdmin() 
    ? [
       {
         emri: 'Perdoruesit', 
         link: '/admin/user', 
         ikona: 'pi-users' 
        }
      ] 
      : []),
  ]);

  dil(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <h2>SpotLab</h2>
    <nav>
      @for (m of menu; track m.link) {
        <a [routerLink]="m.link" routerLinkActive="aktiv"><i class="pi {{ m.ikona }}"></i> {{ m.emri }}</a>
      }
    </nav>
  `,
  styles: `
    :host { display: block; width: 200px; flex-shrink: 0; background: #2e1065; color: #fff; padding: 16px 10px; }
    h2 { margin: 0 8px 20px; }
    nav { display: flex; flex-direction: column; gap: 4px; }
    a { display: flex; gap: 10px; align-items: center; color: #e9e2fb; text-decoration: none; padding: 10px 12px; border-radius: 8px; }
    a:hover, a.aktiv { background: #6d28d9; color: #fff; }
    @media (max-width: 700px) { :host { width: auto; } nav { flex-direction: row; flex-wrap: wrap; } }
  `,
})
export class NavbarComponent {
  menu = [
    { emri: 'Ballina', link: '/home', ikona: 'pi-home' },
    { emri: 'Hapësirat', link: '/room', ikona: 'pi-desktop' },
    { emri: 'Rezervimet', link: '/booking', ikona: 'pi-calendar' },
    { emri: 'Përdoruesit', link: '/user', ikona: 'pi-users' },
  ];
}

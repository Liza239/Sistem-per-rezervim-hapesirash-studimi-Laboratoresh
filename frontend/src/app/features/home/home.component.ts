import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CardModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  modulet = [
    { titulli: 'Përdoruesit', ikona: 'pi pi-users', link: '/user', pershkrimi: 'Menaxhimi i përdorueseve (funksional)' },
    { titulli: 'Hapsirat', ikona: 'pi pi-book', link: '/room', pershkrimi: 'Për t\'u implementuar' },
    { titulli: 'Rezervimet', ikona: 'pi pi-id-card', link: '/booking', pershkrimi: 'Për t\'u implementuar' },
  ];
}
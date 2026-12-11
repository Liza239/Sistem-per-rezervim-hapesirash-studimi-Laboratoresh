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
    {
      numri: 1,
      titulli: 'Përdoruesit',
      ikona: 'pi pi-users',
      link: '/user',
      pershkrimi: 'Menaxhimi i perdoruesve (funksional)'
    },
    {
      numri: 2,
      titulli: 'Hapsirat',
      ikona: 'pi pi-room',
      link: '/room',
      pershkrimi: 'Per tu impelentuar'
    },
    {
      numri: 3,
      titulli: 'rezervimet',
      ikona: 'pi pi-booking',
      link: '/booking',
      pershkrimi: 'per tu impelentuar'
    },
  ];
}
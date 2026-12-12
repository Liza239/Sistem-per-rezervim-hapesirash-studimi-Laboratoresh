import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

interface Moduli {
  numri: number;
  titulli: string;
  ikona:string;
  link: string;
  pershkrimi: string;
  funksional: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CardModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  modulet: Moduli[] = [
    {
      numri: 1,
      titulli: 'Përdoruesit',
      ikona: 'pi pi-users',
      link: '/user',
      pershkrimi: 'Menaxhimi i perdoruesve',
      funksional: true,
    },
    {
      numri: 2,
      titulli: 'Hapësirat',
      ikona: 'pi pi-room',
      link: '/room',
      pershkrimi: 'Për tu impelentuar',
      funksional: false,
    },
    {
      numri: 3,
      titulli: 'Rezervimet',
      ikona: 'pi pi-booking',
      link: '/booking',
      pershkrimi: 'Për tu impelentuar',
      funksional: false,
    },
  ];
}
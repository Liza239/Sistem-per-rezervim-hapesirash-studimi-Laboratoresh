import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  [x: string]: any;
  emri ='Deliza';
  sot = new Date().toLocaleDateString('de-DE');
  kerko = signal('');

  kartelat = [
    {
      ikona: 'pi-desktop', 
      titulli: 'Hapësirat e Studimit', 
      pershkrimi: '12 hapësira të disponueshme',
      info: 'Laboratorë, kabinete, salla', 
      link: '/room' 
    },
    { 
      ikona: 'pi-calendar', 
      titulli: 'Rezervimet Aktuale', 
      pershkrimi: 'Menaxho rezervimet e tua',
      info: 'Shiko rezervimet e tua aktive', 
      link: '/booking' 
    },
  ];

  hapesirat = [
    { 
      emri: 'Kabineti i Fizikës', 
      detaje: 'Kabinet mësimi, kati 1, 30 persona', 
      statusi: 'E lirë', 
      lire: true 

    },
    {
      emri: 'Kabineti i Kimisë', 
      detaje: 'Kabinet mësimi, kati 1, 30 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
    {
      emri: 'Kabineti i Biologjisë', 
      detaje: 'Kabinet mësimi, kati 2, 30 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
    {
      emri: 'Kabineti i Teknologjisë', 
      detaje: 'Kabinet mësimi, kati 3, 30 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
    { 
      emri: 'Dhoma e grupit A', 
      detaje: 'Grup, kati 2, 6 persona', 
      statusi: 'E zënë (14:00 - 16:00)', 
      lire: false 
    },
    {
      emri: 'Dhoma e grupit B', 
      detaje: 'Grup, kati 2, 10 persona', 
      statusi: 'E lirë (14:00 - 16:00)', 
      lire: true
    },
    {
      emri: 'Dhoma e grupit C', 
      detaje: 'Grup, kati 1, 15 persona', 
      statusi: 'E lirë (10:00 - 12:00)', 
      lire: true
    },
    {
      emri: 'Dhoma e grupit D', 
      detaje: 'Grup, kati 1, 10 persona', 
      statusi: 'E zënë (14:00 - 16:00)', 
      lire: false
    },
    { 
      emri: 'Salla e konferencave', 
      detaje: 'Sallë, kati 3, 100 persona', 
      statusi: 'E zënë (12:00 - 18:00)', 
      lire: true 
    },
    { 
      emri: 'Salla e konferencave 2', 
      detaje: 'Sallë, kati 3, 200 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
    { 
      emri: 'Salla e ligjeratave', 
      detaje: 'Sallë, kati 1, 60 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
    { 
      emri: 'Salla e ligjeratave', 
      detaje: 'Sallë, kati 3, 60 persona', 
      statusi: 'E lirë', 
      lire: true 
    },
  ];

  filtruara = computed(() => {
    const q = this.kerko().toLowerCase();

    return this.hapesirat.filter(h => h.emri.toLowerCase().includes(q));
  });
}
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
  emri ='Arben';
  sot = new Date().toLocaleDateString('de-DE');
  kerko = signal('');

  kartelat = [
    { ikona: 'pi-users', titulli: 'Menaxhimi i Perdoruesve', pershkrimi: '142 studente dhe staf aktiv',
      info: '3 re regjistuar sot', butoni: 'Shiko perdoruesit', link: '/user' },
    { ikona: 'pi-desktop', titulli: 'Hapësirat e Studimit', pershkrimi: '12 hapësira (9 të lira, 3 të zëna)',
      info: 'Laboratorë, kabinete, salla', butoni: 'Menaxho hapësirat', link: '/room' },
    { ikona: 'pi-calendar', titulli: 'Rezervimet Aktuale', pershkrimi: '18 rezervime këtë javë',
      info: '8 rezervime aktive sot', butoni: 'Shiko rezervimet', link: '/booking' },
  ];

  hapesirat = [
    { emri: 'Kabina e Fizikës', detaje: 'Kabinet mësimi, kati 1, 30 persona', statusi: 'E lirë', lire: true },
    { emri: 'Dhoma e grupit A', detaje: 'Grup, kati 2, 6 persona', statusi: 'E zënë (14:00 - 16:00)', lire: false },
    { emri: 'Salla e konferencave', detaje: 'Sallë, kati 3, 30 persona', statusi: 'E lirë', lire: true },
  ];

  rezervimet = [
    { perdoruesi: 'Ermal Berisha', hapesira: 'Kabina e Fizikës', koha: '10:00 - 12:00', statusi: 'Konfirmuar' },
    { perdoruesi: 'Dea Krasniqi', hapesira: 'Dhoma e grupit A', koha: '14:00 - 16:00', statusi: 'Aktive' },
  ];

  filtruara = computed(() => {
    const q = this.kerko().toLowerCase();
    return this.hapesirat.filter(h => h.emri.toLowerCase().includes(q));
  });
}
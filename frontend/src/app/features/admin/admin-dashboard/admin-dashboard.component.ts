import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class DashboardComponent {
  stats = [
    { title: 'Hapësira', value: 12 },
    { title: 'Rezervime sot', value: 0 },
    { title: 'Në pritje', value: 0 },
    { title: 'Përdorues', value: 6 },
  ];
}
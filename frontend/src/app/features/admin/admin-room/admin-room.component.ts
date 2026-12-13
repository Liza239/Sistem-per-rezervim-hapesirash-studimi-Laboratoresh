import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-rooms',
  templateUrl: './admin-room.component.html',
  styleUrl: './admin-room.component.scss',
})
export class AdminRoomsComponent {
  rooms = [
    { id: 1, name: 'Kabina e Fizikës', capacity: 30, blocked: false },
    { id: 2, name: 'Dhoma e grupit A', capacity: 6, blocked: false },
    { id: 3, name: 'Salla e konferencave', capacity: 30, blocked: false },
  ];
}
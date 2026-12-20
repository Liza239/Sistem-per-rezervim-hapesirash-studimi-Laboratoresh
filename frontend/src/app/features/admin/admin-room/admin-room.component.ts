import { Component, signal } from '@angular/core';

interface Room {
  id: number;
  name: string;
  capacity: number;
  blocked: boolean;
}

@Component({
  selector: 'app-admin-rooms',
  templateUrl: './admin-room.component.html',
  styleUrl: './admin-room.component.scss',
})
export class AdminRoomsComponent {
  rooms = signal<Room[]>([
    { id: 1, name: 'Kabina e Fizikës', capacity: 30, blocked: false },
    { id: 2, name: 'Dhoma e grupit A', capacity: 6, blocked: false },
    { id: 3, name: 'Salla e konferencave', capacity: 30, blocked: false },
  ]);

  toggleBlock(id: number) {
    this.rooms.update((list) =>
      list.map((r) => (r.id === id ? { ...r, blocked: !r.blocked } : r)),
    );
  }

}
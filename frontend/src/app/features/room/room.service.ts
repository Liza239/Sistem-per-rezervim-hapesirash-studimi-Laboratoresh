import { Injectable, signal } from '@angular/core';
import { Room, RoomInput } from './room.model';

@Injectable({ providedIn: 'root' })
export class RoomService {
  private readonly _rooms = signal<Room[]>([
    {
      id: 1,
      emri: 'Kabina i Fizikës',
      lloji: 'kabinet',
      kapaciteti: 30,
      vendndodhja: 'Kati 1',
      pajisjet: ['Prizë', 'Wi-Fi', ],
      pershkrimi: 'Hapësirë për të mësuar në fizikë me klasa.',
    },
    {
      id: 2,
      emri: 'Dhoma e grupit A',
      lloji: 'grup',
      kapaciteti: 6,
      vendndodhja: 'Kati 2',
      pajisjet: ['Tabelë', 'Wi-Fi', 'Prizë', 'Projektor'],
      pershkrimi: 'Për punë në ekip dhe projekte.',
    },
    {
      id: 3,
      emri: 'Salla e konferencave',
      lloji: 'konference',
      kapaciteti: 30,
      vendndodhja: 'Kati 3',
      pajisjet: ['Projektor', 'Mikrofon', 'Wi-Fi'],
      pershkrimi: 'Për takime dhe prezantime.',
    },
  ]);

  readonly rooms = this._rooms.asReadonly();

  getById(id: number): Room | undefined {
    return this._rooms().find((r) => r.id === id);
  }

  add(input: RoomInput): Room {
    const id = Math.max(0, ...this._rooms().map((r) => r.id)) + 1;
    const room: Room = { id, ...input };
    this._rooms.update((list) => [...list, room]);
    return room;
  }
}
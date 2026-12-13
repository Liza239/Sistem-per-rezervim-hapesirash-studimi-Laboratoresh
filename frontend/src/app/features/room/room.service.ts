import { Injectable, signal } from "@angular/core";
import { Room, RoomInput } from "./room.model";

@Injectable({ providedIn: 'root'})
export class RoomService {
  private items = signal<Room[]>([])
  readonly rooms = this.items.asReadonly();

  getById(id: number): Room | undefined {
    return this.items().find(r => r.id === id);
  }

  add(input: RoomInput): Room {
    const id = Math.max(0, ...this.items().map(r => r.id)) + 1;
    const room: Room = { id, ...input};
    this.items.update(list => [...list, room]);
    return room;
  }
}
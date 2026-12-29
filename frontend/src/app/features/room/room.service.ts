import { Injectable, signal } from '@angular/core';
import { LlojiHapsires, Room, RoomInput } from './room.model';

const KEY = 'spotlab_hapesirat_v2';

const h = (id: number, emri: string, lloji: LlojiHapsires, kapaciteti: number): Room => ({
  id, emri, lloji, kapaciteti,
  vendndodhja: 'Kati 1', pajisjet: [], pershkrimi: '', statusi: 'lire',
});

const FILLESTARE: Room[] = [
  h(1, 'Kabineti i Fizikës', 'kabinet', 30),
  h(2, 'Kabineti i Kimisë', 'kabinet', 30),
  h(3, 'Kabineti i Biologjisë', 'kabinet', 30),
  h(4, 'Kabineti i Teknologjisë', 'kabinet', 30),
  h(5, 'Kabineti i Robotikës', 'kabinet', 30),
  h(6, 'Dhoma e grupit A', 'grup', 6),
  h(7, 'Dhoma e grupit B', 'grup', 6),
  h(8, 'Dhoma e grupit C', 'grup', 6),
  h(9, 'Dhoma e grupit D', 'grup', 6),
  h(10, 'Salla e konferencave', 'konference', 80),
  h(11, 'Salla e konferencave 2', 'konference', 100),
  h(12, 'Salla e konferencave 3', 'konference', 100),
  h(13, 'Salla e ligjeratave', 'salle', 60),
  h(14, 'Salla e ligjeratave 2', 'salle', 70),
  h(15, 'Amfiteatri 1', 'salle', 70),
  h(16, 'Amfiteatri 2', 'salle', 60),
  h(17, 'Kabinë Individuale', 'individuale', 1),
  h(18, 'Kabinë Individuale 2', 'individuale', 1),
  h(19, 'Kabinë Individuale 3', 'individuale', 1),
  h(20, 'Kabinë Individuale 4', 'individuale', 1),
  h(21, 'Kabineti i Gjuhës Shqipe', 'kabinet', 30),
  h(22, 'Kabineti i Gjuhës Angleze', 'kabinet', 30),
  h(23, 'Kabineti i Gjuhës Gjermane', 'kabinet', 30),
  h(24, 'Kabineti i Gjuhës Frënge', 'kabinet', 30),
];

@Injectable({ providedIn: 'root' })
export class RoomService {
  private items = signal<Room[]>(this.lexo());
  readonly rooms = this.items.asReadonly();

  getById(id: number): Room | undefined {
    return this.items().find((r) => r.id === id);
  }

  add(input: RoomInput): Room {
    const id = Math.max(0, ...this.items().map((r) => r.id)) + 1;
    const room: Room = { ...input, id, statusi: 'lire' };
    this.ruaj([...this.items(), room]);
    return room;
  }

  toggleBlock(id: number) {
    this.ruaj(
      this.items().map((r): Room =>
        r.id === id ? { ...r, statusi: r.statusi === 'bllokuar' ? 'lire' : 'bllokuar' } : r,
      ),
    );
  }

  remove(id: number) {
    this.ruaj(this.items().filter((r) => r.id !== id));
  }

  private ruaj(list: Room[]) {
    this.items.set(list);
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  private lexo(): Room[] {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? FILLESTARE;
    } catch {
      return FILLESTARE;
    }
  }
}
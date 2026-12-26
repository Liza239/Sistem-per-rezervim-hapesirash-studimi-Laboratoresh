import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomService } from '../../room/room.service';

@Component({
  selector: 'app-admin-rooms',
  templateUrl: './admin-room.component.html',
  styleUrl: './admin-room.component.scss',
  imports: [RouterLink],
})
export class AdminRoomsComponent {
  private readonly service = inject(RoomService);
  readonly rooms = this.service.rooms;

  toggleBlock(id: number) {
    this.service.toggleBlock(id);
  }

  fshij(id: number, emri: string) {
    if(confirm(`A je i sigurt qe deshiron qe ta fshish "${emri}?"`)) {
      this.service.remove(id);
    }
  }
}
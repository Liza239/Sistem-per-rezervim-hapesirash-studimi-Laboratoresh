import { Component, computed, inject, signal} from "@angular/core";
import { RouterLink } from "@angular/router";
import { MatButtonModule } from '@angular/material/button';
import { RoomService } from '../room.service';
import { LLOJET} from '../room.model';
import { fotoHapsires } from "../room-foto";

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  templateUrl: './room-list.component.html',
  styleUrl: './room-list.component.scss',
})
export class RoomListComponent {
  private readonly service = inject(RoomService);

  readonly lloji = signal<string | null>(null);
  readonly filtrat = Object.entries(LLOJET).map(([key, label]) => ({ key, label }));
  readonly etiketa = LLOJET;
  readonly fotot = fotoHapsires;

  readonly rooms = computed(() => {
    const l = this.lloji();
    return this.service.rooms().filter((r) => !l || r.lloji === l);
  });

  zgjedh(l: string | null) {
    this.lloji.set(l);
  }
}

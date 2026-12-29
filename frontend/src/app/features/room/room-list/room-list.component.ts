import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ScrollTopModule } from 'primeng/scrolltop';
import { RoomService } from '../room.service';
import { LLOJET, LlojiHapsires } from '../room.model';
import { fotoHapsires } from '../room-foto';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [RouterLink, MatButtonModule, ScrollTopModule],
  templateUrl: './room-list.component.html',
  styleUrl: './room-list.component.scss',
})
export class RoomListComponent {
  private readonly service = inject(RoomService);

  readonly lloji = signal<LlojiHapsires | null>(null);
  readonly filtrat = (Object.keys(LLOJET) as LlojiHapsires[]).map((key) => ({
    key,
    label: LLOJET[key],
  }));
  readonly etiketa = LLOJET;
  readonly fotot = fotoHapsires;

  readonly rooms = computed(() => {
    const l = this.lloji();
    return this.service.rooms().filter((r) => !l || r.lloji === l);
  });

  zgjedh(l: LlojiHapsires | null) {
    this.lloji.set(l);
  }
}


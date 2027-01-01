import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { RoomService } from '../room.service';
import { LLOJET } from '../room.model';
import { fotoHapsires } from '../room-foto';

@Component({
  selector: 'app-room-detail',
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  templateUrl: './room-detail.component.html',
  styleUrl: './room-detail.component.scss',
})
export class RoomDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(RoomService);

  readonly etiketa = LLOJET;
  readonly foto = fotoHapsires;
  readonly id = this.route.snapshot.paramMap.get('id') ?? '';
  readonly room = computed(() => this.service.getById(Number(this.id)));

  private readonly pershkrimet: Record<string, string> = {}
}
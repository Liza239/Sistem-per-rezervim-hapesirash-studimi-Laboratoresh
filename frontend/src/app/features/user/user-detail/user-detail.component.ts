import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

import { UserService } from '../../../core/services/user.services';
import { User } from '../../../core/model/user.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink, CardModule, ButtonModule],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent implements OnInit {
  private userService = inject(UserService);

  /** Merret automatikisht nga parametri :id i rrugës (withComponentInputBinding) */
  @Input() id!: string;

  user = signal<User | null>(null);
  notFound = signal(false);

  ngOnInit(): void {
    this.userService.getById(Number(this.id)).subscribe({
      next: (u) => this.user.set(u),
      error: () => this.notFound.set(true),
    });
  }
}
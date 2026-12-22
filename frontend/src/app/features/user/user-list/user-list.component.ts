import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { UserService } from '../../../core/services/user.services';
import { User } from '../../../core/model/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, TableModule, ButtonModule, ToastModule, ConfirmDialogModule],
  providers: [MessageService, ConfirmationService],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  perdorues = signal<User[]>([]);
  loading = signal(false);

  /** email-i i adminit të kyçur, që të mos e fshijë veten */
  emailImi: string = JSON.parse(localStorage.getItem('user') ?? 'null')?.email ?? '';

  ngOnInit(): void {
    this.ngarkoPerdorues();
  }

  /** GET /api/v1/users */
  ngarkoPerdorues(): void {
    this.loading.set(true);
    this.userService.getAll().subscribe({
      next: (data) => {
        this.perdorues.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.gabim(err.error?.error?.message ?? 'Nuk u lidh me serverin. A është backend-i aktiv?');
      },
    });
  }

  /** DELETE /api/v1/users/:id */
  fshi(user: User): void {
    this.confirmationService.confirm({
      header: 'Konfirmim',
      message: `A jeni i sigurt që doni të fshini ${user.emri} ${user.mbiemri}? Fshihen edhe rezervimet e tij.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Po',
      rejectLabel: 'Jo',
      accept: () => {
        this.userService.delete(user.id).subscribe({
          next: () => {
            this.perdorues.update((lista) => lista.filter((u) => u.id !== user.id));
            this.messageService.add({ severity: 'success', summary: 'Sukses', detail: 'Përdoruesi u fshi' });
          },
          error: (err) => this.gabim(err.error?.error?.message ?? 'Fshirja dështoi'),
        });
      },
    });
  }

  private gabim(detail: string): void {
    this.messageService.add({ severity: 'error', summary: 'Gabim', detail });
  }
}
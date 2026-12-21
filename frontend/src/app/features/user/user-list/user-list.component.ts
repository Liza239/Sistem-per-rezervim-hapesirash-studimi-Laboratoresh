import { Component, OnInit, inject } from '@angular/core';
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

  perdorues: User[] = [];
  loading = false;

  ngOnInit(): void {
    this.ngarkoPerdorues();
  }

  /** GET /api/studentet */
  ngarkoPerdorues(): void {
    this.loading = true;
    this.userService.getAll().subscribe({
      next: (data) => {
        this.perdorues = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Gabim',
          detail: 'Nuk u lidh me serverin. A është backend-i aktiv?',
        });
      },
    });
  }

  /** DELETE /api/studentet/:id */
  fshi(user: User): void {
    this.confirmationService.confirm({
      header: 'Konfirmim',
      message: `A jeni i sigurt që doni të fshini ${user.emri} ${user.mbiemri}?`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Po',
      rejectLabel: 'Jo',
      accept: () => {
        this.userService.delete(user.id).subscribe({
          next: () => {
            this.perdorues = this.perdorues.filter((u) => u.id !== user.id);
            this.messageService.add({ severity: 'success', summary: 'Sukses', detail: 'Perdoruesi u fshi' });
          },
          error: () =>
            this.messageService.add({ severity: 'error', summary: 'Gabim', detail: 'Fshirja dështoi' }),
        });
      },
    });
  }
}

import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { Observable } from 'rxjs';

import { UserService } from '../../../core/services/user.services';
import { CreateuserDto } from '../../../core/models/user.mode';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, ButtonModule, MessageModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  saving = false;
  errorMessage = '';

  form = this.fb.nonNullable.group({
    emri: ['', Validators.required],
    mbiemri: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    roli: ['', Validators.required],
    numriitelefoni: ['', Validators.required],
    adersa: ['', Validators.required],
  });
field: "emri" | "mbiemri" | "email" | undefined;

  /** POST /api/studentet */
  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const dto = this.form.getRawValue() as unknown as CreateuserDto;

    (this.userService.create(dto) as Observable<unknown>).subscribe({
      next: () => this.router.navigate(['/user']),
      error: (err: unknown) => {
        this.saving = false;
        const error = err as { error?: { message?: string } } | null;
        this.errorMessage = error?.error?.message ?? 'Ruajtja dështoi';
      },
    });
  }

  /** Ndihmës për template: a ka gabim fusha? */
  invalid(field: 'emri' | 'mbiemri' | 'email'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }
}

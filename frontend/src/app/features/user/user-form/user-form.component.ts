import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { FloatLabelModule, FloatLabel } from 'primeng/floatlabel';


import { UserService } from '../../../core/services/user.services';

type FieldName = 'emri' | 'mbiemri' | 'email' | 'roli' | 'numriitelefoni' | 'adresa';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule,ButtonModule, MessageModule,FloatLabelModule ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  private fb =inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  saving = signal(false);
  errorMessage = signal('');

  form = this.fb.nonNullable.group({
    emri: ['', Validators.required],
    mbiemri: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    roli: ['user', Validators.required],
    numriitelefoni: ['', Validators.required],
    adresa: ['', Validators.required]
  });

  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.saving.set(true);
    this.errorMessage.set('');

    this.userService.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/user']),
      error: (err) => {
        this.saving.set(false);
        this.errorMessage.set(err.error?.error?.message ?? 'Ruajtja deshtoi.');
      },
    });
  }

  invalid(fusha: FieldName): boolean{
    const control = this.form.controls[fusha];
    return control.invalid && control.touched;
  }
}
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { FloatLabelModule } from 'primeng/floatlabel';

import { UserService } from '../../../core/services/user.services';

type FieldName = 'emri' | 'mbiemri' | 'email' | 'roli' | 'numriitelefoni' | 'adresa';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, ButtonModule, MessageModule, FloatLabelModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  @Input() id?: string;

  saving = signal(false);
  errorMessage = signal('');

  form = this.fb.nonNullable.group({
    emri: ['', Validators.required],
    mbiemri: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    roli: ['user', Validators.required],
    numriitelefoni: ['', Validators.required],
    adresa: ['', Validators.required],
  });

  ngOnInit(): void {
    if (!this.id) return;

    this.userService.getById(Number(this.id)).subscribe({
      next: (u) => this.form.patchValue(u),
      error: () => this.errorMessage.set('Përdoruesi nuk u gjet.'),
    });
  }

  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');

    const teDhenat = this.form.getRawValue();

    const kerkesa = this.id
      ? this.userService.update(Number(this.id), teDhenat)
      : this.userService.create(teDhenat);

    kerkesa.subscribe({
      next: (res: any) => {
        if (res?.passwordiPerkohshem) {
          alert(`Fjalëkalimi i përkohshëm: ${res.passwordiPerkohshem}`);
        }
        this.router.navigate(['/admin/user']);
      },
      error: (err) => {
        this.saving.set(false);
        console.error(err);
        this.errorMessage.set(err.error?.error?.message ?? `Ruajtja dështoi (gabim ${err.status}).`);
      },
    });
  }

  invalid(fusha: FieldName): boolean {
    const control = this.form.controls[fusha];
    return control.invalid && control.touched;
  }
}
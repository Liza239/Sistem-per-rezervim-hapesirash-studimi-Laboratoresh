import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { Observable } from 'rxjs';
import { FormsModule } from "@angular/forms";
import { FloatLabelModule, FloatLabel } from 'primeng/floatlabel';


import { UserService } from '../../../core/services/user.services';
import { CreateuserDto } from '../../../core/model/user.model';

type FieldName = 'emri' | 'mbiemri' | 'email' | 'roli' | 'numriitelefonit' | 'adresa';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    ButtonModule,
    MessageModule,
    FloatLabelModule,
  ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  private fb =inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  saving = false;
  errorMessage = '';

  form = this.fb.nonNullable.group({
    emri: ['', Validators.required],
    mbiemri: ['', Validators.required],
    email: ['', Validators.required, Validators.email],
    roli: ['', Validators.required],
    numriitelefonit: ['', Validators.required],
    adresa: ['', Validators.required]
  });

  ruaj(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.getRawValue);
  }

  invalid(fusha: FieldName): boolean{
    const control = this.form.controls[fusha];
    return control.invalid && control.touched;
  }
}
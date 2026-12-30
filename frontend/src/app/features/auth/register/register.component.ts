import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { AuthService } from "../../../core/services/auth.services";
import { switchMap } from "rxjs";
import { FloatLabelModule } from 'primeng/floatlabel';

@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, RouterLink, ButtonModule, CardModule, InputTextModule, PasswordModule, FloatLabelModule],
    templateUrl: './register.component.html',
    styleUrl: './register.component.scss',
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    private auth = inject(AuthService);
    private router = inject(Router);

    message = signal('');
    loading = signal(false);

    form = this.fb.nonNullable.group({
        emri: ['', Validators.required],
        mbiemri: ['', Validators.required],
        numriitelefoni: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s]{8,15}$/)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
    });

    submit() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading.set(true);
        this.message.set('');

        const data = this.form.getRawValue();

        this.auth.register(data).pipe(
            switchMap(() => this.auth.login(data.email, data.password))
        ).subscribe({
            next: () => {
                this.loading.set(false);
                this.router.navigate(['/home']);
            },
            error: (err: HttpErrorResponse) => {
                this.message.set(err.error?.error?.message ?? 'Serveri nuk përgjigjet.');
                this.loading.set(false);
            },
        });
    }
}
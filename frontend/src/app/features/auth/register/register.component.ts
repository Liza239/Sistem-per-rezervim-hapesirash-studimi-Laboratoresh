import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { FloatLabelModule } from "primeng/floatlabel";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { AuthService } from "../../../core/services/auth.services";
import { HttpErrorResponse } from "@angular/common/http";


@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, RouterLink, FloatLabelModule, InputTextModule, PasswordModule],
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
        telefoni: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s]{8,15}$/)]],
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

        this.auth.register(this.form.getRawValue()).subscribe({
            next: () => {
                this.loading.set(false);
                this.router.navigate(['/auth/login']);
            },
            error: (err: HttpErrorResponse) => {
                this.message.set(err.error?.message ?? 'Serveri nuk pergjigjet.');
                this.loading.set(false);
            },
        });
    }
}
import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from 'primeng/password';
import { AuthService } from "../../../core/services/auth.services";
import { CardModule } from "primeng/card";
import { FloatLabel } from "primeng/floatlabel";


@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule, RouterLink, ButtonModule, CardModule, InputTextModule, PasswordModule, FloatLabel],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss',
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private auth = inject(AuthService);
    private router = inject(Router);

    message = signal('');
    loading = signal(false);

    form = this.fb.nonNullable.group ({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
    });

    submit() {
        if (this.form.invalid){
            this.form.markAllAsTouched();
            return;
        }
        this.loading.set(true);
        this.message.set('');
        const { email, password } = this.form.getRawValue();

        this.auth.login(email, password).subscribe({
            next: (res) => {
                this.loading.set(false);
                this.router.navigate([res.user.roli === 'admin' ? '/admin/dashboard' : '/home']);
            },
            error: (err: HttpErrorResponse) => {
                this.message.set(err.error?.message ?? 'Serveri nuk pergjigjet.');
                this.loading.set(false);
            },
        });

    }
}
import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { FloatLabel, FloatLabelModule } from "primeng/floatlabel";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from 'primeng/password';
import { InputMaskDirective } from "primeng/inputmask";
import { AuthService } from "../../../core/services/auth.services";

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule, RouterLink, FloatLabelModule, InputTextModule, PasswordModule],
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
        if (this.form.invalid) return;
        this.loading.set(true);
        this.message.set('');
        const { email, password } = this.form.getRawValue();

        this.auth.login(email, password).subscribe({
            next: () => this.router.navigate(['/home']),
            error: (err: any) => {
                this.message.set(err.error?.message ?? err.error?.error?.message ?? 'Serveri nuk pergjigjet.');
                this.loading.set(false);
            },
        });
    }
}
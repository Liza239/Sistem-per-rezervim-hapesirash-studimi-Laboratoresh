import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { FloatLabel, FloatLabelModule } from "primeng/floatlabel";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { AuthService } from "../../../core/services/auth.services";
import { InputMaskDirective } from "primeng/inputmask";

@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, RouterLink, FloatLabelModule, InputTextModule, PasswordModule, InputMaskDirective],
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
        telefoni: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
    });

    submit() {
        if (this.form.invalid) return;
        this.loading.set(true);
        this.message.set('');

        this.auth.register(this.form.getRawValue()).subscribe({
            next: () => this.router.navigate(['/auth/login']),
            error: (err) => {
                this.message.set(err.error?.message ?? err.error?.error?.message ?? 'Serveri nuk pergjigjet.');
                this.loading.set(false);
            },
        });
    }
}
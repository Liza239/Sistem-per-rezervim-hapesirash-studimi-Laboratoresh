import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { FloatLabel, FloatLabelModule } from "primeng/floatlabel";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from 'primeng/password';
import { InputMaskDirective } from "primeng/inputmask";

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule, RouterLink, FloatLabelModule, InputTextModule, PasswordModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss',
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    message = signal('');

    form = this.fb.nonNullable.group ({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
    });

    submit() {
        this.message.set('Forma eshte valide. Lidhja me backend vjen me vone.');
    }
}
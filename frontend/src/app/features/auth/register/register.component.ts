import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { FloatLabel, FloatLabelModule } from "primeng/floatlabel";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";

@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, RouterLink, FloatLabelModule, InputTextModule, PasswordModule],
    templateUrl: './register.component.html',
    styleUrl: './register.component.scss',
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    message = signal('');

    form = this.fb.nonNullable.group({
        emri: ['', Validators.required],
        mbiemri: ['', Validators.required],
        telefoni: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
    });

    submit() {
        this.message.set('Forma eshte valide. Lidhja me backend vjen me vone.');
    }
}
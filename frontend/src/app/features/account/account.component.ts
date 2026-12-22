import { Component, inject, signal, OnInit } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { InputTextModule } from "primeng/inputtext";
import { AuthService } from "../../core/services/auth.services";
import { InputMaskDirective } from "primeng/inputmask";
import { FloatLabel } from "primeng/floatlabel";

@Component({
    selector: 'app-account',
    imports: [ReactiveFormsModule, InputTextModule, FloatLabel],
    templateUrl: './account.component.html',
    styleUrl: './account.component.scss',
})
export class AccountComponent implements OnInit {
    auth = inject(AuthService);
    private fb = inject(FormBuilder);

    loading = signal(false);
    mesazhi = signal('');
    eshteGabim = signal(false);

    form = this.fb.nonNullable.group({
        emri: ['', Validators.required],
        mbiemri: ['', Validators.required],
        numriitelefoni: [''],
        adresa: [''],
        fakulteti: [''],
        drejtimi: [''],
        indeksi: [''],
    });

    ngOnInit(): void {
        this.auth.me().subscribe({
            next: (u: any) => this.form.patchValue({
                emri: u.emri,
                mbiemri: u.mbiemri ?? '',
                numriitelefoni: u.numriitelefoni ?? '',
                adresa: u.adresa,
                fakulteti: u.fakulteti ?? '',
                drejtimi: u.drejtimi ?? '',
                indeksi: u.indeksi ?? '',
            }),
            error: () => this.shfaqMesazh('Nuk u ngarkuan të dhënat e llogarisë.', true),
        });
    }
   

    ruaj(): void {
        this.loading.set(true);
        this.mesazhi.set('');
        
        this.auth.updateMe(this.form.getRawValue()).subscribe({
            next: () => {
                this.loading.set(false);
                this.shfaqMesazh('Ndryshimet u ruajten.', false);
            },
            error: (err) => {
                this.loading.set(false);
                this.shfaqMesazh(err.error?.error?.message ?? 'Ndodhi nje gabim.', true);
            },
        });
    }

    private shfaqMesazh(tekst: string, gabim: boolean): void {
        this.mesazhi.set(tekst);
        this.eshteGabim.set(gabim);
    }
}

import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RoomService } from '../room.service';
import { LLOJET, LlojiHapsires } from '../room.model';

@Component({
    selector: 'app-room-form',
    standalone: true,
    imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    RouterLink
],
    templateUrl: './room-form.component.html',
    styleUrl: './room-form.component.scss',
})
export class RoomFormComponent {
    private readonly fb = inject(FormBuilder);
    private readonly service = inject(RoomService);
    private readonly router = inject(Router);

    readonly llojet = (Object.keys(LLOJET) as LlojiHapsires[]).map((k) => ({
        key: k,
        label: LLOJET[k],
    }));

    readonly form = this.fb.nonNullable.group({
        emri: ['', [Validators.required, Validators.minLength(3)]],
        lloji: ['individuale' as LlojiHapsires, Validators.required],
        kapaciteti: [1, [Validators.required, Validators.min(1), Validators.max(200)]],
        vendndodhja: ['', Validators.required],
        pajisjet: [''],
        pershkrimi: [''],
    });

    ruaj() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const room = this.service.add({
            ...v,
            pajisjet: v.pajisjet
                .split(',')
                .map((p) => p.trim())
                .filter(Boolean),
        });
        this.router.navigate(['/room', room.id]);
    }
}
import { Component, Input, OnInit, Inject, inject } from '@angular/core';
import {RouterLink} from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

import { UserService } from '../../../core/services/user.services';
import { Observable } from 'rxjs';

type User = ReturnType<UserService['getById']> extends Observable<infer T> ? T : never;

@Component({
    selector: 'app-user-detail',
    standalone: true,
    imports: [RouterLink, CardModule, ButtonModule],
    templateUrl: './user-detail.component.html',
    styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent implements OnInit {
    private userService = inject(UserService)

    /** Merret automatikisht nag parametri i route-it :id (withComponentInputBinding) */
    @Input () id!: string;

    user?: User;
    notFound = false;
    User!: User;

    ngOnInit(): void {
        this.userService.getById(Number(this.id)).subscribe({
            next: (s) => (this.User = s),
            error: () => (this.notFound = true),
        });
    }
}
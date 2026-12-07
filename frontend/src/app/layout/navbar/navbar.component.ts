import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';

@Component({
    selector: 'app-navbar',
    standalone: true,
     imports: [RouterLink, MenubarModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
    items: MenuItem [] = [
        { label: 'Home', icon: 'pi pi-home', routerLink: '/home' },
        {
            label: 'Hapsirat',
            icon: 'pi pi-building',
            items: [
                { label: 'Lista', icon: 'pi pi-list', routerLink: '/room' },
            ],
        },
        {
            label: 'Rezervimet',
            icon: 'pi pi-calendar',
            items: [
                { label: 'Të gjitha rezervimet', icon: 'pi pi-list', routerLink: '/booking' },
                { label: 'Rezervim i ri', icon: 'pi pi-plus', routerLink: '/booking/new' },
            ]
        },
        { label: 'Llogaria', icon: 'pi pi-user', routerLink: '/user'},
    ];
}
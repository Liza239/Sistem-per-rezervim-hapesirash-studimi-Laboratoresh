import { Routes } from "@angular/router";

export const ROOM_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./room-list/room-list.component').then((m) => m.RoomListComponent),
    },
    {
        path: 'shto',
        loadComponent: () => 
            import('./room-form/room-form.component').then((m) => m.RoomFormComponent),
    },
    {
        path: 'id',
        loadComponent: () =>
            import('./room-detail/room-detail.component').then((m) => m.RoomDetailComponent),
    }
];
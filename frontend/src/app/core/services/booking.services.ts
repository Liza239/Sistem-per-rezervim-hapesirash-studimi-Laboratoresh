import { Injectable, signal } from '@angular/core';
import { Booking } from '../model/booking.model';

@Injectable({ providedIn: 'root'})
export class BookingService {
    private items = signal<Booking[]>([]);
    readonly booking = this.items.asReadonly();

    create(start: Date): void {
        this.items.update(list => [
            ...list,
            { id: list.length + 1, start: start.toISOString(), status: 'Ne pritje'},
        ]);
    }

    getById(id: number): Booking | undefined {
        return this.items().find(b => b.id === id);
    }
}
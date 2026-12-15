export interface Booking {
    id: number;
    hapesiraId: number;
    userId: number;
    fillimi: string; 
    fundi: string;
    statusi: string;
}

export type CreateBookingDto = Omit<Booking, 'id' | 'status'>;
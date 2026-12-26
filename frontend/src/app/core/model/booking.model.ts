export type StatusiRezervimit = 'ne_pritje' | 'aktiv' | 'refuzuar';

export const ETIKETAT_STATUSI: Record<StatusiRezervimit, string> = {
    ne_pritje: 'Ne pritje',
    aktiv: 'Aprovuar',
    refuzuar: 'Refuzuar',
}

export interface Booking {
    id: number;
    hapesiraId: number;
    userId: number;
    fillimi: string;
    fundi: string;
    statusi: StatusiRezervimit;
    Room?: { id: number; emri: string };
    User?: { id: number; emri: string; mbiemri: string};
}
export type CreateBookingDto = Pick<Booking, 'hapesiraId' | 'fillimi' | 'fundi'>;
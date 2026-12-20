export type StatusiRezervimit = 'ne_pritje' | 'aktiv' | 'refuzuar';

/** etiketat qe shfaqen ne ui */
export const ETIKETAT_STATUSI: Record<StatusiRezervimit, string> = {
    ne_pritje: 'Ne pritje',
    aktiv: 'Aprovuar',
    refuzuar: 'Refuzuar',
}


export interface Booking {
    id: number;
    hapesiraId: number;
    userId: number;
    fillimi: string;  // ISO, p.sh. 2026-12-20T10:00:00.000Z
    fundi: string;
    statusi: StatusiRezervimit;
    // backendi i kthen keto me include (emrat e modelve me shkronje te madhe)
    Room?: { id: number; emri: string };
    User?: { id: number; emri: string; mbiemri: string};
}
/** userId nuk dergohet backendi e merr tokenin */
export type CreateBookingDto = Pick<Booking, 'hapesiraId' | 'fillimi' | 'fundi'>;
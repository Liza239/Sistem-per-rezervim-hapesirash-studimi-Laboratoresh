export interface Booking {
    id: number;
    start: string; //ISO
    status: 'Ne pritje' | 'Aprovuar' |'Refuzuar';
}
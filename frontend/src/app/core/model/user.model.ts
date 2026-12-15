export interface user {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: string;
  numriitelefonit: Int16Array;
  adersa: string;
}

/** Të dhënat që dërgohen në POST (id e cakton backend-i) */
export type CreateuserDto = Omit<user, 'id'>;
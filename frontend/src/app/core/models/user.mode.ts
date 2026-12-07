export interface Student {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: string;
  numriitelefoni: Int16Array;
  adersa: string;
}

/** Të dhënat që dërgohen në POST (id e cakton backend-i) */
export type CreateuserDto = Omit<User, 'id'>;
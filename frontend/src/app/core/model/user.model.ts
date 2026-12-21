export interface User {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: string; // admin apo user
  numriitelefoni: string;
  adresa: string;
}

/** Të dhënat që dërgohen në POST (id e cakton backend-i) */
export type CreateUserDto = Omit<User, 'id'> & { password?: string };

// aliaset e vjetra, që komponentet ekzistuese të mos prishen
export type user = User;
export type CreateuserDto = CreateUserDto;
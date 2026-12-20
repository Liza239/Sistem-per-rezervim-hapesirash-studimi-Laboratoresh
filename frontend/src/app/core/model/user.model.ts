export interface User {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: string; // admin apo user
  numriitelefonit: string;
  adersa: string;
}

/** Të dhënat që dërgohen në POST (id e cakton backend-i) */
export type CreateUserDto = Omit<user, 'id'> & { password?: string};

//aliaset e vjetra, qe komponentet ekzistues te mos prishen
export type user = User;
export type CreateuserDto = CreateUserDto;
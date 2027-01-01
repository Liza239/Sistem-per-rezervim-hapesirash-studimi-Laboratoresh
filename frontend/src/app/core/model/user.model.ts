export interface User {
  id: number;
  emri: string;
  mbiemri: string;
  email: string;
  roli: string; // admin apo user
  numriitelefoni: string;
  adresa: string;
}

export type CreateUserDto = Omit<User, 'id'> & { password?: string };
export type user = User;
export type CreateuserDto = CreateUserDto;
export interface Room {
  id: number;
  emri: string;
  lloji: string;
  kapaciteti: number;
  vendodhja?: string;
  pajisjet?: string[];
}

export type CreateRoomDto = Omit<Room, 'id'>;
export interface Room {
  id: number;
  emri: string;
  lloji: string; // individuale, grup, salle
  kapaciteti: number;
  vendodhja?: string;
  pajisjet?: string[];
  statusi?: 'lire' | 'bllokuar';
}

/** statusi ndryshohet vetem me block/unblock */
export type CreateRoomDto = Omit<Room, 'id' | 'statusi'>;
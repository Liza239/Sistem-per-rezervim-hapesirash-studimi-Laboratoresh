export interface Room {
  id: number;
  emri: string;
  lloji: string; 
  kapaciteti: number;
  vendndodhja?: string;
  pajisjet?: string[];
  statusi?: 'lire' | 'bllokuar';
}


export type CreateRoomDto = Omit<Room, 'id' | 'statusi'>;
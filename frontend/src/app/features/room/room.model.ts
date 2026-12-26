export type LlojiHapsires = 'individuale' | 'grup' | 'salle' | 'kabinet' | 'konference';

export const LLOJET: Record<LlojiHapsires, string> = {
  individuale: 'Individuale',
  grup: 'Grup',
  salle: 'Sallë e ligjeratave',
  kabinet: 'Kabinet Mësimi',
  konference: 'Sallë konferencash',
};

export interface Room {
  id: number;
  emri: string;
  lloji: LlojiHapsires;
  kapaciteti: number;
  vendndodhja: string;
  pajisjet: string[];
  pershkrimi: string;
  statusi?: 'lire' | 'bllokuar';
}

export type RoomInput = Omit<Room, 'id' | 'statusi'>;

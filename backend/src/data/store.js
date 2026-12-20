import bcrypt from 'bcryptjs';
import {
  users as mockUsers,
  rooms as mockRooms,
  bookings as mockBookings,
  koha,
} from '../mock/data.js';

// fjalëkalimi i demos (hash-ohet një herë në nisje)
const hash = bcrypt.hashSync('12345678', 10);

export const users = mockUsers.map((u, i) => ({
  id: i + 1,
  ...u,
  email: u.email.toLowerCase(),
  password: hash,
}));

export const rooms = mockRooms.map((r, i) => ({
  id: i + 1,
  statusi: 'lire', // 'bllokuar' vjen nga mock kur është e vendosur
  ...r,
}));

// room/user në mock janë indekse; këtu bëhen id
export const bookings = mockBookings.map((b, i) => ({
  id: i + 1,
  hapesiraId: rooms[b.room].id,
  userId: users[b.user].id,
  fillimi: koha(b.ditaPas, b.nga),
  fundi: koha(b.ditaPas, b.deri),
  statusi: b.statusi,
}));

// id e re për çdo listë
export const idERe = (lista) => Math.max(0, ...lista.map((x) => x.id)) + 1;

// përdoruesi pa fjalëkalim
export const pastro = ({ password, ...tjera }) => tjera;
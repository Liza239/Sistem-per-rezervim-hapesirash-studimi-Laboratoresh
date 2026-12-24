import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import {
  users as mockUsers,
  rooms as mockRooms,
  bookings as mockBookings,
  koha,
} from '../mock/data.js';

// të dhënat ruhen në këtë skedar që të mos humbin kur riniset serveri
// (fshije skedarin dhe rinise serverin për t'u kthyer te mock data)
const SKEDARI =
  process.env.DATA_FILE || fileURLToPath(new URL('../../data/db.json', import.meta.url));

function lexo() {
  if (!fs.existsSync(SKEDARI)) return null;
  try {
    const db = JSON.parse(fs.readFileSync(SKEDARI, 'utf8'));
    // në JSON datat janë tekst; shërbimet presin Date
    db.bookings = db.bookings.map((b) => ({ ...b, fillimi: new Date(b.fillimi), fundi: new Date(b.fundi) }));
    return db;
  } catch (err) {
    throw new Error(`Skedari i të dhënave ${SKEDARI} nuk lexohet: ${err.message}`);
  }
}

const ruajtur = lexo();

// fjalëkalimi i demos (hash-ohet vetëm kur nisemi nga mock data)
const hash = ruajtur ? null : bcrypt.hashSync('12345678', 10);

export const users = ruajtur?.users ?? mockUsers.map((u, i) => ({
  id: i + 1,
  ...u,
  email: u.email.toLowerCase(),
  password: hash,
}));

export const rooms = ruajtur?.rooms ?? mockRooms.map((r, i) => ({
  id: i + 1,
  statusi: 'lire', // 'bllokuar' vjen nga mock kur është e vendosur
  ...r,
}));

// room/user në mock janë indekse; këtu bëhen id
export const bookings = ruajtur?.bookings ?? mockBookings.map((b, i) => ({
  id: i + 1,
  hapesiraId: rooms[b.room].id,
  userId: users[b.user].id,
  fillimi: koha(b.ditaPas, b.nga),
  fundi: koha(b.ditaPas, b.deri),
  statusi: b.statusi,
}));

// thirret pas çdo ndryshimi; shkruan te një skedar i përkohshëm që db.json të mos mbetet përgjysmë
export function ruaj() {
  fs.mkdirSync(path.dirname(SKEDARI), { recursive: true });
  const perkohshem = `${SKEDARI}.tmp`;
  fs.writeFileSync(perkohshem, JSON.stringify({ users, rooms, bookings }, null, 2));
  fs.renameSync(perkohshem, SKEDARI);
}

// id e re për çdo listë
export const idERe = (lista) => Math.max(0, ...lista.map((x) => x.id)) + 1;

// përdoruesi pa fjalëkalim
export const pastro = ({ password, ...tjera }) => tjera;
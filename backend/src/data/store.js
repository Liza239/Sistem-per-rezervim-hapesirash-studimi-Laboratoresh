import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import { users as mockUsers, rooms as mockRooms, bookings as mockBookings, koha } from '../mock/data.js';

const SKEDARI = process.env.DATA_FILE || fileURLToPath(new URL('../../data/db.json', import.meta.url));

function lexo() {
  if (!fs.existsSync(SKEDARI)) return null;
  try {
    const db = JSON.parse(fs.readFileSync(SKEDARI, 'utf8'));
    db.bookings = db.bookings.map((b) => ({ ...b, fillimi: new Date(b.fillimi), fundi: new Date(b.fundi) }));
    return db;
  } catch (err) {
    throw new Error(`Skedari i të dhënave ${SKEDARI} nuk lexohet: ${err.message}`);
  }
}

const ruajtur = lexo();
const hash = ruajtur ? null : bcrypt.hashSync('12345678', 10);

export const users = ruajtur?.users ?? mockUsers.map((u, i) => ({
  id: i + 1,
  ...u,
  email: u.email.toLowerCase(),
  password: hash,
}));

const hapesirat = ruajtur?.rooms ?? mockRooms.map((r, i) => ({
  id: i + 1,
  statusi: 'lire',
  ...r,
}));

export const rooms = hapesirat.map((r) => ({
  ...r,
  pershkrimi: r.pershkrimi || `${r.emri} (${r.lloji}), për deri në ${r.kapaciteti} persona.`,
}));

export const bookings = ruajtur?.bookings ?? mockBookings.map((b, i) => ({
  id: i + 1,
  hapesiraId: rooms[b.room].id,
  userId: users[b.user].id,
  fillimi: koha(b.ditaPas, b.nga),
  fundi: koha(b.ditaPas, b.deri),
  statusi: b.statusi,
}));

export function ruaj() {
  fs.mkdirSync(path.dirname(SKEDARI), { recursive: true });
  const perkohshem = `${SKEDARI}.tmp`;
  fs.writeFileSync(perkohshem, JSON.stringify({ users, rooms, bookings }, null, 2));
  fs.renameSync(perkohshem, SKEDARI);
}

export const idERe = (lista) => Math.max(0, ...lista.map((x) => x.id)) + 1;

export const pastro = ({ password, ...tjera }) => tjera;
import bcrypt from 'bcryptjs';
import { users, bookings, idERe, pastro } from '../data/store.js';
import { gabim } from '../middleware/gabimet.js';

const ROLET = ['admin', 'user'];

// fushat që lejohen të ndryshohen
const FUSHAT = ['emri', 'mbiemri', 'email', 'roli', 'numriitelefoni', 'adresa'];

const zgjidh = (data) => Object.fromEntries(FUSHAT.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));

function valido(data, perjashtoId) {
  if (data.email !== undefined) {
    data.email = String(data.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw gabim(400, 'VALIDIM', 'Email-i nuk është valid.');
    }
    if (users.some((u) => u.email === data.email && u.id !== perjashtoId)) {
      throw gabim(409, 'DUPLIKATE', 'Ky email ekziston.');
    }
  }
  if (data.roli !== undefined && !ROLET.includes(data.roli)) {
    throw gabim(400, 'VALIDIM', 'Roli duhet të jetë admin ose user.');
  }
}

export async function findAll() {
  return users.map(pastro).sort((a, b) => a.id - b.id);
}

export async function findById(id) {
  const u = users.find((x) => x.id === Number(id));
  return u ? pastro(u) : null;
}

export async function create({ password, ...data }) {
  const fushat = zgjidh(data);
  if (!fushat.emri || !fushat.mbiemri || !fushat.email) {
    throw gabim(400, 'VALIDIM', 'Emri, mbiemri dhe email-i janë të detyrueshëm.');
  }
  valido(fushat);
  const user = {
    id: idERe(users),
    adresa: '',
    roli: 'user',
    ...fushat,
    ...(password && { password: await bcrypt.hash(String(password), 10) }),
  };
  users.push(user);
  return pastro(user);
}

export async function update(id, data = {}) {
  const u = users.find((x) => x.id === Number(id));
  if (!u) return null;
  const fushat = zgjidh(data); // fjalëkalimi nuk ndryshohet nga këtu
  valido(fushat, u.id);
  Object.assign(u, fushat);
  return pastro(u);
}

export async function remove(id) {
  const i = users.findIndex((x) => x.id === Number(id));
  if (i === -1) return false;
  const userId = users[i].id;
  users.splice(i, 1);
  // CASCADE: fshi edhe rezervimet e tij
  for (let j = bookings.length - 1; j >= 0; j--) {
    if (bookings[j].userId === userId) bookings.splice(j, 1);
  }
  return true;
}
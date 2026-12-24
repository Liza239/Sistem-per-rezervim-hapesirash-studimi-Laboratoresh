import bcrypt from 'bcryptjs';
import { users, bookings, idERe, pastro, ruaj } from '../data/store.js';
import { gabim } from '../middleware/gabimet.js';

const ROLET = ['admin', 'user'];

// fushat që lejohen të ndryshohen
const FUSHAT = ['emri', 'mbiemri', 'email', 'roli', 'numriitelefoni', 'adresa'];

const zgjidh = (data) => Object.fromEntries(FUSHAT.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));

function valido(data, perjashtoId) {
  for (const k of ['emri', 'mbiemri']) {
    if (data[k] !== undefined && !String(data[k]).trim()) {
      throw gabim(400, 'VALIDIM', 'Emri dhe mbiemri nuk mund të jenë bosh.');
    }
  }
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

// sistemi nuk guxon të mbetet pa asnjë admin
function eshteAdminiIFundit(u) {
  return u.roli === 'admin' && users.filter((x) => x.roli === 'admin').length === 1;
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
  ruaj();
  return pastro(user);
}

export async function update(id, data = {}) {
  const u = users.find((x) => x.id === Number(id));
  if (!u) return null;
  const fushat = zgjidh(data); // fjalëkalimi nuk ndryshohet nga këtu
  valido(fushat, u.id);
  if (fushat.roli === 'user' && eshteAdminiIFundit(u)) {
    throw gabim(400, 'VALIDIM', 'Nuk mund t’i hiqet roli adminit të fundit.');
  }
  Object.assign(u, fushat);
  ruaj();
  return pastro(u);
}

export async function remove(id) {
  const i = users.findIndex((x) => x.id === Number(id));
  if (i === -1) return false;
  if (eshteAdminiIFundit(users[i])) {
    throw gabim(400, 'VALIDIM', 'Admini i fundit nuk mund të fshihet.');
  }
  const userId = users[i].id;
  users.splice(i, 1);
  // CASCADE: fshi edhe rezervimet e tij
  for (let j = bookings.length - 1; j >= 0; j--) {
    if (bookings[j].userId === userId) bookings.splice(j, 1);
  }
  ruaj();
  return true;
}
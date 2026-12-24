import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { users, idERe, pastro, ruaj } from '../data/store.js';

const nenshkruaj = (user) =>
  jwt.sign({ id: user.id, roli: user.roli }, process.env.JWT_SECRET, { expiresIn: '8h' });

export const findByEmail = async (email) =>
  users.find((u) => u.email === email) ?? null;

export async function register({ emri, mbiemri, numriitelefoni, email, password }) {
  const user = {
    id: idERe(users),
    emri,
    mbiemri,
    numriitelefoni,
    adresa: '',
    email,
    password: await bcrypt.hash(password, 10),
    roli: 'user', // gjithmonë 'user'
  };
  users.push(user);
  ruaj();
  return pastro(user);
}

export async function login(email, password) {
  const user = users.find((u) => u.email === email);
  if (!user || !user.password) return null; // pa fjalëkalim nuk mund të kyçet

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return null;

  return { token: nenshkruaj(user), user: pastro(user) };
}
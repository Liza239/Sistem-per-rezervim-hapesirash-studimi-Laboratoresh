import { rooms, bookings, idERe, ruaj } from '../data/store.js';
import { gabim } from '../middleware/gabimet.js';

const LLOJET = ['individuale', 'grup', 'salle'];
const STATUSET = ['lire', 'bllokuar'];

// validon vetëm fushat që vijnë (pjesor = true për update)
function valido(data, pjesor) {
  const mungon = (k) => data[k] === undefined || data[k] === null || data[k] === '';
  if (!pjesor || data.emri !== undefined) {
    if (mungon('emri') || !String(data.emri).trim()) {
      throw gabim(400, 'VALIDIM', 'Emri është i detyrueshëm');
    }
  }
  if (!pjesor || data.lloji !== undefined) {
    if (!LLOJET.includes(data.lloji)) {
      throw gabim(400, 'VALIDIM', `Lloji duhet të jetë: ${LLOJET.join(', ')}`);
    }
  }
  if (!pjesor || data.kapaciteti !== undefined) {
    if (!Number.isInteger(Number(data.kapaciteti)) || Number(data.kapaciteti) < 1) {
      throw gabim(400, 'VALIDIM', 'Kapaciteti duhet të jetë të paktën 1');
    }
  }
  if (data.statusi !== undefined && !STATUSET.includes(data.statusi)) {
    throw gabim(400, 'VALIDIM', `Statusi duhet të jetë: ${STATUSET.join(', ')}`);
  }
}

// vetëm fushat e lejuara
const pastroFushat = ({ emri, lloji, kapaciteti, vendodhja, pajisjet, statusi }) =>
  Object.fromEntries(
    Object.entries({
      emri: emri !== undefined ? String(emri).trim() : undefined,
      lloji,
      kapaciteti: kapaciteti !== undefined ? Number(kapaciteti) : undefined,
      vendodhja,
      pajisjet,
      statusi,
    }).filter(([, v]) => v !== undefined),
  );

export async function findAll(q = '') {
  const k = String(q).trim().toLowerCase();
  return rooms.filter((r) => !k || r.emri.toLowerCase().includes(k)).sort((a, b) => a.id - b.id);
}

export const findById = async (id) => rooms.find((r) => r.id === Number(id)) ?? null;

export async function create(data = {}) {
  valido(data, false);
  const room = { id: idERe(rooms), pajisjet: [], statusi: 'lire', ...pastroFushat(data) };
  rooms.push(room);
  ruaj();
  return room;
}

export async function update(id, data = {}) {
  const room = rooms.find((r) => r.id === Number(id));
  if (!room) return null;
  valido(data, true);
  Object.assign(room, pastroFushat(data));
  ruaj();
  return room;
}

// blloko / zhblloko
export const setStatus = (id, statusi) => update(id, { statusi });

export async function remove(id) {
  const i = rooms.findIndex((r) => r.id === Number(id));
  if (i === -1) return false;
  const roomId = rooms[i].id;
  rooms.splice(i, 1);
  // CASCADE: fshi edhe rezervimet e kësaj hapësire
  for (let j = bookings.length - 1; j >= 0; j--) {
    if (bookings[j].hapesiraId === roomId) bookings.splice(j, 1);
  }
  ruaj();
  return true;
}
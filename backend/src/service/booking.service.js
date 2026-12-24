import { bookings, rooms, users, idERe, ruaj } from "../data/store.js";
import { gabim } from "../middleware/gabimet.js";

const STATUSET = ['ne_pritje', 'aktiv', 'refuzuar'];

// shton hapesiren dhe perdoruesin 
const meDetaje = (b) => {
  const room = rooms.find((r) => r.id === b.hapesiraId);
  const user = users.find((u) => u.id === b.userId);
  return {
    ...b,
    Room: room ? { id: room.id, emri: room.emri } : null,
    User: user ? { id: user.id, emri: user.emri, mbiemri: user.mbiemri }: null,
  };
};

// a ka rezervim aktiv tjeter ne te njejtin hapesire qe mbivendoset?
const kaKonflikt = (hapesiraId, start, end, perjashtoId) =>
  bookings.some(
    (b) =>
      b.hapesiraId === hapesiraId &&
      b.statusi === 'aktiv' &&
      b.fillimi < end &&
      b.fundi > start &&
      b.id !== perjashtoId,
  );

export async function findAll({ statusi, userId, hapesiraId, limit, rendit = 'ASC'} = {}) {
  let lista = bookings.filter(
    (b) =>
      (!statusi || b.statusi === statusi) &&
      (!userId || b.userId === Number(userId)) &&
      (!hapesiraId || b.hapesiraId === Number(hapesiraId)),
  );
  lista = lista.sort((a, b) => (a.fillimi - b.fillimi) * (rendit === 'DESC' ? -1 : 1));
  if (limit) lista = lista.slice(0, Number(limit));
  return lista.map(meDetaje);
}

export async function findByid(id) {
  const b = bookings.find((x) => x.id === Number(id));
  return b ? meDetaje(b) : null;
}

//kalendari i hapesires: rezervimet aktive dhe sto ne pritje
export async function findByRoom(hapesiraId) {
  return bookings
   .filter(
    (b) => b.hapesiraId === Number(hapesiraId) && ['aktiv', 'ne_pritje'].includes(b.statusi),
   )
   .sort((a, b) => a.fillimi - b.fillimi)
   .map(meDetaje);
}

export async function create({ hapesiraId, userId, fillimi, fundi }) {
  const start = new Date(fillimi);
  const end = new Date(fundi);

  if (isNaN(start) || isNaN(end) || end <= start) {
    throw gabim(400, 'KOHE_E_PAVLEFSHME', 'Koha e rezervimit nuk është e vlefshme');
  }

  const room = rooms.find((r) => r.id === Number(hapesiraId));
  if (!room) throw gabim(404, 'NUK_U_GJET', 'Hapësira nuk u gjet');
  if (room.statusi === 'bllokuar') {
    throw gabim(409, 'HAPESIRE_E_BLLOKUAR', 'Kjo hapësirë është e bllokuar');
  }
  if (kaKonflikt(room.id, start, end)) {
    throw gabim(409, 'KONFLIKT', 'Hapësira është e rezervuar në këtë orar');
  }

  const b = {
    id: idERe(bookings),
    hapesiraId: room.id,
    userId: Number(userId),
    fillimi: start,
    fundi: end,
    statusi: 'ne_pritje',
  };
  bookings.push(b);
  ruaj();
  return meDetaje(b);
}

// ndryshon vetëm orarin; statusi ndryshon vetëm me setStatus
export async function update(id, data) {
  const b = bookings.find((x) => x.id === Number(id));
  if (!b) return null;

  const fillimi = data.fillimi ? new Date(data.fillimi) : b.fillimi;
  const fundi = data.fundi ? new Date(data.fundi) : b.fundi;
  if (isNaN(fillimi) || isNaN(fundi) || fundi <= fillimi) {
    throw gabim(400, 'KOHE_E_PAVLEFSHME', 'Koha e rezervimit nuk është e vlefshme');
  }
  if (b.statusi === 'aktiv' && kaKonflikt(b.hapesiraId, fillimi, fundi, b.id)) {
    throw gabim(409, 'KONFLIKT', 'Hapësira është e rezervuar në këtë orar');
  }

  b.fillimi = fillimi;
  b.fundi = fundi;
  ruaj();
  return meDetaje(b);
}

// aprovo / refuzo (paneli i adminit)
export async function setStatus(id, statusi) {
  if (!STATUSET.includes(statusi)) {
    throw gabim(400, 'VALIDIM', `Statusi duhet të jetë një nga: ${STATUSET.join(', ')}`);
  }
  const b = bookings.find((x) => x.id === Number(id));
  if (!b) return null;

  // para aprovimit kontrollo që s'është aprovuar një tjetër në të njëjtin orar
  if (statusi === 'aktiv' && kaKonflikt(b.hapesiraId, b.fillimi, b.fundi, b.id)) {
    throw gabim(409, 'KONFLIKT', 'Ekziston tashmë një rezervim i aprovuar në këtë orar');
  }
  b.statusi = statusi;
  ruaj();
  return meDetaje(b);
}

export async function remove(id) {
  const i = bookings.findIndex((x) => x.id === Number(id));
  if (i === -1) return false;
  bookings.splice(i, 1);
  ruaj();
  return true;
}
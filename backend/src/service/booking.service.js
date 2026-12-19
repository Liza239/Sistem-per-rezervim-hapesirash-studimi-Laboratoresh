import { Op } from 'sequelize';
import { Booking, Room, User } from '../model/index.model.js';

const include = [
  { model: Room, attributes: ['id', 'emri'] },
  { model: User, attributes: ['id', 'emri', 'mbiemri'] },
];

export const findAll = ({ statusi, userId, hapesiraId } = {}) =>
  Booking.findAll({
    where: {
      ...(statusi && { statusi }),
      ...(userId && { userId }),
      ...(hapesiraId && { hapesiraId }),
    },
    include,
    order: [['fillimi', 'ASC']],
    ...(limit && { limit }),
  });


export const findById = (id) => Booking.findByPk(id, { include });

// kalendari i hapësirës: rezervimet aktive dhe ato në pritje
export function findByRoom(hapesiraId) {
  return Booking.findAll({
    where: { hapesiraId, statusi: { [Op.in]: ['aktiv', 'ne_pritje'] } },
    include,
    order: [['fillimi', 'ASC']],
  });
}

// a ka rezervim AKTIV tjetër në të njëjtën hapësirë që mbivendoset?
const kaKonflikt = (hapesiraId, start, end, perjashtoId) =>
  Booking.findOne({
    where: {
      hapesiraId,
      statusi: 'aktiv',
      fillimi: { [Op.lt]: end },
      fundi: { [Op.gt]: start },
      ...(perjashtoId && { id: { [Op.ne]: perjashtoId } }),
    },
  });

export async function create({ hapesiraId, userId, fillimi, fundi }) {
  const start = new Date(fillimi);
  const end = new Date(fundi);

  if (isNaN(start) || isNaN(end) || end <= start) {
    throw gabim(400, 'KOHE_E_PAVLEFSHME', 'Koha e rezervimit nuk është e vlefshme');
  }

  const room = await Room.findByPk(hapesiraId);
  if (!room) throw gabim(404, 'NUK_U_GJET', 'Hapësira nuk u gjet');
  if (room.statusi === 'bllokuar') {
    throw gabim(409, 'HAPESIRE_E_BLLOKUAR', 'Kjo hapësirë është e bllokuar');
  }

  if (await kaKonflikt(hapesiraId, start, end)) {
    throw gabim(409, 'KONFLIKT', 'Hapësira është e rezervuar në këtë orar');
  }

  const b = await Booking.create({ hapesiraId, userId, fillimi: start, fundi: end });
  return findById(b.id);
}

export async function update(id, data) {
  const b = await Booking.findByPk(id);
  if (!b) return null;
  await b.update(data);
  return findById(id);
}

// aprovo / refuzo (paneli i adminit)
export async function setStatus(id, statusi) {
  const b = await Booking.findByPk(id);
  if (!b) return null;

  // para aprovimit kontrollo që ndërkohë s'është aprovuar një tjetër në të njëjtin orar
  if (statusi === 'aktiv' && await kaKonflikt(b.hapesiraId, b.fillimi, b.fundi, b.id)) {
    throw gabim(409, 'KONFLIKT', 'Ekziston tashmë një rezervim i aprovuar në këtë orar');
  }
  await b.update({ statusi });
  return findById(id);
}

export async function remove(id) {
  return (await Booking.destroy({ where: { id } })) > 0;
}

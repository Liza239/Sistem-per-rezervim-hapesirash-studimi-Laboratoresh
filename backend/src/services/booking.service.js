import { Op } from 'sequelize';
import { Booking, Room, User } from '../model/index.model.js';

const include = [
  { model: Room, attributes: ['id', 'emri'] },
  { model: User, attributes: ['id', 'emri', 'mbiemri'] },
];

export const findAll = () => Booking.findAll({ include, order: [['fillimi', 'ASC']] });
export const findById = (id) => Booking.findByPk(id, { include });

export async function create({ hapesiraId, userId, fillimi, fundi }) {
  const start = new Date(fillimi);
  const end = new Date(fundi);

  if (isNaN(start) || isNaN(end) || end <= start) {
    const err = new Error('Koha e rezervimit nuk është e vlefshme');
    err.status = 400;
    err.code = 'KOHE_E_PAVLEFSHME';
    throw err;
  }

  // a ka rezervim tjetër në të njëjtën hapësirë që mbivendoset?
  const konflikt = await Booking.findOne({
    where: {
      hapesiraId,
      statusi: 'aktiv',
      fillimi: { [Op.lt]: end },
      fundi: { [Op.gt]: start },
    },
  });
  if (konflikt) {
    const err = new Error('Hapësira është e rezervuar në këtë orar');
    err.status = 409;
    err.code = 'KONFLIKT';
    throw err;
  }

  return Booking.create({ hapesiraId, userId, fillimi: start, fundi: end });
}

export async function remove(id) {
  return (await Booking.destroy({ where: { id } })) > 0;
}
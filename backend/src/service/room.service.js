import { Op } from 'sequelize';
import { Room } from '../model/index.model.js';

export const findAll = (q = '') =>
  Room.findAll({
    where: q ? { emri: { [Op.iLike]: `%${q}%` } } : {},
    order: [['id', 'ASC']],
  });

export const findById = (id) => Room.findByPk(id);
export const create = (data) => Room.create(data);

export async function update(id, data) {
  const room = await Room.findByPk(id);
  return room ? room.update(data) : null;
}

// blloko zhblloko (kerkon kolonen statusi te modeli room)
export const setStatus = (id, statusi) => update(id, { statusi });

export async function remove(id) {
  return (await Room.destroy({ where: { id } })) > 0;
}
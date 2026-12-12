import { User } from '../model/index.model.js';

export const findAll = () => User.findAll({ order: [['id', 'ASC']] });
export const findById = (id) => User.findByPk(id);
export const create = (data) => User.create(data);

export async function remove(id) {
  return (await User.destroy({ where: { id } })) > 0;
}

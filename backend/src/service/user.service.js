import bcrypt from 'bcryptjs';
import { User } from '../model/index.model.js';

//defaultScope e modelit e perjashton tashme password nga qdo query

export const findAll = () => User.findAll({ order: [['id', 'ASC']] });
export const findById = (id) => User.findByPk(id);

export async function create({ password, ...data}) {
  const user = await user.create({
    ...data,
    ...(password && { password: await bcrypt.hash(password, 10) }),
  });
  return findById(user.id);
} 

export async function update(id, data) {
  const u = await User.findByPk(id);
  if (!u) return null;
  const { password, ...pjesa } = data; //fjalekalimi nuk ndryshohet nga ketu
  await u.update(pjesa);
  return findById(id);
}

export async function remove(id) {
  return (await User.destroy({ where: { id } })) > 0;
}

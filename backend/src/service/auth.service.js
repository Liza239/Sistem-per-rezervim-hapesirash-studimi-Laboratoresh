import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../model/index.model.js';

//login mock vetem me emain token i rreme (pa fjalekalim dhe pa JWT real)

const nenshruaj = (user) => jwt.sign({ id: user.id, roli: user.roli }, process.env.JWT_SECRET, { expiresIn: '8h'});

export const findByEmail = (email) => User.findOne({ where: { email } });

export async function register({ emri, mbiemri, email, password }) {
    const hash = await bcrypt.hash(password, 10);
    //roli eshte gjithmone user - admini krijohet nga seed ose nga nje admin tjeter
    const user = await User.create({ emri, mbiemri, email, password: hash, roli: 'user' });
    return User.findByPk(user.id);
}
export async function login(email, password) {
    const user = await User.scope('withPassword').findOne({ where: { email }});
    if (!user || !user.password) return null;

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return null;

    const data = user.toJSON();
    delete data.password;
    return { token: nenshruaj(user), user: data};
}

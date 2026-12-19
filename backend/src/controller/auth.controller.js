import * as service from '../service/auth.service.js';
import * as userService from '../service/user.service.js';

const gabim = (res, status, code, message) =>
  res.status(status).json({ error: { code, message } });

const emailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export async function register(req, res) {
  const { emri, mbiemri, email, password } = req.body ?? {};

  if (!emri || !mbiemri || !email || !password) {
    return gabim(res, 400, 'VALIDIM', 'Të dhëna të paplota.');
  }
  if (!emailValid(email)) {
    return gabim(res, 400, 'VALIDIM', 'Email-i nuk është valid.');
  }
  if (String(password).length < 6) {
    return gabim(res, 400, 'VALIDIM', 'Fjalëkalimi duhet të ketë të paktën 6 karaktere.');
  }

  if (await service.findByEmail(email)) {
    return gabim(res, 409, 'DUPLIKATE', 'Ky email ekziston.');
  }

  // vetëm fushat e lejuara — klienti nuk mund të vendosë roli: 'admin'
  await service.register({ emri, mbiemri, email, password });
  res.status(201).json({ message: 'Regjistrimi u kry.' });
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return gabim(res, 400, 'VALIDIM', 'Email dhe fjalëkalimi janë të detyrueshëm.');
  }

  const result = await service.login(email, password); // { token, user }
  if (!result) {
    return gabim(res, 401, 'KREDENCIALE_TE_GABUARA', 'Email ose fjalëkalimi i gabuar.');
  }
  res.json(result);
}

// kërkon middleware autentikim
export async function me(req, res) {
  const user = await userService.findById(req.user.id);
  if (!user) return gabim(res, 401, 'PA_AUTORIZIM', 'Pa autorizim.');

  const data = typeof user.toJSON === 'function' ? user.toJSON() : { ...user };
  delete data.password;
  res.json(data);
}
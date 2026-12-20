import * as service from '../service/auth.service.js';
import * as userService from '../service/user.service.js';

const gabim = (res, status, code, message) => res.status(status).json({ error: { code, message } });

const emailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const normalizo = (e) => String(e ?? '').trim().toLowerCase();

export async function register(req, res) {
  const { emri, mbiemri, numriitelefoni, email, password } = req.body ?? {};

  if (!emri || !mbiemri || !numriitelefoni || !email || !password) {
    return gabim(res, 400, 'VALIDIM', 'Të dhëna të paplota.');
  }

  const emailN = normalizo(email);
  if (!emailValid(emailN)) {
    return gabim(res, 400, 'VALIDIM', 'Email-i nuk është valid.');
  }
  if (String(password).length < 8) {
    return gabim(res, 400, 'VALIDIM', 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.');
  }

  if (await service.findByEmail(emailN)) {
    return gabim(res, 409, 'DUPLIKATE', 'Ky email ekziston.');
  }

  // vetëm fushat e lejuara: klienti nuk mund të vendosë roli: 'admin'
  await service.register({
    emri: String(emri).trim(),
    mbiemri: String(mbiemri).trim(),
    numriitelefoni: String(numriitelefoni).trim(),
    email: emailN,
    password: String(password),
  });
  res.status(201).json({ message: 'Regjistrimi u kry.' });
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return gabim(res, 400, 'VALIDIM', 'Email dhe fjalëkalimi janë të detyrueshëm.');
  }

  const result = await service.login(normalizo(email), String(password)); // { token, user }
  if (!result) {
    return gabim(res, 401, 'KREDENCIALE_TE_GABUARA', 'Email ose fjalëkalimi i gabuar.');
  }
  res.json(result);
}

// kërkon middleware autentikim
export async function me(req, res) {
  const user = await userService.findById(req.user.id);
  if (!user) return gabim(res, 401, 'PA_AUTORIZIM', 'Pa autorizim.');
  res.json(user); // user.service.findById e kthen tashmë pa fjalëkalim
}

// PATCH /auth/me: përdoruesi ndryshon profilin e vet (jo rolin, jo email-in)
export async function updateMe(req, res) {
  const { emri, mbiemri, numriitelefoni, adresa } = req.body ?? {};
  const data = Object.fromEntries(
    Object.entries({ emri, mbiemri, numriitelefoni, adresa }).filter(([, v]) => v !== undefined),
  );
  const user = await userService.update(req.user.id, data);
  return user ? res.json(user) : gabim(res, 404, 'NUK_U_GJET', 'Përdoruesi nuk u gjet');
}
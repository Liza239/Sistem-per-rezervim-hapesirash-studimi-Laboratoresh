import { randomBytes } from 'node:crypto';
import * as service from '../service/user.service.js';

const nukUGjet = (res) => res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Përdoruesi nuk u gjet' } });

// vetëm fushat e lejuara; fjalëkalimin e krijon serveri
const fushat = ({ emri, mbiemri, email, roli, numriitelefoni, adresa } = {}) => 
  Object.fromEntries(
    Object.entries({ emri, mbiemri, email, roli, numriitelefoni, adresa }).filter(([, v]) => v !== undefined),
  );

export async function getAll(req, res) {
  res.json(await service.findAll());
}

export async function getById(req, res) {
  const user = await service.findById(Number(req.params.id));
  return user ? res.json(user) : nukUGjet(res);
}

export async function create(req, res) {
  const passwordiPerkohshem = randomBytes(6).toString('base64url'); 
  const user = await service.create({ ...fushat(req.body), password: passwordiPerkohshem });

  res.status(201).json({ ...user, passwordiPerkohshem });
}

export async function update(req, res) {
  const user = await service.update(Number(req.params.id), fushat(req.body));
  return user ? res.json(user) : nukUGjet(res);
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  return ok ? res.status(204).send() : nukUGjet(res);
}
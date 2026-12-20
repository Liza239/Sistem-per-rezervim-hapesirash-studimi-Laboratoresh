import * as service from '../service/user.service.js';

const nukUGjet = (res) => res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Përdoruesi nuk u gjet' } });

const validim = (res, message) => res.status(400).json({ error: { code: 'VALIDIM', message } });

// vetëm fushat e lejuara; fjalëkalimi trajtohet veçmas
const fushat = ({ emri, mbiemri, email, roli, numriitelefoni, adresa } = {}) =>
  Object.fromEntries(
    Object.entries({ emri, mbiemri, email, roli, numriitelefoni, adresa }).filter(([, v]) => v !== undefined),
  );

// të gjitha rrugët e përdoruesve: autentikim + vetemAdmin (te routes)
export async function getAll(req, res) {
  res.json(await service.findAll());
}

export async function getById(req, res) {
  const user = await service.findById(Number(req.params.id));
  return user ? res.json(user) : nukUGjet(res);
}

export async function create(req, res) {
  const { password } = req.body ?? {};
  if (!password || String(password).length < 8) {
    return validim(res, 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.');
  }
  // service.create kontrollon emrin, mbiemrin, email-in dhe rolin
  res.status(201).json(await service.create({ ...fushat(req.body), password }));
}

export async function update(req, res) {
  const user = await service.update(Number(req.params.id), fushat(req.body));
  return user ? res.json(user) : nukUGjet(res);
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  return ok ? res.status(204).send() : nukUGjet(res);
}
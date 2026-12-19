import * as service from '../service/user.service.js';

const nukUGjet = (res) => res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Përdoruesi nuk u gjet' } });

const ROLET = ['admin', 'user'];

const validim = (res, message) => res.status(400).json({ error: { code: 'VALIDIM', message} });

// te gjitha rruget e perdoruesve; autentikim + vetemAdmin (te routes)
export async function getAll(req, res) {
  res.json(await service.findAll());
}

export async function getById(req, res) {
  const user = await service.findById(Number(req.params.id));
  return user ? res.json(user) : nukUGjet(res);
}

export async function create(req, res) {
  const { emri, mbiemri, email, roli, numriitelefoni, adersa } = req.body ?? {};
  if (!emri || !mbiemri || !email) {
    return res.status(400).json({ error: { code: 'VALIDIM', message: 'Emri, mbiemri dhe email janë të detyrueshëm' } });
  }
  if (roli !== undefined && !ROLET.includes(roli)) {
    return validim(res, 'Roli duhet të jetë një nga: ${ROLET.join(', ')}`')
  }
  if (password !== undefined && String(password).length < 6) {
    return validim(res, 'Fjalekalimi duhet te jete 8 karaktere');
  }
  res.status(201).json(await service.create({ emri, mbiemri, email, roli, numriitelefoni, adersa }));
}

export async function update(req, res) {
  const { emri, mbiemri, email, roli, numriitelefoni, adersa} = req.body ?? {};
  if (roli !== undefined && !ROLET.includes(roli)) {
    return validim(res, 'Roli duhet të jetë një nga: ${ROLET.join(', ')}`');
  }
  const data = Object.fromEntries(
    Object.entries({ emri, mbiemri, email, roli, numriitelefoni, adersa}).filter(([, v]) => v !== undefined)
  );
  const user = await service.update(Number(req.params.id), data);
  return user ? res.json(user) : nukUGjet(res);
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  return ok ? res.status(204).send() : nukUGjet(res);
}

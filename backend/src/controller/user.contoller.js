import * as service from '../services/user.service.js';

export async function getAll(req, res) {
  res.json(await service.findAll());
}

export async function getById(req, res) {
  const user = await service.findById(Number(req.params.id));
  if (!user) return res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Përdoruesi nuk u gjet' } });
  res.json(user);
}

export async function create(req, res) {
  const { emri, mbiemri, email, roli, numriitelefoni, adersa } = req.body ?? {};
  if (!emri || !mbiemri || !email) {
    return res.status(400).json({ error: { code: 'VALIDIM', message: 'Emri, mbiemri dhe email janë të detyrueshëm' } });
  }
  res.status(201).json(await service.create({ emri, mbiemri, email, roli, numriitelefoni, adersa }));
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Përdoruesi nuk u gjet' } });
  res.status(204).send();
}
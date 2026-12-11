import * as service from '../services/room.service.js';

const nukUGjet = (res) =>
  res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Hapësira nuk u gjet' } });

export async function getAll(req, res) {
  const data = await service.findAll(String(req.query.q ?? ''));
  res.json(data);
}

export async function getById(req, res) {
  const room = await service.findById(Number(req.params.id));
  return room ? res.json(room) : nukUGjet(res);
}

export async function create(req, res) {
  const { emri, lloji, kapaciteti, vendodhja, pajisjet } = req.body ?? {};
  if (!emri || !lloji || !kapaciteti) {
    return res.status(400).json({ error: { code: 'VALIDIM', message: 'Emri, lloji dhe kapaciteti janë të detyrueshëm' } });
  }
  res.status(201).json(await service.create({ emri, lloji, kapaciteti, vendodhja, pajisjet }));
}

export async function update(req, res) {
  const room = await service.update(Number(req.params.id), req.body ?? {});
  return room ? res.json(room) : nukUGjet(res);
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  return ok ? res.status(204).send() : nukUGjet(res);
}
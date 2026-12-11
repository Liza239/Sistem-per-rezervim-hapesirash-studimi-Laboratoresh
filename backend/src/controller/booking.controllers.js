import * as service from '../services/booking.service.js';

export async function getAll(req, res) {
  res.json(await service.findAll());
}

export async function getById(req, res) {
  const b = await service.findById(Number(req.params.id));
  if (!b) return res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Rezervimi nuk u gjet' } });
  res.json(b);
}

export async function create(req, res) {
  const { hapesiraId, userId, fillimi, fundi } = req.body ?? {};
  if (!hapesiraId || !userId || !fillimi || !fundi) {
    return res.status(400).json({ error: { code: 'VALIDIM', message: 'hapesiraId, userId, fillimi dhe fundi janë të detyrueshëm' } });
  }
  res.status(201).json(await service.create({ hapesiraId, userId, fillimi, fundi }));
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Rezervimi nuk u gjet' } });
  res.status(204).send();
}
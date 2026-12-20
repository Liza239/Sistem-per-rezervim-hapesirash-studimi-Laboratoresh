import * as service from '../service/room.service.js';
import * as bookingService from '../service/booking.service.js';

const nukUGjet = (res) =>
  res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Hapësira nuk u gjet' } });

// vetëm fushat e lejuara (statusi ndryshohet me block/unblock)
const fushat = ({ emri, lloji, kapaciteti, vendodhja, pajisjet } = {}) =>
  Object.fromEntries(
    Object.entries({ emri, lloji, kapaciteti, vendodhja, pajisjet }).filter(([, v]) => v !== undefined),
  );

export async function getAll(req, res) {
  res.json(await service.findAll(String(req.query.q ?? '')));
}

export async function getById(req, res) {
  const room = await service.findById(Number(req.params.id));
  return room ? res.json(room) : nukUGjet(res);
}

export async function create(req, res) {
  // service.create validon emrin, llojin (individuale | grup | salle) dhe kapacitetin
  res.status(201).json(await service.create(fushat(req.body)));
}

export async function update(req, res) {
  const room = await service.update(Number(req.params.id), fushat(req.body));
  return room ? res.json(room) : nukUGjet(res);
}

export async function block(req, res) {
  const room = await service.setStatus(Number(req.params.id), 'bllokuar');
  return room ? res.json(room) : nukUGjet(res);
}

export async function unblock(req, res) {
  const room = await service.setStatus(Number(req.params.id), 'lire');
  return room ? res.json(room) : nukUGjet(res);
}

export async function calendar(req, res) {
  const room = await service.findById(Number(req.params.id));
  if (!room) return nukUGjet(res);
  res.json(await bookingService.findByRoom(Number(req.params.id)));
}

export async function remove(req, res) {
  const ok = await service.remove(Number(req.params.id));
  return ok ? res.status(204).send() : nukUGjet(res);
}
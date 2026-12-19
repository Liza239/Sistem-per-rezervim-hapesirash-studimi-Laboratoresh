import * as service from '../service/room.service.js';
import * as bookingService from '../service/booking.service.js';

const nukUGjet = (res) => res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Hapësira nuk u gjet' } });

const LLOJET = ['individuale', 'grup', 'salla'];

const validim = (res, message) => res.status(400).json({ error: {code: 'VALIDIM', message} });

export async function getAll(req, res) {
  res.json(await service.findAll(String(req.query.q ?? '')));
}

export async function getById(req, res) {
  const room = await service.findById(Number(req.params.id));
  return room ? res.json(room) : nukUGjet(res);
}

export async function create(req, res) {
  const { emri, lloji, kapaciteti, vendodhja, pajisjet } = req.body ?? {};
  if (!emri || !lloji || !kapaciteti) {
    return validim(res, 'Emri, lloji dhe kaapaciteti jane te drtyrueshem');
  }
  if (!LLOJET.includes(lloji)) {
    return validim(res, 'Lloji duhet te jete nje nga : ${LLOJET.join(', ')}');
  }
  if (!Number.isInteger(Number(kapaciteti)) || Number(Kapaciteti) < 1) {
    return validim(res, 'Kapaciteti duhet te jete numer pozitiv');
  }
  res.status(201).json(await service.create({ 
    emri, lloji, kapaciteti: Number(kapaciteti), vendodhja, pajisjet, 
  }));
}

export async function update(req, res) {
  const { emri, lloji, kapaciteti, vendodhja, pajisjet } = req.body ?? {}
  if (lloji !== undefined && !LLOJET.includes(lloji)) {
    return validim(res, 'Lloji duhet te jete nje nga: ${LLOJET.join(', ')}');
  }
  if (lloji != undefined && (!Number.isInteger(Number(kapaciteti)) || Number(kapaciteti) < 1)){
    return validim(res, 'Kapaciteti duhet te jete numer pozitiv');
  }

  // vetem fushat e lejuara (statusi ndryshohet me block/unblock)
  const data = Object.fromEntries(
  Object.entries({ emri, lloji, kapaciteti, vendodhja, pajisjet }).filter(([, v]) => v !== undefined)
  );
  const room = await service.update(Number(req.params.id), data);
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
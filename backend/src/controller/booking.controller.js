import * as service from '../service/booking.service.js';

const nukUGjet = (res) => res.status(404).json({ error: { code: 'NUK_U_GJET', message: 'Rezervimi nuk u gjet' } });

const ndaluar = (res) => res.status(403).json({ error: { code: 'NDALUAR', message: 'Nuk ke qasje në këtë rezervim' } });

const validim = (res, message) => res.status(400).json({ error: { code: 'VALIDIM', message } });

const eshteAdmin = (req) => req.user?.roli === 'admin';

// admini sheh të gjitha; përdoruesi i sheh të vetat
export async function getAll(req, res) {
  const { statusi, userId, hapesiraId } = req.query;
  res.json(
    await service.findAll({
      statusi,
      userId: eshteAdmin(req) ? (userId && Number(userId)) : req.user.id,
      hapesiraId: hapesiraId && Number(hapesiraId),
    }),
  );
}

export async function getById(req, res) {
  const b = await service.findById(Number(req.params.id));
  if (!b) return nukUGjet(res);
  if (!eshteAdmin(req) && b.userId !== req.user.id) return ndaluar(res);
  res.json(b);
}

export async function create(req, res) {
  const { hapesiraId, fillimi, fundi } = req.body ?? {};
  if (!hapesiraId || !fillimi || !fundi) {
    return validim(res, 'hapesiraId, fillimi dhe fundi janë të detyrueshëm');
  }

  const d1 = new Date(fillimi);
  const d2 = new Date(fundi);
  if (isNaN(d1) || isNaN(d2)) return validim(res, 'Datat nuk janë valide');
  if (d1 >= d2) return validim(res, 'Fillimi duhet të jetë para fundit');
  if (d1 < new Date()) return validim(res, 'Nuk mund të rezervosh në të kaluarën');

  // userId vjen nga token, jo nga klienti
  // kontrolli i përplasjes së orëve bëhet te service.create
  res.status(201).json(
    await service.create({
      hapesiraId: Number(hapesiraId),
      userId: req.user.id,
      fillimi: d1,
      fundi: d2,
    }),
  );
}

// --- vetëm admin (mbrojtur te routes me vetemAdmin) ---
export async function approve(req, res) {
  const b = await service.setStatus(Number(req.params.id), 'aktiv');
  return b ? res.json(b) : nukUGjet(res);
}

export async function reject(req, res) {
  const b = await service.setStatus(Number(req.params.id), 'refuzuar');
  return b ? res.json(b) : nukUGjet(res);
}

// admini fshin çdo rezervim; përdoruesi vetëm të vetin
export async function remove(req, res) {
  const id = Number(req.params.id);
  if (!eshteAdmin(req)) {
    const b = await service.findById(id);
    if (!b) return nukUGjet(res);
    if (b.userId !== req.user.id) return ndaluar(res);
  }
  const ok = await service.remove(id);
  return ok ? res.status(204).send() : nukUGjet(res);
}
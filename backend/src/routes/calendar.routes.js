import { Router } from 'express';
import { autentikim } from '../middleware/auth.js';
import { bookings, rooms, users } from '../data/store.js';

const router = Router();

router.get('/', autentikim, (req, res) => {
  const admin = req.user.roli === 'admin';

  const events = bookings
    .filter((b) => admin || b.userId === req.user.id)
    .filter((b) => b.statusi !== 'refuzuar')
    .map((b) => {
      const room = rooms.find((r) => r.id === b.hapesiraId);
      const u = users.find((x) => x.id === b.userId);
      const emri = room?.emri ?? 'Hapësirë';

      return {
        id: String(b.id),
        title: admin && u ? `${emri} - ${u.emri} ${u.mbiemri ?? ''}` : emri,
        start: b.fillimi,
        end: b.fundi,
        color: b.statusi === 'aktiv' ? '#10b981' : '#f59e0b',
        pershkrimi: room?.pershkrimi,
      };
    });

  res.json(events);
});

export default router;
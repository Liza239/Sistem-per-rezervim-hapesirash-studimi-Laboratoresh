import { Router } from 'express';
import * as c from '../controller/room.controller.js';
import { validoId } from '../middleware/gabimet.js';
import { autentikim, vetemAdmin } from '../middleware/auth.js';

const router = Router();

router.param("id", validoId);
router.use(autentikim);

router.get('/', c.getAll);
router.get('/:id', c.getById);
router.get('/:id/calendar', c.calendar);
router.post('/', vetemAdmin, c.create);
router.put('/:id', vetemAdmin, c.update);
router.patch('/:id/block', vetemAdmin, c.block);
router.patch('/:id/unblock', vetemAdmin, c.unblock);
router.delete('/:id', vetemAdmin, c.remove);

export default router;
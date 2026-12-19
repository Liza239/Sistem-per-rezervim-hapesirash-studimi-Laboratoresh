import { Router } from 'express';
import * as c from '../controller/booking.controller.js';
import { validoId } from '../middleware/gabimet.js';
import { autentikim, vetemAdmin } from '../middleware/auth.js';

const router = Router();

router.param('id', validoId);
router.use(autentikim);

router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.patch('/:id/approve', vetemAdmin, c.approve);
router.patch('/:id/reject', vetemAdmin, c.reject)
router.delete('/:id', c.remove); //admini ose pronari (kontrollohet te controller)

export default router;
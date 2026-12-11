import { Router } from 'express';
import * as c from '../controllers/booking.controller.js';

const router = Router();
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.delete('/:id', c.remove);
export default router;
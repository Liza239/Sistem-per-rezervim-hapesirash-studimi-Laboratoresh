import { Router } from 'express';
import * as c from '../controller/room.controller.js';
import { validoId } from '../middleware/gabimet.js';

const router = Router();

router.param("id", validoId);

router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

export default router;
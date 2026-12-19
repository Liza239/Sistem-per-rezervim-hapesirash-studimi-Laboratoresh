import { Router } from 'express';
import * as c from '../controller/user.controller.js';
import { validoId } from '../middleware/gabimet.js';
import { autentikim, vetemAdmin } from '../middleware/auth.js';

const router = Router();

router.param('id', validoId);
router.use(autentikim, vetemAdmin);

router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

export default router;
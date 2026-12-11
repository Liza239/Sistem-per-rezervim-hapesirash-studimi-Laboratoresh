import { Router } from 'express';
import * as c from '../controllers/user.controller.js';

const router = Router();
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.delete('/:id', c.remove);
export default router;
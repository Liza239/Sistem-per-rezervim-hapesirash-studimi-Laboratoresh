import { Router } from 'express';
import * as c from '../controller/admin.controller.js';
import { autentikim, vetemAdmin } from '../middleware/auth.js';

const router = Router();

router.use(autentikim, vetemAdmin);

router.get('/kerkesat', c.kerkesatNePritje);
router.get('/panel', c.panel);

export default router;
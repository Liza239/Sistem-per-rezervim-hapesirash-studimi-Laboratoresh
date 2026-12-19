import { Router } from 'express';
import * as c from '../controller/dashboard.controller.js';
import { autentikim, vetemAdmin } from '../middleware/auth.js';

const router = Router();

router.use(autentikim)

router.get('/stats', c.stats);
router.get('/home', c.home);
router.get('/admin', vetemAdmin, c.admin);

export default router;
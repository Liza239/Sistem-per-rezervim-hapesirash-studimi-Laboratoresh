import { Router } from 'express';
import * as c from '../controller/auth.controller.js';
import { autentikim } from '../middleware/auth.js';

const router = Router();

router.post('/register', c.register);   //regjistrimi
router.post('/login', c.login);         //kyqja
router.get('/me', autentikim, c.me);    //perdoruesi i kycur (authorization: bearer token)

export default router;
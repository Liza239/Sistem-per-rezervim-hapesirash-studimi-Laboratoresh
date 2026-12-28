import { Router } from 'express';
import * as c from '../controller/auth.controller.js';
import { autentikim } from '../middleware/auth.js';

const router = Router();

router.post('/register', c.register);   
router.post('/login', c.login);         
router.get('/me', autentikim, c.me);    
router.patch('/me', autentikim, c.updateMe); 

export default router;
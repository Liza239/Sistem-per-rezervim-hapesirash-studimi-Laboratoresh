import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../model/user.model.js';

const router = Router();

// regjistrimi
router.post('/register', async (req, res) => {
  const { emri, mbiemri, telefoni, email, password } = req.body;

  if (!emri || !mbiemri || !email || !password || password.length < 8) {
    return res.status(400).json({ 
      message: 'Të dhëna të paplota.' 
    });
  }

  if (await User.findOne({ where: { email } })) {
    return res.status(409).json({
      message: 'Ky email ekziston.' 
    });
  }

  await User.create({
    emri, 
    mbiemri, 
    email,
    numriitelefoni: telefoni,
    password: await bcrypt.hash(password, 10),
  });
  res.status(201).json({ 
    message: 'Regjistrimi u krye.' 
  });
});

//kycja
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = email && (
    await User.findOne({ where: { email } })
  );

  if (!user || !(await bcrypt.compare(password ?? '', user.password))) {
    return res.status(401).json({ 
      message: 'Email ose fjalëkalim i gabuar.' }
    );
  }

  const token = jwt.sign(
    { id: user.id, roli: user.roli }, 
    process.env.JWT_SECRET, 
    { expiresIn: '2h' }
  );

  res.json({ 
    token, 
    user: { id: user.id, 
      emri: user.emri, 
      roli: user.roli 
    } 
  });
});

export default router;
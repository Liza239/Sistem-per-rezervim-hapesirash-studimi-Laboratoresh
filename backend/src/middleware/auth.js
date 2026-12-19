import jwt from 'jsonwebtoken';

export function autentikim(req, res, next) {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: { code: 'PA_AUTORIZIM', message: 'Duhet të kyçesh.' } });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, roli }
    next();
  } catch {
    res.status(401).json({ error: { code: 'TOKEN_I_PAVLEFSHEM', message: 'Token i pavlefshëm ose i skaduar.' } });
  }
}

export function vetemAdmin(req, res, next) {
  if (req.user?.roli !== 'admin') {
    return res.status(403).json({ error: { code: 'NDALUAR', message: 'Vetëm administratori ka qasje.' } });
  }
  next();
}
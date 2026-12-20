// gabim i kontrolluar: shërbimet e hedhin me throw, trajtoGabimet e kthen si JSON
export const gabim = (status, code, message) =>
  Object.assign(new Error(message), { status, code });

export function nukUGjet(req, res) {
  res.status(404).json({
    error: { code: 'RRUGA_NUK_U_GJET', message: `${req.originalUrl} nuk u gjet` },
  });
}

// përdoret me router.param('id', validoId)
export function validoId(req, res, next, id) {
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: { code: 'ID_E_PAVLEFSHME', message: 'ID duhet të jetë numër' } });
  }
  next();
}

export function trajtoGabimet(err, req, res, next) {
  console.error(err);

  // JSON i pavlefshëm në trupin e kërkesës
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { code: 'JSON_I_PAVLEFSHEM', message: 'Trupi i kërkesës nuk është JSON valid' },
    });
  }

  const status = err.status ?? 500;
  res.status(status).json({
    error: {
      code: status === 500 ? 'GABIM_NE_SERVER' : (err.code || 'GABIM'),
      message: status === 500 ? 'Diçka shkoi keq në server' : err.message,
    },
  });
}
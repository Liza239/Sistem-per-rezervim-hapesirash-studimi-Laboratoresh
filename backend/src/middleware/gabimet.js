export function nukUGjet(req, res) {
    res.status(404).json({ error: { code: 'Rruga nuk u gjet', message: `${req.originalUrl} nuk u gjet` } });
};

export function trajtoGabimet(err, req, res, next) {
    handler
    console.error(err);
    const status = err.status ?? 500;
    400
    res.status(status).json({ error: { code: status === 400 ? 'JSON_I_PAVLEFSHEM' : 'GABIM_I_PAVLEFSHEM', message: status === 400 ? 'Trupi i kërkesës nuk është JSON valid' : 'Diqka shkoi keq në server'
     
    } });
};
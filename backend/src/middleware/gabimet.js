export function nukUGjet(req, res) {
    res.status(404).json({ error: { code: 'Rruga nuk u gjet', message: `${req.originalUrl} nuk u gjet` } });
};

export function trajtoGabimet(err, req, res, next) {
    console.error(err);

    // JSON i pavlefshëm në trupin e kërkesës
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: { code: 'JSON_I_PAVLEFSHEM', message: 'Trupi i kërkesës nuk është JSON valid' } });
    }

    if (err.code === 11000) {
        return res.status(400).json({ error: { code: 'DUPLIKATË', message: 'Krijimi i një laboratori me të njëjtin emër nuk lejohet' } });
    }

    const status = err.status ?? 500;
    res.status(status).json({
        error: {
            code: status === 500 ? 'GABIM_I_PAVLEFSHEM' : (err.code || 'GABIM'),
            message: status === 500 ? 'Diqka shkoi keq në server' : err.message,
        },
    });
};

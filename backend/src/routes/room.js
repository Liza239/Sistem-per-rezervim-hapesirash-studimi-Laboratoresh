import { Router } from 'express';

const router = Router();

//baza dhe pastaj ,mund te zevendesohet
let laboratororet = [
    {id: 1, emri: 'Laboratori i Kimisë', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 101'},
    {id: 2, emri: 'Laboratori i Fizikës', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 202'},
    {id: 3, emri: 'Laboratori i Biologjisë', lloji: 'grup', kapaciteti: 15, vendodhja: 'Ndërtesa A, Dhomë 303'},
    {id: 4, emri: 'Laboratori i Informatikës', lloji: 'grup', kapaciteti: 25, vendodhja: 'Ndërtesa B, Dhomë 101'},
    {id: 5, emri: 'Laboratori i Elektronikës', lloji: 'grup', kapaciteti: 30, vendodhja: 'Ndërtesa B, Dhomë 102'},
    {id: 6, emri: 'Laboratori i Matematikës', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa B, Dhomë 606'},
    {id: 7, emri: 'Sallë e Konferencave', lloji: 'salle', kapaciteti: 50, vendodhja: 'Ndërtesa A, Dhomë 707'},
    {id: 8, emri: 'Sallë e Ligjeratave', lloji: 'salle', kapaciteti: 100, vendodhja: 'Ndërtesa A, Dhomë 100'},
    {id: 9, emri: 'Sallë e Praktikës', lloji: 'salle', kapaciteti: 30, vendodhja: 'Ndërtesa B, Dhomë 100'},
    {id: 10, emri: 'Sallë e Studimit', lloji: 'individuale', kapaciteti: 10, vendodhja: 'Ndërtesa B, Dhomë 200'},
    {id: 11, emri: 'Sallë e Studimit', lloji: 'grup', kapaciteti: 10, vendodhja: 'Ndërtesa B, Dhomë 201'}
];
let idTjeter = 12; // ID për laboratorin e ardhshëm që do të shtohet

const gabim = (res, status, code, mesazh) => {
    res.status(status).json({ code, mesazh });
};

// get api/v1/laboratoret?q=fiz
router.get('/', (req, res) => {
    const q = String(req.query.q ?? '').toLowerCase();
    const data = laboratororet.filter(lab => lab.emri.toLowerCase().includes(q));
    res.json({ data, meta: { totali: data.length } });
});

// get api/v1/laboratoret/:id
router.get('/:id', (req, res) => {
    const lab = laboratororet.find(l => l.id === Number(req.params.id));
    if (!lab) return gabim(res, 404, 'LAB_NOT_FOUND', 'Laboratori nuk u gjet');
    res.json(lab);
});

// post api/v1/laboratoret
router.post('/', (req, res) => {
    const { emri, lloji, kapaciteti, vendodhja } = req.body ?? {};
    if (!emri || !lloji || !kapaciteti || !vendodhja) {
        return gabim(res, 400, 'MISSING_FIELDS', 'Të gjitha fushat janë të detyrueshme'); 
    }
    const newLab = { id: idTjeter++, emri, lloji, kapaciteti, vendodhja };
    laboratororet.push(newLab);
    res.status(201) .location(`/api/v1/laboratoret/${newLab.id}`).json(newLab);
});

// put api/v1/laboratoret/:id -zevendeson tere burimin
router.put('/:id', (req, res) => {
    const i = laboratororet.findIndex(l => l.id === Number(req.params.id));
    if (i === -1) return gabim(res, 404, 'LAB_NOT_FOUND', 'Laboratori nuk u gjet');
    const { emri, lloji, kapaciteti, vendodhja } = req.body ?? {};
    if (!emri || !lloji || !kapaciteti || !vendodhja) return gabim(res, 400, 'VALIDIM', 'Të gjitha fushat janë të detyrueshme');
    laboratororet[i] = { id: laboratororet[i].id, emri, lloji, kapaciteti, vendodhja };
    res.json(laboratororet[i]);
});

// detete api/v1/laboratoret/:id
router.delete('/:id', (req, res) => {
    const i = laboratororet.findIndex(l => l.id === Number(req.params.id));
    if (i === -1) return gabim(res, 404, 'LAB_NOT_FOUND', 'Laboratori nuk u gjet');
    laboratororet.splice(i, 1);
    res.status(204).send();
});

export default router;
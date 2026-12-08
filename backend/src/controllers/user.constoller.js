// controller: merr kerkesen HTTP, validon, therret servicin dhe kthen pergjigjjen
const userService = require('../services/user.service');

exports.getALL = (req, res) => {
    res.json(userService.findALL());
};

exports.getById = (req, res) => {
    const user = userService.findByID(Number(req.params.id));
    if (!user) {
        return res.status(404).json({ message: 'Perdoruesi nuk u gjet'});
    }
    res.json(user);
};

exports.create = (req, res) => {
    const { emri, mbiemri, email } = req.body;

    if (!emri || !mbiemri || !email) {
        return res.status(400).json({ message: 'Emri, mbiemri dhe email janë detyrueshem'});
    }

    const user = userService.create({ emri, mbiemri, email });
    res.status(201).json(user);
};

exports.remove = (req, res) => {
    const deleted = userService.remove(Number(req.params.id));
    if (!deleted) {
        return res.status(404).json({ message: 'Perdoruesi nuk u gjet' });
    }
    res.status(204).send();
}
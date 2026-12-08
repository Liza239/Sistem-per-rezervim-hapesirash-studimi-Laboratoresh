const express = require('express');
const controller = require('../controllers/user.constoller');

const router = express.Router();

// get /api/user -> lista e perdorues
//get /api/user/:id -> nje perdorues
//post /api/user -> shto perdorues
//delete /api/user/:id -> fshi perdorues

router.get('/', controller.getALL);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.delete('/:id', controller.remove);

module.exports = router;
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/egresoController');

router.post('/', ctrl.createEgreso);

module.exports = router;
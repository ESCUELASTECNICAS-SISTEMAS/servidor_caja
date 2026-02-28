const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/ingresoController');

router.post('/', ctrl.createIngreso);

module.exports = router;
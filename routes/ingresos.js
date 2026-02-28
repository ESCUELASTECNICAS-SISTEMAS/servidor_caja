// Nuevo endpoint para crear ingresos en lote
router.post('/lote', ctrl.createIngresosLote);
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/ingresoController');

router.post('/', ctrl.createIngreso);

module.exports = router;
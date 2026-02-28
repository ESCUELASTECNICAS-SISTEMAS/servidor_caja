const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/diarioController');

router.post('/', ctrl.crearDiario);
// Obtener todos los diarios (cuadres)
router.get('/', ctrl.getAllDiarios);
router.get('/:id', ctrl.getDiarioById);
router.put('/:id/observaciones', ctrl.updateObservaciones);

module.exports = router;
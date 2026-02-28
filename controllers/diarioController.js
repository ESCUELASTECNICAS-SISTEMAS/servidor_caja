const { Diario, Ingreso, Egreso } = require('../models');


exports.getAllDiarios = async (req, res) => {
  try {
    const diarios = await Diario.findAll({
      include: [
        { model: Ingreso },
        { model: Egreso }
      ]
    });
    res.json(diarios);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.crearDiario = async (req, res) => {
  try {
    const { cajero, local = 'Av. San Martin 398' } = req.body;
    const diario = await Diario.create({ cajero, local });
    res.status(201).json(diario);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDiarioById = async (req, res) => {
  try {
    const diario = await Diario.findByPk(req.params.id, {
      include: [
        { model: Ingreso },
        { model: Egreso }
      ]
    });
    if (!diario) return res.status(404).json({ error: 'Día no encontrado' });
    res.json(diario);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateObservaciones = async (req, res) => {
  try {
    const { observaciones, primera_boleta, ultima_boleta, primera_nv, ultima_nv } = req.body;
    const updated = await Diario.update(
      { observaciones, primera_boleta, ultima_boleta, primera_nv, ultima_nv },
      { where: { id: req.params.id } }
    );
    if (!updated[0]) return res.status(404).json({ error: 'No actualizado' });
    res.json({ message: 'Observaciones guardadas' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
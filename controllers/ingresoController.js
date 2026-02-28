    const { Ingreso, Diario } = require('../models');

exports.createIngreso = async (req, res) => {
  try {
    const { diarioId, categoria, boleta, importe } = req.body;
    await Ingreso.create({ diarioId, categoria, boleta, importe });

    const total = await Ingreso.sum('importe', { where: { diarioId } });
    await Diario.update({ total_ingresos: total || 0 }, { where: { id: diarioId } });

    res.status(201).json({ message: 'Ingreso agregado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
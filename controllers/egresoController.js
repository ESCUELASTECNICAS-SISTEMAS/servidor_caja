const { Egreso, Diario } = require('../models');

exports.createEgreso = async (req, res) => {
  try {
    const { diarioId, concepto, metodo_pago, monto, observaciones } = req.body;
    await Egreso.create({ diarioId, concepto, metodo_pago, monto, observaciones });

    const total = await Egreso.sum('monto', { where: { diarioId } });
    await Diario.update({ total_egresos: total || 0 }, { where: { id: diarioId } });

    res.status(201).json({ message: 'Egreso agregado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
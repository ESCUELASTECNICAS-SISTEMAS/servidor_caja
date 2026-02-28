    // Utilidad para generar secuencia de boletas o notas de venta
    function generarSecuencia(tipo, inicio, cantidad) {
      const codigos = [];
      let prefijo, numero;
      if (tipo === 'boleta') {
        prefijo = 'B001-';
        numero = parseInt(inicio.replace('B001-', ''));
      } else if (tipo === 'nota_venta') {
        prefijo = 'NV - ';
        numero = parseInt(inicio.replace('NV - ', ''));
      } else {
        throw new Error('Tipo no válido');
      }
      for (let i = 0; i < cantidad; i++) {
        codigos.push(`${prefijo}${numero + i}`);
      }
      return codigos;
    }

    // Nuevo endpoint: crear ingresos en lote
    exports.createIngresosLote = async (req, res) => {
      try {
        const { diarioId, categoria, tipo, inicio, cantidad, importe } = req.body;
        if (!diarioId || !categoria || !tipo || !inicio || !cantidad || !importe) {
          return res.status(400).json({ error: 'Faltan datos requeridos' });
        }
        const codigos = generarSecuencia(tipo, inicio, cantidad);
        const ingresos = codigos.map(boleta => ({ diarioId, categoria, boleta, importe }));
        await Ingreso.bulkCreate(ingresos);
        // Actualizar total
        const total = await Ingreso.sum('importe', { where: { diarioId } });
        await Diario.update({ total_ingresos: total || 0 }, { where: { id: diarioId } });
        res.status(201).json({ message: 'Ingresos agregados', codigos });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    };
    const { Ingreso, Diario } = require('../models');

exports.createIngreso = async (req, res) => {
  try {
    const { diarioId, categoria, boleta, importe, prefijo } = req.body;
    let codigoBoleta = boleta;
    // Si no se proporciona boleta, generar automáticamente usando prefijo
    if (!codigoBoleta && prefijo) {
      const whereCond = { diarioId, boleta: { [Ingreso.sequelize.Op.like]: `${prefijo}%` } };
      // Buscar el último número usado con ese prefijo
      const ultimo = await Ingreso.findOne({
        where: whereCond,
        order: [[Ingreso.sequelize.literal(`CAST(SUBSTRING(boleta, ${prefijo.length + 1}, 10) AS INTEGER)`), 'DESC']]
      });
      let siguienteNumero = 1;
      if (ultimo && ultimo.boleta) {
        const num = parseInt(ultimo.boleta.replace(prefijo, ''));
        siguienteNumero = num + 1;
      }
      codigoBoleta = `${prefijo}${siguienteNumero}`;
    }
    await Ingreso.create({ diarioId, categoria, boleta: codigoBoleta, importe, prefijo });

    const total = await Ingreso.sum('importe', { where: { diarioId } });
    await Diario.update({ total_ingresos: total || 0 }, { where: { id: diarioId } });

    res.status(201).json({ message: 'Ingreso agregado', boleta: codigoBoleta });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();

app.use(cors({ origin: '*' }));   // cámbialo a tu dominio frontend cuando lo tengas
app.use(express.json());

// Rutas (agrega las que necesites)
app.use('/api/diarios', require('./routes/diarios'));
app.use('/api/ingresos', require('./routes/ingresos'));
app.use('/api/egresos', require('./routes/egresos'));

// Ruta de salud para Railway / monitoreo
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    database_connected: sequelize.authenticate().then(() => true).catch(() => false)
  });
});

// Conexión y arranque
sequelize.authenticate()
  .then(() => {
    console.log('Conexión exitosa a PostgreSQL en Railway');
    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en puerto ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error grave al conectar a la base de datos:');
    console.error(err);
    process.exit(1);
  });
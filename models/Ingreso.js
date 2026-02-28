
module.exports = (sequelize, DataTypes) => {
  const Ingreso = sequelize.define('Ingreso', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    categoria: {
      type: DataTypes.ENUM('MATRICULAS', 'SALDO_ADELANTO', 'CERTIFICADO_TITULOS', 'MENSUALIDAD', 'OTROS'),
      allowNull: false
    },
    boleta: DataTypes.STRING(50),
    importe: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    }
  }, {
    tableName: 'ingresos'
  });

  Ingreso.associate = (models) => {
    Ingreso.belongsTo(models.Diario, { foreignKey: 'diarioId' });
  };

  return Ingreso;
};
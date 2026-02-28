module.exports = (sequelize, DataTypes) => {
  const Egreso = sequelize.define('Egreso', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    concepto: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    metodo_pago: {
      type: DataTypes.ENUM('YAPE', 'POS', 'IZIPAY', 'TRANSFERENCIA', 'EFECTIVO', 'OTRO'),
      allowNull: false
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    observaciones: DataTypes.TEXT
  }, {
    tableName: 'egresos'
  });

  Egreso.associate = (models) => {
    Egreso.belongsTo(models.Diario, { foreignKey: 'diarioId' });
  };

  return Egreso;
};
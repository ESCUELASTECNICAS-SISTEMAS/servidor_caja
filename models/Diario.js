module.exports = (sequelize, DataTypes) => {
  const Diario = sequelize.define('Diario', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    fecha: {
      type: DataTypes.DATEONLY,
      defaultValue: DataTypes.NOW
    },
    cajero: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    local: {
      type: DataTypes.STRING(150),
      defaultValue: 'Av. San Martin 398'
    },
    observaciones: DataTypes.TEXT,
    primera_boleta: DataTypes.STRING(50),
    ultima_boleta: DataTypes.STRING(50),
    primera_nv: DataTypes.STRING(50),
    ultima_nv: DataTypes.STRING(50),
    total_ingresos: {
      type: DataTypes.DECIMAL(12, 2),
      defaultValue: 0.00
    },
    total_egresos: {
      type: DataTypes.DECIMAL(12, 2),
      defaultValue: 0.00
    }
  }, {
    tableName: 'diarios'
  });

  Diario.associate = (models) => {
    Diario.hasMany(models.Ingreso, { foreignKey: 'diarioId' });
    Diario.hasMany(models.Egreso, { foreignKey: 'diarioId' });
  };
  return Diario;
};
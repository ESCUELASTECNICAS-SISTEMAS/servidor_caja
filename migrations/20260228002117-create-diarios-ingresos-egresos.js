'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('diarios', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      fecha: {
        type: Sequelize.DATEONLY,
        defaultValue: Sequelize.NOW
      },
      cajero: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      local: {
        type: Sequelize.STRING(150),
        defaultValue: 'Av. San Martin 398'
      },
      observaciones: {
        type: Sequelize.TEXT
      },
      primera_boleta: Sequelize.STRING(50),
      ultima_boleta: Sequelize.STRING(50),
      primera_nv: Sequelize.STRING(50),
      ultima_nv: Sequelize.STRING(50),
      total_ingresos: {
        type: Sequelize.DECIMAL(12, 2),
        defaultValue: 0.00
      },
      total_egresos: {
        type: Sequelize.DECIMAL(12, 2),
        defaultValue: 0.00
      }
    });

    await queryInterface.createTable('ingresos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      diarioId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'diarios', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      categoria: {
        type: Sequelize.ENUM('MATRICULAS', 'SALDO_ADELANTO', 'CERTIFICADO_TITULOS', 'MENSUALIDAD', 'OTROS'),
        allowNull: false
      },
      boleta: Sequelize.STRING(50),
      importe: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      }
    });

    await queryInterface.createTable('egresos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      diarioId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'diarios', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      concepto: {
        type: Sequelize.STRING(150),
        allowNull: false
      },
      metodo_pago: {
        type: Sequelize.ENUM('YAPE', 'POS', 'IZIPAY', 'TRANSFERENCIA', 'EFECTIVO', 'OTRO'),
        allowNull: false
      },
      monto: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      observaciones: Sequelize.TEXT
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('egresos');
    await queryInterface.dropTable('ingresos');
    await queryInterface.dropTable('diarios');
  }
};
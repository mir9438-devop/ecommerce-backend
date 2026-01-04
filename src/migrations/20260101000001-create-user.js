'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Users', {
      iUserId: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      vName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      vEmail: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      vPassword: {
        type: Sequelize.STRING,
        allowNull: false
      },
      eRole: {
        type: Sequelize.ENUM('user', 'admin'),
        defaultValue: 'user'
      },
      iCreatedAt: {
        allowNull: false,
        type: Sequelize.BIGINT
      },
      iUpdatedAt: {
        allowNull: true,
        type: Sequelize.BIGINT
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Users');
  }
};

'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Categories', {
      iCategoryId: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      vCategoryName: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      txDescription: {
        type: Sequelize.TEXT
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
    await queryInterface.dropTable('Categories');
  }
};

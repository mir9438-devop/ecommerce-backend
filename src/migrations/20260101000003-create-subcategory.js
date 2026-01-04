'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Subcategories', {
      iSubCategoryId: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      vSubCategoryName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      iCategoryId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Categories',
          key: 'iCategoryId'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('Subcategories');
  }
};

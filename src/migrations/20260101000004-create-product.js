'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Products', {
      iProductId: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      vProductName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      txDescription: {
        type: Sequelize.TEXT
      },
      fPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      iSubCategoryId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Subcategories',
          key: 'iSubCategoryId'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      jImageMetadata: {
        type: Sequelize.JSONB,
        defaultValue: []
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
    await queryInterface.dropTable('Products');
  }
};

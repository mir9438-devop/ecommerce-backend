const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
    iProductId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vProductName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    txDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    fPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    iSubCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    jImageMetadata: {
        type: DataTypes.JSONB,
        defaultValue: []
    },
    iCreatedAt: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    iUpdatedAt: {
        type: DataTypes.BIGINT,
        allowNull: true
    }
}, {
    timestamps: false
});


module.exports = Product;

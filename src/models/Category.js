const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
    iCategoryId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vCategoryName: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    txDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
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


module.exports = Category;

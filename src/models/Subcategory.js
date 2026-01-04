const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Subcategory = sequelize.define('Subcategory', {
    iSubCategoryId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vSubCategoryName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    iCategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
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


module.exports = Subcategory;

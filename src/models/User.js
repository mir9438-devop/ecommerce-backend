const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    iUserId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    vName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    vEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
    },
    vPassword: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    eRole: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user',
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

module.exports = User;

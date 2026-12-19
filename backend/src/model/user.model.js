import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.config.js';

export const User = sequelize.define('User', {
    emri: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    mbiemri: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING,
    },
    roli: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'user',
        validate: { isIn: [['admin', 'user']] },
    },
    numriitelefoni: {
        type: DataTypes.STRING,
    },
    adresa: {
        type: DataTypes.STRING,
    }
}, {
    tableName: 'users',
    // hashi i fjalekalimi nuk kthehet asnjehere ngq queryt normale
    defaultScope: { attributes: { exclude: ['password'] } },
    //perdoret vetem te loginUser.scope('withpassword)
    scopes: { withPassword: { attributes: { include: ['password'] } } },
});

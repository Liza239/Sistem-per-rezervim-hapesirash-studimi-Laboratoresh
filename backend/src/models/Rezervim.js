import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Rezervim = sequelize.define('Rezervim', {
    emriRezervuesit: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
    fillimi: { type: DataTypes.DATE, allowNull: false },
    mbarimi: { type: DataTypes.DATE, allowNull: false },
    qellimi: DataTypes.STRING,
    statusi: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
}, { tableName: 'rezervimet' }); 
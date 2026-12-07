import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Labororator = sequelize.define("Labororator", {
    emri: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true} },
    lloji: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true} },
    kapaciteti: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1} },
    pajisjet: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: []},
},  { tableName: 'laboratoret' });
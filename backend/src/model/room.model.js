import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.config.js";

export const Room = sequelize.define("Room", {
    emri: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    lloji: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { isIn: [['individuale', 'grup', 'salle']] }
    },
    kapaciteti: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 }
    },
    vendodhja: {
        type: DataTypes.STRING
    },
    pajisjet: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: []
    },
    // lire || bllokuar
    statusi: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'lire',
        validate: { isIn: [['lire', 'bllokuar']]},
    }
}, {
    tableName: "rooms"
});

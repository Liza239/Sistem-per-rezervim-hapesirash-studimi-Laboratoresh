import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.config.js';

export const Booking = sequelize.define("Booking", {
    data: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    oraFillimit: {
        type: DataTypes.STRING,
        allowNull: false
    },
    oraMbarimit: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fillimi: {
        type: DataTypes.DATE
    },
    fundi: {
        type: DataTypes.DATE
    },
    statusi: {
        type: DataTypes.STRING,
        defaultValue: "aktiv"
    }
}, {
    tableName: "bookings"
});

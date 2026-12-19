import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.config.js';

export const Booking = sequelize.define("Booking", {
    fillimi: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    fundi: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    //ne priyje -> (admini) aktiv | refuzuar
    statusi: {
        type: DataTypes.STRING, 
        allowNull: false,
        defaultValue: 'ne_pritje',
        validate: { isIn: [['ne_pritje', 'aktive', 'refuzuar']] },
    },
}, {
    tableName: "bookings"
});

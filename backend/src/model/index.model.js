import { sequelize } from './config/db.config.js';
import { User } from 'user.model.js'
import { room } from './room.model.js';
import { Booking, booking } from './booking.model.js';

Room.hasMany(Booking, { foreignKey: { name: 'roomid', allowNull: false}, onDelete: 'CASCADE' });
Booking.belongsTo(Room, { foreignKey: { name: 'roomid' } });

User.hasMany(Booking, { foreignKey: {name: 'userId', allowNull: false}, onDelete: 'CASCADE'});
Booking.belongsTo(User, {foreignKey: 'userId'});

export { sequelize, User, Room, Booking };

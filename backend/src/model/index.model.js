import { sequelize } from '../config/db.config.js';
import { User } from './user.model.js'
import { Room } from './room.model.js';
import { Booking } from './booking.model.js';

Room.hasMany(Booking, { foreignKey: { name: 'hapesiraId', allowNull: false}, onDelete: 'CASCADE' });
Booking.belongsTo(Room, { foreignKey: { name: 'hapesiraId' } });

User.hasMany(Booking, { foreignKey: {name: 'userId', allowNull: false}, onDelete: 'CASCADE'});
Booking.belongsTo(User, {foreignKey: 'userId'});

export { sequelize, User, Room, Booking };

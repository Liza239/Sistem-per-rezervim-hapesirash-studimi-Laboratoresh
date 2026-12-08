import { room } from './room.js';
import { booking } from './booking.model.js';

Room.hasMany(Booking, { foreignKey: { name: 'roomid', allowNull: false}, onDelete: 'CASCADE' });
Booking.belongsTo(Room, { foreignKey: { name: 'roomid' } });

export { Labororator, Rezervim };

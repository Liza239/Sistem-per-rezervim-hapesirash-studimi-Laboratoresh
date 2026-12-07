import { Labororator } from './Labororator.js';
import { Rezervim } from './Rezervim.js';

Labororator.hasMany(Rezervim, { foreignKey: { name: 'laboratoretid', allowNull: false}, onDelete: 'CASCADE' });
Rezervim.belongsTo(Labororator, { foreignKey: { name: 'laboratoretid' } });

export { Labororator, Rezervim };

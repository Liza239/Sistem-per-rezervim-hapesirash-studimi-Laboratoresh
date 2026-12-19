import bcrypt from 'bcryptjs';
import { sequelize, User, Room } from '../model/index.model.js';

await sequelize.sync({ force: true });   // fshin dhe krijon tabelat nga e para

await User.bulkCreate([
  { emri: 'Admin', mbiemri: 'SpotLab', email: 'admin@uni.edu', password: fjalekalimi, roli: 'admin'},
  { emri: 'Arta', mbiemri: 'Krasniqi', email: 'arta.krasniqi@uni.edu' },
  { emri: 'Blerim', mbiemri: 'Gashi', email: 'blerim.gashi@uni.edu' },
  { emri: 'Dren', mbiemri: 'Berisha', email: 'dren.berisha@uni.edu' },
], { returning: true});

await Room.bulkCreate([
  { emri: 'Laboratori i Kimisë', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 101' },
  { emri: 'Laboratori i Fizikës', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 202' },
  { emri: 'Laboratori i Biologjisë', lloji: 'grup', kapaciteti: 15, vendodhja: 'Ndërtesa A, Dhomë 303' },
  { emri: 'Laboratori i Informatikës', lloji: 'grup', kapaciteti: 25, vendodhja: 'Ndërtesa B, Dhomë 101' },
  { emri: 'Sallë e Konferencave', lloji: 'salle', kapaciteti: 50, vendodhja: 'Ndërtesa A, Dhomë 707' },
  { emri: 'Sallë e Studimit', lloji: 'individuale', kapaciteti: 10, vendodhja: 'Ndërtesa B, Dhomë 200' },
], { returning: true});

const neser = new Date();
neser.setDate(neser.getDate() + 1);
const fillimi = new Date(neser);
fillimi.setHours(10, 0, 0, 0);
const fundi = new Date(neser);
fundi.setHours(12, 0, 0, 0);

await Booking.create({
  hapsiratId: rooms[0].id,
  userId: users[0].id,  //arta jo admin
  fillimi,
  fundi,
  statusi: 'ne_pritje',
});

console.log('Seed përfundoi. Admin: admin@uni.edu / 12345678');
await sequelize.close();
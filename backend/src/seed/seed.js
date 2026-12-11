import { sequelize, User, Room } from '../model/index.model.js';

await sequelize.sync({ force: true });   // fshin dhe krijon tabelat nga e para

await User.bulkCreate([
  { emri: 'Arta', mbiemri: 'Krasniqi', email: 'arta.krasniqi@uni.edu' },
  { emri: 'Blerim', mbiemri: 'Gashi', email: 'blerim.gashi@uni.edu' },
  { emri: 'Dren', mbiemri: 'Berisha', email: 'dren.berisha@uni.edu' },
]);

await Room.bulkCreate([
  { emri: 'Laboratori i Kimisë', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 101' },
  { emri: 'Laboratori i Fizikës', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 202' },
  { emri: 'Laboratori i Biologjisë', lloji: 'grup', kapaciteti: 15, vendodhja: 'Ndërtesa A, Dhomë 303' },
  { emri: 'Laboratori i Informatikës', lloji: 'grup', kapaciteti: 25, vendodhja: 'Ndërtesa B, Dhomë 101' },
  { emri: 'Sallë e Konferencave', lloji: 'salle', kapaciteti: 50, vendodhja: 'Ndërtesa A, Dhomë 707' },
  { emri: 'Sallë e Studimit', lloji: 'individuale', kapaciteti: 10, vendodhja: 'Ndërtesa B, Dhomë 200' },
]);

console.log('Seed përfundoi');
await sequelize.close();
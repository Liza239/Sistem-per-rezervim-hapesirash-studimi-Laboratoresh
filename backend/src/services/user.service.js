const User = require('../models/user.model');

let user = [
  new User(1, 'Arta', 'Krasniqi', 'arta.krasniqi@uni.edu'),
  new User(2, 'Blerim', 'Gashi', 'blerim.gashi@uni.edu'),
  new User(3, 'Dren', 'Berisha', 'dren.berisha@uni.edu'),
];
let nextId = 4;

exports.findAll = () => user;

exports.findById = (id) => user.find((s) => s.id === id);

exports.create = ({ emri, mbiemri, email }) => {
  const user = new User(nextId++, emri, mbiemri, email);
  user.push(user);
  return user;
};

exports.remove = (id) => {
  const lenBefore = user.length;
  user = user.filter((s) => s.id !== id);
  return user.length < lenBefore;
};

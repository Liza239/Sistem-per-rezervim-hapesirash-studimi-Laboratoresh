// Mock data për SpotLab — përdoret nga data.js (dhe mund të përdoret drejtpërdrejt nga service-et)
// Rezervimet i referohen përdoruesve dhe hapësirave me indeksin e tyre në listat më poshtë.



export const users = [
  { emri: 'Admin', mbiemri: 'SpotLab', email: 'admin@uni.edu', roli: 'admin', numriitelefoni: '+383 44 100 100', adresa: 'Ferizaj' },
  { emri: 'Arta', mbiemri: 'Krasniqi', email: 'arta.krasniqi@uni.edu', roli: 'user', numriitelefoni: '+383 44 111 111', adresa: 'Prishtinë' },
  { emri: 'Blerim', mbiemri: 'Gashi', email: 'blerim.gashi@uni.edu', roli: 'user', numriitelefoni: '+383 44 222 222', adresa: 'Ferizaj' },
  { emri: 'Dren', mbiemri: 'Berisha', email: 'dren.berisha@uni.edu', roli: 'user', numriitelefoni: '+383 44 333 333', adresa: 'Gjilan' },
  { emri: 'Elira', mbiemri: 'Hoxha', email: 'elira.hoxha@uni.edu', roli: 'user', numriitelefoni: '+383 44 444 444', adresa: 'Prizren' },
  { emri: 'Fisnik', mbiemri: 'Morina', email: 'fisnik.morina@uni.edu', roli: 'user', numriitelefoni: '+383 44 555 555', adresa: 'Pejë' },
];

export const rooms = [
  { emri: 'Laboratori i Kimisë', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 101', pajisjet: ['Hotë kimike', 'Mikroskopë', 'Projektor'] },
  { emri: 'Laboratori i Fizikës', lloji: 'grup', kapaciteti: 20, vendodhja: 'Ndërtesa A, Dhomë 202', pajisjet: ['Osciloskopë', 'Projektor'] },
  { emri: 'Laboratori i Biologjisë', lloji: 'grup', kapaciteti: 15, vendodhja: 'Ndërtesa A, Dhomë 303', pajisjet: ['Mikroskopë', 'Frigorifer laboratorik'] },
  { emri: 'Laboratori i Informatikës', lloji: 'grup', kapaciteti: 25, vendodhja: 'Ndërtesa B, Dhomë 101', pajisjet: ['25 kompjuterë', 'Projektor', 'Wi-Fi'] },
  { emri: 'Sallë e Konferencave', lloji: 'salle', kapaciteti: 50, vendodhja: 'Ndërtesa A, Dhomë 707', pajisjet: ['Projektor', 'Sistem zëri', 'Klimë'] },
  { emri: 'Sallë e Studimit 1', lloji: 'individuale', kapaciteti: 10, vendodhja: 'Ndërtesa B, Dhomë 200', pajisjet: ['Tavolina individuale', 'Wi-Fi'] },
  { emri: 'Sallë e Studimit 2', lloji: 'individuale', kapaciteti: 8, vendodhja: 'Ndërtesa B, Dhomë 201', pajisjet: ['Tavolina individuale', 'Priza'] },
  { emri: 'Laboratori i Robotikës', lloji: 'grup', kapaciteti: 12, vendodhja: 'Ndërtesa C, Dhomë 105', pajisjet: ['Printer 3D', 'Arduino kits'], statusi: 'bllokuar' },
];

// room/user = indeksi në listat e sipërme; ditaPas = sa ditë nga sot; nga/deri = ora
export const bookings = [
  { room: 0, user: 1, ditaPas: 1, nga: 10, deri: 12, statusi: 'ne_pritje' },
  { room: 3, user: 2, ditaPas: 1, nga: 9, deri: 11, statusi: 'aktiv' },
  { room: 4, user: 3, ditaPas: 2, nga: 14, deri: 17, statusi: 'ne_pritje' },
  { room: 5, user: 4, ditaPas: 2, nga: 8, deri: 10, statusi: 'aktiv' },
  { room: 1, user: 1, ditaPas: 3, nga: 12, deri: 14, statusi: 'refuzuar' },
  { room: 2, user: 5, ditaPas: 4, nga: 10, deri: 13, statusi: 'ne_pritje' },
  { room: 3, user: 1, ditaPas: 5, nga: 15, deri: 17, statusi: 'aktiv' },
  { room: 6, user: 2, ditaPas: 6, nga: 9, deri: 12, statusi: 'ne_pritje' },
];

// ndihmës: data/ora konkrete nga "sa ditë pas sot" + ora
export function koha(ditaPas, ora) {
  const d = new Date();
  d.setDate(d.getDate() + ditaPas);
  d.setHours(ora, 0, 0, 0);
  return d;
}
// 3 categorii: sarac (cuvinte blurate), rand (text normal), bogat (cuvinte-cheie subliniate).
// Mecanica reprezintă accesul la educație în secolul al XIX-lea, nu inteligența.
module.exports = {
  names: [
    'Gheorghe Tudose', 'Ilinca Moraru', 'Costache Barbu', 'Safta Lupu', 'Vasile Chirilă',
    'Anița Dobre', 'Toma Ursu', 'Smaranda Pavel', 'Neculai Hrib', 'Profira Ionescu',
    'Dumitru Arhip', 'Zamfira Roman', 'Ștefan Mihalache', 'Catinca Albu', 'Leon Vasilescu',
    'Elisabeta Pop', 'Radu Mavrodin', 'Aglaia Stoica', 'Manole Cojocaru', 'Sultana Bejan',
    'Petrache Iorga', 'Marghioala Ene', 'Alecu Roșca', 'Tinca Gavrilă', 'Iordache Matei',
    'Veta Rusu', 'Grigore Anghel', 'Domnica Sava',
  ],
  sarac: [
    { occ: 'Țăran', edu: 'Fără școală' },
    { occ: 'Servitor', edu: 'Fără școală' },
    { occ: 'Muncitor necalificat', edu: 'Fără școală' },
  ],
  rand: [
    { occ: 'Meșteșugar', edu: 'Școală elementară' },
    { occ: 'Negustor mărunt', edu: 'Școală elementară' },
    { occ: 'Morar', edu: 'Școală elementară' },
  ],
  bogat: [
    { occ: 'Boier', edu: 'Studii în străinătate' },
    { occ: 'Burghez', edu: 'Studii medii' },
    { occ: 'Profesor', edu: 'Studii superioare' },
    { occ: 'Negustor bogat', edu: 'Studii medii' },
    { occ: 'Funcționar', edu: 'Studii medii' },
  ],
};

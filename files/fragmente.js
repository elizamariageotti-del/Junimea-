// real: true => citat verificat (sursa în câmpul s). Restul sunt TEXTE DEMONSTRATIVE fictive, nu citate reale.
// Înlocuiește-le cu fragmente verificate, păstrând structura:
// { id, a: id-ul junimistului autor, t: text cu *cuvinte-cheie* între asteriscuri }
module.exports = [
  { id: 'f01', a: 'eminescu', t: 'Un poet singur privește *luna* și vorbește despre *iubire* și *moarte*.' },
  { id: 'f02', a: 'eminescu', t: 'Un *geniu* trist visează la un *luceafăr* depărtat și la *nemurire*.' },
  { id: 'f03', a: 'creanga', t: 'Un *ștrengar* din sat își amintește de *copilărie*, de *mamă* și de *bunici*.' },
  { id: 'f04', a: 'creanga', real: true, s: 'Povestea lui Harap-Alb, Convorbiri Literare, 1877 (începutul)', t: 'Amu cică era *odată* într-o *țară* un *crai*, care avea trei *feciori*.' },
  { id: 'f05', a: 'slavici', real: true, s: 'Moara cu noroc, 1881 (începutul unei replici)', t: 'Omul să fie *mulțumit* cu *sărăcia* sa' },
  { id: 'f06', a: 'slavici', t: 'O *văduvă* harnică își crește *copiii* și duce în spate *grija* casei.' },
  { id: 'f07', a: 'maiorescu', t: 'O *critică* aspră cere *adevăr*, *rigoare* și *gust* în literatură.' },
  { id: 'f08', a: 'maiorescu', t: 'Un *studiu* despre *cultură* spune că fondul trebuie să urmeze *forma* adevărată.' },
  { id: 'f09', a: 'negruzzi', t: 'Un *memorialist* povestește seri de *citire* și *discuții* la societate.' },
  { id: 'f10', a: 'negruzzi', t: 'Un *redactor* adună *manuscrise* pentru numărul *următor* al revistei.' },
  { id: 'f11', a: 'alecsandri', t: 'Un *pastel* de *iarnă* descrie *zăpada*, *gerul* și liniștea *câmpiei*.' },
  { id: 'f12', a: 'alecsandri', t: 'O *comedie* de *moravuri* râde de *saloane* și de *mode* străine.' },
  { id: 'f13', a: 'carp', t: 'Un *discurs* în *parlament* apără *ordinea* și *reforma* prudentă.' },
  { id: 'f14', a: 'carp', t: 'Un *orator* ironic cere *seriozitate* în treburile *statului*.' },
  { id: 'f15', a: 'rosetti', t: 'Un *om* politic scrie despre *datorie*, *țară* și *măsură*.' },
  { id: 'f16', a: 'rosetti', t: 'O *scrisoare* sobră vorbește despre *societate* și *răspundere*.' },
  { id: 'f17', a: 'pogor', t: 'O *seară* în *salon*, cu *ceai*, *cărți* și *dispute* literare.' },
  { id: 'f18', a: 'pogor', t: 'Un *gazdă* primește *prietenii* și deschide *discuția* despre *limbă*.' },
  { id: 'f19', a: 'caragiale', t: 'Un *cetățean* turmentat se încurcă într-o *scrisoare* și într-o *alegere*.' },
  { id: 'f20', a: 'caragiale', t: 'O *noapte* furtunoasă aduce *gelozie*, *confuzii* și *râsete*.' },
  { id: 'f21', a: 'xenopol', t: 'Un *istoric* urmărește *originea* și *legea* devenirii *neamului*.' },
  { id: 'f22', a: 'xenopol', t: 'Un *studiu* despre *trecut* cere *dovezi* și *seriozitate*.' },
  { id: 'f23', a: 'panu', t: 'Un *critic* își amintește *polemici* și *portrete* din cercul *Junimii*.' },
  { id: 'f24', a: 'panu', t: 'Un *memorialist* notează *ședințe*, *glume* și *certuri* literare.' },
];

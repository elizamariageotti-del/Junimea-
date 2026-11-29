const socket = io();
const app = document.getElementById('app');
let eu = null, st = null, idn = null, opt = null, frag = null, ses = null, culoare = 0, ales = false, t0 = Date.now();
try { ses = JSON.parse(sessionStorage.getItem('jp') || 'null'); } catch (e) { ses = null; }

const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
const btn = (x, fn, c) => { const b = el('button', 'btn ' + (c || ''), x); b.onclick = fn; return b; };
function pagina(...k) { app.innerHTML = ''; const c = el('div', 'pergament'); k.forEach((x) => c.appendChild(x)); app.appendChild(c); }
function cron() { const c = el('p', 'cron'); c.id = 'cron'; return c; }
setInterval(() => {
  const c = document.getElementById('cron');
  if (c && st && st.ramas) c.textContent = 'Timp rămas: ' + Math.max(0, st.ramas - Math.round((Date.now() - t0) / 1000)) + 's';
}, 500);

// Text cu *cuvinte-cheie*: clar și evidențiat pentru cei instruiți, blurat pentru ceilalți.
function text(t, nivel) {
  const p = el('p', 'frag');
  t.split(/(\*[^*]+\*)/).forEach((s) => {
    if (s[0] === '*') p.appendChild(el('span', nivel === 'bogat' ? 'kw' : nivel === 'sarac' ? 'blur' : '', s.slice(1, -1)));
    else p.appendChild(document.createTextNode(s));
  });
  return p;
}
const nota = (src) => el('p', 'mic', src ? 'Sursa: ' + src : '(text demonstrativ, nu este citat real)');
let gen = 'b';
function genEl() {
  const d = el('div', 'culori'), mk = (t, v) => {
    const b = btn(t, () => { gen = v; [...d.children].forEach((x) => x.classList.toggle('ghost', x.dataset.v !== v)); }, gen === v ? '' : 'ghost');
    b.dataset.v = v; return b;
  };
  d.style.gridTemplateColumns = '1fr 1fr'; d.append(mk('BĂIAT', 'b'), mk('FATĂ', 'f')); return d;
}

function meniu() {
  app.innerHTML = '';
  const w = el('div', 'centru'), h = el('h1');
  h.append('JUNIMEA', el('span', '', 'PROCESUL CUVINTELOR'));
  w.append(h, el('p', 'tag', '„Într-o lume în care cuvintele pot fi furate, numai adevărul te poate salva.”'),
    btn('INTRĂ ÎN JOC', formular), btn('CREEAZĂ CAMERA (PREZENTATOR)', () => { location.href = 'tabla.html'; }),
    btn('CUM SE JOACĂ', cum), btn('JUNIMIȘTII', junimisti));
  app.appendChild(w);
}

function formular() {
  const nume = el('input'), cod = el('input'), err = el('p', 'err'), pal = el('div', 'culori');
  nume.placeholder = 'Numele tău'; nume.maxLength = 16; cod.placeholder = 'COD CAMERĂ'; cod.maxLength = 4;
  CULORI.forEach((c, i) => {
    const d = el('div', 'cul' + (i === culoare ? ' sel' : '')); d.style.background = c;
    d.onclick = () => { culoare = i; pal.querySelectorAll('.cul').forEach((x, j) => x.classList.toggle('sel', j === i)); };
    pal.appendChild(d);
  });
  pagina(el('h2', '', 'INTRĂ ÎN CAMERĂ'), nume, cod, el('p', '', 'Ești:'), genEl(), el('p', '', 'Alege culoarea hainelor:'), pal, err,
    btn('INTRĂ', () => socket.emit('intra', { nume: nume.value, cod: cod.value, culoare, gen }, (r) => { if (!r.ok) err.textContent = r.eroare; })),
    btn('ÎNAPOI', meniu, 'ghost'));
}

function cum() {
  pagina(el('h2', '', 'CUM SE JOACĂ'),
    el('p', '', 'Prezentatorul deschide tabla pe un ecran mare. Voi intrați de pe telefon cu codul camerei.'),
    el('p', '', 'Unii dintre voi sunt junimiști, cu identitatea unor personalități reale. Ceilalți sunt cetățeni.'),
    el('p', '', 'În două runde, fiecare junimist prezintă un fragment: al lui sau furat de la altcineva.'),
    el('p', '', 'Cetățenii votează în secret. Dacă majoritatea spune „a furat”, junimistul ajunge la închisoare.'),
    btn('ÎNAPOI', meniu, 'ghost'));
}

function junimisti() {
  const lista = el('div'), b = btn('ÎNAPOI', meniu, 'ghost');
  pagina(el('h2', '', 'JUNIMIȘTII'), lista, b);
  fetch('/api/junimisti').then((r) => r.json()).then((l) => l.forEach((p) => {
    const c = el('div', 'cartela');
    c.append(el('h3', '', `${p.name} (${p.born}–${p.died})`), el('p', '', p.bio), el('p', '', 'Stil: ' + p.style),
      el('p', '', 'Convorbiri Literare: ' + p.convorbiri));
    if (p.works.length) c.appendChild(el('p', '', 'Opere: ' + p.works.join(', ')));
    lista.appendChild(c);
  }));
}

socket.on('connect', () => {
  if (ses) socket.emit('reia', ses, (r) => { if (!r.ok) { sessionStorage.removeItem('jp'); ses = null; eu = null; meniu(); } });
});
socket.on('sesiune', (s) => { eu = s.id; ses = { cod: s.cod, token: s.token }; sessionStorage.setItem('jp', JSON.stringify(ses)); });
socket.on('identitate', (d) => { idn = d; randeaza(); });
socket.on('optiuni', (o) => { opt = o; randeaza(); });
socket.on('fragment', (f) => { frag = f; randeaza(); });
socket.on('stare', (s) => {
  st = s; t0 = Date.now();
  if (s.faza !== 'alegere') { opt = null; ales = false; }
  if (s.faza !== 'prezentare' && s.faza !== 'verdict') frag = null;
  randeaza();
});

function randeaza() {
  if (!st || !eu) return;
  const f = st.faza, jj = st.jucatori.find((x) => x.id === eu);
  if (f === 'lobby') return lobby();
  if (f === 'final') return final();
  if (!idn) return;
  if (f === 'identitate') return identitate();
  if (jj && jj.elim && f !== 'verdict') return asteapta('Ești la închisoare. Urmărești restul jocului pe tablă.');
  if (f === 'alegere') return alegere();
  if (f === 'prezentare') return prezentare();
  if (f === 'verdict') return verdict(jj);
}

function asteapta(m) { pagina(el('h2', '', 'JUNIMEA'), el('p', '', m), cron()); }

function lobby() {
  const ul = el('ul', 'lista');
  st.jucatori.forEach((p) => {
    const li = el('li', p.conectat ? '' : 'off'), i = el('i');
    i.style.background = CULORI[p.culoare]; li.append(i, el('span', '', p.nume + (p.id === eu ? ' (tu)' : ''))); ul.appendChild(li);
  });
  const cod = el('b', 'cod', st.cod);
  const c = el('p'); c.append('Cod cameră: ', cod);
  pagina(el('h2', '', 'PIAȚA CENTRALĂ'), c, el('p', '', `Jucători: ${st.jucatori.length}/${st.max}`), ul,
    el('p', '', 'Așteptăm ca prezentatorul să înceapă jocul...'));
}

function identitate() {
  const k = [el('h2', '', 'Identitatea ta este...'), el('p', 'mare', 'Ești ' + idn.name + '.')];
  if (idn.rol === 'junimist') {
    k[1].textContent = 'Ești ' + idn.name + '.';
    k.push(el('p', '', 'Rol: JUNIMIST'), el('p', '', `${idn.born}–${idn.died}`), el('p', '', idn.bio), el('p', '', 'Stil: ' + idn.style));
    if (idn.works.length) k.push(el('p', '', 'Opere: ' + idn.works.join(', ')));
  } else {
    k[1].textContent = 'Ești ' + idn.nume + '.';
    k.push(el('p', '', 'Rol: CETĂȚEAN'), el('p', '', 'Ocupație: ' + idn.ocupatie), el('p', '', 'Statut: ' + idn.statut), el('p', '', 'Educație: ' + idn.educatie), el('p', 'mic', {sarac: 'Textele ți se vor părea parțial neclare: accesul la carte era limitat.', rand: 'Vei citi textele normal.', bogat: 'Cuvintele-cheie ți se vor evidenția.'}[idn.nivel]));
  }
  k.push(el('p', 'mic', 'Nu-ți arăta ecranul nimănui. Așteaptă începutul rundei.'));
  pagina(...k);
}

function alegere() {
  if (idn.rol !== 'junimist') return asteapta(`Runda ${st.runda}: junimiștii aleg în secret fragmentul.`);
  if (ales || !opt) return asteapta('Ai ales. Așteaptă ceilalți junimiști.');
  const err = el('p', 'err'), k = [el('h2', '', 'Alege fragmentul'), el('p', 'mic', 'Dacă alegi opera ta spui adevărul. Dacă alegi alt autor, minți. Alegerea e secretă.'), cron()];
  opt.forEach((o) => {
    const c = el('div', 'cartela');
    c.append(text(o.text, 'bogat'), nota(o.sursa), el('h3', '', 'Autor real: ' + o.autor),
      btn('ALEGE', () => socket.emit('alege', o.id, (r) => { if (r.ok) { ales = true; randeaza(); } else if (r.eroare) err.textContent = r.eroare; })));
    k.push(c);
  });
  k.push(err); pagina(...k);
}

function prezentare() {
  const p = st.prezentator;
  if (!frag) return asteapta('Urmărești prezentarea lui ' + p.nume + '.');
  const k = [el('h2', '', 'Prezintă: ' + p.nume), cron(), text(frag.text, frag.nivel), nota(frag.sursa)];
  if (frag.propriu) k.push(el('p', '', 'Citește fragmentul cu voce tare, convingător.'));
  else if (frag.votat) k.push(el('p', '', 'Votul tău a fost înregistrat.'), el('p', '', `Au votat ${st.voturi} din ${st.votanti}.`));
  else {
    const vot = (v) => socket.emit('voteaza', v, (r) => { if (r.ok) { frag.votat = v; randeaza(); } });
    k.push(el('p', '', 'Votează în secret:'), btn('A PUBLICAT PROPRIA OPERĂ', () => vot('adevar')), btn('A FURAT OPERA ALTUI AUTOR', () => vot('furat'), 'rosu'));
  }
  pagina(...k);
}

function verdict(jj) {
  const r = st.rezultat;
  const k = [el('h2', '', 'VERDICT'), el('p', '', 'Autor real: ' + r.autor), el('p', 'mare', r.junimist + (r.minciuna ? ' A MINȚIT.' : ' A SPUS ADEVĂRUL.')),
    el('p', '', `DA (propria operă): ${r.adevar} | NU (a furat): ${r.furat}`)];
  if (r.eliminat) k.push(el('p', 'mare', 'VINOVAT – TRIMIS LA ÎNCHISOARE'));
  else k.push(el('p', '', r.decizie === 'egal' ? 'Egalitate: rămâne în joc.' : 'Majoritatea l-a crezut: rămâne în joc.'));
  if (jj && jj.elim && idn && idn.name === r.junimist) k.push(el('p', '', 'Ai fost eliminat. Nu mai participi la voturi.'));
  pagina(...k);
}

function final() {
  const x = st.final;
  pagina(el('h2', '', 'ADEVĂRUL A IEȘIT LA LUMINĂ.'), el('p', '', `Junimiști rămași: ${x.ramasi} | eliminați: ${x.eliminati}`),
    el('p', '', `Adevăruri recunoscute: ${x.adevaruri} | minciuni descoperite: ${x.minciuni}`),
    el('h2', '', 'Clasament voturi'), ...x.clasament.map((c, i) => el('p', '', `${i + 1}. ${c.nume} – ${c.scor} corecte`)));
}

meniu();

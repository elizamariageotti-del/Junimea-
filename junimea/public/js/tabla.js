const socket = io();
const app = document.getElementById('tabla');
let st = null, ses = null, t0 = Date.now();
try { ses = JSON.parse(sessionStorage.getItem('jh') || 'null'); } catch (e) { ses = null; }
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
const btn = (x, fn, c) => { const b = el('button', 'btn ' + (c || ''), x); b.onclick = fn; return b; };
const loc = (i) => [6 + (i % 7) * 11.5, 42 + Math.floor(i / 7) * 14];

const bara = el('div', 'bara'), scena = el('div', 'scena'), banner = el('div', 'banner');
const podium = el('div', 'podium', 'PUPITRU'), inch = el('div', 'inchisoare', 'ÎNCHISOARE');
scena.append(podium, inch);
for (let i = 0; i < 28; i++) { const s = el('div', 'scaun'), l = loc(i); s.style.left = l[0] + '%'; s.style.top = l[1] + '%'; scena.appendChild(s); }
app.append(bara, scena, banner);
const pioni = new Map();

socket.on('connect', () => {
  const nou = () => socket.emit('creeaza', null, () => {});
  if (ses) socket.emit('reia', ses, (r) => { if (!r.ok) { sessionStorage.removeItem('jh'); ses = null; nou(); } });
  else nou();
});
socket.on('sesiune', (s) => { ses = { cod: s.cod, token: s.token }; sessionStorage.setItem('jh', JSON.stringify(ses)); });
socket.on('stare', (s) => { st = s; t0 = Date.now(); rand(); });
setInterval(() => {
  const c = document.getElementById('cronT');
  if (c && st && st.ramas) c.textContent = 'Timp rămas: ' + Math.max(0, st.ramas - Math.round((Date.now() - t0) / 1000)) + 's';
}, 500);

function rand() {
  bara.textContent = '';
  bara.append(el('span', '', 'COD CAMERĂ: ' + st.cod), el('span', '', `JUCĂTORI: ${st.jucatori.length}/${st.max}`),
    el('span', '', st.runda ? 'RUNDA ' + st.runda : 'LOBBY'));

  // Pioni: așezările jucătorilor, prezentatorul la pupitru, eliminații la închisoare.
  const ids = new Set(st.jucatori.map((p) => p.id));
  pioni.forEach((n, id) => { if (!ids.has(id)) { n.remove(); pioni.delete(id); } });
  let k = 0, sj = 0;
  const nj = st.jucatori.filter((p) => p.j).length;
  st.jucatori.forEach((p, i) => {
    let n = pioni.get(p.id);
    if (!n) {
      const f = el('div', 'fig'); f.append(el('i'));
      n = el('div', 'pion'); n.append(f, el('b')); scena.appendChild(n); pioni.set(p.id, n);
    }
    const f = n.firstChild;
    f.className = 'fig ' + p.gen;
    f.style.setProperty('--par', p.par); f.style.setProperty('--haine', CULORI[p.culoare]);
    const pr = st.prezentator && st.prezentator.id === p.id && (st.faza === 'prezentare' || st.faza === 'verdict');
    n.lastChild.textContent = p.j ? `${p.nume}\n(${p.j})` : p.nume;
    const slot = p.j ? sj++ : 0;
    let pos;
    if (p.elim) { pos = [84 + (k % 2) * 8, 42 + Math.floor(k / 2) * 9]; k++; }
    else if (pr) pos = [40, 36];
    else if (p.j) pos = [nj === 1 ? 40 : 14 + slot * (52 / (nj - 1)), 26];
    else pos = loc(i);
    n.style.left = pos[0] + '%'; n.style.top = pos[1] + '%';
    n.classList.toggle('pe', pr && !p.elim);
    n.classList.toggle('off', !p.conectat);
  });

  banner.textContent = '';
  const f = st.faza;
  if (f === 'lobby') {
    const on = st.jucatori.filter((p) => p.conectat).length;
    const err = el('p', 'err');
    banner.append(el('p', '', `Jucătorii intră pe ${location.origin} cu codul ${st.cod}.`),
      btn('ÎNCEPE JOCUL', () => socket.emit('porneste', null, (r) => { err.textContent = r && r.eroare ? r.eroare : ''; })), err);
    banner.children[1].disabled = on < st.min;
  } else if (f === 'identitate') {
    banner.append(el('p', '', 'Jucătorii își citesc identitatea secretă.'), btn('ÎNCEPE RUNDA 1', () => socket.emit('urmator')));
  } else if (f === 'alegere') {
    const c = el('p', 'cron'); c.id = 'cronT';
    banner.append(el('p', '', `Runda ${st.runda}: junimiștii aleg în secret fragmentul.`), c);
  } else if (f === 'prezentare') {
    const c = el('p', 'cron'); c.id = 'cronT';
    banner.append(el('p', 'mare', 'Prezintă: ' + st.prezentator.nume), el('p', '', `Au votat ${st.voturi} din ${st.votanti} cetățeni.`), c);
  } else if (f === 'verdict') {
    const r = st.rezultat, v = el('div', 'voturi');
    v.append(el('span', '', 'DA (propria operă): ' + r.adevar), el('span', '', 'NU (a furat): ' + r.furat));
    banner.append(v, el('p', '', `Autor real: ${r.autor}. ${r.junimist} ${r.minciuna ? 'A MINȚIT.' : 'A SPUS ADEVĂRUL.'}`));
    if (r.eliminat) banner.append(el('p', 'vinovat', 'VINOVAT – TRIMIS LA ÎNCHISOARE'));
    else banner.append(el('p', '', r.decizie === 'egal' ? 'Egalitate: verdict nedecis, rămâne în joc.' : 'Majoritatea l-a crezut: rămâne în joc.'));
    banner.append(btn('CONTINUĂ', () => socket.emit('urmator')));
  } else if (f === 'final') {
    const x = st.final;
    banner.append(el('p', 'vinovat', 'ADEVĂRUL A IEȘIT LA LUMINĂ.'),
      el('p', '', `Junimiști rămași: ${x.ramasi} | eliminați: ${x.eliminati}`),
      el('p', '', `Adevăruri recunoscute: ${x.adevaruri} | minciuni descoperite: ${x.minciuni}`),
      el('p', '', 'Clasament: ' + x.clasament.map((c, i) => `${i + 1}. ${c.nume} (${c.scor})`).join('  ')));
  }
}

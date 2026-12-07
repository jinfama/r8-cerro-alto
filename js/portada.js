// Portada de VETA: «Las venas abiertas». La circulación material del mundo como un organismo en la oscuridad.
// Bajo el suelo, una raíz de sangre por cada exportador neto del recurso; sobre el suelo, una tubería por cada importador
// neto; en medio, el tronco y el corazón (forma simbólica del mercado mundial).
// Lo que calcula esta página, todo sobre las cifras de las bases (o del IRP en «todos los materiales»):
//  · saldo = exportaciones − importaciones del mismo producto y unidad, por territorio y año; si la base solo trae una de
//    las dos cifras, la vena lleva la bruta y se dibuja a trazos (no se supone que la otra sea cero);
//  · sumas: lo que sale (suma de los saldos positivos), lo que llega (suma de los negativos), el «resto» de cada región
//    (suma de los territorios pequeños) y, en el IRP, la suma de sus cuatro categorías, todas en toneladas;
//  · cuotas sobre lo que sale o lo que llega; un saldo cuenta como estimado si lo estimado por la base pesa la mitad o más.
// El grosor (área de la sección ∝ cifra) lo pone el motor (venas3d.js). Nada más se calcula aquí.
import { crearVenas, TEMAS } from './venas3d.js';
import {
  cabecera, idx, producto, mfaIrp, valor, estado, cantidad, pct, num, tip, esc, param, ponerParam, REGION_ES, ESTADO,
} from './comun.js';

cabecera('index.html');   // la cabecera común de todas las páginas
// tres estéticas para elegir (?estilo=a|b|c); la de partida, «tinta y hueso»
const ESTILO = TEMAS[param('estilo')] ? param('estilo') : 'a';
const TEMA = TEMAS[ESTILO];
document.body.classList.add(`estilo-${ESTILO}`);
const COLOR_RAIZ = TEMA.raiz, COLOR_RAMA = TEMA.rama;

const RECURSOS = [
  { g: 'Metales', items: [
    { r: 'min:copper__refined', n: 'Cobre', d: 'cobre refinado' },
    { r: 'min:tin__refined', n: 'Estaño', d: 'estaño refinado' },
    { r: 'min:iron__ore', n: 'Hierro', d: 'mena y concentrado de hierro, masa bruta' },
    { r: 'min:aluminium__ore', n: 'Bauxita', d: 'mena de aluminio, masa bruta' },
    { r: 'min:gold__metal', n: 'Oro', d: 'oro metal sin labrar o semilabrado' },
  ] },
  { g: 'Minerales', items: [
    { r: 'min:sodium_nitrate__crude', n: 'Nitrato', d: 'nitrato sódico natural, masa bruta' },
    { r: 'min:phosphate__crude', n: 'Fosfato', d: 'roca fosfórica, masa bruta' },
  ] },
  { g: 'Fósiles', items: [
    { r: 'fos:coal', n: 'Carbón', d: 'energía primaria, petajulios' },
    { r: 'fos:oil', n: 'Petróleo', d: 'energía primaria, petajulios' },
    { r: 'fos:gas', n: 'Gas', d: 'energía primaria, petajulios' },
    { r: 'fam:fosiles', n: 'Todos', t: 'Todos los fósiles', d: 'carbón + petróleo + gas, petajulios' },
  ] },
  { g: 'Biomasa', items: [
    { r: 'agr:656', n: 'Café', d: 'café verde' },
    { r: 'agr:162', n: 'Azúcar', d: 'azúcar en bruto de caña o remolacha' },
    { r: 'agr:836', n: 'Caucho', d: 'caucho natural', hasta: 1960,
      nota: 'Se para en 1960: desde 1961 la base registra casi todo el comercio de caucho en otra partida («caucho natural, comercio»), que no se empalma aquí.' },
    { r: 'agr:661', n: 'Cacao', d: 'cacao en grano' },
    { r: 'fam:biomasa', n: 'Toda', t: 'Toda la biomasa', d: 'cultivos primarios, toneladas' },
  ] },
  { g: 'Todo', items: [
    { r: 'irp', n: 'Materiales (IRP)', t: 'Todos los materiales', d: 'cuentas de materiales del IRP (ONU), toneladas' },
  ] },
];
const REC = new Map(RECURSOS.flatMap((g) => g.items.map((it) => [it.r, { ...it, grupo: g.g }])));
const DEF = 'agr:656';
// sectores del círculo: una región del Banco Mundial cada uno (la base de población, como en CHE)
const ORDEN_REG = ['Latin America & Caribbean', 'North America', 'Western Europe', 'Europe & Central Asia',
  'Middle East & North Africa', 'Sub-Saharan Africa', 'South Asia', 'East Asia & Pacific'];
const REG_CORTO = {
  'Latin America & Caribbean': 'América Latina', 'North America': 'Norteamérica', 'Western Europe': 'Europa occidental',
  'Europe & Central Asia': 'Europa del Este y Asia central', 'Middle East & North Africa': 'Oriente Medio y Norte de África',
  'Sub-Saharan Africa': 'África subsahariana', 'South Asia': 'Asia meridional', 'East Asia & Pacific': 'Asia oriental y Pacífico',
  otras: 'Sin región',
};
const IRP_FAM = [['biomasa', 'biomasa'], ['metales', 'metálicos'], ['minerales', 'no metálicos'], ['fosiles', 'fósiles']];

const I = await idx();
const $ = (s) => document.querySelector(s);
const nombreT = (id) => I.terr.get(id)?.nombre || id;
const regionDe = (tid) => {
  const t = I.terr.get(tid);
  const r = t?.region_m || I.terr.get(t?.ancla)?.region_m;
  return ORDEN_REG.includes(r) ? r : 'otras';
};
const esAgregado = (tid) => I.terr.get(tid)?.tipo === 'agregado';

// ───────── datos de un recurso ─────────
// Por territorio y año: saldo (o la cifra bruta si solo hay una), estimado (0/1), una sola cifra (0/1), con cifra (0/1).
async function preparar(r) {
  const rec = REC.get(r);
  let unidad = 't', a0, a1, series, mundoX = null, irp = null;
  if (r === 'irp') {
    const m = await mfaIrp();
    a0 = m.anios[0]; a1 = m.anios[m.anios.length - 1];
    irp = m;
    series = {};
    for (const [iso, c] of Object.entries(m.paises)) {
      const suma = (f) => m.anios.map((_, i) => {
        let s = null;
        for (const [k] of IRP_FAM) { const v = c[k]?.[f]?.[i]; if (v != null) s = (s || 0) + v; }
        return s;
      });
      // el último año del IRP es una proyección, no un dato (metodo.html): se trata como estimado
      const e = m.anios.map((a) => (a === a1 ? 'e' : 'o')).join('');
      series[iso] = { x: { a0, v: suma('exportaciones'), e }, m: { a0, v: suma('importaciones'), e } };
    }
    mundoX = { a0, v: m.anios.map((_, i) => IRP_FAM.reduce((s, [k]) => s + (m.mundo[k]?.exportaciones?.[i] || 0), 0)) };
  } else {
    const d = await producto(r);
    const ficha = I.prod.get(r);
    unidad = ficha.unidad;
    const X = d.flujos.exportaciones || {}, M = d.flujos.importaciones || {};
    a1 = Math.min(ficha.a1_bueno?.exportaciones ?? ficha.a1, ficha.a1_bueno?.importaciones ?? ficha.a1);
    if (rec.hasta) a1 = Math.min(a1, rec.hasta);
    series = {};
    for (const tid of new Set([...Object.keys(X), ...Object.keys(M)])) if (!esAgregado(tid)) series[tid] = { x: X[tid], m: M[tid] };
    // primer año con al menos dos exportadores y dos importadores con cifra positiva
    a0 = null;
    for (let a = 1850; a <= a1 && a0 == null; a++) {
      let nx = 0, nm = 0;
      for (const s of Object.values(series)) { if (valor(s.x, a) > 0) nx++; if (valor(s.m, a) > 0) nm++; }
      if (nx >= 2 && nm >= 2) a0 = a;
    }
    a0 = a0 ?? a1;
    mundoX = d.mundo?.exportaciones || null;
  }
  const nA = a1 - a0 + 1;
  const ids = Object.keys(series);
  const T = ids.map((id) => {
    const s = series[id];
    const net = new Float64Array(nA).fill(NaN), est = new Uint8Array(nA), una = new Uint8Array(nA);
    let alguno = false;
    for (let i = 0; i < nA; i++) {
      const a = a0 + i, x = valor(s.x, a), m = valor(s.m, a);
      if (x == null && m == null) continue;
      alguno = true;
      net[i] = (x ?? 0) - (m ?? 0);
      una[i] = x == null || m == null ? 1 : 0;
      const ex = estado(s.x, a), em = estado(s.m, a), tot = (x || 0) + (m || 0);
      const pe = (ex === 'e' ? x || 0 : 0) + (em === 'e' ? m || 0 : 0);
      est[i] = tot > 0 ? (pe / tot >= 0.5 ? 1 : 0) : (ex === 'e' || em === 'e' ? 1 : 0);
    }
    return alguno ? { id, reg: regionDe(id), net, est, una, s } : null;
  }).filter(Boolean);
  const totR = new Float64Array(nA), totM = new Float64Array(nA), nR = new Uint16Array(nA), nM = new Uint16Array(nA);
  for (const t of T) for (let i = 0; i < nA; i++) {
    const v = t.net[i];
    if (v > 0) { totR[i] += v; nR[i]++; } else if (v < 0) { totM[i] -= v; nM[i]++; }
  }
  // venas: territorios con peso (cuota ≥ 1,2 % algún año o entre los seis primeros de algún año); el resto, por región
  const venas = [], miembros = [];
  for (const lado of ['raiz', 'rama']) {
    const sg = lado === 'raiz' ? 1 : -1, tot = lado === 'raiz' ? totR : totM;
    const top = new Set();
    for (let i = 0; i < nA; i++) {
      T.filter((t) => sg * t.net[i] > 0).sort((p, q) => sg * q.net[i] - sg * p.net[i]).slice(0, 6).forEach((t) => top.add(t.id));
    }
    const cand = T.map((t) => {
      let mc = 0;
      for (let i = 0; i < nA; i++) if (sg * t.net[i] > 0 && tot[i] > 0) mc = Math.max(mc, (sg * t.net[i]) / tot[i]);
      return { t, mc };
    }).filter((c) => c.mc > 0).sort((p, q) => q.mc - p.mc);
    const propias = cand.filter((c, k) => top.has(c.t.id) || (c.mc >= 0.012 && k < 70));
    const resto = cand.filter((c) => !propias.includes(c));
    const sectores = [...ORDEN_REG, 'otras'];
    for (const reg of sectores) {
      const aqui = propias.filter((c) => c.t.reg === reg);
      const rr = resto.filter((c) => c.t.reg === reg);
      const lista = aqui.map((c) => ({ id: c.t.id, lado, reg, mc: c.mc, miembros: [c.t] }));
      if (rr.length) lista.push({ id: `resto|${lado}|${reg}`, lado, reg, mc: 0, resto: true, miembros: rr.map((c) => c.t) });
      // posiciones: el mayor en el centro del sector, los demás alternando hacia los bordes; el resto, en un borde
      const n = lista.length, orden = [];
      const mid = (n - 1) / 2;
      for (let k = 0; k < n; k++) orden.push(Math.round(mid + (k % 2 ? 1 : -1) * Math.ceil(k / 2)));
      const usados = new Set(), sitio = [];
      for (let k = 0; k < n; k++) {
        let p = Math.min(n - 1, Math.max(0, orden[k]));
        while (usados.has(p)) p = (p + 1) % n;
        usados.add(p); sitio.push(p);
      }
      lista.forEach((v, k) => { venas.push({ ...v, sector: sectores.indexOf(reg), k: sitio[k], n }); miembros.push(v.miembros); });
    }
  }
  const nV = venas.length;
  const val = new Float32Array(nA * nV), est = new Uint8Array(nA * nV), una = new Uint8Array(nA * nV);
  venas.forEach((v, j) => {
    const sg = v.lado === 'raiz' ? 1 : -1;
    for (let i = 0; i < nA; i++) {
      let s = 0, pe = 0, pu = 0;
      for (const t of v.miembros) {
        const x = sg * t.net[i];
        if (x > 0) { s += x; if (t.est[i]) pe += x; if (t.una[i]) pu += x; }
      }
      val[i * nV + j] = s;
      est[i * nV + j] = s > 0 && pe / s >= 0.5 ? 1 : 0;
      una[i * nV + j] = s > 0 && pu / s >= 0.5 ? 1 : 0;
    }
  });
  const usaOtras = venas.some((v) => v.reg === 'otras');
  return { r, rec, unidad, a0, a1, nA, T, venas, val, est, una, totR, totM, nR, nM, mundoX, irp, nSect: usaOtras ? 9 : 8 };
}

// ───────── motor ─────────
let encima = null, evUlt = null;
const venas = crearVenas(document.getElementById('venas'), {
  tema: TEMA,
  alPasar: (inf, ev) => { encima = inf; evUlt = ev; pintarTip(); },
  alPulsar: (inf) => {
    if (!inf) return;
    if (inf.tipo === 'tronco') { location.href = E.D.r === 'irp' ? 'series.html' : `producto.html?p=${encodeURIComponent(E.D.r)}&v=comercio`; return; }
    const v = E.D.venas[inf.i];
    if (v && !v.resto) location.href = `pais.html?id=${encodeURIComponent(v.id)}${E.D.r === 'irp' ? '' : `&r=${encodeURIComponent(E.D.r)}`}`;
  },
});

const E = { r: null, D: null, t: 0, jugando: true, escala: param('escala') === 'anual' ? 'anual' : 'fija', anioPint: null };

// ───────── panel de lectura ─────────
const U = () => E.D.unidad;
const cant = (x) => cantidad(x, U());
function anioActual() { return Math.min(E.D.a1, Math.max(E.D.a0, Math.floor(E.t + 1e-6))); }
function ranking(i, sg) {
  return E.D.T.filter((t) => sg * t.net[i] > 0).map((t) => ({ t, v: sg * t.net[i] })).sort((p, q) => q.v - p.v);
}
function pintarRecurso() {
  const D = E.D, rec = D.rec;
  $('#rec-grupo').textContent = rec.grupo === 'Todo' ? 'Todos los materiales' : rec.grupo;
  $('#rec-nombre').textContent = rec.t || rec.n;
  $('#rec-detalle').textContent = `${rec.d} · comercio ${D.a0}-${D.a1}`;
  $('#rec-nota').textContent = rec.nota || (D.r === 'irp'
    ? 'Suma de las cuatro categorías del IRP (biomasa, metálicos, no metálicos y fósiles), todas en toneladas de mercancía. 2019 es una proyección del IRP.'
    : '');
  document.querySelectorAll('#recursos button').forEach((b) => b.classList.toggle('activo', b.dataset.r === D.r));
  pintarLinea();
}
function filaLista(f, tot, sg, i) {
  const t = f.t, marca = (t.una[i] ? '<i title="La base solo trae una de las dos cifras: es la cifra bruta">†</i>' : '')
    + (t.est[i] ? '<i class="e" title="Cifra estimada por la base">e</i>' : '');
  return `<li data-id="${esc(t.id)}"><a href="pais.html?id=${encodeURIComponent(t.id)}${E.D.r === 'irp' ? '' : `&r=${encodeURIComponent(E.D.r)}`}">
    <span class="nom">${esc(nombreT(t.id))}${marca}</span><span class="v mono">${cant(f.v)}</span>
    <span class="c mono">${pct(f.v / tot, 0)}</span>
    <span class="b"><i style="width:${Math.max(1.5, 100 * f.v / tot).toFixed(1)}%;background:${sg > 0 ? COLOR_RAIZ : COLOR_RAMA}"></i></span></a></li>`;
}
function pintarAnio() {
  const D = E.D, a = anioActual(), i = a - D.a0;
  if (E.anioPint === a) return;
  E.anioPint = a;
  $('#anio').textContent = a;
  $('#sale-v').textContent = cant(D.totR[i]);
  $('#sale-n').textContent = `${num(D.nR[i])} exportador${D.nR[i] === 1 ? '' : 'es'} neto${D.nR[i] === 1 ? '' : 's'}`;
  $('#llega-v').textContent = cant(D.totM[i]);
  $('#llega-n').textContent = `${num(D.nM[i])} importador${D.nM[i] === 1 ? '' : 'es'} neto${D.nM[i] === 1 ? '' : 's'}`;
  const mx = D.mundoX ? valor(D.mundoX, a) : null;
  $('#mundo-v').textContent = mx != null ? cant(mx) : '—';
  $('#mundo-n').textContent = 'exportaciones mundiales, brutas';
  $('#mundo-n').title = D.r === 'irp' ? 'Total mundial del IRP' : D.r.startsWith('min:') ? 'Total mundial que publica la base de minerales'
    : D.r.startsWith('agr:') || D.r === 'fam:biomasa' ? 'Suma de los países (la base agraria no publica total mundial)'
      : 'Suma de los países más lo que la base no asigna a ningún país';
  const rx = ranking(i, 1), rm = ranking(i, -1);
  $('#top-x').innerHTML = rx.slice(0, 5).map((f) => filaLista(f, D.totR[i], 1, i)).join('') || '<li class="vacia">—</li>';
  $('#top-m').innerHTML = rm.slice(0, 5).map((f) => filaLista(f, D.totM[i], -1, i)).join('') || '<li class="vacia">—</li>';
  $('#top-x-t').textContent = `Raíces · lo que sale en ${a}`;
  $('#top-m-t').textContent = `Tuberías · lo que llega en ${a}`;
  moverCursor();
  if (encima) pintarTip();
}
// pasar por una fila de la lista señala su vena
for (const sel of ['#top-x', '#top-m']) {
  $(sel).addEventListener('pointerover', (ev) => {
    const li = ev.target.closest('li[data-id]');
    if (!li) return;
    const j = E.D.venas.findIndex((v) => v.id === li.dataset.id && !v.resto);
    venas.señalar(j >= 0 ? j : null);
  });
  $(sel).addEventListener('pointerleave', () => venas.señalar(null));
}

// ───────── ventana emergente ─────────
function lineaFlujo(nom, s, a) {
  const v = valor(s, a);
  if (v == null) return `${nom}: <span class="gris">sin cifra en la base</span>`;
  const e = estado(s, a);
  return `${nom}: <span class="n">${cant(v)}</span> <span class="gris">${ESTADO[e]?.t || ''}</span>`;
}
function pintarTip() {
  if (!encima || !evUlt || !E.D) { tip(null); return; }
  const D = E.D, a = anioActual(), i = a - D.a0;
  if (encima.tipo === 'tronco') {
    const mx = D.mundoX ? valor(D.mundoX, a) : null;
    tip(`<b>El tronco y el corazón</b> <span class="gris">· ${a}</span><br><span class="gris">Forma simbólica del mercado mundial; su grosor es la suma de las venas.</span><br>
      Sale de ${num(D.nR[i])} exportadores netos: <span class="n">${cant(D.totR[i])}</span><br>
      Llega a ${num(D.nM[i])} importadores netos: <span class="n">${cant(D.totM[i])}</span>
      ${mx != null ? `<br>Exportaciones mundiales brutas: <span class="n">${cant(mx)}</span>` : ''}
      <br><span class="gris">${D.r === 'irp' ? 'Pulsa para abrir las series' : 'Pulsa para abrir el estudio del producto'}</span>`, evUlt);
    return;
  }
  const v = D.venas[encima.i];
  if (!v) { tip(null); return; }
  const sg = v.lado === 'raiz' ? 1 : -1, tot = sg > 0 ? D.totR[i] : D.totM[i];
  const qué = sg > 0 ? 'Exportación neta' : 'Importación neta', deTot = sg > 0 ? 'de lo que sale' : 'de lo que llega';
  if (v.resto) {
    const fs = v.miembros.map((t) => ({ t, x: sg * t.net[i] })).filter((f) => f.x > 0).sort((p, q) => q.x - p.x);
    const s = fs.reduce((p, f) => p + f.x, 0);
    tip(`<b>Resto de ${esc(REGION_ES[v.reg] || REG_CORTO[v.reg])}</b> <span class="gris">· ${a}</span><br>
      ${fs.length} territorio${fs.length === 1 ? '' : 's'} pequeño${fs.length === 1 ? '' : 's'} sumados: <span class="n">${cant(s)}</span> · ${pct(s / tot, 1)} ${deTot}<br>
      ${fs.slice(0, 4).map((f) => `<span class="gris">${esc(nombreT(f.t.id))}</span> ${cant(f.x)}`).join('<br>')}`, evUlt);
    return;
  }
  const t = v.miembros[0], x = sg * t.net[i];
  let cuerpo;
  if (D.r === 'irp') {
    const c = D.irp.paises[t.id], k = a - D.a0;
    cuerpo = `${IRP_FAM.map(([f, n]) => {
      const xx = c?.[f]?.exportaciones?.[k], mm = c?.[f]?.importaciones?.[k];
      return xx == null && mm == null ? '' : `<span class="gris">${n}:</span> ${cant((xx || 0) - (mm || 0))}`;
    }).filter(Boolean).join(' · ')}<br>`;
  } else cuerpo = `${lineaFlujo('Exportaciones', t.s.x, a)}<br>${lineaFlujo('Importaciones', t.s.m, a)}<br>`;
  const aviso = !(x > 0) ? `<span class="gris">En ${a} no es ${sg > 0 ? 'exportador' : 'importador'} neto.</span><br>`
    : t.una[i] ? `<span class="gris">La base solo trae una de las dos cifras: la vena lleva la bruta (a trazos).</span><br>` : '';
  tip(`<b>${esc(nombreT(t.id))}</b> <span class="gris">· ${a} · ${esc(REGION_ES[v.reg] || REG_CORTO[v.reg])}</span><br>${cuerpo}
    ${x > 0 ? `${qué}: <span class="n">${cant(x)}</span> · ${pct(x / tot, 1)} ${deTot}${t.est[i] ? ' <span class="gris">(estimada por la base)</span>' : ''}<br>` : ''}${aviso}
    <span class="gris">Pulsa para abrir su ficha</span>`, evUlt);
}

// ───────── rótulos sobre la escena ─────────
const rotEl = document.getElementById('rotulos');
const estrecha = matchMedia('(max-width: 760px)');
const ocupan = ['.lema', '.sublema', '.recurso', '#anio', '.cifras', '#rec-nota', '.hud-izq .sombra', '#lectura', '.hud-abajo'].map((s) => document.querySelector(s));
venas.alCuadro(() => {
  const D = E.D;
  if (!D) return;
  const i = anioActual() - D.a0;
  const html = [], cajas = [];
  const libre = (x, y, w, h) => {
    for (const c of cajas) if (x < c.x + c.w && x + w > c.x && y < c.y + c.h && y + h > c.y) return false;
    cajas.push({ x, y, w, h });
    return true;
  };
  const W = rotEl.clientWidth, H = rotEl.clientHeight;
  // lo que tapan los paneles no se rotula
  const r0 = rotEl.getBoundingClientRect();
  for (const el of ocupan) {
    if (!el.offsetParent) continue;
    const r = el.getBoundingClientRect();
    if (r.width && r.height) cajas.push({ x: r.left - r0.left - 6, y: r.top - r0.top - 6, w: r.width + 12, h: r.height + 12 });
  }
  // regiones, sobre el anillo del suelo
  for (let s = 0; s < D.nSect; s++) {
    const reg = s < 8 ? ORDEN_REG[s] : 'otras';
    if (reg === 'otras' || !D.venas.some((v) => v.reg === reg)) continue;
    const c = venas.centroSector(s, 7.4);
    // solo la mitad del anillo que queda delante (la de detrás cae tras el tronco)
    const cam = venas.camara.position;
    if (Math.hypot(cam.x - c.x, cam.z - c.z) > Math.hypot(cam.x, cam.z)) continue;
    const p = venas.aPantalla(c.x, 0.02, c.z);
    if (!p.delante || p.x < 0 || p.x > W) continue;
    const nom = REG_CORTO[reg];
    const w = nom.length * 6.4 + 8;
    if (!libre(p.x - w / 2, p.y - 8, w, 16)) continue;
    html.push(`<div class="reg" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px">${esc(nom)}</div>`);
  }
  // los mayores de cada lado, en la punta de su vena
  const n = estrecha.matches ? 3 : 6;
  for (const lado of ['raiz', 'rama']) {
    const cand = D.venas.map((v, j) => ({ v, j, x: venas.valor(j) })).filter((c) => c.v.lado === lado && !c.v.resto && c.x > 0)
      .sort((p, q) => q.x - p.x).slice(0, n);
    for (const { v, j, x } of cand) {
      const pt = venas.punta(j);
      if (!pt) continue;
      const p = venas.aPantalla(pt.x, pt.y, pt.z);
      if (!p.delante) continue;
      const nom = nombreT(v.id).replace(/\s*\(.*\)\s*$/, ''), val = cant(x);   // sin el paréntesis aclaratorio
      const w = Math.max(nom.length * 7, val.length * 6.6) + 10, h = 30;
      const y = lado === 'raiz' ? p.y + 8 : p.y - h - 8;
      if (p.x - w / 2 < 4 || p.x + w / 2 > W - 4 || y < 60 || y + h > H - 4) continue;
      if (!libre(p.x - w / 2, y, w, h)) continue;
      html.push(`<div class="rot ${lado}" style="left:${p.x.toFixed(0)}px;top:${y.toFixed(0)}px">${esc(nom)}<small>${val}</small></div>`);
    }
  }
  rotEl.innerHTML = html.join('');
});

// ───────── línea de tiempo: lo que sale cada año ─────────
const svg = d3.select('#linea');
let x;
function pintarLinea() {
  const D = E.D;
  const W = svg.node().clientWidth || 600, Hh = 56;
  svg.attr('viewBox', `0 0 ${W} ${Hh}`).selectAll('*').remove();
  x = d3.scaleLinear([D.a0, D.a1 + 1], [0, W]);
  const y = d3.scaleLinear([0, d3.max([...D.totR, ...D.totM]) || 1], [40, 3]);
  const anios = d3.range(D.nA);
  svg.append('path').attr('d', d3.area().x((i) => x(D.a0 + i + 0.5)).y0(40).y1((i) => y(D.totR[i]))(anios))
    .attr('fill', COLOR_RAIZ).attr('opacity', 0.55);
  svg.append('path').attr('d', d3.line().x((i) => x(D.a0 + i + 0.5)).y((i) => y(D.totR[i]))(anios))
    .attr('fill', 'none').attr('stroke', TEMA.raizT).attr('stroke-width', 0.8);
  svg.append('path').attr('d', d3.line().x((i) => x(D.a0 + i + 0.5)).y((i) => y(D.totM[i]))(anios))
    .attr('fill', 'none').attr('stroke', TEMA.rama).attr('stroke-width', 1.6);
  svg.append('line').attr('x1', 0).attr('x2', W).attr('y1', 40.5).attr('y2', 40.5).attr('class', 'eje-l');
  // el primer y el último año, siempre; en medio, los redondos que no choquen con ellos
  const pxAnio = W / (D.nA + 1);
  const paso = [5, 10, 25, 50].find((p) => p * pxAnio >= 80) || 50;
  const marcas = [D.a0];
  for (let d = Math.ceil((D.a0 + 1) / paso) * paso; d < D.a1; d += paso) {
    if (x(d) - x(D.a0) > 58 && x(D.a1 + 1) - x(d) > 58) marcas.push(d);
  }
  marcas.push(D.a1);
  for (const d of marcas) {
    const ext = d === D.a0 || d === D.a1, xx = d === D.a1 ? x(d + 1) : x(d);
    svg.append('line').attr('x1', xx).attr('x2', xx).attr('y1', 40).attr('y2', ext ? 46 : 44).attr('class', 'eje-l');
    svg.append('text').attr('x', xx).attr('y', 56).attr('class', ext ? 'extremo' : null)
      .attr('text-anchor', d === D.a0 ? 'start' : d === D.a1 ? 'end' : 'middle').text(d);
  }
  svg.append('line').attr('id', 'cursor').attr('y1', 0).attr('y2', 44).attr('stroke-width', 1.5);
  moverCursor();
}
function moverCursor() { if (x) svg.select('#cursor').attr('x1', x(E.t + 0.5)).attr('x2', x(E.t + 0.5)); }
let arrastre = false;
const anioEn = (ev) => {
  const r = svg.node().getBoundingClientRect();
  return Math.min(E.D.a1, Math.max(E.D.a0, Math.round(x.invert(((ev.clientX - r.left) / r.width) * x.range()[1]) - 0.5)));
};
svg.on('pointerdown', (ev) => { arrastre = true; pausar(true); E.t = anioEn(ev); svg.node().setPointerCapture(ev.pointerId); venas.tiempo(E.t); pintarAnio(); })
  .on('pointermove', (ev) => { if (arrastre) { E.t = anioEn(ev); venas.tiempo(E.t); pintarAnio(); moverCursor(); } })
  .on('pointerup', () => { arrastre = false; });

// ───────── recursos, escala y reproducción ─────────
$('#recursos').innerHTML = RECURSOS.map((g) => `<div class="grupo"><span class="g">${esc(g.g)}</span>${g.items.map((it) =>
  `<button class="btn" data-r="${esc(it.r)}" title="${esc(it.d)}">${esc(it.n)}</button>`).join('')}</div>`).join('');
$('#recursos').addEventListener('click', async (ev) => {
  const b = ev.target.closest('button[data-r]');
  if (!b || b.dataset.r === E.r) return;
  ponerParam('r', b.dataset.r === DEF ? null : b.dataset.r);
  ponerParam('anio', null);
  await cargar(b.dataset.r);
  pausar(false);
});
document.querySelectorAll('#escala button').forEach((b) => b.classList.toggle('activo', b.dataset.e === E.escala));
// selector de estética (para elegir entre las tres; recarga la página con ?estilo=)
document.querySelectorAll('#estilo button').forEach((b) => b.classList.toggle('activo', b.dataset.s === ESTILO));
$('#estilo').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-s]');
  if (!b || b.dataset.s === ESTILO) return;
  ponerParam('estilo', b.dataset.s);
  location.reload();
});
$('#escala').addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-e]');
  if (!b) return;
  E.escala = b.dataset.e;
  ponerParam('escala', E.escala === 'anual' ? 'anual' : null);
  document.querySelectorAll('#escala button').forEach((q) => q.classList.toggle('activo', q === b));
  venas.escala(E.escala);
});
function pausar(si) {
  E.jugando = !si;
  const fin = E.D && E.t >= E.D.a1;
  $('#play').textContent = E.jugando ? '❚❚' : fin ? '↺' : '▶';
  $('#play').setAttribute('aria-label', E.jugando ? 'Pausa' : fin ? 'Volver a empezar' : 'Reproducir');
}
$('#play').addEventListener('click', () => {
  if (!E.jugando && E.t >= E.D.a1) E.t = E.D.a0;
  pausar(E.jugando);
});
async function cargar(r) {
  E.r = r;
  document.body.classList.add('cargando');
  const D = await preparar(r);
  if (E.r !== r) return;
  E.D = D; E.t = D.a0; E.anioPint = null;
  venas.montar({ venas: D.venas, sectores: D.nSect, a0: D.a0, nA: D.nA, val: D.val, est: D.est, una: D.una });
  venas.escala(E.escala);
  venas.tiempo(E.t);
  pintarRecurso(); pintarAnio();
  document.body.classList.remove('cargando');
}
let ult = performance.now();
function bucle(ahora) {
  const dt = Math.min(0.1, (ahora - ult) / 1000); ult = ahora;
  const D = E.D;
  if (D && E.jugando && !arrastre) {
    const vel = Math.max(4, Math.min(8.5, D.nA / 19));   // años por segundo
    E.t = Math.min(D.a1, E.t + dt * vel);
    venas.tiempo(E.t);
    moverCursor();
    if (Math.floor(E.t) !== E.anioPint) pintarAnio();
    if (E.t >= D.a1) pausar(true);   // se para en el último año con cobertura suficiente
  }
  requestAnimationFrame(bucle);
}

const rIni = param('r');
await cargar(REC.has(rIni) ? rIni : DEF);
if (param('anio')) { E.t = Math.min(E.D.a1, Math.max(E.D.a0, +param('anio'))); venas.tiempo(E.t); pausar(true); pintarAnio(); }
requestAnimationFrame(bucle);
window.addEventListener('resize', () => pintarLinea());
// en escritorio el centro de la escena queda entre los dos paneles y por encima de la barra de abajo
const ajustar = () => venas.desplazar(0, estrecha.matches ? -0.07 : -0.035);
estrecha.addEventListener('change', ajustar);
ajustar();

const nHist = I.territorios.filter((t) => t.tipo !== 'pais').length;
$('#cifras-dentro').textContent = `${num(I.productos.length)} series (productos, grupos y categorías) de tres bases históricas,
  ${num(I.territorios.length - nHist)} países y ${num(nHist)} entidades históricas, de 1850 a hoy, con la procedencia de cada cifra.`;
window.__veta.portada = { venas, E };   // para las pruebas
window.__veta.listo = true;

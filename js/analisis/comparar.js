// VETA · Análisis «Comparar países» (analisis.html?a=comparar).
// Juan, 6-dic-2026: sacar la comparación de Series y llevarla a Análisis «en modo como teníamos Gapminder».
// Una burbuja por país de hoy en el año elegido: a lo ancho un indicador, a lo alto otro; el área es la población (la base
// de población de VETA, data/paises/<id>/resumen.json) y el color, la región del Banco Mundial (comun.js > REGIONES).
// Indicadores: PIB por habitante (data/pib.json), IDH e IDH aumentado (data/idh.json); por habitante, la extracción, el
// consumo aparente, la exportación o la importación de las dos familias con una sola base física (biomasa agraria en t,
// fósiles en PJ) o de un producto de las bases (un mineral es siempre un producto y una etapa: los minerales no se suman
// entre materiales, y por eso aquí no entran las categorías que suman varios minerales); y, aparte y rotuladas como otra
// base, las cuentas de flujos de materiales del IRP (extracción doméstica y DMC, 1970-2019). Un eje es de una base o de la
// otra: nunca se mezclan en el mismo eje.
// Lo único que se calcula aquí: cifra ÷ población del mismo año y, en el IRP, «todos los materiales» = suma de sus cuatro
// familias del mismo año (solo si las cuatro tienen cifra). No se estima, rellena, interpola ni suaviza; entre un año y el
// siguiente las burbujas saltan (no se dibujan posiciones intermedias). Un país sin una de las dos cifras un año no tiene
// burbuja ese año. Las entidades históricas (URSS…) no tienen población en las bases: sin cifra por habitante ni burbuja, y
// nunca se reparten entre países de hoy. El recorrido acaba en el último año con cobertura suficiente (≥ 60 % de los
// países con burbuja en los diez años anteriores), como pide docs/DATOS.md > a1_bueno.
// Colores de región: los ocho de la paleta validada de la skill dataviz (no son los de CHE). Con ocho tonos no hay
// ningún orden que separe todos los pares para todo daltonismo: la región va siempre en el tooltip y se puede resaltar una.
import {
  valor, estado, ESTADO, REGIONES, REGION_ES, pib as cargarPib, mfaIrp, producto, resumenPais, cargar, num, cantidad, tip, esc,
} from '../comun.js';

export const meta = {
  id: 'comparar', titulo: 'Comparar países', grupo: 'Comparar',
  resumen: 'burbujas en el tiempo, como Gapminder: dos indicadores y la población',
};

// ───────── constantes ─────────
const COL_REG = {
  'East Asia & Pacific': '#ec4647', 'South Asia': '#00b894', 'Sub-Saharan Africa': '#257de0', 'Middle East & North Africa': '#f2a600',
  'Europe & Central Asia': '#6a4ce2', 'Western Europe': '#f47230', 'Latin America & Caribbean': '#008a17', 'North America': '#ee7fac',
};
const SIN_REG = '#9a948a';
const APAGADO = '#d9d5cc';
const TINTA = '#111111';
const IRP_FAMS = ['biomasa', 'metales', 'minerales', 'fosiles'];
const IRP_CAT = { total: 'todos los materiales', biomasa: 'biomasa', metales: 'minerales metálicos', minerales: 'minerales no metálicos', fosiles: 'combustibles fósiles' };
const ORDEN_FL = ['produccion', 'consumo', 'exportaciones', 'importaciones'];
const PRE = {
  G7: ['USA', 'JPN', 'DEU', 'GBR', 'FRA', 'ITA', 'CAN'], BRICS: ['BRA', 'RUS', 'IND', 'CHN', 'ZAF'],
  'América Latina': ['MEX', 'BRA', 'ARG', 'CHL', 'PER', 'BOL'], 'Europa del sur': ['ESP', 'PRT', 'ITA', 'GRC'],
};
// vistas rápidas: pares de indicadores que cuentan algo
const RAPIDAS = [
  ['Riqueza y biomasa', { x: 'pibpc', y: 'fam:biomasa', fy: 'produccion' }],
  ['Riqueza y fósiles', { x: 'pibpc', y: 'fam:fosiles', fy: 'consumo' }],
  ['Energía y bienestar', { x: 'fam:fosiles', fx: 'consumo', y: 'idha' }],
  ['Exportar biomasa', { x: 'pibpc', y: 'fam:biomasa', fy: 'exportaciones' }],
  ['Cobre', { x: 'pibpc', y: 'min:copper__mine_content', fy: 'produccion' }],
  ['Materiales (IRP)', { x: 'pibpc', y: 'irp:total', fy: 'consumo' }],
];
const DEF = { x: 'pibpc', fx: 'produccion', y: 'fam:biomasa', fy: 'produccion', p: ['USA', 'ARG', 'ESP', 'CHN', 'IND'] };
const PROD_DEF = 'agg:fao:cereales';
const MAX_P = 10;
const PASO_MS = 220;
// escalas de las cifras por habitante: la primera que deja el máximo del eje en 1 o más
const ESC_HAB = {
  t: [[1, 't por habitante', 't/hab.'], [1e3, 'kg por habitante', 'kg/hab.'], [1e6, 'g por habitante', 'g/hab.'], [1e9, 'mg por habitante', 'mg/hab.']],
  PJ: [[1e6, 'GJ por habitante', 'GJ/hab.'], [1e9, 'MJ por habitante', 'MJ/hab.'], [1e12, 'kJ por habitante', 'kJ/hab.']],
  quilates: [[1, 'quilates por habitante', 'quil./hab.'], [1e3, 'quilates por mil habitantes', 'quil./mil hab.'], [1e6, 'quilates por millón de habitantes', 'quil./millón hab.']],
};

const sinT = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const minus = (s) => String(s).replace(/^-/, '−');
// decimales para que una cifra pequeña no salga «0» (dos cifras significativas por debajo de 1)
const decS = (v) => { const a = Math.abs(v); return !a ? 0 : a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : Math.min(9, Math.ceil(-Math.log10(a)) + 1); };
const fmtN = (v) => (v == null || !isFinite(v) ? '—' : minus(num(v, decS(v))));
function fmtPob(p) {
  if (p >= 1e9) return `${num(p / 1e9, 2)} mil millones de hab.`;
  if (p >= 1e6) return `${num(p / 1e6, p < 1e7 ? 2 : 1)} millones de hab.`;
  return `${num(p, 0)} hab.`;
}
let _cv;
function anchoTxt(t, fs, peso = 500, fam = "'IBM Plex Sans', 'Segoe UI', sans-serif") {
  if (!_cv) _cv = document.createElement('canvas').getContext('2d');
  _cv.font = `${peso} ${fs}px ${fam}`;
  return _cv.measureText(String(t)).width;
}
const MONO = "'IBM Plex Mono', Consolas, monospace";
const fsEje = () => Math.min(15, Math.max(11, innerWidth * 0.0035 + 6));
function recorta(t, fs, w, peso = 500) {
  if (anchoTxt(t, fs, peso) <= w) return t;
  let s = t;
  while (s.length > 4 && anchoTxt(`${s}…`, fs, peso) > w) s = s.slice(0, -1);
  return `${s.trimEnd()}…`;
}

function ponerCss() {
  if (document.querySelector('link[data-cp-css]')) return Promise.resolve();
  return new Promise((ok) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'css/analisis_comparar.css'; l.dataset.cpCss = '1';
    l.onload = ok; l.onerror = ok;
    document.head.appendChild(l);
    setTimeout(ok, 3000);
  });
}

// marcas de un eje logarítmico: potencias de 10 y, si caben, 2 y 5 (o 3), sin que se pisen los rótulos
function marcasLog(sc, hueco) {
  const [a, b] = sc.domain();
  const k0 = Math.floor(Math.log10(a)), k1 = Math.ceil(Math.log10(b));
  const conj = (ms) => {
    const out = [];
    for (let k = k0; k <= k1; k++) for (const m of ms) { const v = +(m * 10 ** k).toPrecision(6); if (v >= a && v <= b) out.push(v); }
    return out;
  };
  const cabe = (vs) => vs.every((v, i) => i === 0 || Math.abs(sc(v) - sc(vs[i - 1])) >= hueco(v, vs[i - 1]));
  let mejor = null;
  for (const ms of [[1], [1, 3], [1, 2, 5]]) {
    const vs = conj(ms);
    if (vs.length >= 2 && cabe(vs)) mejor = vs;
    else if (mejor) break;
  }
  if (mejor) return mejor;
  let vs = conj([1]);
  if (vs.length >= 2) { while (vs.length > 2 && !cabe(vs)) vs = vs.filter((_, i) => i % 2 === 0); return vs; }
  return d3.scaleLinear().domain([a, b]).ticks(3).filter((v) => v > 0);
}
function marcasLin(sc, hueco, n) {
  let vs = sc.ticks(n);
  while (vs.length > 2 && !vs.every((v, i) => i === 0 || Math.abs(sc(v) - sc(vs[i - 1])) >= hueco(v, vs[i - 1]))) vs = vs.filter((_, i) => i % 2 === 0);
  return vs;
}
function fmtMarca(v, log, paso) {
  if (v === 0) return '0';
  if (log) return minus(num(v, v >= 1 ? 0 : Math.ceil(-Math.log10(Math.abs(v)) - 1e-9)));
  return minus(num(v, Math.max(0, d3.precisionFixed(paso || 1))));
}

export async function montar(ctx) {
  const pCss = ponerCss();
  const { I } = ctx;
  let vivo = true, TOK = 0, reloj = 0, raf = 0, tamDib = '', tGuardar = 0;
  let X = null, Y = null, R = null, OFF = 0, S = null;
  let porPais = new Map(), conAlguna = new Set();
  const POB = new Map();
  const nombre = (id) => I.terr.get(id)?.nombre || id;
  const colReg = (t) => COL_REG[t?.region_m] || SIN_REG;

  ctx.titulo.innerHTML = '<p class="antetitulo">Análisis · Comparar países</p><h1 class="cp-h1"><span>Comparar países</span>'
    + '<button type="button" class="ayuda-btn" data-info="1" aria-label="Cómo se lee esta gráfica">?</button></h1>';
  ctx.grafica.innerHTML = '<div class="an-graf cp-graf"><div class="g-plot"><div class="vacio-an"><b>Cargando…</b>la población de cada país y las series</div></div>'
    + '<div class="g-abajo"></div><div class="an-mandos cp-mandos"></div></div>';
  const dlg = document.createElement('dialog');
  dlg.className = 'an-ventana';
  dlg.innerHTML = '<div class="an-ventana-cab"><h2></h2><button type="button" class="an-ventana-x" aria-label="cerrar">×</button></div><div class="an-ventana-cuerpo"></div>';
  dlg.querySelector('.an-ventana-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
  ctx.pie.innerHTML = '<p class="cp-pie"></p>';
  ctx.pie.appendChild(dlg);
  ctx.titulo.querySelector('[data-info]').addEventListener('click', abrirAyuda);

  // ───────── datos fijos: PIB y población de cada país de hoy ─────────
  const PAISES0 = I.territorios.filter((t) => t.tipo === 'pais');
  const [PIB] = await Promise.all([cargarPib(), pCss, Promise.all(PAISES0.map(async (t) => {
    try { const r = await resumenPais(t.id); if (r?.poblacion) POB.set(t.id, r.poblacion); } catch { /* sin resumen: sin población */ }
  }))]);
  if (!vivo) return {};
  const PAISES = PAISES0.filter((t) => POB.has(t.id));
  const PAIS = new Map(PAISES.map((t) => [t.id, t]));
  const LISTA_PROD = I.productos.filter((p) => !p.id.startsWith('agg:mf:') && !p.id.startsWith('fam:') && p.flujos?.length)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

  // ───────── estado (en la URL, claves propias) ─────────
  const q = ctx.param;
  const okInd = (id) => ['pibpc', 'idh', 'idha'].includes(id) || /^irp:(total|biomasa|metales|minerales|fosiles)$/.test(id || '')
    || (I.prod.has(id) && !id.startsWith('agg:mf:'));
  const okFl = (f) => ORDEN_FL.includes(f);
  const lg = (v) => (v === 'log' ? true : v === 'lin' ? false : null);
  const E = {
    x: okInd(q('x')) ? q('x') : DEF.x, fx: okFl(q('fx')) ? q('fx') : DEF.fx, lx: lg(q('lx')),
    y: okInd(q('y')) ? q('y') : DEF.y, fy: okFl(q('fy')) ? q('fy') : DEF.fy, ly: lg(q('ly')),
    an: +q('an') || 0,
    p: (q('p') ?? DEF.p.join(',')).split(',').filter((id) => PAIS.has(id)).slice(0, MAX_P),
    est: q('est') !== '0', reg: REGIONES.includes(q('reg')) ? q('reg') : '',
  };
  const LOG = (k) => (k === 'x' ? (E.lx ?? X.logDef) : (E.ly ?? Y.logDef));
  function guardar() {
    const P = {
      x: E.x, fx: X?.flujos ? E.fx : null, lx: E.lx == null ? null : E.lx ? 'log' : 'lin',
      y: E.y, fy: Y?.flujos ? E.fy : null, ly: E.ly == null ? null : E.ly ? 'log' : 'lin',
      an: R ? E.an : null, p: E.p.join(','), est: E.est ? null : '0', reg: E.reg || null,
    };
    for (const [k, v] of Object.entries(P)) ctx.ponerParam(k, v);
  }
  const guardarLuego = () => { clearTimeout(tGuardar); tGuardar = setTimeout(guardar, 300); };

  // ───────── indicadores ─────────
  function rangoDe(serie) {
    let a0 = Infinity, a1 = -Infinity;
    for (const t of PAISES) {
      const s = serie(t.id);
      if (!s) continue;
      for (let i = 0; i < s.v.length; i++) if (s.v[i] != null) { a0 = Math.min(a0, s.a0 + i); break; }
      for (let i = s.v.length - 1; i >= 0; i--) if (s.v[i] != null) { a1 = Math.max(a1, s.a0 + i); break; }
    }
    return [a0, a1];
  }
  const flNom = (p, f) => (f === 'produccion' ? (p && p.extraccion === false ? 'producción' : 'extracción')
    : f === 'consumo' ? 'consumo aparente' : f === 'exportaciones' ? 'exportación' : 'importación');
  async function prepararInd(id, fl) {
    if (id === 'pibpc') {
      const serie = (t) => PIB.paises[t]?.pib_pc || null;
      return {
        tipo: 'pib', id, pc: false, logDef: true, nom: 'PIB por habitante', corto: 'PIB por hab.', rango: rangoDe(serie), serie,
        fuente: 'base del PIB (dólares internacionales de 2011, PPA; la misma que CHE)', fuenteCorta: 'base del PIB',
        esEst: (e) => e === 'e', estTxt: (e) => (e === 'e' ? 'estimado por la base del PIB' : 'de fuente'),
      };
    }
    if (id === 'idh' || id === 'idha') {
      const D = await cargar('data/idh.json');
      const k = id === 'idh' ? 'idh' : 'idh_aumentado';
      const serie = (t) => D.paises?.[t]?.[k] || null;
      return {
        tipo: 'idh', id, pc: false, logDef: false, rango: rangoDe(serie), serie,
        nom: id === 'idh' ? 'Índice de desarrollo humano (IDH)' : 'IDH aumentado (histórico)', corto: id === 'idh' ? 'IDH' : 'IDH aumentado',
        fuente: id === 'idh' ? 'IDH de la base curada' : 'IDH aumentado histórico (fórmula de Prados de la Escosura)',
        fuenteCorta: id === 'idh' ? 'base del IDH' : 'IDH aumentado',
        esEst: (e) => e === 'e', estTxt: (e) => (e === 'e' ? 'estimado por la base del IDH' : 'de fuente'),
      };
    }
    if (id.startsWith('irp:')) {
      const D = await mfaIrp();
      const cat = id.slice(4), f = fl === 'consumo' ? 'consumo' : 'extraccion', a0 = D.anios[0];
      const memo = new Map();
      const serie = (t) => {
        if (memo.has(t)) return memo.get(t);
        const P = D.paises[t];
        let s = null;
        if (P && cat === 'total') {
          const ss = IRP_FAMS.map((c) => P[c]?.[f]);
          if (ss.every(Boolean)) s = { a0, v: ss[0].map((_, i) => (ss.some((x) => x[i] == null) ? null : ss.reduce((acc, x) => acc + x[i], 0))) };
        } else if (P?.[cat]?.[f]) s = { a0, v: P[cat][f] };
        memo.set(t, s);
        return s;
      };
      const flN = f === 'consumo' ? 'consumo doméstico (DMC)' : 'extracción doméstica';
      return {
        tipo: 'irp', id, fl: f === 'consumo' ? 'consumo' : 'produccion', flujos: ['produccion', 'consumo'], pc: true, logDef: true, unidad: 't',
        nom: `IRP (ONU) · ${IRP_CAT[cat]}: ${flN}`, corto: `IRP · ${IRP_CAT[cat]}, ${f === 'consumo' ? 'DMC' : 'extracción'}`,
        rango: [D.anios[0], D.anios[D.anios.length - 1]], serie,
        fuente: 'cuentas de flujos de materiales del IRP de la ONU (edición 2021, toneladas), otra base', fuenteCorta: 'cuentas del IRP (ONU)',
        esEst: () => false, estTxt: () => 'cifra del IRP, que no da estado por cifra',
      };
    }
    const p = I.prod.get(id), F = await producto(id);
    const flujos = ORDEN_FL.filter((k) => F.flujos?.[k] && Object.keys(F.flujos[k]).length);
    const f = flujos.includes(fl) ? fl : flujos[0];
    const mat = id === 'fam:biomasa' ? 'Biomasa agraria' : id === 'fam:fosiles' ? 'Combustibles fósiles' : p.nombre;
    const detalle = p.base === 'minerales' && p.detalle ? ` (${p.detalle.replace(/\s*\((no )?procesado\)\s*$/, '')})` : '';
    return {
      tipo: 'veta', id, p, F, fl: f, flujos, pc: true, logDef: true, unidad: p.unidad, mat,
      nom: `${mat}${detalle}: ${flNom(p, f)}`, nomCorto: `${mat}: ${flNom(p, f)}`, corto: `${mat}, ${flNom(p, f)}`,
      rango: [Math.max(1850, p.a0 || 1850), F.a1_bueno?.[f] ?? p.a1_bueno?.[f] ?? p.a1], serie: (t) => F.flujos[f]?.[t] || null,
      fuente: `${{ agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[p.base] || 'base'} (${p.unidad === 'PJ' ? 'petajulios' : p.unidad === 't' ? 'toneladas' : p.unidad})`,
      fuenteCorta: { agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[p.base] || 'base',
      esEst: (e) => e === 'e' || e === 'z', estTxt: (e) => ESTADO[e]?.t || 'sin estado',
    };
  }
  // cifra de un país en un año: la de la base o, por habitante, ÷ la población del mismo año (sin población, sin cifra)
  function cifra(ind, t, a) {
    const s = ind.serie(t), v = valor(s, a);
    if (v == null) return null;
    const e = s.e ? estado(s, a) : '';
    if (!ind.pc) return { v, e, est: ind.esEst(e) };
    const p = valor(POB.get(t), a);
    if (!(p > 0)) return null;
    return { v: v / p, bruto: v, e, est: ind.esEst(e) };
  }

  // burbujas de todos los años (una fila por país); los ejes se fijan con todo el recorrido y no se mueven al pasar los años
  function construir() {
    porPais = new Map(); conAlguna = new Set(); R = null;
    const lo = Math.max(X.rango[0], Y.rango[0], 1850), hi = Math.min(X.rango[1], Y.rango[1]);
    if (!(hi >= lo)) return;
    OFF = lo;
    const n = hi - lo + 1, cnt = new Array(n).fill(0);
    for (const t of PAISES) {
      const fila = new Array(n).fill(null);
      let alguno = false;
      for (let i = 0; i < n; i++) {
        const a = lo + i, p = valor(POB.get(t.id), a);
        if (!(p > 0)) continue;
        const cx = cifra(X, t.id, a);
        if (!cx) continue;
        const cy = cifra(Y, t.id, a);
        if (!cy) continue;
        fila[i] = { id: t.id, t, a, x: cx.v, y: cy.v, cx, cy, pob: p, est: cx.est || cy.est };
        cnt[i]++; alguno = true;
      }
      if (alguno) porPais.set(t.id, fila);
    }
    const i0 = cnt.findIndex((c) => c > 0);
    if (i0 < 0) return;
    let i1 = n - 1;
    while (i1 > i0) {
      const antes = d3.max(cnt.slice(Math.max(i0, i1 - 10), i1)) || 0;
      if (cnt[i1] >= 0.6 * antes) break;
      i1--;
    }
    R = [lo + i0, lo + i1];
    for (const [id, fila] of porPais) if (fila.slice(i0, i1 + 1).some(Boolean)) conAlguna.add(id);
  }
  const dibujable = (d) => d && (!LOG('x') || d.x > 0) && (!LOG('y') || d.y > 0);
  // año de partida: el último en que la mayoría de las burbujas no lleva ninguna cifra estimada (la base del PIB, por
  // ejemplo, da enteros como estimados sus dos últimos años); si no hay ninguno, el último del recorrido
  function anioPartida() {
    for (let a = R[1]; a >= R[0]; a--) {
      let n = 0, ne = 0;
      for (const fila of porPais.values()) { const d = fila[a - OFF]; if (d) { n++; if (d.est) ne++; } }
      if (n && ne < n / 2) return a;
      if (R[1] - a >= 5) break;
    }
    return R[1];
  }

  // ───────── formato ─────────
  function unidadEje(ind, max) {
    if (ind.tipo === 'pib') return { k: 1, u: 'dólares de 2011 (PPA)', uc: '$', fmt: (v) => `${num(v, 0)} $` };
    if (ind.tipo === 'idh') return { k: 1, u: 'índice de 0 a 1', uc: '0-1', fmt: (v) => num(v, 3) };
    const L = ESC_HAB[ind.unidad] || ESC_HAB.t;
    const e = L.find(([k]) => max * k >= 1) || L[L.length - 1];
    return { k: e[0], u: e[1], uc: e[2], fmt: (v) => `${fmtN(v * e[0])} ${e[2]}` };
  }
  function lineaTip(ind, c, u) {
    let h = `${esc(ind.corto)}: <span class="n">${u.fmt(c.v)}</span>`;
    if (ind.pc) h += ` <span class="gris">(${cantidad(c.bruto, ind.unidad)} en total)</span>`;
    return `${h}<br><span class="gris">&nbsp;&nbsp;${esc(ind.estTxt(c.e))}${c.est && E.est ? ' · señalado' : ''}</span>`;
  }
  function tipDe(d, tray) {
    const sigue = E.p.includes(d.id);
    return `<b>${esc(d.t.nombre)}</b> · ${d.a}<br>${lineaTip(X, d.cx, S.ux)}<br>${lineaTip(Y, d.cy, S.uy)}`
      + `<br>Población: <span class="n">${fmtPob(d.pob)}</span><br><span class="gris">${esc(REGION_ES[d.t.region_m] || 'sin región')} · `
      + `${tray ? 'pulsa para ir a este año' : sigue ? 'pulsa para dejar de seguirlo' : 'pulsa para seguir su trayectoria'}</span>`;
  }

  // ───────── marco de la gráfica y barra de años ─────────
  function parar() {
    clearInterval(reloj); reloj = 0;
    const b = ctx.grafica.querySelector('.play');
    if (b) { b.textContent = '▶'; b.setAttribute('aria-label', 'reproducir'); }
  }
  function marco() {
    parar();
    const r = ctx.grafica.querySelector('.an-mandos');
    if (!R) { r.innerHTML = ''; return; }
    const [lo, hi] = R;
    r.innerHTML = '<button type="button" class="btn play" aria-label="reproducir">▶</button>'
      + '<button type="button" class="btn paso" data-d="-1" aria-label="año anterior">‹</button>'
      + `<span class="anio-grande">${E.an}</span>`
      + '<button type="button" class="btn paso" data-d="1" aria-label="año siguiente">›</button>'
      + `<span class="cp-tiempo"><span class="extremo">${lo}</span><input type="range" class="cp-rango" min="${lo}" max="${hi}" step="1" value="${E.an}" aria-label="año">`
      + `<span class="extremo">${hi}</span></span>`;
    const inp = r.querySelector('input');
    inp.addEventListener('input', () => { parar(); E.an = +inp.value; anio(); });
    inp.addEventListener('change', guardar);
    r.querySelectorAll('.paso').forEach((b) => b.addEventListener('click', () => {
      parar(); E.an = Math.min(R[1], Math.max(R[0], E.an + +b.dataset.d)); anio(); guardarLuego();
    }));
    r.querySelector('.play').addEventListener('click', () => {
      if (reloj) { parar(); guardar(); return; }
      if (E.an >= R[1]) E.an = R[0];
      const b = r.querySelector('.play');
      b.textContent = '❚❚'; b.setAttribute('aria-label', 'pausa');
      tip(null);
      anio();
      reloj = setInterval(() => {
        if (!vivo || !R || E.an >= R[1]) { parar(); guardar(); return; }
        E.an += 1; anio();
      }, PASO_MS);
    });
    pintarBarra();
  }
  function pintarBarra() {
    const r = ctx.grafica.querySelector('.an-mandos');
    const inp = r?.querySelector('input');
    if (!inp || !R) return;
    inp.value = E.an;
    inp.style.setProperty('--p', `${((E.an - R[0]) / Math.max(1, R[1] - R[0])) * 100}%`);
    r.querySelector('.anio-grande').textContent = E.an;
    r.querySelectorAll('.paso').forEach((b) => { b.disabled = +b.dataset.d < 0 ? E.an <= R[0] : E.an >= R[1]; });
  }
  function anio() {
    pintarBarra();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { tip(null); pintarAnio(); });
  }
  function vacio(plot, t, s) { plot.innerHTML = `<div class="vacio-an"><b>${t}</b>${s}</div>`; }

  // ───────── dibujo: ejes y capas (al cambiar indicadores, escala o tamaño) ─────────
  function dibujar() {
    if (!vivo || !X || !Y) return;
    const plot = ctx.grafica.querySelector('.g-plot');
    if (!plot) return;
    plot.innerHTML = '';
    S = null;
    pintarPie();
    if (!R) {
      vacio(plot, 'Sin años en común', `${esc(X.nom)} y ${esc(Y.nom)} no tienen ningún año con las dos cifras y la población de un mismo país.`);
      pintarLeyenda();
      tamDib = tamGrafica();
      return;
    }
    const vx = [], vy = [];
    let pmax = 0;
    for (const fila of porPais.values()) {
      for (let a = R[0]; a <= R[1]; a++) {
        const d = fila[a - OFF];
        if (dibujable(d)) { vx.push(d.x); vy.push(d.y); if (d.pob > pmax) pmax = d.pob; }
      }
    }
    if (!vx.length) {
      vacio(plot, 'Nada que dibujar en escala logarítmica', 'Todas las cifras son cero o negativas: pasa el eje a escala lineal.');
      pintarLeyenda();
      tamDib = tamGrafica();
      return;
    }
    const W = Math.max(60, plot.clientWidth), H = Math.max(60, plot.clientHeight);
    const fs = fsEje();
    const ux = unidadEje(X, d3.max(vx, Math.abs)), uy = unidadEje(Y, d3.max(vy, Math.abs));
    const lx = LOG('x'), ly = LOG('y');
    const dom = (vals, k, log, ind) => {
      if (ind.tipo === 'idh' && !log) return [0, 1];
      const lo = d3.min(vals) * k, hi = d3.max(vals) * k;
      if (log) return lo === hi ? [lo / 2, hi * 2] : [lo / 1.3, hi * 1.3];
      const pad = (Math.max(hi, 0) - Math.min(lo, 0)) * 0.05 || 1;
      return [lo < 0 ? lo - pad : 0, hi + pad];
    };
    const m = { t: Math.round(fs * 2.1), r: 12, b: Math.round(fs * 3.2), l: 40 };
    const y = (ly ? d3.scaleLog() : d3.scaleLinear()).domain(dom(vy, uy.k, ly, Y)).range([H - m.b, m.t]);
    const ty = ly ? marcasLog(y, () => fs * 1.5) : marcasLin(y, () => fs * 1.6, Math.max(2, Math.round((H - m.t - m.b) / (fs * 3.2))));
    const pasoY = ty.length > 1 ? Math.abs(ty[1] - ty[0]) : 1;
    m.l = Math.ceil(d3.max(ty, (v) => anchoTxt(fmtMarca(v, ly, pasoY), fs, 400, MONO)) || 20) + 12;
    const x = (lx ? d3.scaleLog() : d3.scaleLinear()).domain(dom(vx, ux.k, lx, X)).range([m.l, W - m.r]);
    const wx = (v, paso) => anchoTxt(fmtMarca(v, lx, paso), fs, 400, MONO);
    let tx = lx ? marcasLog(x, (a, b) => (wx(a) + wx(b)) / 2 + 10)
      : marcasLin(x, (a, b) => (wx(a, Math.abs(a - b)) + wx(b, Math.abs(a - b))) / 2 + 10, Math.max(2, Math.round((W - m.l - m.r) / 90)));
    const pasoX = tx.length > 1 ? Math.abs(tx[1] - tx[0]) : 1;
    tx = tx.filter((v) => x(v) - wx(v, pasoX) / 2 >= 0 && x(v) + wx(v, pasoX) / 2 <= W);

    const svg = d3.select(plot).append('svg').attr('width', W).attr('height', H).attr('role', 'img')
      .attr('aria-label', `Burbujas por país: ${X.nom} frente a ${Y.nom}`);
    // ejes y rejilla
    const gE = svg.append('g').attr('class', 'eje');
    ty.forEach((v) => {
      gE.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v));
      gE.append('text').attr('x', m.l - 6).attr('y', y(v)).attr('dy', '0.34em').attr('text-anchor', 'end').text(fmtMarca(v, ly, pasoY));
    });
    tx.forEach((v) => {
      gE.append('line').attr('x1', x(v)).attr('x2', x(v)).attr('y1', m.t).attr('y2', H - m.b);
      gE.append('text').attr('x', x(v)).attr('y', H - m.b + fs + 3).attr('text-anchor', 'middle').text(fmtMarca(v, lx, pasoX));
    });
    gE.append('line').attr('class', 'base').attr('x1', m.l).attr('x2', W - m.r).attr('y1', H - m.b).attr('y2', H - m.b);
    gE.append('line').attr('class', 'base').attr('x1', m.l).attr('x2', m.l).attr('y1', m.t).attr('y2', H - m.b);
    // rótulos de los ejes: largo si cabe; si no, el corto; si no, recortado
    const rot = (ind, u, log) => {
      const l = log ? ' · escala log.' : '';
      return [`${ind.nom}, ${u.u}${l}`, `${ind.nomCorto || ind.corto}, ${u.uc}${log ? ' · log.' : ''}`];
    };
    const encaja = ([largo, corto], w) => (anchoTxt(largo, fs) <= w ? largo : recorta(corto, fs, w));
    svg.append('text').attr('class', 'rotulo fuerte').attr('x', W - m.r).attr('y', H - Math.round(fs * 0.4)).attr('text-anchor', 'end')
      .text(encaja(rot(X, ux, lx), W - m.r - 4));
    svg.append('text').attr('class', 'rotulo fuerte').attr('x', 4).attr('y', Math.round(fs * 1.15)).text(encaja(rot(Y, uy, ly), W - 8));
    // año de fondo
    const wP = W - m.l - m.r, hP = H - m.t - m.b;
    const marca = svg.append('text').attr('class', 'cp-marca').attr('x', m.l + wP / 2).attr('y', m.t + hP / 2).attr('dy', '0.35em')
      .attr('text-anchor', 'middle').style('font-size', `${Math.round(Math.max(28, Math.min(hP * 0.36, wP * 0.26)))}px`);
    const gTr = svg.append('g').attr('class', 'cp-tray');
    const gB = svg.append('g').attr('class', 'cp-burbujas');
    const gL = svg.append('g').attr('class', 'cp-etq');
    const aro = svg.append('circle').attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.5).attr('display', 'none').attr('pointer-events', 'none');
    const rMax = Math.max(12, Math.min(46, Math.min(wP, hP) * 0.085));
    const rad = (p) => Math.max(2, rMax * Math.sqrt(p / pmax));
    S = { svg, x, y, ux, uy, rad, rMax, pmax, m, W, H, fs, gTr, gB, gL, marca, aro, pts: [], cand: [] };
    // capa de eventos: la burbuja de encima bajo el puntero o la más cercana (las pequeñas se tocan sin acertar el punto)
    const capa = svg.append('rect').attr('class', 'cp-capa').attr('width', W).attr('height', H).attr('fill', 'transparent');
    const mostrar = (ev) => {
      const [px, py] = d3.pointer(ev, svg.node());
      const h = buscar(px, py);
      if (!h) { tip(null); aro.attr('display', 'none'); capa.style('cursor', null); return null; }
      aro.attr('display', null).attr('cx', h.px).attr('cy', h.py).attr('r', h.r + 2.5);
      capa.style('cursor', 'pointer');
      tip(tipDe(h.d, h.tray), ev);
      return h;
    };
    capa.on('pointermove', (ev) => { if (ev.pointerType !== 'touch') mostrar(ev); })
      .on('pointerleave', (ev) => { if (ev.pointerType !== 'touch') { tip(null); aro.attr('display', 'none'); } })
      .on('click', (ev) => {
        const [px, py] = d3.pointer(ev, svg.node());
        const h = buscar(px, py);
        if (!h) { tip(null); aro.attr('display', 'none'); return; }
        if (h.tray) { parar(); E.an = h.d.a; pintarBarra(); pintarAnio(); guardarLuego(); }
        else alternar(h.d.id);
        mostrar(ev);
      });
    pintarAnio();
    tamDib = tamGrafica();
  }
  function buscar(px, py) {
    if (!S) return null;
    let mejor = null, dm = Infinity;
    for (const c of S.cand) { const dd = Math.hypot(c.px - px, c.py - py); if (dd <= 6 && dd < dm) { dm = dd; mejor = c; } }
    if (mejor) return mejor;
    for (let k = S.pts.length - 1; k >= 0; k--) { const d = S.pts[k]; if (Math.hypot(d.px - px, d.py - py) <= d.r) return { ...d, d, tray: false }; }
    for (const d of S.pts) { const dd = Math.hypot(d.px - px, d.py - py) - d.r; if (dd <= 9 && dd < dm) { dm = dd; mejor = { ...d, d, tray: false }; } }
    return mejor;
  }

  // ───────── un año: burbujas, trayectorias y rótulos ─────────
  function pintarAnio() {
    if (!S) { pintarLeyenda(); return; }
    const a = E.an, i = a - OFF, sel = new Set(E.p);
    S.marca.text(a);
    S.aro.attr('display', 'none');
    const pts = [];
    for (const fila of porPais.values()) { const d = fila[i]; if (dibujable(d)) pts.push(d); }
    // las grandes, detrás; las elegidas, encima de todo
    pts.sort((p, qq) => (sel.has(p.id) - sel.has(qq.id)) || qq.pob - p.pob);
    const col = (d) => (E.reg && d.t.region_m !== E.reg && !sel.has(d.id) ? APAGADO : colReg(d.t));
    pts.forEach((d) => { d.px = S.x(d.x * S.ux.k); d.py = S.y(d.y * S.uy.k); d.r = S.rad(d.pob); });
    // trayectorias de los elegidos, desde el primer año del recorrido hasta el elegido; se cortan donde falta una cifra
    S.gTr.selectAll('*').remove();
    const cand = [], inis = [];
    for (const id of E.p) {
      const fila = porPais.get(id);
      if (!fila) continue;
      const c = colReg(PAIS.get(id));
      // los puntos que tapa la burbuja del propio país no se pueden señalar (al pasar por la burbuja, sale la burbuja)
      const hoy = dibujable(fila[i]) ? fila[i] : null;
      const tapado = (px, py) => hoy && Math.hypot(px - hoy.px, py - hoy.py) < hoy.r;
      // tramos seguidos del mismo tipo en un solo trazo (observado: continuo; con alguna cifra estimada: a trazos);
      // un punto en cada década y el primer año rotulado
      let seg = '', segE = '', pun = '', prev = null, primero = null, tipoAnt = null;
      for (let j = R[0] - OFF; j <= i; j++) {
        const d = fila[j];
        if (!dibujable(d)) { prev = null; tipoAnt = null; continue; }
        const px = S.x(d.x * S.ux.k), py = S.y(d.y * S.uy.k), P = `${px.toFixed(1)},${py.toFixed(1)}`;
        if (!primero) primero = { px, py, a: d.a };
        if (prev) {
          const esE = E.est && (d.est || prev[2].est);
          if (esE) segE += (tipoAnt === 'e' ? '' : `M${prev[3]}`) + `L${P}`;
          else seg += (tipoAnt === 'o' ? '' : `M${prev[3]}`) + `L${P}`;
          tipoAnt = esE ? 'e' : 'o';
        }
        if (j < i) {
          if (d.a % 10 === 0) pun += `M${(px - 2.2).toFixed(1)},${py.toFixed(1)}a2.2,2.2 0 1,0 4.4,0a2.2,2.2 0 1,0 -4.4,0`;
          if (!tapado(px, py)) cand.push({ px, py, r: 3, d, tray: true });
        }
        prev = [px, py, d, P];
      }
      const trazo = (dd, guion) => S.gTr.append('path').attr('d', dd).attr('fill', 'none').attr('stroke', c).attr('stroke-width', 2.2)
        .attr('stroke-linejoin', 'round').attr('stroke-linecap', 'round').attr('stroke-dasharray', guion).attr('opacity', 0.9);
      if (seg) trazo(seg, null);
      if (segE) trazo(segE, '4 3');
      if (pun) S.gTr.append('path').attr('d', pun).attr('fill', c).attr('stroke', '#fff').attr('stroke-width', 1);
      // el primer año, rotulado si no pisa el de otra trayectoria
      if (primero && primero.a < a) {
        const w = anchoTxt(primero.a, S.fs * 0.85, 500, MONO), caja = [primero.px - w / 2 - 2, primero.py - 6 - S.fs, primero.px + w / 2 + 2, primero.py - 4];
        if (!inis.some((b) => !(caja[2] < b[0] || caja[0] > b[2] || caja[3] < b[1] || caja[1] > b[3]))) {
          inis.push(caja);
          S.gTr.append('text').attr('class', 'cp-ini').attr('x', primero.px).attr('y', primero.py - 6).attr('text-anchor', 'middle').text(primero.a);
        }
      }
    }
    // burbujas
    S.gB.selectAll('circle').data(pts, (d) => d.id).join('circle')
      .attr('cx', (d) => d.px).attr('cy', (d) => d.py).attr('r', (d) => d.r)
      .attr('fill', (d) => (d.est && E.est ? '#fff' : col(d)))
      .attr('fill-opacity', (d) => (d.est && E.est ? 0.92 : col(d) === APAGADO ? 0.55 : 0.78))
      // elegida: borde negro; elegida y estimada: borde grueso del color de su región (el relleno blanco ya la señala)
      .attr('stroke', (d) => (d.est && E.est ? col(d) : sel.has(d.id) ? TINTA : d3.color(col(d)).darker(0.7)))
      .attr('stroke-width', (d) => (sel.has(d.id) ? (d.est && E.est ? 3.2 : 2.2) : d.est && E.est ? 1.8 : 0.8))
      .order();
    // rótulos de los elegidos, sin pisarse
    S.gL.selectAll('*').remove();
    const cajas = [], fs = S.fs;
    pts.filter((d) => sel.has(d.id)).sort((p, qq) => p.py - qq.py).forEach((d) => {
      const t = d.t.nombre, w = anchoTxt(t, fs, 600);
      let der = d.px + d.r + 4 + w <= S.W - 2, xx = der ? d.px + d.r + 4 : d.px - d.r - 4, yy = d.py + fs * 0.35;
      if (!der && xx - w < 2) { der = true; xx = d.px + d.r + 4; }
      const caja = () => [der ? xx : xx - w, yy - fs, der ? xx + w : xx, yy + 2];
      for (let k = 0; k < 6 && cajas.some((b) => { const c = caja(); return !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]); }); k++) yy += fs * 1.05;
      cajas.push(caja());
      S.gL.append('text').attr('class', 'etq-pais').attr('x', xx).attr('y', yy).attr('text-anchor', der ? 'start' : 'end').text(t);
    });
    S.pts = pts; S.cand = cand;
    pintarLeyenda(pts);
  }

  // ───────── leyenda: regiones, lo estimado, el tamaño y lo que no sale ─────────
  function pintarLeyenda(pts = []) {
    const L = ctx.grafica.querySelector('.g-abajo');
    if (!L) return;
    if (!R || !S) { L.innerHTML = ''; return; }
    const a = E.an, i = a - OFF;
    const sp = (c, t, cl = 'circulo', extra = '') => `<span${extra}><i class="cuad ${cl}" style="${c ? `background:${c}` : ''}"></i>${t}</span>`;
    const regs = REGIONES.map((r) => sp(E.reg && r !== E.reg ? APAGADO : COL_REG[r], esc(REGION_ES[r]), 'circulo', E.reg === r ? ' class="cp-reg-act"' : ''));
    const ref = [1e9, 1e8, 1e7, 1e6].find((v) => v <= S.pmax / 2) || 1e6;
    const rr = S.rad(ref);
    const refTxt = ref >= 1e9 ? 'mil millones de hab.' : `${num(ref / 1e6, 0)} millones de hab.`;
    const tam = `<span><svg class="cp-ref" width="${Math.ceil(rr * 2 + 3)}" height="${Math.ceil(rr * 2 + 3)}" aria-hidden="true"><circle cx="${rr + 1.5}" cy="${rr + 1.5}" r="${rr}" fill="none" stroke="${TINTA}" stroke-width="1.2"/></svg>área: ${refTxt}</span>`;
    const est = E.est ? '<span><i class="cuad hueco"></i>alguna cifra estimada por su base</span>' : '';
    // lo que no sale este año
    let sin = 0, cero = 0;
    for (const id of conAlguna) { const d = porPais.get(id)[i]; if (!d) sin++; else if (!dibujable(d)) cero++; }
    const notas = [`<b>${pts.length}</b> países en ${a}`];
    if (sin) notas.push(`${sin} sin cifra ese año`);
    if (cero) notas.push(`${cero} con cero o negativo (no caben en log.)`);
    const fuera = sinPoblacion(a);
    if (fuera.length) {
      const nom = fuera.slice(0, 2).map((t) => t.nombre.replace(/ \(.*\)$/, '')).join(', ');
      notas.push(`${esc(nom)}${fuera.length > 2 ? ` y ${fuera.length - 2} más` : ''}: sin población, sin burbuja`);
    }
    const selSin = E.p.filter((id) => { const d = porPais.get(id)?.[i]; return !dibujable(d); });
    if (selSin.length) notas.push(`sin cifra en ${a}: ${esc(selSin.map(nombre).join(', '))}`);
    L.innerHTML = `<div class="leyenda cp-ley">${regs.join('')}${est}${tam}</div><p class="cp-cuenta">${notas.join(' · ')}</p>`;
  }
  // entidades históricas (y territorios sin población) con cifra de la base ese año en algún eje de VETA o del IRP
  function sinPoblacion(a) {
    const out = new Map();
    for (const ind of [X, Y]) {
      if (!ind.pc) continue;
      const ids = ind.tipo === 'veta' ? Object.keys(ind.F.flujos[ind.fl] || {}) : [];
      for (const id of ids) {
        if (POB.has(id) || out.has(id)) continue;
        const t = I.terr.get(id);
        if (!t || t.tipo === 'agregado') continue;
        const v = valor(ind.serie(id), a);
        if (v != null && v !== 0) out.set(id, t);
      }
    }
    return [...out.values()];
  }

  // ───────── pie y ayuda ─────────
  function pintarPie() {
    const el = ctx.pie.querySelector('.cp-pie');
    const f = [...new Set([X.fuenteCorta, Y.fuenteCorta])].join(' y ');
    el.innerHTML = `Fuentes: ${esc(f)}; población: su base. Por habitante = cifra ÷ población del mismo año; nada se rellena ni se interpola. `
      + '<button type="button" class="an-info-txt" data-info="1">Cómo se lee</button>';
    el.querySelector('[data-info]').addEventListener('click', abrirAyuda);
  }
  function abrirAyuda() {
    dlg.querySelector('h2').textContent = 'Cómo se lee';
    dlg.querySelector('.an-ventana-cuerpo').innerHTML = `
      <p>Cada burbuja es un país de hoy en el año elegido. A lo ancho, un indicador; a lo alto, otro. El <b>área</b> de la burbuja es la población del país ese año y el <b>color</b>, su región (las del Banco Mundial que usa la base de población).</p>
      <p>Con <b>▶</b> se recorren los años; con la barra o las flechas, se va a uno. Pulsa una burbuja, o búscala en «Países», para seguir su <b>trayectoria</b>: la línea une sus posiciones año a año desde el primer año de la gráfica. Pulsar un punto de la trayectoria lleva a ese año.</p>
      <h3>Lo que calcula el visor</h3>
      <span class="formula">por habitante = cifra del país ÷ población del mismo año</span>
      <p>Nada más. El visor no estima, no rellena huecos, no interpola ni suaviza. Un país al que le falta una de las dos cifras (o la población) un año no tiene burbuja ese año: sale en la cuenta «sin cifra» y su trayectoria se corta. Entre un año y el siguiente las burbujas saltan: no se dibujan posiciones intermedias.</p>
      <p>Los ejes no se mueven al pasar los años: abarcan todas las cifras del recorrido. El recorrido acaba en el último año en que hay burbujas de la mayoría de los países (al menos el 60 % de los de los diez años anteriores).</p>
      <h3>Escala logarítmica</h3>
      <p>De partida, los dos ejes van en escala logarítmica: cada marca multiplica la anterior (por 10, o por 2 y 5), y así caben a la vez países que se separan en cientos de veces. El cero y las cifras negativas no caben en ella y se cuentan aparte; con «lineal» sí salen. El IDH, que es un índice de 0 a 1, va en lineal de partida.</p>
      <h3>Lo estimado</h3>
      <p>Con «señalar lo estimado», la burbuja sale <b>blanca con el borde de color</b> cuando alguna de sus dos cifras la estima su base (estado «estimado» o «cero por regla»), y el tramo de la trayectoria, a trazos. El PIB por habitante lleva el estado de la base del PIB. El IDH de la base curada lo da su base entero como estimado: con él todas las burbujas salen señaladas. Las cuentas del IRP no dan estado por cifra y no se señalan. La población no lleva estado. El estado de cada cifra sale siempre al pasar el ratón.</p>
      <h3>Los materiales</h3>
      <p>Las familias que se pueden sumar son las que tienen una sola base física: la <b>biomasa agraria</b> (los cultivos primarios de la base agraria, en toneladas de peso fresco; sin pastos, residuos ni madera) y los <b>combustibles fósiles</b> (carbón, petróleo y gas, en petajulios). Los minerales no se suman entre materiales: un mineral es siempre una serie propia, un producto en una etapa (por ejemplo, el cobre contenido en lo que sale de la mina).</p>
      <p>El consumo aparente es extracción + importación − exportación, donde están las tres.</p>
      <h3>Las cuentas del IRP de la ONU, otra base</h3>
      <p>Las cuentas de flujos de materiales del Panel Internacional de Recursos (edición 2021, 1970-2019, toneladas) son otra base: su biomasa incluye pastos, residuos y madera, y sus metales van en mena bruta. No se mezclan con las series de VETA: un eje es de una base o de la otra. «Todos los materiales» es la suma de sus cuatro familias, solo en los años en que las cuatro tienen cifra. El IRP da cero, no un hueco, a los países salidos de la URSS, Yugoslavia y Checoslovaquia antes de su independencia: en escala lineal salen en cero.</p>
      <h3>Las entidades históricas</h3>
      <p>La base de minerales trata la URSS, Yugoslavia, la India británica y otras entidades históricas como territorio propio, y aquí nunca se reparten entre países de hoy. Como no tienen población en las bases de VETA, no tienen cifra por habitante ni burbuja (la leyenda dice cuáles tienen cifra cada año). Mientras existen, sus países de hoy no tienen cifra de minerales.</p>
      <h3>Fuentes</h3>
      <p>Bases de VETA de Juan Infante-Amate y su equipo: agraria, de combustibles fósiles y de minerales; base de población; base del PIB (dólares internacionales de 2011, paridad de poder adquisitivo; la misma que CHE); IDH de la base curada e IDH aumentado histórico (fórmula de Prados de la Escosura); cuentas de flujos de materiales del IRP de la ONU. Cifras de trabajo, provisionales.</p>`;
    if (!dlg.open) dlg.showModal();
  }

  // ───────── opciones ─────────
  function alternar(id) {
    if (E.p.includes(id)) E.p = E.p.filter((x) => x !== id);
    else if (E.p.length < MAX_P) E.p = [...E.p, id];
    else return;
    guardar(); montarOpciones(); pintarAnio();
  }
  function montarOpciones() {
    let n = 0;
    const paso = (t, ayuda) => `<h3><span class="paso-n">${++n}</span><span>${t}</span>${ayuda ? '<button type="button" class="ayuda-btn" data-info="1" aria-label="Cómo se lee">?</button>' : ''}</h3>`;
    const grupo = (g, ops, sel) => `<div class="pastillas" data-g="${g}">${ops.map(([k, l]) => `<button type="button" class="btn" data-k="${esc(k)}" aria-pressed="${String(k) === String(sel)}">${l}</button>`).join('')}</div>`;
    const actual = RAPIDAS.findIndex(([, v]) => v.x === E.x && v.y === E.y && (!v.fx || v.fx === E.fx) && (!v.fy || v.fy === E.fy));
    let h = paso('Vista rápida', true) + grupo('rap', RAPIDAS.map(([t], k) => [k, t]), actual);
    for (const k of ['x', 'y']) {
      const ind = k === 'x' ? X : Y, id = E[k];
      const val = ind.tipo === 'veta' && !id.startsWith('fam:') ? 'prod' : id;
      const o = (v, t) => `<option value="${v}"${v === val ? ' selected' : ''}>${t}</option>`;
      h += paso(k === 'x' ? 'Eje horizontal' : 'Eje vertical')
        + `<label class="an-campo"><span>Indicador</span><select data-ind="${k}" aria-label="indicador del eje ${k === 'x' ? 'horizontal' : 'vertical'}">`
        + `<optgroup label="Economía y bienestar">${o('pibpc', 'PIB por habitante')}${o('idh', 'IDH')}${o('idha', 'IDH aumentado (histórico)')}</optgroup>`
        + `<optgroup label="Bases de VETA, por habitante">${o('fam:biomasa', 'Biomasa agraria (todos los cultivos)')}${o('fam:fosiles', 'Combustibles fósiles (carbón, petróleo y gas)')}${o('prod', 'Un producto…')}</optgroup>`
        + `<optgroup label="IRP de la ONU, otra base (1970-2019), por habitante">${['total', ...IRP_FAMS].map((c) => o(`irp:${c}`, cap(IRP_CAT[c]))).join('')}</optgroup>`
        + '</select></label>';
      if (val === 'prod') {
        h += `<div class="an-elegido"><b>${esc(ind.p.nombre)}</b><small>${esc([ind.p.detalle, ind.p.categoria, ind.p.unidad === 'PJ' ? 'petajulios' : ind.p.unidad === 't' ? 'toneladas' : ind.p.unidad].filter(Boolean).join(' · '))}</small></div>`
          + `<div class="an-buscar"><input type="search" data-pb="${k}" placeholder="buscar otro producto…" autocomplete="off" aria-label="buscar producto"></div><div class="an-sug" data-ps="${k}"></div>`;
      }
      if (ind.flujos?.length > 1) {
        h += grupo(`f${k}`, ind.flujos.map((f) => [f, ind.tipo === 'irp' ? (f === 'consumo' ? 'Consumo (DMC)' : 'Extracción') : cap(flNom(ind.p, f))]), ind.fl);
      }
      h += `<div class="cp-esc"><span>Escala</span><div class="seg" data-g="l${k}">${[['log', 'logarítmica'], ['lin', 'lineal']].map(([v, t]) => `<button type="button" data-k="${v}" aria-pressed="${(v === 'log') === LOG(k)}">${t}</button>`).join('')}</div></div>`;
      if (ind.tipo === 'irp') h += '<p class="nota aviso">Cuentas del IRP de la ONU, otra base: no se mezcla con las series de VETA.</p>';
    }
    h += '<p class="cp-cambiar"><button type="button" class="btn" data-cambiar="1">⇄ intercambiar los ejes</button></p>';
    h += paso('Países')
      + '<div class="an-buscar"><input id="cp-cb" type="search" placeholder="añadir país…" autocomplete="off" aria-label="añadir país"></div><div class="an-sug" id="cp-cs"></div>'
      + `<div class="chips">${E.p.map((id) => `<span class="chip"><i style="background:${colReg(PAIS.get(id))};border-radius:50%"></i>${esc(nombre(id))}<button type="button" data-q="${id}" aria-label="quitar ${esc(nombre(id))}">×</button></span>`).join('')}</div>`
      + `<div class="preajustes">${Object.keys(PRE).map((k) => `<button type="button" class="btn" data-p="${k}">${k}</button>`).join('')}<button type="button" class="btn" data-p="">vaciar</button></div>`
      + `<p class="nota">Pulsa una burbuja para seguir su trayectoria. Hasta ${MAX_P}.</p>`;
    h += paso('Presentación')
      + `<label class="an-fila"><input type="checkbox" id="cp-est"${E.est ? ' checked' : ''}> señalar lo estimado</label>`
      + `<label class="an-campo"><span>Resaltar una región</span><select id="cp-reg"><option value="">todas</option>${REGIONES.map((r) => `<option value="${r}"${r === E.reg ? ' selected' : ''}>${REGION_ES[r]}</option>`).join('')}</select></label>`;
    ctx.opciones.innerHTML = `<div class="an-opc cp-opc">${h}</div>`;
    const O = ctx.opciones;
    O.querySelectorAll('[data-info]').forEach((b) => b.addEventListener('click', abrirAyuda));
    O.querySelectorAll('.pastillas button, .seg button').forEach((b) => b.addEventListener('click', () => {
      const g = b.parentElement.dataset.g, k = b.dataset.k;
      if (g === 'rap') {
        const v = RAPIDAS[+k][1];
        Object.assign(E, { x: v.x, y: v.y, fx: v.fx || E.fx, fy: v.fy || E.fy, lx: null, ly: null });
        pintarTodo();
      } else if (g === 'fx' || g === 'fy') { E[g] = k; pintarTodo(); }
      else if (g === 'lx' || g === 'ly') { E[g] = k === 'log'; guardar(); montarOpciones(); dibujar(); }
    }));
    O.querySelectorAll('select[data-ind]').forEach((s) => s.addEventListener('change', () => {
      const k = s.dataset.ind, v = s.value;
      if (v === 'prod') E[k] = I.prod.has(PROD_DEF) ? PROD_DEF : LISTA_PROD[0].id;
      else E[k] = v;
      E[`l${k}`] = null;
      pintarTodo();
    }));
    O.querySelectorAll('input[data-pb]').forEach((inp) => {
      const k = inp.dataset.pb, sug = O.querySelector(`[data-ps="${k}"]`);
      inp.addEventListener('input', () => {
        const t = sinT(inp.value.trim());
        sug.innerHTML = t.length < 2 ? '' : LISTA_PROD.filter((p) => sinT(`${p.nombre} ${p.detalle} ${p.categoria}`).includes(t)).slice(0, 14)
          .map((p) => `<button type="button" data-id="${esc(p.id)}">${esc(p.nombre)}<small>${esc([p.detalle, p.categoria].filter(Boolean).join(' · '))}</small></button>`).join('');
      });
      inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') sug.querySelector('button')?.click(); });
      sug.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { E[k] = b.dataset.id; E[`l${k}`] = null; pintarTodo(); } });
    });
    O.querySelector('[data-cambiar]').addEventListener('click', () => {
      [E.x, E.y] = [E.y, E.x]; [E.fx, E.fy] = [E.fy, E.fx]; [E.lx, E.ly] = [E.ly, E.lx];
      pintarTodo();
    });
    const cb = O.querySelector('#cp-cb'), cs = O.querySelector('#cp-cs');
    cb.addEventListener('input', () => {
      const t = sinT(cb.value.trim());
      cs.innerHTML = t ? PAISES.filter((p) => !E.p.includes(p.id) && sinT(p.nombre).includes(t)).slice(0, 8)
        .map((p) => `<button type="button" data-id="${p.id}">${esc(p.nombre)}${porPais.has(p.id) ? '' : '<small>sin cifras con estos indicadores</small>'}</button>`).join('') : '';
    });
    cb.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') cs.querySelector('button')?.click(); });
    cs.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) alternar(b.dataset.id); });
    O.querySelectorAll('.chip button').forEach((b) => b.addEventListener('click', () => alternar(b.dataset.q)));
    O.querySelectorAll('.preajustes button').forEach((b) => b.addEventListener('click', () => {
      E.p = (PRE[b.dataset.p] || []).filter((x) => PAIS.has(x)); guardar(); montarOpciones(); pintarAnio();
    }));
    O.querySelector('#cp-est').addEventListener('change', (ev) => { E.est = ev.target.checked; guardar(); pintarAnio(); });
    O.querySelector('#cp-reg').addEventListener('change', (ev) => { E.reg = ev.target.value; guardar(); pintarAnio(); });
  }

  // ───────── carga y pintado completo (tras cambiar un indicador) ─────────
  async function pintarTodo() {
    const tok = ++TOK;
    parar();
    tip(null);
    const plot = ctx.grafica.querySelector('.g-plot');
    try {
      const [x, y] = await Promise.all([prepararInd(E.x, E.fx), prepararInd(E.y, E.fy)]);
      if (tok !== TOK || !vivo) return;
      X = x; Y = y;
      if (X.fl) E.fx = X.fl;
      if (Y.fl) E.fy = Y.fl;
      construir();
      if (R) E.an = E.an >= R[0] && E.an <= R[1] ? E.an : anioPartida();
      guardar();
      montarOpciones();
      marco();
      dibujar();
    } catch (err) {
      console.error(err);
      if (plot) vacio(plot, 'No se pudieron leer las series', esc(err.message));
    }
  }
  function tamGrafica() { const r = ctx.grafica.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; }

  await pintarTodo();
  // si cambia el tamaño de la gráfica o del lienzo respecto al del último dibujo (tipografías, alto del título o de la
  // leyenda), se redibuja
  const lienzo = ctx.grafica.querySelector('.g-plot');
  const ro = new ResizeObserver(() => {
    const otro = S && lienzo && (Math.abs(lienzo.clientWidth - S.W) > 1 || Math.abs(lienzo.clientHeight - S.H) > 1);
    if (tamGrafica() !== tamDib || otro) { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => dibujar()); }
  });
  ro.observe(ctx.grafica);
  if (lienzo) ro.observe(lienzo);
  ctx.listo();
  return {
    redibujar: () => { if (vivo && X) dibujar(); },
    destruir: () => { vivo = false; parar(); ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(tGuardar); tip(null); dlg.remove(); },
  };
}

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
// Segunda ronda (Juan, 6-dic-2026: «hay gente que hace análisis y regresiones vinculando biomasa a población, fósiles a PIB.
// Entonces, que se facilite ver esto … con población o densidad poblacional»): ejes de población y densidad (población ÷
// superficie de tierra de data/superficie.json), medida por habitante o total en VETA, PIB e IRP, y línea de ajuste opcional.
// Lo único que se calcula aquí: cifra ÷ población del mismo año, densidad = población ÷ superficie, en el IRP «todos los
// materiales» = suma de sus cuatro familias del mismo año (solo si las cuatro tienen cifra) y la recta de mínimos cuadrados
// del año que se ve (descripción de la nube, sin estimar ninguna cifra; build/build_veta.py > CALCULOS_DEL_VISOR). No se estima, rellena, interpola ni suaviza; entre un año y el
// siguiente las burbujas saltan (no se dibujan posiciones intermedias). Un país sin una de las dos cifras un año no tiene
// burbuja ese año. Las entidades históricas (URSS…) no tienen población en las bases: sin cifra por habitante ni burbuja, y
// nunca se reparten entre países de hoy. El recorrido acaba en el último año con cobertura suficiente (≥ 60 % de los
// países con burbuja en los diez años anteriores), como pide docs/DATOS.md > a1_bueno.
// Colores de región: los ocho de la paleta validada de la skill dataviz (no son los de CHE). Con ocho tonos no hay
// ningún orden que separe todos los pares para todo daltonismo: la región va siempre en el tooltip y se puede resaltar una.
import {
  valor, estado, aviso, ESTADO, REGIONES, REGION_ES, pib as cargarPib, mfaIrp, producto, resumenPais, cargar, num, escalaUnidad, tip, esc,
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
// vistas rápidas: pares de indicadores que cuentan algo. Las tres con línea de ajuste son las relaciones que se estudian con
// regresiones (Juan, 6-dic-2026: «hay gente que hace análisis y regresiones vinculando biomasa a población, fósiles a PIB …
// con población o densidad poblacional, claro, si es la biomasa per cápita»). mx/my: pc por habitante, tot total.
const RAPIDAS = [
  ['Riqueza y biomasa', { x: 'pib', mx: 'pc', y: 'fam:biomasa', fy: 'produccion', my: 'pc' }],
  ['Riqueza y fósiles', { x: 'pib', mx: 'pc', y: 'fam:fosiles', fy: 'consumo', my: 'pc' }],
  ['Biomasa y densidad', { x: 'dens', y: 'fam:biomasa', fy: 'produccion', my: 'pc', aj: true }],
  ['Biomasa y población', { x: 'pob', y: 'fam:biomasa', fy: 'produccion', my: 'tot', aj: true }],
  ['Fósiles y PIB', { x: 'pib', mx: 'tot', y: 'fam:fosiles', fy: 'consumo', my: 'tot', aj: true }],
  ['Energía y bienestar', { x: 'fam:fosiles', fx: 'consumo', mx: 'pc', y: 'idha' }],
  ['Exportar biomasa', { x: 'pib', mx: 'pc', y: 'fam:biomasa', fy: 'exportaciones', my: 'pc' }],
  ['Cobre', { x: 'pib', mx: 'pc', y: 'min:copper__mine_content', fy: 'produccion', my: 'pc' }],
  ['Materiales (IRP)', { x: 'pib', mx: 'pc', y: 'irp:total', fy: 'consumo', my: 'pc' }],
];
const DEF = { x: 'pib', fx: 'produccion', y: 'fam:biomasa', fy: 'produccion', p: ['USA', 'ARG', 'ESP', 'CHN', 'IND'] };
const MIN_AJUSTE = 10;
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
// rótulos cortos de las marcas de un eje logarítmico de totales (cada marca con su unidad)
function pobCorta(v) {
  if (v >= 1e9) return `${num(v / 1e9, decS(v / 1e9))} mil mill.`;
  if (v >= 1e6) return `${num(v / 1e6, decS(v / 1e6))} mill.`;
  if (v >= 1e3) return `${num(v / 1e3, decS(v / 1e3))} mil`;
  return num(v, decS(v));
}
// total con su unidad, escalado (t → kt, Mt, Gt; PJ → EJ), con cifras significativas para que lo pequeño no salga «0»
function totCorta(v, unidad) {
  if (v == null || !isFinite(v)) return '—';
  const a = Math.abs(v), f = (x, u) => `${minus(num(x, decS(x)))} ${u}`;
  if (unidad === 't') return a >= 1e9 ? f(v / 1e9, 'Gt') : a >= 1e6 ? f(v / 1e6, 'Mt') : a >= 1e3 ? f(v / 1e3, 'kt') : f(v, 't');
  if (unidad === 'PJ') return a >= 1e3 ? f(v / 1e3, 'EJ') : f(v, 'PJ');
  if (unidad === 'quilates') return a >= 1e6 ? f(v / 1e6, 'M quilates') : f(v, 'quilates');
  return f(v, unidad);
}
function dinero(v, corto = false) {
  const u = corto ? ['bill.', 'mil mill.', 'mill.'] : ['billones', 'mil millones', 'millones'];
  if (Math.abs(v) >= 1e12) return `${num(v / 1e12, decS(v / 1e12))} ${u[0]} $`;
  if (Math.abs(v) >= 1e9) return `${num(v / 1e9, decS(v / 1e9))} ${u[1]} $`;
  if (Math.abs(v) >= 1e6) return `${num(v / 1e6, decS(v / 1e6))} ${u[2]} $`;
  return `${num(v, 0)} $`;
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
  // ids de indicador: pib (con medida por habitante o total; «pibpc», el de los enlaces de antes, es pib por habitante),
  // pob, dens, idh, idha, irp:<familia|total> y los productos de las bases (fam:biomasa, fam:fosiles, agr:…, min:…, fos:…)
  const okInd = (id) => ['pib', 'pibpc', 'pob', 'dens', 'idh', 'idha'].includes(id) || /^irp:(total|biomasa|metales|minerales|fosiles)$/.test(id || '')
    || (I.prod.has(id) && !id.startsWith('agg:mf:'));
  const okFl = (f) => ORDEN_FL.includes(f);
  const lg = (v) => (v === 'log' ? true : v === 'lin' ? false : null);
  const ind0 = (v, d) => { const id = okInd(v) ? v : d; return id === 'pibpc' ? 'pib' : id; };
  const E = {
    x: ind0(q('x'), DEF.x), fx: okFl(q('fx')) ? q('fx') : DEF.fx, lx: lg(q('lx')), mx: q('mx') === 'tot' ? 'tot' : 'pc',
    y: ind0(q('y'), DEF.y), fy: okFl(q('fy')) ? q('fy') : DEF.fy, ly: lg(q('ly')), my: q('my') === 'tot' ? 'tot' : 'pc',
    an: +q('an') || 0,
    p: (q('p') ?? DEF.p.join(',')).split(',').filter((id) => PAIS.has(id)).slice(0, MAX_P),
    est: q('est') !== '0', reg: REGIONES.includes(q('reg')) ? q('reg') : '', aj: q('ajuste') === '1',
  };
  const LOG = (k) => (k === 'x' ? (E.lx ?? X.logDef) : (E.ly ?? Y.logDef));
  function guardar() {
    const P = {
      x: E.x, fx: X?.flujos ? E.fx : null, mx: X?.medidas ? E.mx : null, lx: E.lx == null ? null : E.lx ? 'log' : 'lin',
      y: E.y, fy: Y?.flujos ? E.fy : null, my: Y?.medidas ? E.my : null, ly: E.ly == null ? null : E.ly ? 'log' : 'lin',
      an: R ? E.an : null, p: E.p.join(','), est: E.est ? null : '0', reg: E.reg || null, ajuste: E.aj ? '1' : null,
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
  // ¿la base da toda la serie como estimada? (el PIB total y el IDH de la base curada): entonces la marca burbuja a burbuja
  // no distingue nada; se dice una vez en la leyenda y el estado de cada cifra sigue en el tooltip
  function todoEstimado(serie) {
    let n = 0;
    for (const t of PAISES) {
      const s = serie(t.id);
      if (!s?.e) continue;
      for (let i = 0; i < s.v.length; i++) { if (s.v[i] == null) continue; if (s.e[i] !== 'e') return false; n++; }
    }
    return n > 0;
  }
  async function prepararInd(id, fl, md = 'pc') {
    const tot = md === 'tot';
    if (id === 'pib') {
      const serie = (t) => PIB.paises[t]?.[tot ? 'pib' : 'pib_pc'] || null;
      return {
        tipo: 'pib', id, pc: false, tot, medidas: true, logDef: true, nom: tot ? 'PIB' : 'PIB por habitante', corto: tot ? 'PIB' : 'PIB por hab.',
        rango: rangoDe(serie), serie, todoEst: todoEstimado(serie),
        fuente: 'base del PIB (dólares internacionales de 2011, PPA; la misma que CHE)', fuenteCorta: 'base del PIB',
        esEst: (e) => e === 'e', estTxt: (e) => (e === 'e' ? 'estimado por la base del PIB' : 'de fuente'),
      };
    }
    if (id === 'pob') {
      const serie = (t) => POB.get(t) || null;
      return {
        tipo: 'pob', id, pc: false, logDef: true, nom: 'Población', corto: 'Población', rango: rangoDe(serie), serie,
        fuente: 'base de población', fuenteCorta: 'base de población', esEst: () => false, estTxt: () => 'base de población, que no da estado por cifra',
      };
    }
    if (id === 'dens') {
      const SUP = (await cargar('data/superficie.json').catch(() => null))?.paises || {};
      const serie = (t) => POB.get(t) || null;
      return {
        tipo: 'dens', id, pc: false, logDef: true, nom: 'Densidad de población', corto: 'Densidad', rango: rangoDe(serie), serie,
        fuente: 'población y superficie de tierra de la base de población', fuenteCorta: 'base de población (con su superficie)',
        // población del año ÷ superficie de tierra de hoy (cifra fija por país); sin superficie, sin cifra
        cifra: (t, a) => {
          const p = valor(POB.get(t), a), s = SUP[t];
          if (!(p > 0) || !(s?.km2 > 0)) return null;
          const e = s.e === 'e' ? 'e' : 'o';
          // r = 0: superficie que se cita y no se redistribuye (Jersey, Guernsey, Kosovo, Serbia); nunca va a una descarga
          return { v: p / s.km2, e, est: e === 'e', extra: `${fmtPob(p)} ÷ ${num(s.km2, 0)} km²`, cita: s.cita };
        },
        esEst: (e) => e === 'e', estTxt: (e) => (e === 'e' ? 'superficie estimada por la base de población' : 'población y superficie de la base de población'),
      };
    }
    if (id === 'idh' || id === 'idha') {
      const D = await cargar('data/idh.json');
      const k = id === 'idh' ? 'idh' : 'idh_aumentado';
      const serie = (t) => D.paises?.[t]?.[k] || null;
      return {
        tipo: 'idh', id, pc: false, logDef: false, rango: rangoDe(serie), serie, todoEst: todoEstimado(serie),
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
        tipo: 'irp', id, fl: f === 'consumo' ? 'consumo' : 'produccion', flujos: ['produccion', 'consumo'], pc: !tot, tot, medidas: true, logDef: true, unidad: 't',
        nom: `IRP (ONU) · ${IRP_CAT[cat]}: ${flN}${tot ? ' total' : ''}`, corto: `IRP · ${IRP_CAT[cat]}, ${f === 'consumo' ? 'DMC' : 'extracción'}${tot ? ' total' : ''}`,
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
    const t_ = tot ? ' total' : '';
    return {
      tipo: 'veta', id, p, F, fl: f, flujos, pc: !tot, tot, medidas: true, logDef: true, unidad: p.unidad, mat,
      nom: `${mat}${detalle}: ${flNom(p, f)}${t_}`, nomCorto: `${mat}: ${flNom(p, f)}${t_}`, corto: `${mat}, ${flNom(p, f)}${t_}`,
      rango: [Math.max(1850, p.a0 || 1850), F.a1_bueno?.[f] ?? p.a1_bueno?.[f] ?? p.a1], serie: (t) => F.flujos[f]?.[t] || null,
      fuente: `${{ agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[p.base] || 'base'} (${p.unidad === 'PJ' ? 'petajulios' : p.unidad === 't' ? 'toneladas' : p.unidad})`,
      fuenteCorta: { agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[p.base] || 'base',
      esEst: (e) => e === 'e' || e === 'z', estTxt: (e) => ESTADO[e]?.t || 'sin estado',
    };
  }
  // cifra de un país en un año: la de la base o, por habitante, ÷ la población del mismo año (sin población, sin cifra)
  function cifra(ind, t, a) {
    if (ind.cifra) return ind.cifra(t, a);
    const s = ind.serie(t), v = valor(s, a);
    if (v == null) return null;
    const e = s.e ? estado(s, a) : '', av = aviso(s, a);          // av: consumo aparente negativo (VETA-48)
    if (!ind.pc) return { v, e, av, est: ind.esEst(e) };
    const p = valor(POB.get(t), a);
    if (!(p > 0)) return null;
    return { v: v / p, bruto: v, e, av, est: ind.esEst(e) };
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
        fila[i] = { id: t.id, t, a, x: cx.v, y: cy.v, cx, cy, pob: p, est: (cx.est && !X.todoEst) || (cy.est && !Y.todoEst) };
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
  function unidadEje(ind, max, log) {
    // k multiplica la cifra para el eje; u y uc, unidad larga y corta del rótulo; fmt, la cifra del tooltip; marca, el
    // rótulo de cada marca en escala log de los totales (cada una con su unidad: 1 kt, 1 Mt, 1 Gt…)
    if (ind.tipo === 'pib' && !ind.tot) return { k: 1, u: 'dólares de 2011 (PPA)', uc: '$', fmt: (v) => `${num(v, 0)} $` };
    if (ind.tipo === 'pib') {
      if (log) return { k: 1e-9, u: 'miles de millones de dólares de 2011 (PPA)', uc: 'mil mill. $', fmt: (v) => dinero(v / 1e-9) };
      const [k, u] = max >= 1e12 ? [1e-12, 'billones'] : max >= 1e9 ? [1e-9, 'miles de millones'] : [1e-6, 'millones'];
      return { k, u: `${u} de dólares de 2011 (PPA)`, uc: `${u} de $`, fmt: (v) => dinero(v / k) };
    }
    if (ind.tipo === 'idh') return { k: 1, u: 'índice de 0 a 1', uc: '0-1', fmt: (v) => num(v, 3) };
    if (ind.tipo === 'dens') return { k: 1, u: 'habitantes por km²', uc: 'hab./km²', fmt: (v) => `${fmtN(v)} hab./km²` };
    if (ind.tipo === 'pob') {
      if (log) return { k: 1, u: 'habitantes', uc: 'hab.', fmt: (v) => fmtPob(v), marca: pobCorta };
      const [k, u] = max >= 1e9 ? [1e-9, 'miles de millones de habitantes'] : max >= 1e6 ? [1e-6, 'millones de habitantes'] : [1e-3, 'miles de habitantes'];
      return { k, u, uc: u.replace(' de habitantes', ' de hab.'), fmt: (v) => fmtPob(v / k) };
    }
    if (ind.tot) {
      const larga = ind.unidad === 'PJ' ? 'petajulios' : ind.unidad === 't' ? 'toneladas' : ind.unidad;
      if (log) return { k: 1, u: larga, uc: ind.unidad, fmt: (v) => totCorta(v, ind.unidad), marca: (v) => totCorta(v, ind.unidad) };
      const { k, u } = escalaUnidad(max, ind.unidad);
      return { k: 1 / k, u, uc: u, fmt: (v) => totCorta(v * k, ind.unidad) };
    }
    const L = ESC_HAB[ind.unidad] || ESC_HAB.t;
    const e = L.find(([k]) => max * k >= 1) || L[L.length - 1];
    return { k: e[0], u: e[1], uc: e[2], fmt: (v) => `${fmtN(v)} ${e[2]}` };
  }
  // el tooltip lleva la cifra tal como la dibuja el eje (fmt recibe la cifra ya multiplicada por k)
  function lineaTip(ind, c, u) {
    let h = `${esc(ind.corto)}: <span class="n">${u.fmt(c.v * u.k)}</span>`;
    if (ind.pc) h += ` <span class="gris">(${totCorta(c.bruto, ind.unidad)} en total)</span>`;
    if (c.extra) h += ` <span class="gris">(${esc(c.extra)})</span>`;
    const marca = c.est && E.est ? (ind.todoEst ? ' · toda la serie' : ' · señalado') : '';
    return `${h}<br><span class="gris">&nbsp;&nbsp;${esc(ind.estTxt(c.e))}${c.av ? ` · ${esc(c.av)}` : ''}${marca}</span>`
      + (c.cita ? `<br><span class="gris cp-cita">Superficie: ${esc(c.cita)}</span>` : '');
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
    const lx = LOG('x'), ly = LOG('y');
    const ux = unidadEje(X, d3.max(vx, Math.abs), lx), uy = unidadEje(Y, d3.max(vy, Math.abs), ly);
    const fmX = (v, paso) => (lx && ux.marca ? ux.marca(v) : fmtMarca(v, lx, paso)), fmY = (v, paso) => (ly && uy.marca ? uy.marca(v) : fmtMarca(v, ly, paso));
    const dom = (vals, k, log, ind) => {
      if (ind.tipo === 'idh' && !log) return [0, 1];
      const lo = d3.min(vals) * k, hi = d3.max(vals) * k;
      if (log) return lo === hi ? [lo / 2, hi * 2] : [lo / 1.3, hi * 1.3];
      const pad = (Math.max(hi, 0) - Math.min(lo, 0)) * 0.05 || 1;
      return [lo < 0 ? lo - pad : 0, hi + pad];
    };
    const m = { t: Math.round(fs * 2.1), r: 12, b: Math.round(fs * 3.2), l: 40 };
    // las escalas se meten media burbuja grande hacia dentro, para que las mayores no se corten en el borde
    const rMax = Math.max(12, Math.min(46, Math.min(W - 70, H - m.t - m.b) * 0.085)), pad = Math.round(rMax * 0.55);
    const y = (ly ? d3.scaleLog() : d3.scaleLinear()).domain(dom(vy, uy.k, ly, Y)).range([H - m.b - pad, m.t + pad]);
    const ty = ly ? marcasLog(y, () => fs * 2.3) : marcasLin(y, () => fs * 1.8, Math.max(2, Math.round((H - m.t - m.b) / (fs * 3.2))));
    const pasoY = ty.length > 1 ? Math.abs(ty[1] - ty[0]) : 1;
    m.l = Math.ceil(d3.max(ty, (v) => anchoTxt(fmY(v, pasoY), fs, 400, MONO)) || 20) + 12;
    const x = (lx ? d3.scaleLog() : d3.scaleLinear()).domain(dom(vx, ux.k, lx, X)).range([m.l + pad, W - m.r - pad]);
    const wx = (v, paso) => anchoTxt(fmX(v, paso), fs, 400, MONO);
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
      gE.append('text').attr('x', m.l - 6).attr('y', y(v)).attr('dy', '0.34em').attr('text-anchor', 'end').text(fmY(v, pasoY));
    });
    tx.forEach((v) => {
      gE.append('line').attr('x1', x(v)).attr('x2', x(v)).attr('y1', m.t).attr('y2', H - m.b);
      gE.append('text').attr('x', x(v)).attr('y', H - m.b + fs + 3).attr('text-anchor', 'middle').text(fmX(v, pasoX));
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
    // línea de ajuste: encima de las burbujas, recortada al marco de la gráfica
    const idClip = `cp-clip-${Math.random().toString(36).slice(2, 8)}`;
    svg.append('clipPath').attr('id', idClip).append('rect').attr('x', m.l).attr('y', m.t).attr('width', wP).attr('height', hP);
    const gAj = svg.append('g').attr('class', 'cp-ajuste').attr('clip-path', `url(#${idClip})`).attr('pointer-events', 'none');
    const gL = svg.append('g').attr('class', 'cp-etq');
    const aro = svg.append('circle').attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.5).attr('display', 'none').attr('pointer-events', 'none');
    const rad = (p) => Math.max(2, rMax * Math.sqrt(p / pmax));
    S = { svg, x, y, ux, uy, lx, ly, rad, rMax, pmax, m, W, H, fs, gTr, gB, gAj, gL, marca, aro, pts: [], cand: [], ajuste: null };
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
  // mínimos cuadrados ordinarios de y sobre x con los países dibujados ese año (sin pesos). En un eje logarítmico se usa el
  // logaritmo decimal de la cifra; en uno lineal, la cifra tal como la dice el eje. Describe la nube de ese año: no estima
  // ninguna cifra ni dice causa (build/build_veta.py > CALCULOS_DEL_VISOR).
  function ajuste(pts) {
    const tr = (v, log) => (log ? Math.log10(v) : v);
    const P = pts.map((d) => [tr(d.x * S.ux.k, S.lx), tr(d.y * S.uy.k, S.ly)]).filter(([a, b]) => isFinite(a) && isFinite(b));
    const n = P.length;
    if (n < MIN_AJUSTE) return { ok: false, n };
    const mx = d3.mean(P, (p) => p[0]), my = d3.mean(P, (p) => p[1]);
    let sxx = 0, syy = 0, sxy = 0;
    for (const [a, b] of P) { sxx += (a - mx) ** 2; syy += (b - my) ** 2; sxy += (a - mx) * (b - my); }
    if (!(sxx > 0)) return { ok: false, n };
    const b = sxy / sxx, r2 = syy > 0 ? (sxy * sxy) / (sxx * syy) : 0;
    const [x0, x1] = d3.extent(P, (p) => p[0]);
    const elas = S.lx && S.ly;
    const txt = `${elas ? 'elasticidad' : 'pendiente'} ${elas ? minus(num(b, 2)) : fmtN(b)} · R² ${num(r2, 2)} · ${n} países`;
    return { ok: true, n, a: my - b * mx, b, r2, x0, x1, elas, txt };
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
    S.gL.selectAll('*').remove();
    const cajas = [], fs = S.fs;
    // línea de ajuste del año (mínimos cuadrados sobre los países dibujados; en el eje log, sobre los logaritmos)
    S.gAj.selectAll('*').remove();
    S.ajuste = E.aj ? ajuste(pts) : null;
    if (S.ajuste?.ok) {
      const A = S.ajuste, inv = (t, log) => (log ? 10 ** t : t);
      const P0 = [S.x(inv(A.x0, S.lx)), S.y(inv(A.a + A.b * A.x0, S.ly))], P1 = [S.x(inv(A.x1, S.lx)), S.y(inv(A.a + A.b * A.x1, S.ly))];
      const ln = (c, w) => S.gAj.append('line').attr('x1', P0[0]).attr('y1', P0[1]).attr('x2', P1[0]).attr('y2', P1[1]).attr('stroke', c)
        .attr('stroke-width', w).attr('stroke-linecap', 'round');
      ln('#fff', 4.5); ln(TINTA, 1.8);
      // rótulo en la esquina de arriba que deja libre la recta (si sube, la izquierda; si baja, la derecha), con una
      // muestra de la recta delante
      const t = A.txt, { m } = S, w = anchoTxt(t, fs * 0.95, 600), sube = P1[1] <= P0[1];
      const x0 = sube ? m.l + 8 : S.W - m.r - 8 - w - 22, yy = m.t + fs + 2;
      S.gL.append('line').attr('x1', x0).attr('x2', x0 + 16).attr('y1', yy - fs * 0.35).attr('y2', yy - fs * 0.35).attr('stroke', TINTA).attr('stroke-width', 1.8);
      S.gL.append('text').attr('class', 'rotulo fuerte cp-aj-txt').attr('x', x0 + 22).attr('y', yy).text(t);
      cajas.push([x0, yy - fs, x0 + 22 + w, yy + 3]);
    }
    // rótulos de los elegidos, sin pisarse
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
    if (S.ajuste && !S.ajuste.ok) notas.push(`línea de ajuste: ${S.ajuste.n} países, no se dibuja (hacen falta ${MIN_AJUSTE})`);
    if (E.est) for (const ind of [X, Y]) if (ind.todoEst) notas.push(`${esc(ind.corto)}: su base lo da entero como estimado, sin marca por burbuja`);
    L.innerHTML = `<div class="leyenda cp-ley">${regs.join('')}${est}${tam}</div><p class="cp-cuenta">${notas.join(' · ')}</p>`;
  }
  // entidades históricas (y territorios sin población) con cifra de la base ese año en algún eje de VETA o del IRP
  function sinPoblacion(a) {
    const out = new Map();
    for (const ind of [X, Y]) {
      if (ind.tipo !== 'veta') continue;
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
    const dens = [X, Y].some((ind) => ind.tipo === 'dens') ? ' Densidad = población ÷ superficie de tierra.' : '';
    el.innerHTML = `Fuentes: ${esc(f)}; población: su base. Por habitante = cifra ÷ población del mismo año.${dens} Nada se rellena ni se interpola. `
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
      <span class="formula">densidad = población del año ÷ superficie de tierra</span>
      <p>Y la línea de ajuste, si se enciende (abajo). Nada más. El visor no estima, no rellena huecos, no interpola ni suaviza. Un país al que le falta una de las dos cifras (o la población) un año no tiene burbuja ese año: sale en la cuenta «sin cifra» y su trayectoria se corta. Entre un año y el siguiente las burbujas saltan: no se dibujan posiciones intermedias.</p>
      <p>Los ejes no se mueven al pasar los años: abarcan todas las cifras del recorrido. El recorrido acaba en el último año en que hay burbujas de la mayoría de los países (al menos el 60 % de los de los diez años anteriores).</p>
      <h3>Escala logarítmica</h3>
      <p>De partida, los dos ejes van en escala logarítmica: cada marca multiplica la anterior (por 10, o por 2 y 5), y así caben a la vez países que se separan en cientos de veces. El cero y las cifras negativas no caben en ella y se cuentan aparte; con «lineal» sí salen. El IDH, que es un índice de 0 a 1, va en lineal de partida.</p>
      <h3>Lo estimado</h3>
      <p>Con «señalar lo estimado», la burbuja sale <b>blanca con el borde de color</b> cuando alguna de sus dos cifras la estima su base (estado «estimado» o «cero por regla»), y el tramo de la trayectoria, a trazos. El PIB por habitante lleva el estado de la base del PIB. El PIB total y el IDH de la base curada los dan sus bases enteros como estimados: con ellos la marca no distinguiría nada, así que no se señala burbuja a burbuja y la leyenda lo dice. La densidad es estimada si lo es la superficie. Las cuentas del IRP no dan estado por cifra y no se señalan. La población no lleva estado. El estado de cada cifra sale siempre al pasar el ratón.</p>
      <h3>Por habitante o total</h3>
      <p>Las series de VETA, el PIB y las cuentas del IRP se pueden ver por habitante o en total, eje a eje. En total, el eje dice la cifra con su unidad (toneladas, petajulios o la del producto; el PIB, en dólares de 2011). La población es la de la base de población, la misma que da el área de las burbujas; la densidad divide la población de cada año entre la superficie de tierra de hoy del país (una cifra fija de la base de población). Sin superficie, no hay densidad. La superficie de Jersey y la de Kosovo son de Statistics Jersey y de la Agencia de Estadística de Kosovo, y de ellas salen las de Guernsey y Serbia (sin Kosovo): se enseñan citando su fuente, que sale al pasar el ratón, y no se redistribuyen en ninguna descarga. Nunca se juntan unidades distintas en un eje.</p>
      <h3>La línea de ajuste</h3>
      <p>Con «línea de ajuste», una recta de mínimos cuadrados sobre los países dibujados en el año que se ve: sobre los logaritmos en un eje logarítmico y sobre la cifra en uno lineal. El rótulo da la pendiente (con los dos ejes en log, la elasticidad: cuánto sube en porcentaje lo de arriba por cada 1 % más de lo de abajo), el R² (qué parte de la dispersión recoge la recta, de 0 a 1) y cuántos países entran. Los ceros y negativos no caben en log y no entran. Con menos de ${MIN_AJUSTE} países no se dibuja. Se recalcula en cada año. <b>Es una descripción de la nube de puntos de ese año: no estima ninguna cifra ni dice causa.</b></p>
      <h3>Los materiales</h3>
      <p>Las familias que se pueden sumar son las que tienen una sola base física: la <b>biomasa agraria</b> (los cultivos primarios de la base agraria, en toneladas de peso fresco; sin pastos, residuos ni madera) y los <b>combustibles fósiles</b> (carbón, petróleo y gas, en petajulios). Los minerales no se suman entre materiales: un mineral es siempre una serie propia, un producto en una etapa (por ejemplo, el cobre contenido en lo que sale de la mina).</p>
      <p>El consumo aparente es extracción + importación − exportación, donde están las tres.</p>
      <h3>Las cuentas del IRP de la ONU, otra base</h3>
      <p>Las cuentas de flujos de materiales del Panel Internacional de Recursos (edición 2021, 1970-2019, toneladas) son otra base: su biomasa incluye pastos, residuos y madera, y sus metales van en mena bruta. No se mezclan con las series de VETA: un eje es de una base o de la otra. «Todos los materiales» es la suma de sus cuatro familias, solo en los años en que las cuatro tienen cifra. El IRP da cero, no un hueco, a los países salidos de la URSS, Yugoslavia y Checoslovaquia antes de su independencia: en escala lineal salen en cero.</p>
      <h3>Las entidades históricas</h3>
      <p>La base de minerales trata la URSS, Yugoslavia, la India británica y otras entidades históricas como territorio propio, y aquí nunca se reparten entre países de hoy. Como no tienen población en las bases de VETA, no tienen cifra por habitante ni burbuja (la leyenda dice cuáles tienen cifra cada año). Mientras existen, sus países de hoy no tienen cifra de minerales.</p>
      <h3>Fuentes</h3>
      <p>Bases de VETA de Juan Infante-Amate y su equipo: agraria, de combustibles fósiles y de minerales; base de población (con su superficie de tierra); base del PIB (dólares internacionales de 2011, paridad de poder adquisitivo; la misma que CHE); IDH de la base curada e IDH aumentado histórico (fórmula de Prados de la Escosura); cuentas de flujos de materiales del IRP de la ONU. Cifras de trabajo, provisionales.</p>`;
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
    const actual = RAPIDAS.findIndex(([, v]) => v.x === E.x && v.y === E.y && (!v.fx || v.fx === E.fx) && (!v.fy || v.fy === E.fy)
      && (!X.medidas || (v.mx || 'pc') === E.mx) && (!Y.medidas || (v.my || 'pc') === E.my));
    let h = paso('Vista rápida', true) + grupo('rap', RAPIDAS.map(([t], k) => [k, t]), actual);
    for (const k of ['x', 'y']) {
      const ind = k === 'x' ? X : Y, id = E[k];
      const val = ind.tipo === 'veta' && !id.startsWith('fam:') ? 'prod' : id;
      const o = (v, t) => `<option value="${v}"${v === val ? ' selected' : ''}>${t}</option>`;
      h += paso(k === 'x' ? 'Eje horizontal' : 'Eje vertical')
        + `<label class="an-campo"><span>Indicador</span><select data-ind="${k}" aria-label="indicador del eje ${k === 'x' ? 'horizontal' : 'vertical'}">`
        + `<optgroup label="Población, economía y bienestar">${o('pob', 'Población')}${o('dens', 'Densidad de población')}${o('pib', 'PIB')}${o('idh', 'IDH')}${o('idha', 'IDH aumentado (histórico)')}</optgroup>`
        + `<optgroup label="Bases de VETA">${o('fam:biomasa', 'Biomasa agraria (todos los cultivos)')}${o('fam:fosiles', 'Combustibles fósiles (carbón, petróleo y gas)')}${o('prod', 'Un producto…')}</optgroup>`
        + `<optgroup label="IRP de la ONU, otra base (1970-2019)">${['total', ...IRP_FAMS].map((c) => o(`irp:${c}`, cap(IRP_CAT[c]))).join('')}</optgroup>`
        + '</select></label>';
      if (val === 'prod') {
        h += `<div class="an-elegido"><b>${esc(ind.p.nombre)}</b><small>${esc([ind.p.detalle, ind.p.categoria, ind.p.unidad === 'PJ' ? 'petajulios' : ind.p.unidad === 't' ? 'toneladas' : ind.p.unidad].filter(Boolean).join(' · '))}</small></div>`
          + `<div class="an-buscar"><input type="search" data-pb="${k}" placeholder="buscar otro producto…" autocomplete="off" aria-label="buscar producto"></div><div class="an-sug" data-ps="${k}"></div>`;
      }
      if (ind.flujos?.length > 1) {
        h += grupo(`f${k}`, ind.flujos.map((f) => [f, ind.tipo === 'irp' ? (f === 'consumo' ? 'Consumo (DMC)' : 'Extracción') : cap(flNom(ind.p, f))]), ind.fl);
      }
      if (ind.medidas) {
        h += `<div class="cp-esc"><span>Medida</span><div class="seg" data-g="m${k}">${[['pc', 'por habitante'], ['tot', 'total']].map(([v, t]) => `<button type="button" data-k="${v}" aria-pressed="${v === (k === 'x' ? E.mx : E.my)}">${t}</button>`).join('')}</div></div>`;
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
      + `<label class="an-fila"><input type="checkbox" id="cp-aj"${E.aj ? ' checked' : ''}> línea de ajuste</label>`
      + `<label class="an-campo"><span>Resaltar una región</span><select id="cp-reg"><option value="">todas</option>${REGIONES.map((r) => `<option value="${r}"${r === E.reg ? ' selected' : ''}>${REGION_ES[r]}</option>`).join('')}</select></label>`;
    ctx.opciones.innerHTML = `<div class="an-opc cp-opc">${h}</div>`;
    const O = ctx.opciones;
    O.querySelectorAll('[data-info]').forEach((b) => b.addEventListener('click', abrirAyuda));
    O.querySelectorAll('.pastillas button, .seg button').forEach((b) => b.addEventListener('click', () => {
      const g = b.parentElement.dataset.g, k = b.dataset.k;
      if (g === 'rap') {
        const v = RAPIDAS[+k][1];
        Object.assign(E, { x: v.x, y: v.y, fx: v.fx || E.fx, fy: v.fy || E.fy, mx: v.mx || 'pc', my: v.my || 'pc', lx: null, ly: null, aj: !!v.aj });
        pintarTodo();
      } else if (g === 'fx' || g === 'fy' || g === 'mx' || g === 'my') { E[g] = k; pintarTodo(); }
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
      [E.x, E.y] = [E.y, E.x]; [E.fx, E.fy] = [E.fy, E.fx]; [E.lx, E.ly] = [E.ly, E.lx]; [E.mx, E.my] = [E.my, E.mx];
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
    O.querySelector('#cp-aj').addEventListener('change', (ev) => { E.aj = ev.target.checked; guardar(); pintarAnio(); });
    O.querySelector('#cp-reg').addEventListener('change', (ev) => { E.reg = ev.target.value; guardar(); pintarAnio(); });
  }

  // ───────── carga y pintado completo (tras cambiar un indicador) ─────────
  async function pintarTodo() {
    const tok = ++TOK;
    parar();
    tip(null);
    const plot = ctx.grafica.querySelector('.g-plot');
    try {
      const [x, y] = await Promise.all([prepararInd(E.x, E.fx, E.mx), prepararInd(E.y, E.fy, E.my)]);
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

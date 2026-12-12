// VETA · Análisis «Focos y países extractivistas» (módulo de analisis.html?a=extractivismo).
//
// Califica cada par país × producto, por década o por año, con las tres condiciones de Gudynas (2015, p. 17):
// volumen alto, destino exportador (≥ 50 % de lo extraído) y escaso procesamiento. Alternativa: grados continuos a la
// manera de Kröger (2022), sin umbrales. Umbrales de volumen tomados del documento de trabajo «Sin transición material»
// (cuota mundial ≥ 1 %; cultivos a granel ≥ 1 Mt exportado al año; balance de masas para seis metales).
//
// El visor no estima nada: solo suma años, divide (cuota mundial, exportado ÷ extraído), resta (exportación neta;
// balance = producción de mina − consumo aparente de refinado, ambos en contenido de metal y de la base) y ordena.
// Lee los ficheros de producto de data/ (sin caché de módulo) y se queda con un resumen por par y año.
//
// Ronda 3 (6-dic-2026): «Mapa de focos» (vista por defecto: pictogramas de los recursos que hacen foco en cada país,
// por década, año o tramo) y «Países extractivos» (dispersión cuota mundial o extracción por habitante frente a parte
// exportada, con el cuadrante de los dos umbrales, la lista de esos países y su mapa). Por habitante: extracción ÷
// población, dividido por lo mismo del mundo (población mundial = suma de los países de hoy de la base de población).
import {
  valor, cantidad, num, pct, tip, esc, slug, REGION_ES, REGIONES, HEX, geoMundo, centroidePrincipal, PUNTOS_EXTRA, resumenPais,
} from '../comun.js';
import { claveIcono, fichaSVG, pintarFicha, esMetal } from '../iconos.js';

// Se aplica al numerador que realmente interviene en ese indicador.
// El código 2 corresponde al cero por regla, como en la vista de Series.
export function usaEstimacion(par, k, balance, neto) {
  const estimado = e => e === 1 || e === 2;
  return estimado(par.eP[k]) || (balance ? estimado(par.eC?.[k]) :
    estimado(par.eX?.[k]) || (neto && estimado(par.eM?.[k])));
}
export function denominador(mundo, anio, suma, n) {
  if (n < 3) return 0;
  const solape = mundo?.solape?.[anio - mundo.a0] || 0;
  return Math.max(valor(mundo, anio) || 0, suma - solape);
}

export const meta = {
  id: 'extractivismo', titulo: 'Focos y países extractivistas',
  resumen: 'criterios de Gudynas y otros: volumen, destino exportador y procesado', grupo: 'Extractivismo',
};

// ───────── constantes ─────────
const FAM = HEX.claro;
const FAM_ORD = ['biomasa', 'metales', 'minerales', 'fosiles'];
const FAM_LETRA = { biomasa: 'b', metales: 'm', minerales: 'n', fosiles: 'f' };
const FAM_NOM = { biomasa: 'Biomasa agraria', metales: 'Minerales metálicos', minerales: 'Minerales no metálicos', fosiles: 'Combustibles fósiles' };
const FAM_CORTO = { biomasa: 'biomasa', metales: 'metales', minerales: 'no metálicos', fosiles: 'fósiles' };
const C_MEDIDO = '#ebe7de', C_UNA = '#c9c3b6', C_TINTA = '#14181d', C_GRIS = '#5f6873', C_FILA = '#f6f3ec';
// siete grados: una sola tinta de claro a oscuro (secuencial)
const RAMPA = [0, 1, 2, 3, 4, 5, 6].map((g) => d3.interpolateLab('#f4e3cf', '#5a1d07')((g + 0.6) / 6.6));
// seis metales cuya producción de mina va en contenido y cuyo comercio de concentrados va en masa bruta: balance de masas
const BALANCE = {
  'min:copper__mine_content': 'min:copper__refined', 'min:lead__mine_content': 'min:lead__refined',
  'min:zinc__mine_content': 'min:zinc__refined', 'min:tin__mine_content': 'min:tin__refined',
  'min:nickel__mine_content': 'min:nickel__refined', 'min:cobalt__mine_content': 'min:cobalt__refined',
};
// fuera: azufre recuperado en refinerías (no es extracción); mena bruta frente a concentrados (productos distintos)
const EXCLUIR = new Set(['min:sulfur__crude', 'min:copper__ore', 'min:antimony__ore']);
// nitrato natural: producción y exportación en la misma masa bruta, aunque la base no calcule su consumo aparente
const EXTRA = new Set(['min:sodium_nitrate__crude']);
const NOMBRE_ESP = {
  'min:aluminium__ore': 'Bauxita', 'min:chromium__ore': 'Cromita', 'min:titanium__ore': 'Minerales de titanio',
  'min:zirconium__ore': 'Circón', 'min:phosphate__crude': 'Roca fosfórica', 'min:magnesium__crude': 'Magnesita',
  'min:boron__crude': 'Boratos', 'min:diamond__rough_carats': 'Diamante en bruto', 'min:rare_earths__ore': 'Tierras raras',
  'min:sodium_nitrate__crude': 'Nitrato natural', 'min:potash__crude': 'Sales potásicas', 'min:asbestos__crude': 'Amianto',
};
const ABREV = {
  USA: 'EE. UU.', COD: 'R. D. del Congo', CAF: 'R. Centroafricana', DOM: 'R. Dominicana', ARE: 'Emiratos Árabes',
  PNG: 'Papúa N. Guinea', BIH: 'Bosnia', KOR: 'Corea del Sur', PRK: 'Corea del Norte', GBR: 'Reino Unido',
  IND_BRITISH: 'India británica', DEU_PRE1949: 'Alemania (–1948)', DEU_W: 'Alemania Occ.', DDR: 'Alemania Or.',
  RHODESIA_NYASALAND: 'Rodesia y Nyasalandia', FRENCH_WEST_AFRICA: 'África Occ. Francesa', SUN: 'URSS',
  FRENCH_EQUATORIAL_AFRICA: 'África Ecuat. Francesa', COD_RWA_1951: 'Congo belga (con R.-U.)', RUS_EMPIRE: 'Imperio ruso',
  STRAITS_SETTLEMENTS: 'Estrechos (Malaca)', DEI_OUTER_ISLANDS: 'Indias Neerl. (otras islas)', AUSTRIA_HUNGARY: 'Austria-Hungría',
  AUT_CISLEITHANIA: 'Austria (Cisleitania)', HUN_TRANSLEITHANIA: 'Hungría (Transleitania)', ETH_PRE1993: 'Etiopía (–1992)',
  SDN_PRE2011: 'Sudán (–2010)', PAK_PRE1972: 'Pakistán (–1971)', MAR_SPANISH_ZONE: 'Marruecos (zona esp.)',
  MAR_FRENCH_ZONE: 'Marruecos (zona fr.)', KOR_UNDIVIDED: 'Corea (sin dividir)', NFL: 'Terranova', MALAYA: 'Malaya',
  JPN_WITH_KOREA: 'Japón con Corea', ROU_1919_1940: 'Gran Rumanía', POL_1919_1944: 'Polonia (1919-44)',
  VNM: 'Vietnam', LAO: 'Laos', SYR: 'Siria', IRN: 'Irán', TZA: 'Tanzania', BOL: 'Bolivia', VEN: 'Venezuela', RUS: 'Rusia',
};
const SUGERIDOS = ['CHL', 'BOL', 'PER', 'BRA', 'ARG', 'VEN', 'MYS', 'IDN', 'NGA', 'ZMB', 'COD', 'AUS', 'SAU', 'ESP'];
// tres niveles con criterios distintos y las mismas seis vistas en cada uno
const NIVELES = [
  ['focos', 'Focos de extracción', 'país × producto'], ['familias', 'Familias', 'país × familia'], ['paises', 'Países extractivos', 'país'],
];
const VISTAS = [['mapa', 'Mapa'], ['graf', 'Gráficas'], ['decadas', 'Décadas'], ['episodios', 'Episodios'], ['anio', 'Un año'], ['pais', 'Un país']];
const VISTA_VIEJA = { paises: 'graf', ranking: 'anio', cuadro: 'graf', criterios: 'mapa' };
const CON_EPOCA = ['mapa', 'graf'];
// países: cuántos criterios cumple (1, 2, 3), una sola tinta de naranja claro a rojo sangre (secuencial)
const RAMPA_PAIS = [0.22, 0.55, 0.92].map((t) => d3.interpolateLab('#fbe0c8', '#9e1b22')(t));
const CRIT = { A: ['F', 'muchos focos'], B: ['P', 'un foco que pesa'], C: ['E', 'exportación dominante'] };
// mapa: papel y tierra (sin azul de océano: tinta y papel, como el resto de VETA)
const OCEANO = '#f3f1ec', RETICULA = '#e6e1d7', TIERRA = '#e0d9cb', BORDE = '#f8f6f1';
const lcg = (s) => () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
const fin = Number.isFinite;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pc = (x, d) => pct(x, d ?? (Math.abs(x) < 0.01 ? 2 : Math.abs(x) < 0.1 ? 1 : 0));

function ponerCss() {
  if (document.querySelector('link[data-xv-css]')) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = 'css/analisis_extractivismo.css'; l.dataset.xvCss = '1';
  document.head.appendChild(l);
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
export async function montar(ctx) {
  ponerCss();
  const { I } = ctx;
  const pGeo = geoMundo();
  const A0 = I.ventana[0], A1 = I.ventana[1], NA = A1 - A0 + 1;
  const AGREG = new Set(I.territorios.filter((t) => t.tipo === 'agregado').map((t) => t.id));
  const nomT = (id) => I.terr.get(id)?.nombre || id;
  const etqT = (id) => { const s = ABREV[id] || nomT(id).replace(/\s*\(.*\)\s*$/, ''); return s.length > 24 ? s.slice(0, 22) + '…' : s; };
  const regionT = (id) => I.terr.get(id)?.region_m || null;
  function nomP(p) {
    if (NOMBRE_ESP[p.id]) return NOMBRE_ESP[p.id];
    if (p.base !== 'minerales') return p.nombre;
    const suf = p.id.split('__')[1] || '';
    if (suf === 'mine_content') return `${p.nombre} (contenido)`;
    if (suf === 'ore') return `${p.nombre} (mena)`;
    return p.nombre;
  }

  // ───────── estado (en la URL; claves con prefijo x) ─────────
  const P = ctx.param;
  const numP = (k, d, ok) => { const v = +P(k, d); return ok.includes(v) ? v : d; };
  const vistaUrl = VISTA_VIEJA[P('xv')] || P('xv');
  const E = {
    nivel: NIVELES.some(([k]) => k === P('xlv')) ? P('xlv') : P('xpu') === 'total' ? 'familias' : 'focos',
    vista: VISTAS.some(([k]) => k === vistaUrl) ? vistaUrl : 'mapa',
    gr: P('xgr') === 'cuadro' || P('xv') === 'cuadro' ? 'cuadro' : 'disp',
    nf: numP('xnf', 3, [2, 3, 4, 5]), wp: numP('xwp', 10, [5, 10, 20, 30]), regla: numP('xrg', 1, [1, 2, 3]), spx: numP('xsp', 50, [40, 50, 60]),
    per: ['decada', 'anio', 'tramo'].includes(P('xpe')) ? P('xpe') : 'decada',
    dj: +P('xdj') || null, t0: +P('xt0') || null, t1: +P('xt1') || null,
    icn: numP('xi', 5, [0, 3, 5, 8]),
    pu: P('xpu') === 'prod' ? 'prod' : 'todo',
    pan: P('xpa') === 'familia' ? 'familia' : 'juntas',
    eje: P('xx') === 'hab' ? 'hab' : 'cuota',
    hab: numP('xh', 1, [1, 2, 5, 10]),
    modo: P('xm') === 'grados' ? 'grados' : 'umbral',
    w: numP('xw', 1, [0.1, 0.5, 1, 2, 5]),
    granel: numP('xg', 1, [0, 0.1, 0.5, 1, 2]),
    s: numP('xs', 50, [40, 50, 60]),
    neto: P('xn') === '1', balance: P('xb') !== '0', sinCA: P('xc') === '1',
    fams: new Set(FAM_ORD.filter((f) => (P('xf') ?? 'bmnf').includes(FAM_LETRA[f]))),
    region: REGIONES.includes(P('xr')) ? P('xr') : 'todas',
    orden: ['inicio', 'decadas', 'nombre', 'region'].includes(P('xo')) ? P('xo') : 'inicio',
    est: P('xe') !== '0', comb: P('xk') === 'casi' ? 'casi' : 'vez', escala: P('xl') === 'rel' ? 'rel' : 'log', obs: P('xo2') === '1',
    gmin: numP('xgm', 5, [1, 2, 3, 4, 5, 6]), dmin: numP('xd', 1, [1, 2, 3, 5]),
    anio: +P('xa') || null, pais: I.terr.has(P('xp')) ? P('xp') : 'CHL', pag: 0, play: null,
  };
  if (!E.fams.size) FAM_ORD.forEach((f) => E.fams.add(f));
  function guardar() {
    const S = ctx.ponerParam;
    S('xlv', E.nivel === 'focos' ? null : E.nivel); S('xv', E.vista === 'mapa' ? null : E.vista); S('xm', E.modo === 'umbral' ? null : E.modo);
    S('xgr', E.gr === 'disp' ? null : E.gr); S('xnf', E.nf === 3 ? null : E.nf); S('xwp', E.wp === 10 ? null : E.wp);
    S('xrg', E.regla === 1 ? null : E.regla); S('xsp', E.spx === 50 ? null : E.spx);
    const ultDec = R.decs.length ? R.decs[R.decs.length - 1].a : null;
    S('xpe', E.per === 'decada' ? null : E.per); S('xdj', E.per === 'decada' && E.dj !== ultDec ? E.dj : null);
    S('xt0', E.per === 'tramo' ? E.t0 : null); S('xt1', E.per === 'tramo' ? E.t1 : null);
    S('xi', E.icn === 5 ? null : E.icn); S('xpu', E.pu === 'todo' ? null : E.pu); S('xpa', E.pan === 'juntas' ? null : E.pan);
    S('xx', E.eje === 'cuota' ? null : E.eje); S('xh', E.hab === 1 ? null : E.hab);
    S('xw', E.w === 1 ? null : E.w); S('xg', E.granel === 1 ? null : E.granel); S('xs', E.s === 50 ? null : E.s);
    S('xn', E.neto ? 1 : null); S('xb', E.balance ? null : 0); S('xc', E.sinCA ? 1 : null);
    const f = FAM_ORD.filter((x) => E.fams.has(x)).map((x) => FAM_LETRA[x]).join('');
    S('xf', f === 'bmnf' ? null : f); S('xr', E.region === 'todas' ? null : E.region); S('xo', E.orden === 'inicio' ? null : E.orden);
    S('xe', E.est ? null : 0); S('xk', E.comb === 'vez' ? null : E.comb); S('xl', E.escala === 'log' ? null : E.escala); S('xo2', E.obs ? 1 : null); S('xgm', E.gmin === 5 ? null : E.gmin);
    S('xd', E.dmin === 1 ? null : E.dmin); S('xa', E.anio && E.anio !== R.a1 ? E.anio : null); S('xp', E.pais === 'CHL' ? null : E.pais);
  }

  // ───────── esqueleto ─────────
  ctx.grafica.innerHTML = `<div class="xv-marco">
    <div class="xv-cab xv-cab-pag"><div class="xv-ley"></div><span class="xv-aviso-carga"></span><div class="xv-pager"></div></div>
    <div class="xv-plot"></div>
    <div class="xv-anios" hidden></div></div>`;
  const $g = (s) => ctx.grafica.querySelector(s);
  const elCab = $g('.xv-cab'), elLey = $g('.xv-ley'), elEst = $g('.xv-aviso-carga'), elPag = $g('.xv-pager'), elPlot = $g('.xv-plot'), elAnios = $g('.xv-anios');
  elPlot.innerHTML = `<div class="xv-carga"><span>Leyendo los ficheros de producto de las tres bases…</span><div class="barra"><i></i></div></div>`;
  const ver = (k) => I.entradas?.[k]?.version || '';
  ctx.pie.innerHTML = `Cálculo del visor sobre las bases de minerales (${esc(ver('min_long'))}), combustibles fósiles (${esc(ver('fos_long'))}) y agraria de VETA:
    sumas de años, cuotas sobre el total mundial y cocientes exportado ÷ extraído, sin estimar nada. Criterios de Gudynas (2015) con los umbrales
    del documento de trabajo «Sin transición material»; grados a la manera de Kröger (2022). Ver «Criterios».`;

  // ───────── qué productos entran ─────────
  const esBal = (p) => !!BALANCE[p.id];
  const candidatos = I.productos.filter((p) => {
    if (p.agregado_visor || p.agregado || !p.extraccion || !p.flujos?.includes('produccion')) return false;
    if (p.base === 'fosiles') return p.id.startsWith('fos:') && p.flujos.includes('exportaciones');
    if (p.base === 'minerales') return p.etapa === 'sin procesar' && !EXCLUIR.has(p.id) && (p.flujos.includes('exportaciones') || esBal(p));
    if (p.base === 'agricultura') return p.en_total === 'biomasa' && p.flujos.includes('exportaciones');
    return false;
  });
  // «seguro»: producción y comercio en la misma base física (la base calcula su consumo aparente), o caso declarado
  const seguro = (p) => p.base !== 'minerales' || p.flujos.includes('consumo') || EXTRA.has(p.id) || (E.balance && esBal(p));

  // ───────── lectura y resumen por par ─────────
  const D = [];   // un registro por producto: {p, fam, den, pares:[{t, P, X, M, XB, eP, eX}]}
  const DT = [];  // lo mismo para los dos totales de familia del visor: biomasa (t) y fósiles (PJ)
  const leer = (pid) => fetch(`data/productos/${slug(pid)}.json`).then((r) => { if (!r.ok) throw new Error(`${r.status} ${pid}`); return r.json(); });
  function serie(s) {
    const v = new Float32Array(NA).fill(NaN), e = new Uint8Array(NA);
    if (!s) return { v, e };
    for (let i = 0; i < s.v.length; i++) {
      const k = s.a0 + i - A0, x = s.v[i];
      if (k < 0 || k >= NA || x == null) continue;
      v[k] = x; const c = s.e?.[i]; e[k] = c === 'e' ? 1 : c === 'z' ? 2 : c === 'd' ? 3 : 0;
    }
    return { v, e };
  }
  function digerir(p, f, fr) {
    const fl = f.flujos || {}, prod = fl.produccion || {}, ex = fl.exportaciones || {}, im = fl.importaciones || {};
    const ca = fr?.flujos?.consumo || null, Wm = f.mundo?.produccion;
    const S = new Float64Array(NA), N = new Int16Array(NA);
    for (const [t, s] of Object.entries(prod)) {
      if (AGREG.has(t)) continue;
      for (let i = 0; i < s.v.length; i++) { const v = s.v[i], k = s.a0 + i - A0; if (v > 0 && k >= 0 && k < NA) { S[k] += v; N[k]++; } }
    }
    // total mundial: el de la base (o la suma de países que hace el visor en agricultura); si la suma de territorios lo
    // supera (total parcial, fronteras que se solapan), la suma; solo con tres o más territorios con cifra
    const den = new Float64Array(NA);
    for (let k = 0; k < NA; k++) den[k] = denominador(Wm, A0 + k, S[k], N[k]);
    const pares = [];
    for (const [t, sp] of Object.entries(prod)) {
      if (AGREG.has(t) || !I.terr.has(t)) continue;
      const sx = ex[t], sc = ca?.[t];
      if (!sx && !sc) continue;
      const Ps = serie(sp), Xs = sx ? serie(sx) : null, Ms = im[t] ? serie(im[t]) : null;
      let XB = null, eC = null;
      if (sc) {
        const C = serie(sc); eC = C.e; XB = new Float32Array(NA).fill(NaN);
        for (let k = 0; k < NA; k++) if (Ps.v[k] > 0 && fin(C.v[k])) XB[k] = Ps.v[k] - C.v[k];
      }
      let alguno = false;
      for (let k = 0; k < NA && !alguno; k++) if (Ps.v[k] > 0 && den[k] > 0 && ((Xs && fin(Xs.v[k])) || (XB && fin(XB[k])))) alguno = true;
      if (alguno) pares.push({ t, P: Ps.v, eP: Ps.e, X: Xs?.v || null, eX: Xs?.e || null, M: Ms?.v || null, eM: Ms?.e || null, eC, XB });
    }
    return { p, fam: p.familia, den, pares, unidad: p.unidad };
  }
  async function enLotes(items, n, fn, avance) {
    let i = 0, hechos = 0;
    const obrero = async () => {
      while (i < items.length) {
        const it = items[i++];
        try { await fn(it); } catch (e) { console.warn('extractivismo:', it?.id || it, e.message); }
        avance?.(++hechos, items.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(n, items.length) }, obrero));
  }

  // ───────── cálculo ─────────
  const R = { a1: null, decs: [], u: [], uP: [], uT: [], clave: '', anual: new Map(), wsAnual: {}, cnt: null, tramo: new Map(), tot: new Map() };
  const opc = () => ({ w: E.w / 100, s: E.s / 100, granel: E.granel, neto: E.neto, balance: E.balance, comb: E.comb, escala: E.escala, obs: E.obs });
  // fuente de las unidades: P = pares país × producto (focos y países), T = pares país × familia (familias)
  const srcNivel = () => (E.nivel === 'familias' ? 'T' : 'P');
  const listaDe = (src) => (src === 'T' ? DT.filter((d) => E.fams.has(d.fam)) : D.filter((d) => E.fams.has(d.fam) && (seguro(d.p) || E.sinCA)));
  const incluidos = () => listaDe(srcNivel());

  function evaluar(d, par, a, b, O, minN) {
    let sP = 0, sW = 0, nP = 0, sx = 0, sp = 0, nS = 0, est = 0, sX = 0, nX = 0;
    const usaB = O.balance && !!par.XB;
    for (let k = Math.max(0, a - A0); k <= Math.min(NA - 1, b - A0); k++) {
      const p = par.P[k];
      if (!(p > 0)) continue;
      const estimado = usaEstimacion(par, k, usaB, O.neto || d.fam === 'fosiles');
      if (O.obs && estimado) continue;
      if (d.den[k] > 0) { sP += p; sW += d.den[k]; nP++; }
      let x = NaN;
      if (usaB) x = par.XB[k];
      // En fósiles, siempre neta: la exportación de la base lleva derivados y la reexportación de los centros de refino y
      // de puerto (nota de la base de fósiles); en bruto, Países Bajos o Singapur saldrían como extractivistas.
      else if (par.X) { x = par.X[k]; if (O.neto || d.fam === 'fosiles') x = par.M ? x - par.M[k] : NaN; }
      if (fin(x)) { sx += x; sp += p; nS++; if (estimado) est++; }
      if (par.X && fin(par.X[k])) { sX += par.X[k]; nX++; }
    }
    if (nS < minN || !nP) return null;
    return { d, par, w: sP / sW, s: sx / sp, xm: nX ? sX / nX : null, pm: sP / nP, nS, fe: est / nS, bal: usaB, a, b };
  }
  function juzgar(u, O) {
    // el umbral de granel es para cultivos sueltos: no se aplica al total de la biomasa
    const granelOk = u.d.fam !== 'biomasa' || u.d.p.agregado_visor || !O.granel || (u.xm != null && u.xm >= O.granel * 1e6);
    u.volW = u.w >= O.w; u.volG = granelOk;
    u.vol = u.volW && granelOk; u.exp = u.s >= O.s; u.foco = u.vol && u.exp;
    u.n = (u.vol ? 1 : 0) + (u.exp ? 1 : 0);
  }
  // Grados. Volumen: cuota mundial en escala logarítmica fija (0 con el 0,1 % del mundo, 1 con el 50 %) o posición de la
  // cuota entre todos los pares medidos del mismo periodo (relativa al conjunto, como pide Kröger); en cultivos, × la
  // exportación ÷ el umbral de granel. Destino: parte exportada con tope 1. Se combinan y se reparten en siete grados.
  const L0 = Math.log10(0.001), L1 = Math.log10(0.5);
  function graduar(units, O, ws) {
    if (O.escala === 'rel') ws = ws || units.map((u) => u.w).sort((x, y) => x - y);
    const n = ws?.length || 0;
    for (const u of units) {
      let v;
      if (O.escala === 'rel') { const lo = d3.bisectLeft(ws, u.w), hi = d3.bisectRight(ws, u.w); v = n > 1 ? ((lo + hi - 1) / 2) / (n - 1) : 1; }
      else v = u.w > 0 ? clamp((Math.log10(u.w) - L0) / (L1 - L0), 0, 1) : 0;
      if (u.d.fam === 'biomasa' && O.granel) v *= Math.min(1, (u.xm || 0) / (O.granel * 1e6));
      const e = clamp(u.s, 0, 1);
      u.v = v; u.e = e; u.sc = O.comb === 'casi' ? (v + e) / 2 : Math.sqrt(v * e);
      u.g = Math.min(6, Math.floor(u.sc * 7));
    }
  }
  const califica = (u) => (E.modo === 'umbral' ? u.foco : u.g >= E.gmin);

  function ultimoBuenoGlobal() {
    // último año con al menos el 60 % de los pares medidos del máximo de los diez años anteriores (la regla de a1_bueno)
    const cnt = new Int32Array(NA);
    for (const d of listaDe('P')) for (const par of d.pares) for (let k = 0; k < NA; k++) {
      if (par.P[k] > 0 && d.den[k] > 0 && ((par.X && fin(par.X[k])) || (par.XB && fin(par.XB[k])))) cnt[k]++;
    }
    R.cnt = cnt;
    let a1 = A1;
    for (let k = NA - 1; k >= 10; k--) {
      let mx = 0; for (let j = k - 10; j < k; j++) mx = Math.max(mx, cnt[j]);
      if (cnt[k] > 0 && cnt[k] >= 0.6 * mx) { a1 = A0 + k; break; }
    }
    return a1;
  }

  function calcular() {
    const O = opc();
    R.a1 = ultimoBuenoGlobal();
    R.decs = [];
    for (let a = Math.floor(A0 / 10) * 10; a <= R.a1; a += 10) {
      const b = Math.min(a + 9, R.a1);
      R.decs.push({ a, b, etq: b < a + 9 ? `${a}-${String(b).slice(2)}` : `${a}s` });
    }
    const porFuente = (src) => {
      const out = [], porDec = R.decs.map(() => []);
      for (const d of listaDe(src)) for (const par of d.pares) {
        const dec = R.decs.map((pr, j) => {
          const u = evaluar(d, par, pr.a, pr.b, O, Math.min(3, pr.b - pr.a + 1));
          if (u) { juzgar(u, O); porDec[j].push(u); }
          return u;
        });
        if (dec.some(Boolean)) out.push({ d, par, dec });
      }
      porDec.forEach((us) => graduar(us, O));
      return out;
    };
    R.uP = porFuente('P'); R.uT = porFuente('T');
    ponerNivel();
    R.anual.clear(); R.wsAnual = {}; R.tramo.clear(); R.tot.clear();
    R.clave = JSON.stringify([O, [...E.fams], E.sinCA, E.modo, D.length, DT.length]);
    if (!E.anio || E.anio > R.a1) E.anio = R.a1;
    if (E.anio < A0) E.anio = A0;
    if (!R.decs.some((pr) => pr.a === E.dj)) E.dj = R.decs[R.decs.length - 1].a;
    E.t1 = clamp(E.t1 || R.a1, A0, R.a1); E.t0 = clamp(E.t0 || Math.max(A0, E.t1 - 19), A0, E.t1);
  }
  // ───────── época (década, año o tramo) para el mapa y los países ─────────
  function epoca() {
    if (E.per === 'anio') return { a: E.anio, b: E.anio, etq: String(E.anio), largo: `en ${E.anio}`, clave: `a${E.anio}` };
    if (E.per === 'tramo') return { a: E.t0, b: E.t1, etq: `${E.t0}-${E.t1}`, largo: `entre ${E.t0} y ${E.t1}`, clave: `t${E.t0}-${E.t1}` };
    const j = Math.max(0, R.decs.findIndex((pr) => pr.a === E.dj)), pr = R.decs[j];
    const etq = pr.b > pr.a ? `${pr.a}-${pr.b}` : String(pr.a);
    return { a: pr.a, b: pr.b, j, etq, largo: pr.b === pr.a + 9 ? `en la década de ${pr.a}` : `en ${pr.a}-${pr.b}`, clave: `d${pr.a}` };
  }
  function evaluarTramo(lista, a, b) {
    const O = opc(), us = [], minN = Math.min(3, b - a + 1);
    for (const d of lista) for (const par of d.pares) { const u = evaluar(d, par, a, b, O, minN); if (u) { juzgar(u, O); us.push(u); } }
    graduar(us, O);
    return us;
  }
  function ponerNivel() { R.u = srcNivel() === 'T' ? R.uT : R.uP; }
  // unidades (pares evaluados) de una fuente en una época; las décadas ya están calculadas, años y tramos se guardan
  function unidadesDe(src, ep = epoca()) {
    if (ep.j != null && E.per === 'decada') return (src === 'T' ? R.uT : R.uP).map((r) => r.dec[ep.j]).filter(Boolean);
    if (ep.a === ep.b) return unidadesAnio(ep.a, src);
    const k = src + ep.clave;
    if (!R.tramo.has(k)) R.tramo.set(k, evaluarTramo(listaDe(src), ep.a, ep.b));
    return R.tramo.get(k);
  }
  const unidadesEpoca = () => unidadesDe(srcNivel());
  function unidadesAnio(y, src = srcNivel()) {
    const k = src + y;
    if (R.anual.has(k)) return R.anual.get(k);
    const O = opc(), us = [];
    for (const d of listaDe(src)) for (const par of d.pares) { const u = evaluar(d, par, y, y, O, 1); if (u) { juzgar(u, O); us.push(u); } }
    graduar(us, O);
    R.anual.set(k, us);
    return us;
  }
  function wsDelAnio() {
    const src = srcNivel();
    if (R.wsAnual[src]) return R.wsAnual[src];
    const O = opc(), ws = Array.from({ length: NA }, () => []);
    for (const d of incluidos()) for (const par of d.pares) for (let k = 0; k < NA; k++) {
      const u = evaluar(d, par, A0 + k, A0 + k, O, 1); if (u) ws[k].push(u.w);
    }
    ws.forEach((a) => a.sort((x, y) => x - y));
    R.wsAnual[src] = ws;
    return ws;
  }

  // ───────── utilidades de dibujo ─────────
  const tam = () => ({ W: Math.max(300, elPlot.clientWidth), H: Math.max(260, elPlot.clientHeight) });
  function svgNuevo() {
    const { W, H } = tam();
    elPlot.innerHTML = '';
    const svg = d3.select(elPlot).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
    const defs = svg.append('defs');
    defs.append('pattern').attr('id', 'xv-raya').attr('patternUnits', 'userSpaceOnUse').attr('width', 5).attr('height', 5)
      .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 5).attr('fill', '#fff').attr('fill-opacity', 0.75);
    return { svg, W, H };
  }
  const vacio = (txt) => { elPlot.innerHTML = `<div class="xv-vacio">${txt}</div>`; };
  const halo = (s) => s.attr('paint-order', 'stroke').attr('stroke', '#fff').attr('stroke-width', 3).attr('stroke-linejoin', 'round');
  const pasaRegion = (t) => E.region === 'todas' || regionT(t) === E.region;
  function paginar(n, por) {
    const pags = Math.max(1, Math.ceil(n / por));
    E.pag = clamp(E.pag, 0, pags - 1);
    elCab.classList.toggle('con-pag', n > 0);
    if (pags <= 1) { elPag.innerHTML = n ? `<span>${n} filas</span>` : ''; return [0, n]; }
    const i0 = E.pag * por, i1 = Math.min(n, i0 + por);
    elPag.innerHTML = `<button type="button" data-pag="-1" aria-label="Filas anteriores" ${E.pag ? '' : 'disabled'}>‹</button>
      <span>${i0 + 1}-${i1} de ${n}</span><button type="button" data-pag="1" aria-label="Filas siguientes" ${E.pag < pags - 1 ? '' : 'disabled'}>›</button>`;
    return [i0, i1];
  }
  elPag.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pag]'); if (b) { E.pag += +b.dataset.pag; pintar(); } });

  const si = (b) => (b ? '<b style="color:#8fe0b4">sí</b>' : '<b style="color:#ff9b9b">no</b>');
  function tipUnidad(u, cab) {
    const p = u.d.p, un = u.d.unidad, O = opc();
    const per = u.a === u.b ? `${u.a}` : `${u.a}-${u.b}`;
    const cociente = u.bal ? 'sale del país (balance de masas)' : (E.neto || u.d.fam === 'fosiles') ? 'exportación neta ÷ extracción' : 'exportado ÷ extraído';
    const granel = u.d.fam === 'biomasa' && O.granel
      ? `<br>exporta ${u.xm != null ? cantidad(u.xm, un) : '—'} al año (≥ ${num(O.granel, 1)} Mt): ${si(u.volG)}` : '';
    const grado = E.modo === 'grados' ? `<br><span class="n">grado ${u.g}</span> de 6 <span class="gris">(puntuación ${num(u.sc, 2)}: volumen ${num(u.v, 2)} · destino ${num(u.e, 2)})</span>` : '';
    return `${cab ? `<b>${esc(cab)}</b><br>` : ''}<b>${esc(nomT(u.par.t))} · ${esc(nomP(p))}</b> · ${per}
      <br>cuota mundial <span class="n">${pc(u.w)}</span> (≥ ${num(E.w, 1)} %): ${si(u.volW)}${granel}
      <br>${cociente} <span class="n">${u.s > 1.5 ? 'más del 150 %' : pc(u.s)}</span> (≥ ${E.s} %): ${si(u.exp)}
      <br>en bruto o casi: ${si(true)}${grado}
      <br><span class="gris">extracción media ${cantidad(u.pm, un)} al año · ${u.nS} año${u.nS === 1 ? '' : 's'} con las dos cifras${u.fe > 0 ? ` · ${pc(u.fe)} con estimación o cero por regla` : ''}</span>`;
  }

  // ═════════════════════ geometría (mapa de focos y mapa pequeño de países) ═════════════════════
  let G = null, TIERRAS = null;
  const POS = new Map();
  // islas pequeñas con foco que no están ni en el mapa de 110 m ni en comun.js (solo para situarlas)
  const ISLAS = { CXR: [105.63, -10.49], MNP: [145.75, 15.18], BLM: [-62.83, 17.9], MAF: [-63.06, 18.07], SJM: [15.6, 78.2], TKL: [-171.85, -9.2] };
  function posDe(id) {   // centro del territorio principal; entidades históricas, en su país ancla de hoy
    if (POS.has(id)) return POS.get(id);
    const t = I.terr.get(id);
    let p = null;
    for (const c of [id, t?.ancla].filter(Boolean)) {
      const f = G.porIso.get(c);
      if (f) { p = centroidePrincipal(f); break; }
      if (PUNTOS_EXTRA[c] || ISLAS[c]) { p = PUNTOS_EXTRA[c] || ISLAS[c]; break; }
    }
    POS.set(id, p);
    return p;
  }
  const esHist = (t) => I.terr.get(t)?.tipo !== 'pais';
  const nomCorto = (p) => (p.agregado_visor ? FAM_NOM[p.familia] : NOMBRE_ESP[p.id] || p.nombre);
  const proyeccion = (W, H, pad, fc) => d3.geoEqualEarth().rotate([-11, 0]).fitExtent([[pad, pad], [W - pad, H - pad]], fc || TIERRAS);
  function altoMundo(W, pad) {
    const pr = d3.geoEqualEarth().rotate([-11, 0]).fitWidth(W - 2 * pad, TIERRAS), b = d3.geoPath(pr).bounds(TIERRAS);
    return b[1][1] - b[0][1] + 2 * pad;
  }
  const circuloD = (x, y, r) => `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
  function defsMapa(svg, id) {
    const defs = svg.append('defs');
    defs.append('pattern').attr('id', 'xv-raya').attr('patternUnits', 'userSpaceOnUse').attr('width', 5).attr('height', 5)
      .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 5).attr('fill', '#fff').attr('fill-opacity', 0.75);
    const f = defs.append('filter').attr('id', `${id}-sombra`).attr('x', '-5%').attr('y', '-5%').attr('width', '110%').attr('height', '110%');
    f.append('feDropShadow').attr('dx', 0).attr('dy', 0.7).attr('stdDeviation', 0.9).attr('flood-color', '#4a3f2c').attr('flood-opacity', 0.22);
    const gr = defs.append('linearGradient').attr('id', `${id}-fundido`).attr('x1', 0).attr('x2', 0).attr('y1', 0).attr('y2', 1);
    [[0, 0.95], [0.07, 0], [0.9, 0], [1, 0.95]].forEach(([o, a]) => gr.append('stop').attr('offset', o).attr('stop-color', '#fff').attr('stop-opacity', a));
  }

  // ═════════════════════ vista 0 · mapa de focos ═════════════════════
  // Cada territorio con foco en la época lleva una ficha por recurso (pictograma propio, color de familia, área ∝ cuota
  // mundial); las fichas se separan con fuerzas de d3 (semilla fija) y una línea fina las une al centro de su país.
  let MP = null;
  function focosEpoca() {
    if (E.nivel === 'paises') return paisesMapa();
    const us = unidadesEpoca().filter((u) => califica(u) && pasaRegion(u.par.t));
    const porT = d3.groups(us, (u) => u.par.t).map(([t, L]) => {
      const grupos = d3.groups(L, (u) => claveIcono(u.d.p)).map(([k, g]) => {
        g.sort((a, b) => b.w - a.w);
        return { k, us: g, w: g[0].w, fam: g[0].d.fam, est: g.every((u) => u.fe > 0.5) };
      }).sort((a, b) => b.w - a.w);
      return { t, us: L, grupos, w: grupos[0].w, fam: grupos[0].fam };
    }).sort((a, b) => b.w - a.w);
    return { us, porT };
  }
  function leyendaMapa() {
    const fams = FAM_ORD.filter((f) => E.fams.has(f) && (E.nivel !== 'familias' || f === 'biomasa' || f === 'fosiles'));
    if (E.nivel === 'paises') {
      elLey.innerHTML = `<span class="it">criterios que cumple</span>
        ${RAMPA_PAIS.map((c, i) => `<span class="it"><i class="sw" style="background:${c}"></i>${i + 1}</span>`).join('')}
        <span class="it"><i class="sw hist"></i>histórica</span>`;
      LEY_LARGA = `<li>País extractivo: cumple ${E.regla === 1 ? 'uno' : E.regla === 2 ? 'dos' : 'los tres'} de los tres criterios; el tono dice cuántos cumple.</li>
        <li>Las fichas son sus focos y, si exporta la mayor parte de lo que usa, su familia.</li>
        <li>Recuadro de trazos: entidad histórica, dibujada sobre su país de hoy sin repartir su cifra.</li>`;
      return;
    }
    elLey.innerHTML = `${fams.map((f) => `<span class="it"><i class="sw c" style="background:${FAM[f]}"></i>${FAM_CORTO[f]}</span>`).join('')}
      ${E.est ? '<span class="it"><i class="sw rayado c"></i>estimado</span>' : ''}
      <span class="it"><i class="sw hist"></i>histórica</span>`;
    LEY_LARGA = `<li>${E.nivel === 'familias' ? (E.modo === 'umbral' ? 'Cada ficha, una familia con cuota y destino exportador.' : `Cada ficha, una familia en grado ${E.gmin} o más.`)
        : E.modo === 'umbral' ? 'Cada ficha, un recurso que cumple las tres condiciones.' : `Cada ficha, un recurso en grado ${E.gmin} o más.`} El color dice su familia.</li>
      ${E.est ? '<li>Rayado: la base estimó la mayor parte de esas cifras.</li>' : ''}
      <li>Recuadro de trazos: entidad histórica, dibujada sobre su país de hoy sin repartir su cifra.</li>`;
  }
  function pintarMapa() {
    elPag.innerHTML = ''; elCab.classList.remove('con-pag');
    leyendaMapa();
    const W = Math.max(280, elPlot.clientWidth), H = Math.max(240, elPlot.clientHeight);
    elPlot.innerHTML = '<div class="xv-mp"><div class="xv-mp-svg"></div><div class="xv-mp-ley"></div></div>';
    const cont = elPlot.firstElementChild, cajaSvg = cont.children[0], cajaLey = cont.children[1];
    // el mapa a todo el ancho con la clave debajo; si no queda sitio debajo, la clave a la izquierda
    const pad = 4, hM = altoMundo(W, pad), minLey = W < 600 ? 120 : 92;
    let Wm = W, Hm = Math.min(H, hM), lado = false;
    if (H - hM < minLey) {
      if (W > 760) { lado = true; Wm = W - Math.round(clamp(W * 0.21, 200, 270)); Hm = H; } else Hm = Math.max(150, H - minLey);
    }
    cont.classList.toggle('lado', lado);
    cajaSvg.style.height = `${Hm}px`; if (lado) cajaSvg.style.width = `${Wm}px`;
    const svg = d3.select(cajaSvg).append('svg').attr('width', Wm).attr('height', Hm).attr('viewBox', `0 0 ${Wm} ${Hm}`).attr('role', 'img')
      .attr('aria-label', 'Mapa de los focos extractivistas');
    defsMapa(svg, 'xvm');
    const reg = E.region === 'todas' ? null : TIERRAS.features.filter((f) => I.terr.get(f.iso3)?.region_m === E.region);
    const proj = proyeccion(Wm, Hm, pad, reg?.length ? { type: 'FeatureCollection', features: reg } : null);
    const path = d3.geoPath(proj);
    svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', OCEANO);
    svg.append('path').datum(d3.geoGraticule10()).attr('d', path).attr('fill', 'none').attr('stroke', RETICULA).attr('stroke-width', 0.6);
    // relieve sin filtros (los filtros se rasterizan y emborronan al animar): una copia de las tierras desplazada debajo
    svg.append('g').attr('transform', 'translate(0.6,0.9)').attr('pointer-events', 'none').selectAll('path').data(TIERRAS.features).join('path')
      .attr('d', path).attr('fill', '#cbc1ad');
    const tierras = svg.append('g').selectAll('path').data(TIERRAS.features).join('path')
      .attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.55);
    if (!reg) svg.append('rect').attr('width', Wm).attr('height', Hm).attr('fill', 'url(#xvm-fundido)').attr('pointer-events', 'none');
    const firma = `${Wm}x${Hm}|${E.region}`;
    MP = {
      svg, proj, path, W: Wm, H: Hm, tierras, ley: cajaLey, lado, reg: !!reg, firma, pos: MP?.firma === firma ? MP.pos : new Map(),
      gH: svg.append('g'), gW: svg.append('g').attr('pointer-events', 'none'), gL: svg.append('g').attr('pointer-events', 'none'),
      gN: svg.append('g'), gE: svg.append('g').attr('pointer-events', 'none'),
    };
    marcarMapa(0);
  }
  function marcarMapa(dur = 0) {
    if (!MP || E.vista !== 'mapa' || !MP.svg.node().isConnected) return;
    const M = MP, ep = epoca(), { us, porT } = focosEpoca();
    // en pantallas estrechas, fichas más pequeñas y como mucho dos por país, para que se vea la tierra
    const estrecho = M.W < 600;
    const Rmax = estrecho ? 11 : clamp(Math.min(M.W / 30, M.H / 13), 13, 30), Rmin = estrecho ? 5.5 : clamp(M.W / 105, 7.5, 10);
    const radio = (w) => clamp(Rmax * Math.sqrt(w / 0.5), Rmin, Rmax * 1.2);
    const nodos = [], sinPos = [];
    for (const T of porT) {
      const ll = posDe(T.t), xy = ll && M.proj(ll);
      if (!xy || !fin(xy[0])) { sinPos.push(T.t); continue; }
      T.x = xy[0]; T.y = xy[1];
      const lim = Math.min(E.icn || Infinity, estrecho ? 2 : Infinity), vis = T.grupos.slice(0, lim), resto = T.grupos.slice(lim);
      vis.forEach((g, i) => nodos.push({ id: `${T.t}|${g.k}`, T, g, i, ax: xy[0], ay: xy[1], r: radio(g.w) }));
      if (resto.length) nodos.push({ id: `${T.t}|+`, T, mas: resto, i: vis.length, ax: xy[0], ay: xy[1], r: Rmin * 0.95 });
    }
    // colocación: cada ficha atraída al centro de su país y sin solaparse con ninguna otra
    for (const n of nodos) {
      const p = M.pos.get(n.id);
      if (p) { n.x = p[0]; n.y = p[1]; } else { const a = n.i * 2.4, d = n.i ? n.r * 1.7 : 0; n.x = n.ax + Math.cos(a) * d; n.y = n.ay + Math.sin(a) * d; }
    }
    const sim = d3.forceSimulation(nodos).randomSource(lcg(11)).alphaDecay(0.045)
      .force('x', d3.forceX((n) => n.ax).strength(0.2)).force('y', d3.forceY((n) => n.ay).strength(0.2))
      .force('c', d3.forceCollide((n) => n.r + 1.4).strength(1).iterations(2)).stop();
    const dentro = () => { for (const n of nodos) { n.x = clamp(n.x, n.r + 1, M.W - n.r - 1); n.y = clamp(n.y, n.r + 1, M.H - n.r - 1); } };
    for (let i = 0; i < 150; i++) { sim.tick(); dentro(); }
    // repaso final: separa a mano los pares que aún se tocan (junto a los bordes, sobre todo)
    for (let it = 0; it < 60; it++) {
      let mov = false;
      for (let i = 0; i < nodos.length; i++) for (let j = i + 1; j < nodos.length; j++) {
        const a = nodos[i], b = nodos[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, min = a.r + b.r + 1.2;
        if (d >= min) continue;
        const k = (min - d) / 2 + 0.05, ux = dx / d, uy = dy / d;
        a.x -= ux * k; a.y -= uy * k; b.x += ux * k; b.y += uy * k; mov = true;
      }
      dentro();
      if (!mov) break;
    }
    M.pos = new Map(nodos.map((n) => [n.id, [n.x, n.y]]));
    // sin transiciones ni fundidos: cada fotograma de la animación se dibuja nítido (Juan, 6-dic: «sale difuminado»)
    void dur;
    const tr = (sel) => sel;

    // países con foco: un velo del color de la familia de su recurso con más cuota; las históricas, contorno discontinuo
    const porIso = new Map(), tinte = new Map();
    for (const T of porT) {
      const iso = esHist(T.t) ? I.terr.get(T.t)?.ancla : T.t;
      if (!iso) continue;
      if (!porIso.has(iso)) porIso.set(iso, []);
      porIso.get(iso).push(T);
      if (!esHist(T.t)) tinte.set(iso, E.nivel === 'paises' ? RAMPA_PAIS[T.pais.n - 1] : d3.interpolateLab(TIERRA, FAM[T.fam])(0.3));
    }
    tr(M.tierras).attr('fill', (f) => tinte.get(f.iso3) || TIERRA);
    M.tierras.on('pointermove', (ev, f) => {
      const L = porIso.get(f.iso3);
      if (!L) { tip(null); return; }
      tip(L.map((T) => (E.nivel === 'paises' ? tipCriterios(T.pais, ep.etq) : tipTerritorio(T, ep))).join('<br><br>') + '<br><span class="gris">pulsa una ficha para ver su trayectoria</span>', ev);
    }).on('pointerleave', () => tip(null));
    const hist = porT.filter((T) => esHist(T.t) && T.x != null);
    M.gH.selectAll('path').data(hist, (T) => T.t).join('path')
      .attr('d', (T) => { const f = G.porIso.get(I.terr.get(T.t)?.ancla); return f ? M.path(f) : circuloD(T.x, T.y, 11); })
      .attr('fill', (T) => FAM[T.fam]).attr('fill-opacity', 0.07).attr('stroke', (T) => FAM[T.fam]).attr('stroke-width', 1.2)
      .attr('stroke-dasharray', '3.5 2.5').attr('pointer-events', 'none');

    // época, en grande, en una esquina de océano que no tape ninguna ficha (si no hay ninguna libre, no se pone)
    M.gW.selectAll('*').remove();
    let cajaW = null;
    if (!M.reg) {
      const fs = clamp(M.W / 30, 16, 40), fs2 = clamp(fs * 0.36, 10, 13);
      const t1 = M.gW.append('text').attr('font-size', fs).attr('font-weight', 700).style('font-family', 'var(--display)')
        .attr('fill', C_TINTA).attr('fill-opacity', 0.85).text(ep.etq);
      const t2 = M.gW.append('text').attr('font-size', fs2).attr('fill', C_GRIS)
        .text(E.nivel === 'paises' ? `${porT.length} país${porT.length === 1 ? '' : 'es'} extractivo${porT.length === 1 ? '' : 's'}`
          : `${num(us.length)} ${E.nivel === 'familias' ? 'familia' : 'foco'}${us.length === 1 ? '' : 's'} · ${porT.length} territorio${porT.length === 1 ? '' : 's'}`);
      const tw = Math.max(t1.node().getComputedTextLength(), t2.node().getComputedTextLength()), th = fs + fs2 + 7;
      const mx = Math.round(M.W * 0.012) + 6;
      const sitios = [[mx, M.H - th - 6], [M.W - tw - mx, M.H - th - 6], [mx, 6]];
      const libre = sitios.find(([x, y]) => !nodos.some((n) => n.x + n.r > x - 3 && n.x - n.r < x + tw + 3 && n.y + n.r > y - 3 && n.y - n.r < y + th + 3));
      if (libre) {
        const [x, y] = libre;
        t1.attr('x', x).attr('y', y + fs * 0.8); t2.attr('x', x + 1).attr('y', y + th - 2);
        cajaW = [x - 3, y - 3, x + tw + 3, y + th + 3];
      } else M.gW.selectAll('*').remove();
    }

    // fichas
    const sel = M.gN.selectAll('g.xv-f').data(nodos, (n) => n.id);
    sel.exit().remove();
    const ent = sel.enter().append('g').attr('class', 'xv-f')
      .attr('transform', (n) => `translate(${n.x},${n.y})`);
    const todos = ent.merge(sel);
    todos.each(function (n) {
      const firma = `${n.mas ? `+${n.mas.length}` : `${n.g.k}|${n.g.fam}|${E.est && n.g.est ? 1 : 0}`}|${n.r.toFixed(2)}`;
      if (this.__firma === firma) return;
      this.__firma = firma;
      const g = d3.select(this);
      g.selectAll('*').remove();
      if (n.mas) {
        g.append('circle').attr('r', n.r).attr('fill', '#fff').attr('stroke', C_GRIS).attr('stroke-width', 1);
        g.append('text').attr('y', n.r * 0.34).attr('text-anchor', 'middle').attr('font-size', n.r * 0.95).attr('font-weight', 600).attr('fill', C_TINTA)
          .text(`+${n.mas.length}`);
      } else pintarFicha(g, n.g.k, FAM[n.g.fam], n.r, { estimado: E.est && n.g.est });
    });
    tr(todos).attr('transform', (n) => `translate(${n.x},${n.y})`);
    todos.style('cursor', 'pointer')
      .on('pointerenter pointermove', (ev, n) => tip(tipFicha(n, ep), ev))
      .on('pointerleave', () => tip(null))
      .on('click', (ev, n) => { tip(null); pararPlay(); E.pais = n.T.t; E.vista = 'pais'; E.pag = 0; refrescar(); });

    // líneas finas al centro del país cuando la ficha se ha tenido que apartar
    M.gL.selectAll('*').remove();
    const lejos = nodos.filter((n) => Math.hypot(n.x - n.ax, n.y - n.ay) > n.r + 4);
    for (const n of lejos) {
      const d = Math.hypot(n.x - n.ax, n.y - n.ay), ux = (n.x - n.ax) / d, uy = (n.y - n.ay) / d;
      M.gL.append('line').attr('x1', n.ax).attr('y1', n.ay).attr('x2', n.x - ux * n.r).attr('y2', n.y - uy * n.r)
        .attr('stroke', '#7d7566').attr('stroke-width', 0.7).attr('stroke-opacity', 0.75);
    }
    for (const T of new Set(lejos.map((n) => n.T))) M.gL.append('circle').attr('cx', T.x).attr('cy', T.y).attr('r', 1.9).attr('fill', C_TINTA);


    // nombres de los territorios con más cuota, donde no tapen fichas ni otros nombres
    M.gE.selectAll('*').remove();
    const ocup = nodos.map((n) => [n.x - n.r, n.y - n.r, n.x + n.r, n.y + n.r]);
    if (cajaW) ocup.push(cajaW);
    const maxE = M.W < 560 ? 7 : M.W < 900 ? 14 : M.W < 1300 ? 22 : 30, fsE = M.W < 560 ? 10 : M.W < 900 ? 10.5 : 11.5;
    let puestos = 0;
    for (const T of porT) {
      if (puestos >= maxE) break;
      const ns = nodos.filter((n) => n.T === T);
      if (!ns.length) continue;
      const x0 = d3.min(ns, (n) => n.x - n.r), x1 = d3.max(ns, (n) => n.x + n.r), y0 = d3.min(ns, (n) => n.y - n.r), y1 = d3.max(ns, (n) => n.y + n.r);
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const t = M.gE.append('text').attr('font-size', fsE).attr('font-weight', 600).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
        .style('font-style', esHist(T.t) ? 'italic' : null).text(etqT(T.t)).call(halo);
      const tw = t.node().getComputedTextLength();
      const ops = [[cx, y1 + fsE + 1, 'middle'], [cx, y0 - 3, 'middle'], [x1 + 3, cy + fsE * 0.35, 'start'], [x0 - 3, cy + fsE * 0.35, 'end']];
      let ok = false;
      for (const [x, y, an] of ops) {
        const xa = an === 'start' ? x : an === 'end' ? x - tw : x - tw / 2;
        const c = [xa - 1, y - fsE + 1, xa + tw + 1, y + 2];
        if (c[0] < 2 || c[2] > M.W - 2 || c[1] < 2 || c[3] > M.H - 2) continue;
        if (ocup.some((b) => !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]))) continue;
        t.attr('x', x).attr('y', y).attr('text-anchor', an); ocup.push(c); ok = true; puestos++; break;
      }
      if (!ok) t.remove();
    }


    claveMapa(porT, sinPos, radio, Rmin);
    if (E.nivel === 'paises') {
      resumen(porT.length ? `${porT.length} países extractivos ${ep.largo}: cumplen ${E.regla === 1 ? 'al menos uno' : E.regla === 2 ? 'al menos dos' : 'los tres'} de los tres criterios de país. El tono de la tierra dice cuántos; las fichas, sus focos y la familia que exporta.`
        : `Ningún país cumple ${E.regla === 1 ? 'alguno' : E.regla === 2 ? 'dos' : 'los tres'} de los criterios ${ep.largo}.`);
    } else if (E.nivel === 'familias') {
      resumen(us.length ? `${num(us.length)} pares país × familia ${E.modo === 'umbral' ? 'extraen al menos el ' + num(E.w, 1) + ' % del mundo y exportan al menos el ' + E.s + ' %' : `en grado ${E.gmin} o más`} ${ep.largo} (biomasa en toneladas, fósiles en PJ y neto). Área de la ficha: cuota mundial de la familia.`
        : `Ningún par país × familia cumple ${ep.largo} con estas opciones.`);
    } else {
      resumen(us.length
        ? `${num(us.length)} focos país × producto en ${porT.length} territorios ${ep.largo}. Cada ficha es un recurso que hace foco en ese país; su área, la cuota del país en la extracción mundial de ese recurso.`
        : `Ningún par país × producto ${E.modo === 'umbral' ? 'cumple las tres condiciones' : `llega al grado ${E.gmin}`} ${ep.largo} con estas opciones.`);
    }
  }
  function tipTerritorio(T, ep) {
    const ter = I.terr.get(T.t);
    const hist = esHist(T.t) ? `<br><span class="gris">entidad histórica: se dibuja en ${esc(nomT(ter?.ancla))}, su país de hoy, sin repartir su cifra</span>` : '';
    const filas = T.grupos.flatMap((g) => g.us).sort((a, b) => b.w - a.w).slice(0, 8).map((u) => `${fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 14)} ${esc(nomP(u.d.p))}
      <span class="n">${pc(u.w)}</span> <span class="gris">del mundo ·</span> <span class="n">${u.s > 1.5 ? '>150 %' : pc(u.s)}</span> <span class="gris">${u.bal ? 'sale' : 'exportado'}</span>`);
    return `<b>${esc(nomT(T.t))}</b> · ${ep.etq}${hist}<br><span class="gris">${T.us.length} foco${T.us.length === 1 ? '' : 's'}</span><br>${filas.join('<br>')}${T.us.length > 8 ? `<br><span class="gris">y ${T.us.length - 8} más</span>` : ''}`;
  }
  function tipFicha(n, ep) {
    const T = n.T, ter = I.terr.get(T.t);
    const hist = esHist(T.t) ? `<br><span class="gris">entidad histórica: se dibuja en ${esc(nomT(ter?.ancla))}, su país de hoy, sin repartir su cifra</span>` : '';
    if (n.mas) {
      return `<b>${esc(nomT(T.t))}</b> · ${ep.etq}${hist}<br><span class="gris">${n.mas.length} recursos más con foco:</span><br>${n.mas.map((g) => `${fichaSVG(g.k, FAM[g.fam], 14)} ${esc(g.us.map((u) => nomP(u.d.p)).join(', '))} <span class="n">${pc(g.w)}</span>`).join('<br>')}
        <br><span class="gris">pulsa para ver su trayectoria</span>`;
    }
    const crit = E.nivel === 'paises' && T.pais ? `${tipCriterios(T.pais, ep.etq)}<br><br>` : '';
    return crit + n.g.us.map((u) => `<span class="xv-tipico">${fichaSVG(n.g.k, FAM[n.g.fam], 20)}</span>${u.d.p.agregado_visor && u.sp ? tipSP(u) : tipUnidad(u)}`).join('<br><br>') + hist
      + '<br><span class="gris">pulsa para ver su trayectoria</span>';
  }
  function claveMapa(porT, sinPos, radio, Rmin) {
    const M = new Map();
    for (const T of porT) for (const g of T.grupos) {
      const id = g.id || g.k;
      let e = M.get(id);
      if (!e) M.set(id, (e = { k: g.k, fam: g.fam, nombres: new Map(), paises: new Set() }));
      e.paises.add(T.t);
      for (const u of g.us) e.nombres.set(u.d.p.agregado_visor && E.nivel === 'paises' ? `${FAM_NOM[u.d.fam]} (exportación dominante)` : nomCorto(u.d.p), 1);
    }
    const items = [...M.values()].sort((a, b) => FAM_ORD.indexOf(a.fam) - FAM_ORD.indexOf(b.fam) || b.paises.size - a.paises.size);
    const nombre = (e) => (esMetal(e.k) ? [...e.nombres.keys()][0] : [...e.nombres.keys()].join(', '));
    const muestras = [0.01, 0.1, 0.5].map((w) => [w, radio(w)]);
    const rM = muestras[2][1];
    let xc = 1;
    const circ = muestras.map(([w, r]) => {
      const cx = xc + Math.max(r, 12); xc = cx + Math.max(r, 12) + 6;
      return `<circle cx="${cx}" cy="${rM + 1 + rM - r}" r="${r}" fill="none" stroke="#8b939c" stroke-width="0.9"/>
        <text x="${cx}" y="${2 * rM + 14}" text-anchor="middle" font-size="10.5" fill="#5f6873">${pct(w, 0)}</text>`;
    }).join('');
    const tam = `<div class="xv-mp-tam"><svg width="${Math.ceil(xc)}" height="${Math.ceil(2 * rM + 17)}" aria-hidden="true">${circ}</svg>
      <span>área ∝ cuota mundial del ${E.nivel === 'familias' ? 'total de la familia' : 'recurso'} (mín. ${num(Rmin * 2, 0)} px)</span></div>`;
    const html = `<div class="xv-mp-k">${items.map((e) => `<span class="it" title="${esc(`${[...e.nombres.keys()].join(', ')} · ${e.paises.size} territorio${e.paises.size === 1 ? '' : 's'}`)}">${fichaSVG(e.k, FAM[e.fam], 20)}<span class="nm">${esc(nombre(e))}</span><em>${e.paises.size}</em></span>`).join('')}</div>
      ${tam}`;
    MP.ley.innerHTML = html;
    if (sinPos.length) MP.ley.querySelector('.xv-mp-k').insertAdjacentHTML('beforeend', `<span class="it nota">sin sitio en el mapa: ${sinPos.map((t) => esc(etqT(t))).join(', ')}</span>`);
    // si no cabe todo, se quitan las últimas fichas y se dice cuántas faltan
    // cuántas caben: columnas de la rejilla × filas del alto disponible (una sola medida, sin ir quitando de una en una)
    const k = MP.ley.querySelector('.xv-mp-k'), its = [...k.querySelectorAll('.it:not(.nota)')];
    if (its.length && k.scrollHeight > k.clientHeight + 1) {
      const cols = Math.max(1, getComputedStyle(k).gridTemplateColumns.split(' ').filter(Boolean).length);
      const nota = k.querySelector('.it.nota'), hNota = nota ? nota.offsetHeight : 0;
      const filas = Math.max(1, Math.floor((k.clientHeight - hNota) / Math.max(18, its[0].offsetHeight)));
      const caben = Math.max(1, cols * filas - 1), quitadas = its.length - caben;
      if (quitadas > 0) {
        its.slice(caben).forEach((e) => e.remove());
        const mas = document.createElement('span');
        mas.className = 'it mas'; mas.textContent = `y ${quitadas} recursos más`;
        if (nota) k.insertBefore(mas, nota); else k.appendChild(mas);
      }
    }
  }

  // ═════════════════════ nivel «países extractivos»: la categoría de país ═════════════════════
  // Un territorio es país extractivo en un periodo si cumple al menos `regla` de tres criterios (umbrales en opciones):
  //   A · muchos focos: al menos `nf` pares país × producto que cumplen las tres condiciones de Gudynas (el documento
  //       de trabajo «Sin transición material» llama «muchos» a tres focos o más);
  //   B · un foco que pesa: uno de sus focos aporta al menos el `wp` % de la extracción mundial de su producto (el número
  //       de focos no mide el tamaño: Arabia Saudí o Chile tienen uno o dos, según el mismo documento);
  //   C · exportación dominante, a la manera de Schaffartzik y Pichler (2017): en una familia con total en las bases
  //       (biomasa en t, fósiles en PJ), lo exportado es al menos el `spx` % del insumo directo de materiales
  //       (DMI = extracción + importaciones) y la extracción propia al menos el 50 % del DMI. En fósiles, exportación neta.
  // Cocientes y recuentos sobre las series de las bases; el visor no estima nada.
  function spDe(u) {   // cocientes de Schaffartzik y Pichler de una unidad país × familia en su periodo
    if (u._sp !== undefined) return u._sp;
    const par = u.par;
    let r = null;
    if (par.X && par.M) {
      let sP = 0, sX = 0, sM = 0, n = 0;
      for (let k = Math.max(0, u.a - A0); k <= Math.min(NA - 1, u.b - A0); k++) {
        const pv = par.P[k], x = par.X[k], m = par.M[k];
        if (!(pv > 0) || !fin(x) || !fin(m)) continue;
        if (E.obs && usaEstimacion(par,k,false,true)) continue;
        sP += pv; sX += x; sM += m; n++;
      }
      if (n >= Math.min(3, u.b - u.a + 1)) {
        const dmi = sP + sM, ex = u.d.fam === 'fosiles' || E.neto ? sX - sM : sX;
        r = { rx: ex / dmi, rd: sP / dmi, n, neta: u.d.fam === 'fosiles' || E.neto };
      }
    }
    u._sp = r;
    return r;
  }
  const spOk = (q) => !!q && q.rx >= E.spx / 100 && q.rd >= 0.5;
  function paisesDe(usP, usT) {
    const M = new Map();
    const get = (t) => { let r = M.get(t); if (!r) M.set(t, (r = { t, med: 0, focos: [], fams: [], sp: [] })); return r; };
    for (const u of usP) { const r = get(u.par.t); r.med++; if (u.foco) r.focos.push(u); }
    for (const u of usT) { const r = get(u.par.t); r.fams.push(u); u.sp = spDe(u); if (spOk(u.sp)) r.sp.push(u); }
    for (const r of M.values()) {
      r.focos.sort((a, b) => b.w - a.w);
      r.nF = r.focos.length; r.wmax = r.nF ? r.focos[0].w : 0;
      r.A = r.nF >= E.nf; r.B = r.wmax >= E.wp / 100; r.C = r.sp.length > 0;
      r.n = (r.A ? 1 : 0) + (r.B ? 1 : 0) + (r.C ? 1 : 0); r.ext = r.n >= E.regla;
      r.fe = r.focos.length ? d3.mean(r.focos, (u) => u.fe) : r.sp.length ? d3.mean(r.sp, (u) => u.fe) : 0;
    }
    return M;
  }
  const paisesEpoca = (ep = epoca()) => paisesDe(unidadesDe('P', ep), unidadesDe('T', ep));
  function paisesDec(j) { return paisesDe(R.uP.map((r) => r.dec[j]).filter(Boolean), R.uT.map((r) => r.dec[j]).filter(Boolean)); }
  // para el mapa: los países extractivos con sus focos (fichas) y la familia que les da el criterio C
  function paisesMapa() {
    const M = paisesEpoca(), porT = [], us = [];
    for (const r of M.values()) {
      if (!r.ext || !pasaRegion(r.t)) continue;
      const grupos = d3.groups(r.focos, (u) => claveIcono(u.d.p)).map(([k, g]) => ({ k, us: g, w: g[0].w, fam: g[0].d.fam, est: g.every((u) => u.fe > 0.5) }));
      for (const u of r.sp) if (!r.focos.some((f) => f.d.fam === u.d.fam)) grupos.push({ k: claveIcono(u.d.p), id: `fam:${u.d.fam}`, us: [u], w: u.w, fam: u.d.fam, est: u.fe > 0.5 });
      if (!grupos.length) continue;
      grupos.sort((a, b) => b.w - a.w);
      us.push(...r.focos);
      porT.push({ t: r.t, us: r.focos, grupos, w: grupos[0].w, fam: grupos[0].fam, pais: r });
    }
    porT.sort((a, b) => b.pais.n - a.pais.n || b.w - a.w);
    return { us, porT, paises: porT.length };
  }
  const chipsCrit = (r) => ['A', 'B', 'C'].map((c) => `<i class="xv-crit${r[c] ? ' si' : ''}" title="${CRIT[c][1]}">${CRIT[c][0]}</i>`).join('');
  function tipSP(u) {
    const q = u.sp || spDe(u);
    return `<b>${esc(nomT(u.par.t))} · ${esc(FAM_NOM[u.d.fam])}</b> · ${u.a === u.b ? u.a : `${u.a}-${u.b}`}
      <br>${q?.neta ? 'exportación neta' : 'exportado'} ÷ (extracción + importaciones) <span class="n">${q ? pc(q.rx) : '—'}</span> (≥ ${E.spx} %): ${si(q && q.rx >= E.spx / 100)}
      <br>extracción propia ÷ (extracción + importaciones) <span class="n">${q ? pc(q.rd) : '—'}</span> (≥ 50 %): ${si(q && q.rd >= 0.5)}
      <br><span class="gris">cuota mundial ${pc(u.w)} · extracción media ${cantidad(u.pm, u.d.unidad)} al año</span>`;
  }
  function tipCriterios(r, etq) {
    if (!r) return '';
    const ter = I.terr.get(r.t);
    const focos = r.focos.slice(0, 6).map((u) => `${fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 13)} ${esc(nomP(u.d.p))} <span class="n">${pc(u.w)}</span>`).join('<br>');
    const fams = r.fams.map((u) => { const q = u.sp; return `${FAM_CORTO[u.d.fam]}: <span class="n">${q ? pc(q.rx) : '—'}</span> <span class="gris">${q?.neta ? 'neto ' : ''}exportado del DMI · ${q ? pc(q.rd) : '—'} extracción propia</span>`; }).join('<br>');
    return `<b>${esc(nomT(r.t))}</b> · ${etq}${esHist(r.t) ? `<br><span class="gris">entidad histórica, dibujada en ${esc(nomT(ter?.ancla))}</span>` : ''}
      <br>${r.ext ? `<b style="color:#ffb27a">país extractivo</b>: cumple ${r.n} de 3` : `no llega: cumple ${r.n} de 3 (hacen falta ${E.regla})`}
      <br>muchos focos: <span class="n">${r.nF}</span> (≥ ${E.nf}): ${si(r.A)}
      <br>un foco que pesa: <span class="n">${r.nF ? pc(r.wmax) : '—'}</span> del mundo (≥ ${E.wp} %): ${si(r.B)}
      <br>exportación dominante (Schaffartzik y Pichler): ${si(r.C)}${fams ? `<br>${fams}` : '<br><span class="gris">sin totales de familia con extracción, comercio e importación</span>'}
      ${focos ? `<br><span class="gris">sus focos:</span><br>${focos}${r.nF > 6 ? `<br><span class="gris">y ${r.nF - 6} más</span>` : ''}` : ''}`;
  }

  // ═════════════════════ vista 0b · países extractivos (extraen mucho y exportan mucho) ═════════════════════
  let POB = null, POBW = null, cargaPob = null;
  function cargarPob() {   // población de cada país de hoy (base de población, por la ficha de país) y su suma mundial
    if (!cargaPob) {
      cargaPob = (async () => {
        const ids = I.territorios.filter((t) => t.tipo === 'pais').map((t) => t.id);
        const M = new Map(), W = new Float64Array(NA);
        await enLotes(ids, 12, async (id) => {
          const r = await resumenPais(id).catch(() => null), s = r?.poblacion;
          if (!s) return;
          const v = new Float64Array(NA).fill(NaN);
          for (let i = 0; i < s.v.length; i++) { const k = s.a0 + i - A0, x = s.v[i]; if (k >= 0 && k < NA && x > 0) { v[k] = x; W[k] += x; } }
          M.set(id, v);
        });
        POB = M; POBW = W;
      })();
    }
    return cargaPob;
  }
  // extracción por habitante del país ÷ extracción por habitante del mundo, en los años del periodo con las dos cifras
  function porHab(u) {
    if (u._ph !== undefined) return u._ph;
    const pop = POB?.get(u.par.t);
    let r = null;
    if (pop) {
      let sp = 0, sq = 0, sw = 0, sQ = 0;
      for (let k = Math.max(0, u.a - A0); k <= Math.min(NA - 1, u.b - A0); k++) {
        const p = u.par.P[k];
        if (!(p > 0) || !(u.d.den[k] > 0) || !(pop[k] > 0) || !(POBW[k] > 0)) continue;
        if (E.obs && usaEstimacion(u.par,k,u.bal,E.neto || u.d.fam === 'fosiles')) continue;
        sp += p; sq += pop[k]; sw += u.d.den[k]; sQ += POBW[k];
      }
      if (sq > 0 && sw > 0) { u._pha = sp / sq; u._phw = sw / sQ; r = u._pha / u._phw; }
    }
    u._ph = r;
    return r;
  }
  function fmtHab(x, un) {
    if (x == null) return '—';
    if (un === 'PJ') { const gj = x * 1e6; return gj >= 1 ? `${num(gj, gj < 10 ? 1 : 0)} GJ` : `${num(gj * 1e3, 0)} MJ`; }
    if (un === 'quilates') return `${num(x, x < 1 ? 3 : 1)} quilates`;
    if (x >= 1) return `${num(x, x < 10 ? 2 : 1)} t`;
    if (x >= 1e-3) return `${num(x * 1e3, x < 1e-2 ? 1 : 0)} kg`;
    return `${num(x * 1e6, x < 1e-5 ? 2 : 0)} g`;
  }
  const veces = (x) => (x == null ? '—' : `${num(x, x < 0.1 ? 3 : x < 10 ? 1 : 0)} ${x === 1 ? 'vez' : 'veces'}`);
  function pintarPaises() {
    elPag.innerHTML = ''; elCab.classList.remove('con-pag');
    const espera = [];
    if (E.eje === 'hab' && !POB) espera.push(cargarPob());
    if (espera.length) {
      elLey.innerHTML = '';
      elPlot.innerHTML = '<div class="xv-vacio">Leyendo la población de cada país…</div>';
      Promise.all(espera).then(() => { if (E.vista === 'graf') pintarVista(); });
      return;
    }
    const ep = epoca(), hab = E.eje === 'hab', total = E.nivel === 'familias';
    const xThr = hab ? E.hab : E.w / 100, sThr = E.s / 100;
    const X = (u) => (hab ? porHab(u) : u.w);
    const pasa = (u) => { const x = X(u); return x != null && x >= xThr && u.s >= sThr && u.volG; };
    const us = unidadesEpoca().filter((u) => pasaRegion(u.par.t) && fin(u.s) && X(u) > 0);
    const prodPais = !total && E.pu === 'prod';
    let pts;
    if (prodPais) {
      // un punto por país (o por país y familia): su producto más extractivo, el que mejor cumple a la vez los dos umbrales
      // (exportar más del 100 % de lo extraído —existencias, reexportación— no hace a un producto más extractivo)
      const sc = (u) => Math.min(X(u) / xThr, Math.min(1, u.s) / sThr, u.volG ? Infinity : 0.99);
      pts = d3.groups(us, (u) => (E.pan === 'familia' ? `${u.par.t}|${u.d.fam}` : u.par.t)).map(([, L]) => {
        let best = L[0];
        for (const u of L) if (sc(u) > sc(best) || (sc(u) === sc(best) && u.w > best.w)) best = u;
        return { t: best.par.t, fam: best.d.fam, u: best, hhs: L.filter(pasa).sort((a, b) => b.w - a.w), n: L.length };
      });
    } else pts = us.map((u) => ({ t: u.par.t, fam: u.d.fam, u, hhs: pasa(u) ? [u] : [], n: 1 }));
    for (const p of pts) { p.x = X(p.u); p.y = p.u.s; p.hh = pasa(p.u); }
    const haySinG = pts.some((p) => !p.hh && !p.u.volG && p.x >= xThr && p.y >= sThr);
    const lista = d3.groups(us.filter(pasa), (u) => u.par.t).map(([t, L]) => ({ t, L: L.sort((a, b) => b.w - a.w), xm: d3.max(L, X) }))
      .sort((a, b) => b.L.length - a.L.length || b.xm - a.xm);

    // cabecera
    const fams = FAM_ORD.filter((f) => E.fams.has(f) && (!total || f === 'biomasa' || f === 'fosiles'));
    const tamTxt = prodPais ? 'tamaño: nº de productos en el cuadrante' : total ? 'área ∝ extracción (cada familia en su unidad)' : '';
    elLey.innerHTML = `${fams.map((f) => `<span class="it"><i class="sw c" style="background:${FAM[f]}"></i>${FAM_CORTO[f]}</span>`).join('')}
      <span class="it"><i class="sw cuad"></i>extraen mucho y exportan mucho</span><span class="it" title="Existencias o reexportación; los valores de más del 150 % se dibujan en el borde"><i class="sw banda"></i>&gt; 100 %: exporta más de lo que extrae</span>
      ${tamTxt ? `<span class="it txt">${tamTxt}</span>` : ''}
      ${E.est ? '<span class="it"><i class="sw c vacio"></i>estimado</span>' : ''}
      ${haySinG ? `<span class="it" title="No llega al umbral de agricultura a granel"><i class="sw c discont"></i>cultivo con &lt; ${num(E.granel, 1)} Mt exportados (no cuenta)</span>` : ''}`;
    elPlot.innerHTML = `<div class="xv-pe"><div class="xv-pe-g"></div><aside class="xv-pe-l"><div class="xv-pe-cab"></div><ol class="xv-pe-lista"></ol><div class="xv-pe-mapa"></div></aside></div>`;
    const cg = elPlot.querySelector('.xv-pe-g'), lado = elPlot.querySelector('.xv-pe-l');
    const W = Math.max(260, cg.clientWidth), H = Math.max(220, cg.clientHeight);
    const svg = d3.select(cg).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
    svg.append('defs');
    const paneles = E.pan === 'familia' ? fams : [null];
    const np = paneles.length, cols = np === 1 ? 1 : np <= 4 && W / H > 2.3 ? np : 2, filas = Math.ceil(np / cols);
    const pw = W / cols, ph = H / filas;
    const xsVal = pts.map((p) => p.x).filter((v) => v > 0);
    const xMin = hab ? 1e-3 : 1e-4, xMax = hab ? Math.max(100, 10 ** Math.ceil(Math.log10(d3.max(xsVal) || 1))) : 1;
    const yLo = pts.some((p) => p.y < 0) ? -0.5 : 0, yHi = 1.5;
    const rTot = new Map(fams.map((f) => [f, d3.scaleSqrt([0, d3.max(pts.filter((p) => p.fam === f), (p) => p.u.pm) || 1], [2, clamp(Math.min(pw, ph) / 16, 9, 20)])]));
    const radioP = (p) => (prodPais ? 2.6 + 2.2 * Math.sqrt(p.hhs.length) : total ? Math.max(2.2, rTot.get(p.fam)(p.u.pm)) : p.hh ? 3.3 : 2.4);
    const fmtX = (v) => (hab ? `${num(v, v < 1 ? 3 : 0)}×` : pct(v, v < 0.001 ? 2 : v < 0.01 ? 1 : 0));
    paneles.forEach((fam, ip) => {
      const ox = (ip % cols) * pw, oy = Math.floor(ip / cols) * ph;
      const m = { t: np > 1 ? 26 : 12, r: 14, b: 36, l: 60 };
      const x = d3.scaleLog([xMin, xMax], [ox + m.l, ox + pw - m.r]).clamp(true);
      const y = d3.scaleLinear([yLo, yHi], [oy + ph - m.b, oy + m.t]).clamp(true);
      const g = svg.append('g');
      const PT = pts.filter((p) => !fam || p.fam === fam);
      if (np > 1) {
        const nq = PT.filter((p) => p.hh).length;
        const tt = g.append('text').attr('x', ox + m.l).attr('y', oy + 14).attr('font-size', 12.5).attr('font-weight', 600).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
          .text(`${FAM_NOM[fam]} · ${nq} en el cuadrante`);
        if (tt.node().getComputedTextLength() > pw - m.l - 6) tt.text(`${FAM_CORTO[fam]} · ${nq} en el cuadrante`);
        if (tt.node().getComputedTextLength() > pw - m.l - 6) tt.text(`${FAM_CORTO[fam]} · ${nq}`);
      }
      // cuadrante de los dos umbrales
      const qx = x(xThr), qy = y(sThr);
      g.append('rect').attr('x', qx).attr('y', y(yHi)).attr('width', Math.max(0, x(xMax) - qx)).attr('height', Math.max(0, qy - y(yHi))).attr('fill', '#f6ecdc');
      // rejilla y ejes
      const ge = g.append('g').attr('class', 'eje');
      const ticksX = d3.range(Math.round(Math.log10(xMin)), Math.round(Math.log10(xMax)) + 1).map((e) => 10 ** e);
      const anchoEtq = d3.max(ticksX, (v) => fmtX(v).length) * 6.4 + 8;
      const pasoX = Math.max(1, Math.ceil(anchoEtq / ((x(xMax) - x(xMin)) / Math.max(1, ticksX.length - 1))));
      ticksX.forEach((v, i) => {
        ge.append('line').attr('x1', x(v)).attr('x2', x(v)).attr('y1', y(yLo)).attr('y2', y(yHi)).attr('stroke', '#efebe3');
        if (i % pasoX === 0) {
          ge.append('text').attr('x', x(v)).attr('y', y(yLo) + 14).attr('font-size', 10.5).text(fmtX(v))
            .attr('text-anchor', i === 0 ? 'start' : i === ticksX.length - 1 ? 'end' : 'middle');
        }
      });
      // por encima del 100 %: el país exporta más de lo que extrae (existencias, reexportación); más allá del 150 %, en el borde
      g.insert('rect', ':first-child').attr('x', x(xMin)).attr('y', y(yHi)).attr('width', x(xMax) - x(xMin)).attr('height', y(1) - y(yHi)).attr('fill', '#f7f5f0');
      [-0.5, 0, 0.25, 0.5, 0.75, 1, 1.25, 1.5].filter((v) => v >= yLo).forEach((v) => {
        ge.append('line').attr('x1', x(xMin)).attr('x2', x(xMax)).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', v === 0 ? '#c9c4b8' : '#efebe3');
        if (v % 0.5 === 0 || ph > 300) ge.append('text').attr('x', ox + m.l - 5).attr('y', y(v) + 3.5).attr('text-anchor', 'end').attr('font-size', 10.5).text(pct(v, 0));
      });
      const estrecho = pw - m.l - m.r < 330;
      ge.append('text').attr('x', x(xMax)).attr('y', y(yLo) + 28).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS)
        .text(hab ? (estrecho ? 'por habitante ÷ mundo (log.)' : 'extracción por habitante ÷ la del mundo (log.)') : (estrecho ? 'cuota mundial (log.)' : 'cuota en la extracción mundial (log.)'));
      if (ip % cols === 0) {
        ge.append('text').attr('transform', `translate(${ox + 10},${y(yHi)}) rotate(-90)`).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS)
          .text(`parte exportada${E.neto ? ' (neta)' : ''}${E.neto ? '' : ph > 260 ? ', neta en fósiles' : ''}`);
      }
      // umbrales
      g.append('line').attr('x1', qx).attr('x2', qx).attr('y1', y(yLo)).attr('y2', y(yHi)).attr('stroke', C_TINTA).attr('stroke-opacity', 0.6).attr('stroke-dasharray', '4 3');
      g.append('line').attr('x1', x(xMin)).attr('x2', x(xMax)).attr('y1', qy).attr('y2', qy).attr('stroke', C_TINTA).attr('stroke-opacity', 0.6).attr('stroke-dasharray', '4 3');
      // los dos umbrales, marcados sobre los ejes (triángulo y cifra en negrita)
      g.append('path').attr('d', `M${qx},${y(yLo) - 1}l-4,-6h8Z`).attr('fill', C_TINTA);
      g.append('path').attr('d', `M${x(xMin) + 1},${qy}l6,-4v8Z`).attr('fill', C_TINTA);
      if (!ticksX.some((v) => Math.abs(Math.log10(v) - Math.log10(xThr)) < 0.15)) {
        g.append('text').attr('x', qx + 4).attr('y', y(yLo) - 5).attr('font-size', 10.5).attr('font-weight', 700).attr('fill', C_TINTA).text(fmtX(xThr)).call(halo);
      }
      if (![0, 0.5, 1, 1.5].some((v) => Math.abs(v - sThr) < 0.06)) {
        g.append('text').attr('x', ox + m.l - 9).attr('y', qy + 3.5).attr('text-anchor', 'end').attr('font-size', 10.5).attr('font-weight', 700).attr('fill', C_TINTA).text(pct(sThr, 0));
      }
      // puntos: primero los de fuera del cuadrante (claros), después los de dentro
      const orden = PT.slice().sort((a, b) => (a.hh - b.hh) || (radioP(b) - radioP(a)));
      for (const p of orden) {
        p.cx = x(p.x); p.cy = y(p.y); p.r = radioP(p);
        const est = E.est && p.u.fe > 0.5, col = FAM[p.fam];
        // cultivo dentro del cuadrante que no llega al umbral de granel: anillo discontinuo (no cuenta)
        const sinG = !p.hh && !p.u.volG && p.x >= xThr && p.y >= sThr;
        g.append('circle').attr('cx', p.cx).attr('cy', p.cy).attr('r', sinG ? Math.max(p.r, 3.2) : p.r)
          .attr('fill', est ? '#fff' : col).attr('fill-opacity', est ? 1 : p.hh ? 0.92 : sinG ? 0.12 : total ? 0.4 : 0.3)
          .attr('stroke', est || sinG ? col : p.hh ? '#fff' : 'none').attr('stroke-width', est || sinG ? 1.2 : 1)
          .attr('stroke-dasharray', sinG ? '2 1.6' : null);
      }
      // nombres de los puntos que caen en el cuadrante
      const ocup = PT.filter((p) => p.hh).map((p) => [p.cx - p.r, p.cy - p.r, p.cx + p.r, p.cy + p.r]);
      const gl = g.append('g');
      const fsl = pw < 420 ? 10 : 11;
      const cand = PT.filter((p) => p.hh).sort((a, b) => b.hhs.length - a.hhs.length || b.x - a.x).slice(0, np > 1 ? 16 : 30);
      for (const p of cand) {
        const txt = total ? (E.pan === 'juntas' ? `${etqT(p.t)} · ${FAM_CORTO[p.fam]}` : etqT(p.t)) : !prodPais ? `${etqT(p.t)} · ${nomCorto(p.u.d.p).toLowerCase()}` : etqT(p.t);
        const t = gl.append('text').attr('font-size', fsl).attr('font-weight', 500).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
          .style('font-style', esHist(p.t) ? 'italic' : null).text(txt).call(halo);
        const tw = t.node().getComputedTextLength();
        const ops = [[p.cx + p.r + 3, p.cy + fsl * 0.35, 'start'], [p.cx - p.r - 3, p.cy + fsl * 0.35, 'end'], [p.cx, p.cy - p.r - 3, 'middle'], [p.cx, p.cy + p.r + fsl, 'middle']];
        let ok = false;
        for (const [lx, ly, an] of ops) {
          const xa = an === 'start' ? lx : an === 'end' ? lx - tw : lx - tw / 2;
          const c = [xa - 1, ly - fsl + 1, xa + tw + 1, ly + 2];
          if (c[0] < ox + m.l || c[2] > ox + pw - 2 || c[1] < oy + 2 || c[3] > y(yLo) - 1) continue;
          if (ocup.some((b) => !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]))) continue;
          t.attr('x', lx).attr('y', ly).attr('text-anchor', an); ocup.push(c); ok = true; break;
        }
        if (!ok) t.remove();
      }
      // lectura: el punto más cercano al puntero
      const vis = PT.filter((p) => fin(p.cx));
      const dl = d3.Delaunay.from(vis, (p) => p.cx, (p) => p.cy);
      const aro = g.append('circle').attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.6).attr('pointer-events', 'none').style('display', 'none');
      g.append('rect').attr('x', ox + m.l).attr('y', oy + m.t).attr('width', pw - m.l - m.r).attr('height', ph - m.t - m.b).attr('fill', 'transparent')
        .style('cursor', 'pointer')
        .on('pointermove', (ev) => {
          const [mx, my] = d3.pointer(ev, svg.node()), i = vis.length ? dl.find(mx, my) : -1, p = vis[i];
          if (!p || Math.hypot(p.cx - mx, p.cy - my) > Math.max(12, p.r + 5)) { tip(null); aro.style('display', 'none'); return; }
          aro.attr('cx', p.cx).attr('cy', p.cy).attr('r', p.r + 2.5).style('display', null);
          tip(tipPunto(p, ep), ev);
        })
        .on('pointerleave', () => { tip(null); aro.style('display', 'none'); })
        .on('click', (ev) => {
          const [mx, my] = d3.pointer(ev, svg.node()), p = vis[vis.length ? dl.find(mx, my) : -1];
          if (p && Math.hypot(p.cx - mx, p.cy - my) <= Math.max(12, p.r + 5)) { tip(null); pararPlay(); E.pais = p.t; E.vista = 'pais'; E.pag = 0; refrescar(); }
        });
    });

    // columna: la lista y su mapa
    const cab = lado.querySelector('.xv-pe-cab'), ol = lado.querySelector('.xv-pe-lista'), cm = lado.querySelector('.xv-pe-mapa');
    const umb = `${hab ? `por habitante ≥ ${E.hab === 1 ? 'la media mundial' : `${E.hab} veces la media mundial`}` : `cuota mundial ≥ ${num(E.w, 1)} %`} · exportado ≥ ${E.s} %${!total && E.granel && E.fams.has('biomasa') ? ` · cultivos ≥ ${num(E.granel, 1)} Mt exportados al año` : ''}`;
    cab.innerHTML = `<h4>Extraen mucho y exportan mucho</h4><p><b>${ep.etq}</b> · ${lista.length} territorio${lista.length === 1 ? '' : 's'}</p><p class="umb">${umb}</p>`;
    const maxIc = clamp(Math.floor((lado.clientWidth - 20 - 22 - 64 - 18) / 19), 2, 6);
    const fichasDe = (L) => {
      if (total) return L.map((u) => `<i class="xv-pe-sw" style="background:${FAM[u.d.fam]}" title="${esc(FAM_NOM[u.d.fam])}"></i>`).join('');
      const ks = [...new Map(L.map((u) => [claveIcono(u.d.p), u])).values()];
      const n = ks.length > maxIc ? maxIc - 1 : maxIc;
      return ks.slice(0, n).map((u) => fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 17, { titulo: nomP(u.d.p) })).join('') + (ks.length > n ? `<span class="mas">+${ks.length - n}</span>` : '');
    };
    ol.innerHTML = lista.length ? lista.map((r, i) => `<li data-t="${esc(r.t)}"><span class="rk">${i + 1}</span><span class="nm">${esc(etqT(r.t))}</span><span class="ic">${fichasDe(r.L)}</span></li>`).join('')
      : '<li class="nada">Ninguno con estos umbrales.</li>';
    const its = [...ol.querySelectorAll('li[data-t]')];
    let quitadas = 0;
    while (its.length > 1 && ol.scrollHeight > ol.clientHeight + 1) { its.pop().remove(); quitadas++; }
    if (quitadas) {
      ol.insertAdjacentHTML('beforeend', `<li class="mas">y ${quitadas} más</li>`);
      while (its.length > 1 && ol.scrollHeight > ol.clientHeight + 1) { its.pop().remove(); quitadas++; ol.querySelector('li.mas').textContent = `y ${quitadas} más`; }
    }
    ol.querySelectorAll('li[data-t]').forEach((li) => {
      const r = lista.find((q) => q.t === li.dataset.t);
      li.addEventListener('pointermove', (ev) => tip(tipLista(r, ep, X), ev));
      li.addEventListener('pointerleave', () => tip(null));
      li.addEventListener('click', () => { tip(null); pararPlay(); E.pais = r.t; E.vista = 'pais'; E.pag = 0; refrescar(); });
    });
    miniMapa(cm, lista, X, ep);
    const nTxt = prodPais ? `${pts.length} territorios con alguna cifra de las dos` : `${num(pts.length)} ${total ? 'totales de familia' : 'pares país × producto'} medidos`;
    resumen(`${nTxt} ${ep.largo}; ${lista.length} extraen mucho y exportan mucho (${umb}).${E.modo === 'grados' ? ' Esta vista usa siempre los umbrales.' : ''}`);
  }
  function tipPunto(p, ep) {
    const u = p.u, hab = E.eje === 'hab';
    const ico = u.d.p.agregado_visor ? `<i class="xv-pe-sw" style="background:${FAM[u.d.fam]}"></i>` : fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 20);
    let h = `<span class="xv-tipico">${ico}</span>${tipUnidad(u)}`;
    if (hab) {
      h += `<br>por habitante <span class="n">${fmtHab(u._pha, u.d.unidad)}</span> <span class="gris">(mundo ${fmtHab(u._phw, u.d.unidad)})</span>: <span class="n">${veces(u._ph)}</span> la media mundial (≥ ${E.hab}): ${si(u._ph >= E.hab)}`;
    }
    if (E.nivel === 'focos' && E.pu === 'prod') {
      h = `<span class="gris">${ep.etq} · su producto más extractivo de ${p.n} medido${p.n === 1 ? '' : 's'}${E.pan === 'familia' ? ` en ${FAM_CORTO[p.fam]}` : ''}</span><br>${h}`;
      if (p.hhs.length) h += `<br><span class="gris">en el cuadrante:</span> ${p.hhs.map((q) => esc(nomCorto(q.d.p).toLowerCase())).join(', ')}`;
    }
    return `${h}<br><span class="gris">pulsa para ver su trayectoria</span>`;
  }
  function tipLista(r, ep, X) {
    const hab = E.eje === 'hab';
    const filas = r.L.slice(0, 9).map((u) => `${u.d.p.agregado_visor ? `<i class="xv-pe-sw" style="background:${FAM[u.d.fam]}"></i>` : fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 14)} ${esc(nomP(u.d.p))}
      <span class="n">${hab ? veces(X(u)) : pc(u.w)}</span> <span class="gris">${hab ? 'la media ·' : 'del mundo ·'}</span> <span class="n">${u.s > 1.5 ? '>150 %' : pc(u.s)}</span> <span class="gris">${u.bal ? 'sale' : 'exportado'}</span>`);
    const ter = I.terr.get(r.t);
    return `<b>${esc(nomT(r.t))}</b> · ${ep.etq}${esHist(r.t) ? `<br><span class="gris">entidad histórica (en el mapa, sobre ${esc(nomT(ter?.ancla))})</span>` : ''}
      <br>${filas.join('<br>')}${r.L.length > 9 ? `<br><span class="gris">y ${r.L.length - 9} más</span>` : ''}<br><span class="gris">pulsa para ver su trayectoria</span>`;
  }
  function miniMapa(cm, lista, X, ep) {
    const w = cm.clientWidth, h = cm.clientHeight;
    if (w < 60 || h < 40) return;
    const svg = d3.select(cm).append('svg').attr('width', w).attr('height', h).attr('viewBox', `0 0 ${w} ${h}`).attr('role', 'img')
      .attr('aria-label', 'Mapa de los países que extraen mucho y exportan mucho');
    const proj = proyeccion(w, h, 2), path = d3.geoPath(proj);
    svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', OCEANO);
    const porIso = new Map(), col = new Map();
    for (const r of lista) {
      const iso = esHist(r.t) ? I.terr.get(r.t)?.ancla : r.t;
      if (!iso) continue;
      if (!porIso.has(iso)) porIso.set(iso, []);
      porIso.get(iso).push(r);
      if (!esHist(r.t)) col.set(iso, FAM[r.L[0].d.fam]);
    }
    svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path)
      .attr('fill', (f) => col.get(f.iso3) || TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.35)
      .on('pointermove', (ev, f) => { const L = porIso.get(f.iso3); if (L) tip(L.map((r) => tipLista(r, ep, X)).join('<br><br>'), ev); else tip(null); })
      .on('pointerleave', () => tip(null));
    const hs = lista.filter((r) => esHist(r.t));
    svg.append('g').attr('pointer-events', 'none').selectAll('path').data(hs).join('path')
      .attr('d', (r) => { const f = G.porIso.get(I.terr.get(r.t)?.ancla); if (f) return path(f); const p = posDe(r.t), xy = p && proj(p); return xy ? circuloD(xy[0], xy[1], 5) : ''; })
      .attr('fill', 'none').attr('stroke', (r) => FAM[r.L[0].d.fam]).attr('stroke-width', 1.1).attr('stroke-dasharray', '2.5 2');
    // territorios pequeños sin polígono en el mapa: un punto
    for (const r of lista) {
      const iso = esHist(r.t) ? I.terr.get(r.t)?.ancla : r.t;
      if (G.porIso.has(iso)) continue;
      const p = posDe(r.t), xy = p && proj(p);
      if (xy) svg.append('circle').attr('cx', xy[0]).attr('cy', xy[1]).attr('r', 2.6).attr('fill', FAM[r.L[0].d.fam]).attr('stroke', '#fff').attr('stroke-width', 0.8);
    }
  }

  // ═════════════════════ nivel países · vistas ═════════════════════
  function leyendaPaises(extra = '') {
    elLey.innerHTML = `<span class="it">criterios que cumple</span>${RAMPA_PAIS.map((c, i) => `<span class="it"><i class="sw" style="background:${c}"></i>${i + 1}</span>`).join('')}
      <span class="it"><i class="sw" style="background:${C_MEDIDO}"></i>medido, ninguno</span>
      <span class="it">extractivo con ${E.regla === 1 ? 'uno' : E.regla === 2 ? 'dos' : 'los tres'}</span>
      <span class="it"><i class="xv-crit si">F</i>muchos focos</span><span class="it"><i class="xv-crit si">P</i>un foco que pesa</span><span class="it"><i class="xv-crit si">E</i>exportación dominante</span>${extra}`;
  }
  const ordenPaises = (filas, ini, nn) => {
    const reg = (F) => REGIONES.indexOf(regionT(F.t)), porNombre = (a, b) => nomT(a.t).localeCompare(nomT(b.t), 'es');
    return filas.sort(E.orden === 'decadas' ? (a, b) => nn(b) - nn(a) || porNombre(a, b) : E.orden === 'nombre' ? porNombre
      : E.orden === 'region' ? (a, b) => reg(a) - reg(b) || ini(a) - ini(b) : (a, b) => ini(a) - ini(b) || nn(b) - nn(a) || porNombre(a, b));
  };
  function clicPais(t) { tip(null); pararPlay(); E.pais = t; E.vista = 'pais'; E.pag = 0; refrescar(); }
  const reglaTxt = () => `${E.regla === 1 ? 'al menos uno' : E.regla === 2 ? 'al menos dos' : 'los tres'} de: ≥ ${E.nf} focos, un foco ≥ ${E.wp} % del mundo, exportación ≥ ${E.spx} % del DMI con extracción propia ≥ 50 %`;

  // gráficas: número de focos (x) frente a la mayor cuota mundial de sus focos (y); anillo = exportación dominante
  function pintarGrafPaises() {
    elPag.innerHTML = ''; elCab.classList.remove('con-pag');
    leyendaPaises('<span class="it"><i class="sw c anillo"></i>anillo: exportación dominante</span>');
    const ep = epoca(), M = paisesEpoca(ep);
    const filas = [...M.values()].filter((r) => pasaRegion(r.t) && (r.nF > 0 || r.C));
    const lista = filas.filter((r) => r.ext).sort((a, b) => b.n - a.n || b.nF - a.nF || b.wmax - a.wmax);
    elPlot.innerHTML = '<div class="xv-pe"><div class="xv-pe-g"></div><aside class="xv-pe-l"><div class="xv-pe-cab"></div><ol class="xv-pe-lista"></ol><div class="xv-pe-mapa"></div></aside></div>';
    const cg = elPlot.querySelector('.xv-pe-g'), lado = elPlot.querySelector('.xv-pe-l');
    const W = Math.max(260, cg.clientWidth), H = Math.max(220, cg.clientHeight);
    const svg = d3.select(cg).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
    const m = { t: 14, r: 14, b: 38, l: 10 }, cero = clamp(W * 0.13, 56, 92);   // franja «sin focos» a la izquierda
    const xIni = m.l + cero + 62;
    const xMax = Math.max(E.nf + 1, d3.max(filas, (r) => r.nF) || 1);
    const x = d3.scaleLinear([0.5, xMax + 0.5], [xIni, W - m.r]);
    const y = d3.scaleLog([1e-3, 1], [H - m.b, m.t]).clamp(true);
    const ge = svg.append('g').attr('class', 'eje');
    // las zonas de A (derecha) y de B (arriba)
    svg.insert('rect', ':first-child').attr('x', x(E.nf - 0.5)).attr('y', m.t).attr('width', x(xMax + 0.5) - x(E.nf - 0.5)).attr('height', H - m.b - m.t).attr('fill', '#fbf1e8');
    svg.insert('rect', ':first-child').attr('x', x(0.5)).attr('y', m.t).attr('width', x(xMax + 0.5) - x(0.5)).attr('height', y(E.wp / 100) - m.t).attr('fill', '#fbf1e8');
    const pasoX = Math.max(1, Math.ceil(26 / (x(2) - x(1))));
    for (let k = 1; k <= xMax; k++) {
      ge.append('line').attr('x1', x(k)).attr('x2', x(k)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#efebe3');
      if (k === 1 || k === xMax || (k % pasoX === 0 && xMax - k >= pasoX)) ge.append('text').attr('x', x(k)).attr('y', H - m.b + 14).attr('text-anchor', 'middle').attr('font-size', 10.5).text(k);
    }
    [1e-3, 1e-2, 0.1, 1].forEach((v) => {
      ge.append('line').attr('x1', x(0.5)).attr('x2', x(xMax + 0.5)).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#efebe3');
      ge.append('text').attr('x', xIni - 5).attr('y', y(v) + 3.5).attr('text-anchor', 'end').attr('font-size', 10.5).text(pct(v, v < 0.01 ? 1 : 0));
    });
    ge.append('text').attr('x', x(xMax + 0.5)).attr('y', H - m.b + 29).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text('número de focos (pares país × producto)');
    ge.append('text').attr('transform', `translate(${m.l + cero + 13},${m.t}) rotate(-90)`).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text('mayor cuota mundial de sus focos (log.)');
    svg.append('line').attr('x1', x(E.nf - 0.5)).attr('x2', x(E.nf - 0.5)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', C_TINTA).attr('stroke-opacity', 0.6).attr('stroke-dasharray', '4 3');
    svg.append('line').attr('x1', x(0.5)).attr('x2', x(xMax + 0.5)).attr('y1', y(E.wp / 100)).attr('y2', y(E.wp / 100)).attr('stroke', C_TINTA).attr('stroke-opacity', 0.6).attr('stroke-dasharray', '4 3');
    const tA = svg.append('text').attr('x', x(E.nf - 0.5) + 4).attr('y', H - m.b - 6).attr('font-size', 10.5).attr('font-weight', 700).attr('fill', C_TINTA).text(`≥ ${E.nf} focos`).call(halo);
    const tB = svg.append('text').attr('x', x(xMax + 0.5) - 4).attr('y', y(E.wp / 100) - 5).attr('text-anchor', 'end').attr('font-size', 10.5).attr('font-weight', 700).attr('fill', C_TINTA).text(`un foco ≥ ${E.wp} % del mundo`).call(halo);
    // franja de los que no tienen focos (solo entran por la exportación dominante)
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', cero).attr('height', H - m.b - m.t).attr('fill', '#f7f5f0');
    svg.append('text').attr('x', m.l + 4).attr('y', m.t + 12).attr('font-size', 10.5).attr('fill', C_GRIS).text('sin focos');
    // puntos: en cada columna se apartan a los lados para no taparse
    const rP = (r) => 3.6 + 1.5 * r.n;
    const pts = filas.map((r) => ({ r, cx: r.nF ? x(r.nF) : m.l + cero / 2, cy: r.nF ? y(r.wmax) : m.t + 26, rad: rP(r) }));
    for (const [nF, ps] of d3.groups(pts, (p) => p.r.nF)) {
      if (!nF) {
        const porFila = Math.max(1, Math.floor((cero - 8) / 15));
        ps.sort((a, b) => b.r.n - a.r.n).forEach((p, i) => { p.cx = m.l + 10 + (i % porFila) * 15; p.cy = m.t + 28 + Math.floor(i / porFila) * 15; });
        continue;
      }
      const ancho = (x(2) - x(1)) * 0.44, puestos = [];
      for (const p of ps.sort((a, b) => b.rad - a.rad)) {
        const x0 = p.cx;
        for (let k = 0; k < 60; k++) {
          const dx = k === 0 ? 0 : Math.ceil(k / 2) * 2 * (k % 2 ? 1 : -1);
          if (Math.abs(dx) > ancho) { p.cx = x0; break; }
          p.cx = x0 + dx;
          if (!puestos.some((q) => Math.hypot(q.cx - p.cx, q.cy - p.cy) < q.rad + p.rad + 0.8)) break;
        }
        puestos.push(p);
      }
    }
    const gp = svg.append('g');
    for (const p of pts.slice().sort((a, b) => a.r.n - b.r.n)) {
      gp.append('circle').attr('cx', p.cx).attr('cy', p.cy).attr('r', p.rad).attr('fill', p.r.n ? RAMPA_PAIS[p.r.n - 1] : '#d9d4c9')
        .attr('stroke', p.r.C ? C_TINTA : '#fff').attr('stroke-width', p.r.C ? 1.8 : 1);
    }
    // nombres de los países extractivos
    const caja = (t) => { const b = t.node().getBBox(); return [b.x - 1, b.y - 1, b.x + b.width + 1, b.y + b.height + 1]; };
    const ocup = [...pts.map((p) => [p.cx - p.rad, p.cy - p.rad, p.cx + p.rad, p.cy + p.rad]), caja(tA), caja(tB)];
    const gl = svg.append('g'), fsl = W < 520 ? 10 : 11;
    for (const p of pts.filter((q) => q.r.ext && q.r.nF).sort((a, b) => b.r.n - a.r.n || b.r.nF - a.r.nF || b.r.wmax - a.r.wmax).slice(0, 34)) {
      const t = gl.append('text').attr('font-size', fsl).attr('font-weight', 500).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
        .style('font-style', esHist(p.r.t) ? 'italic' : null).text(etqT(p.r.t)).call(halo);
      const tw = t.node().getComputedTextLength();
      let ok = false;
      for (const [lx, ly, an] of [[p.cx + p.rad + 3, p.cy + fsl * 0.35, 'start'], [p.cx - p.rad - 3, p.cy + fsl * 0.35, 'end'], [p.cx, p.cy - p.rad - 3, 'middle'], [p.cx, p.cy + p.rad + fsl, 'middle']]) {
        const xa = an === 'start' ? lx : an === 'end' ? lx - tw : lx - tw / 2, c = [xa - 1, ly - fsl + 1, xa + tw + 1, ly + 2];
        if (c[0] < xIni || c[2] > W - 2 || c[1] < 2 || c[3] > H - m.b) continue;
        if (ocup.some((b) => !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]))) continue;
        t.attr('x', lx).attr('y', ly).attr('text-anchor', an); ocup.push(c); ok = true; break;
      }
      if (!ok) t.remove();
    }
    const dl = d3.Delaunay.from(pts, (p) => p.cx, (p) => p.cy);
    const aro = svg.append('circle').attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.6).attr('pointer-events', 'none').style('display', 'none');
    const cerca = (ev) => { const [mx, my] = d3.pointer(ev, svg.node()), p = pts.length ? pts[dl.find(mx, my)] : null; return p && Math.hypot(p.cx - mx, p.cy - my) <= Math.max(12, p.rad + 5) ? p : null; };
    svg.append('rect').attr('width', W).attr('height', H - m.b + 4).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => { const p = cerca(ev); if (!p) { tip(null); aro.style('display', 'none'); return; } aro.attr('cx', p.cx).attr('cy', p.cy).attr('r', p.rad + 2.5).style('display', null); tip(`${tipCriterios(p.r, ep.etq)}<br><span class="gris">pulsa para ver su trayectoria</span>`, ev); })
      .on('pointerleave', () => { tip(null); aro.style('display', 'none'); })
      .on('click', (ev) => { const p = cerca(ev); if (p) clicPais(p.r.t); });
    listaPaises(lado, lista, ep);
    resumen(`${filas.length} territorios con algún foco o con exportación dominante ${ep.largo}; ${lista.length} son países extractivos (${reglaTxt()}).`);
  }
  function listaPaises(lado, lista, ep) {
    const cab = lado.querySelector('.xv-pe-cab'), ol = lado.querySelector('.xv-pe-lista'), cm = lado.querySelector('.xv-pe-mapa');
    cab.innerHTML = `<h4>Países extractivos</h4><p><b>${ep.etq}</b> · ${lista.length} territorio${lista.length === 1 ? '' : 's'}</p><p class="umb">${reglaTxt()}</p>`;
    const maxIc = clamp(Math.floor((lado.clientWidth - 20 - 22 - 60 - 52) / 18), 1, 5);
    const fichas = (r) => {
      const ks = [...new Map(r.focos.map((u) => [claveIcono(u.d.p), u])).values()], n = ks.length > maxIc ? maxIc - 1 : maxIc;
      return ks.slice(0, n).map((u) => fichaSVG(claveIcono(u.d.p), FAM[u.d.fam], 16, { titulo: nomP(u.d.p) })).join('') + (ks.length > n ? `<span class="mas">+${ks.length - n}</span>` : '');
    };
    ol.innerHTML = lista.length ? lista.map((r, i) => `<li data-t="${esc(r.t)}"><span class="rk">${i + 1}</span><span class="nm">${esc(etqT(r.t))}</span><span class="ic"><span class="xv-crits">${chipsCrit(r)}</span>${fichas(r)}</span></li>`).join('')
      : '<li class="nada">Ninguno con estos criterios.</li>';
    const its = [...ol.querySelectorAll('li[data-t]')];
    let quitadas = 0;
    while (its.length > 1 && ol.scrollHeight > ol.clientHeight + 1) { its.pop().remove(); quitadas++; }
    if (quitadas) {
      ol.insertAdjacentHTML('beforeend', `<li class="mas">y ${quitadas} más</li>`);
      while (its.length > 1 && ol.scrollHeight > ol.clientHeight + 1) { its.pop().remove(); quitadas++; ol.querySelector('li.mas').textContent = `y ${quitadas} más`; }
    }
    ol.querySelectorAll('li[data-t]').forEach((li) => {
      const r = lista.find((q) => q.t === li.dataset.t);
      li.addEventListener('pointermove', (ev) => tip(tipCriterios(r, ep.etq), ev));
      li.addEventListener('pointerleave', () => tip(null));
      li.addEventListener('click', () => clicPais(r.t));
    });
    // mapa pequeño: el tono, cuántos criterios
    const w = cm.clientWidth, h = cm.clientHeight;
    if (w < 60 || h < 40) return;
    const svg = d3.select(cm).append('svg').attr('width', w).attr('height', h).attr('viewBox', `0 0 ${w} ${h}`).attr('role', 'img').attr('aria-label', 'Mapa de los países extractivos');
    const proj = proyeccion(w, h, 2), path = d3.geoPath(proj);
    svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', OCEANO);
    const porIso = new Map();
    for (const r of lista) { const iso = esHist(r.t) ? I.terr.get(r.t)?.ancla : r.t; if (iso && !porIso.has(iso)) porIso.set(iso, r); }
    svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path)
      .attr('fill', (f) => { const r = porIso.get(f.iso3); return r && !esHist(r.t) ? RAMPA_PAIS[r.n - 1] : TIERRA; }).attr('stroke', BORDE).attr('stroke-width', 0.35)
      .on('pointermove', (ev, f) => { const r = porIso.get(f.iso3); if (r) tip(tipCriterios(r, ep.etq), ev); else tip(null); })
      .on('pointerleave', () => tip(null));
    svg.append('g').attr('pointer-events', 'none').selectAll('path').data(lista.filter((r) => esHist(r.t))).join('path')
      .attr('d', (r) => { const f = G.porIso.get(I.terr.get(r.t)?.ancla); return f ? path(f) : ''; })
      .attr('fill', 'none').attr('stroke', (r) => RAMPA_PAIS[r.n - 1]).attr('stroke-width', 1.2).attr('stroke-dasharray', '2.5 2');
  }

  // décadas: territorio × década, tono = criterios que cumple; letras F, P, E si caben
  function pintarDecPaises() {
    leyendaPaises();
    const decs = R.decs.map((pr, j) => paisesDec(j)), nd = R.decs.length, ts = new Set();
    decs.forEach((M) => { for (const r of M.values()) if (r.ext && pasaRegion(r.t)) ts.add(r.t); });
    const filas = ordenPaises([...ts].map((t) => {
      const c = decs.map((M) => M.get(t) || null);
      return { t, c, ini: c.findIndex((r) => r?.ext), n: c.filter((r) => r?.ext).length };
    }), (F) => F.ini, (F) => F.n);
    if (!filas.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio('Ningún país cumple los criterios con estas opciones.'); resumen(''); return; }
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.2, 104, 168), m = { t: 24, r: 34, b: 4, l: lw };
    const disp = H - m.t - m.b, [i0, i1] = paginar(filas.length, Math.max(1, Math.floor(disp / (H > 680 ? 16 : 14))));
    const vis = filas.slice(i0, i1), rh = Math.min(22, disp / Math.max(vis.length, 1)), cw = (W - m.l - m.r) / nd, fs = clamp(rh * 0.74, 10.5, 13);
    const gc = svg.append('g').attr('class', 'eje');
    R.decs.forEach((pr, j) => {
      const extremo = j === 0 || j === nd - 1;
      if (cw < 24 && !extremo && (pr.a % 50 !== 0 || j < 2 || j > nd - 4)) return;
      gc.append('text').attr('x', m.l + j * cw + cw / 2).attr('y', m.t - 8).attr('text-anchor', 'middle').attr('font-size', clamp(cw * 0.36, 9, 12))
        .attr('fill', pr.a % 50 === 0 || extremo ? C_TINTA : C_GRIS).text(pr.a % 50 === 0 || extremo || cw > 30 ? String(pr.a) : `’${String(pr.a).slice(2)}`);
    });
    svg.append('text').attr('x', W - m.r + 4).attr('y', m.t - 8).attr('font-size', 10.5).attr('fill', C_GRIS).text('déc.');
    const hl = svg.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((F, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${m.t + i * rh})`);
      g.append('text').attr('x', m.l - 6).attr('y', rh / 2 + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs).style('font-family', 'var(--sans)')
        .style('font-style', esHist(F.t) ? 'italic' : null).attr('fill', C_TINTA).text(etqT(F.t));
      F.c.forEach((r, j) => {
        if (!r) return;
        const x = m.l + j * cw + 0.5, w = cw - 1, h = rh - 1.5;
        g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', r.n ? RAMPA_PAIS[r.n - 1] : C_MEDIDO).attr('fill-opacity', r.ext || !r.n ? 1 : 0.45);
        if (E.est && r.ext && r.fe > 0.5) g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', 'url(#xv-raya)');
        if (r.n && w >= 26 && h >= 11) {
          g.append('text').attr('x', x + w / 2).attr('y', h / 2 + 4).attr('text-anchor', 'middle').attr('font-size', Math.min(10, h - 2)).attr('font-weight', 600)
            .attr('fill', r.n >= 2 && r.ext ? '#fff' : C_TINTA).attr('pointer-events', 'none').text(['A', 'B', 'C'].filter((c) => r[c]).map((c) => CRIT[c][0]).join(''));
        }
      });
      g.append('text').attr('x', W - m.r + 4).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_GRIS).text(F.n);
    });
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const [mx, my] = d3.pointer(ev), i = Math.floor((my - m.t) / rh), j = Math.floor((mx - m.l) / cw), F = vis[i];
        if (!F) { tip(null); hl.style('display', 'none'); return; }
        hl.attr('y', m.t + i * rh).style('display', null);
        const r = F.c[j], pr = R.decs[j];
        if (!pr) { tip(`<b>${esc(nomT(F.t))}</b><br><span class="gris">pulsa para ver su trayectoria</span>`, ev); return; }
        tip(r ? `${tipCriterios(r, `${pr.a}-${pr.b}`)}<br><span class="gris">pulsa para ver su trayectoria</span>` : `<b>${esc(nomT(F.t))}</b> · ${pr.a}-${pr.b}<br><span class="gris">sin cifras para medir</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => { const F = vis[Math.floor((d3.pointer(ev)[1] - m.t) / rh)]; if (F) clicPais(F.t); });
    resumen(`${filas.length} territorios son país extractivo en alguna década (${reglaTxt()}). Cada celda, una década; el tono, cuántos criterios cumple; las letras, cuáles.`);
  }

  // episodios: rachas de décadas seguidas como país extractivo
  function pintarEpiPaises() {
    leyendaPaises('<span class="it">▸ sigue en la última década</span><span class="it">◁ comienzo no observado</span>');
    const decs = R.decs.map((pr, j) => paisesDec(j)), nd = R.decs.length, ts = new Set();
    decs.forEach((M) => { for (const r of M.values()) if (r.ext && pasaRegion(r.t)) ts.add(r.t); });
    const eps = [];
    for (const t of ts) {
      const c = decs.map((M) => M.get(t) || null), q = c.map((r) => !!r?.ext);
      let j = 0;
      while (j < nd) {
        if (!q[j]) { j++; continue; }
        let k = j;
        while (k + 1 < nd && (q[k + 1] || (!c[k + 1] && k + 2 < nd && q[k + 2]))) k += q[k + 1] ? 1 : 2;
        const rs = c.slice(j, k + 1).filter((r) => r?.ext);
        eps.push({ t, j, k, dur: k - j + 1, rs, nmax: d3.max(rs, (r) => r.n), abierto: k === nd - 1, censura: j === 0 || !c[j - 1],
          letras: ['A', 'B', 'C'].filter((cc) => rs.some((r) => r[cc])).map((cc) => CRIT[cc][0]).join('') });
        j = k + 1;
      }
    }
    const lista = eps.filter((e) => e.dur >= E.dmin);
    if (!lista.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio('No hay episodios con estas opciones.'); resumen(''); return; }
    lista.sort(E.orden === 'decadas' ? (a, b) => b.dur - a.dur || a.j - b.j : E.orden === 'nombre' ? (a, b) => nomT(a.t).localeCompare(nomT(b.t), 'es') || a.j - b.j
      : E.orden === 'region' ? (a, b) => REGIONES.indexOf(regionT(a.t)) - REGIONES.indexOf(regionT(b.t)) || a.j - b.j : (a, b) => a.j - b.j || b.dur - a.dur);
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.22, 120, 190), m = { t: 24, r: 44, b: 6, l: lw };
    const disp = H - m.t - m.b, [i0, i1] = paginar(lista.length, Math.max(1, Math.floor(disp / 13)));
    const vis = lista.slice(i0, i1), rh = Math.min(20, disp / Math.max(vis.length, 1)), fs = clamp(rh * 0.7, 10, 12.5);
    const a0 = R.decs[0].a, aF = R.a1 + 1, x = d3.scaleLinear([a0, aF], [m.l, W - m.r]);
    const ge = svg.append('g').attr('class', 'eje');
    for (let a = Math.ceil(a0 / 25) * 25; a <= aF; a += 25) {
      ge.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', m.t - 4).attr('y2', m.t + vis.length * rh).attr('stroke', a % 50 ? '#f1ede5' : '#e4dfd4');
      if (Math.abs(x(a) - x(a0)) > 38 && Math.abs(x(aF) - x(a)) > 44) ge.append('text').attr('x', x(a)).attr('y', m.t - 8).attr('text-anchor', 'middle').attr('font-size', 11).text(a);
    }
    ge.append('text').attr('x', x(a0)).attr('y', m.t - 8).attr('text-anchor', 'start').attr('font-size', 11).text(a0);
    ge.append('text').attr('x', x(aF)).attr('y', m.t - 8).attr('text-anchor', 'end').attr('font-size', 11).text(R.a1);
    svg.append('text').attr('x', W - m.r + 6).attr('y', m.t - 8).attr('font-size', 10.5).attr('fill', C_GRIS).text('crit.');
    const hl = svg.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((e, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${m.t + i * rh})`), col = RAMPA_PAIS[e.nmax - 1];
      g.append('text').attr('x', m.l - 6).attr('y', rh / 2 + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs).style('font-family', 'var(--sans)')
        .style('font-style', esHist(e.t) ? 'italic' : null).attr('fill', C_TINTA).text(etqT(e.t));
      const bh = Math.max(4, rh * 0.62), by = (rh - bh) / 2, x0 = x(R.decs[e.j].a), x1 = x(R.decs[e.k].b + 1);
      g.append('rect').attr('x', x0).attr('y', by).attr('width', Math.max(2, x1 - x0)).attr('height', bh).attr('fill', col);
      if (e.censura) g.append('path').attr('d', `M${x0 - 1},${by} L${x0 - 1 - bh * 0.7},${by + bh / 2} L${x0 - 1},${by + bh} Z`).attr('fill', '#fff').attr('stroke', col).attr('stroke-width', 1.2);
      if (e.abierto) g.append('path').attr('d', `M${x1 + 1},${by} L${x1 + 1 + bh * 0.7},${by + bh / 2} L${x1 + 1},${by + bh} Z`).attr('fill', col);
      g.append('text').attr('x', W - m.r + 6).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_GRIS).text(e.letras);
    });
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const i = Math.floor((d3.pointer(ev)[1] - m.t) / rh), e = vis[i];
        if (!e) { tip(null); hl.style('display', 'none'); return; }
        hl.attr('y', m.t + i * rh).style('display', null);
        tip(`<b>${esc(nomT(e.t))}</b><br>${R.decs[e.j].a}-${R.decs[e.k].b}: ${e.rs.length} década${e.rs.length === 1 ? '' : 's'} como país extractivo
          <br>criterios que cumple alguna vez: ${e.letras.split('').map((l) => Object.values(CRIT).find((c) => c[0] === l)[1]).join(', ')}
          ${e.censura ? '<br><span class="gris">no se ve el comienzo: la década anterior no se puede medir</span>' : ''}${e.abierto ? '<br><span class="gris">sigue en la última década medida</span>' : ''}
          <br><span class="gris">pulsa para ver el país</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => { const e = vis[Math.floor((d3.pointer(ev)[1] - m.t) / rh)]; if (e) clicPais(e.t); });
    resumen(`${lista.length} episodios: rachas de décadas seguidas en que un territorio es país extractivo (${reglaTxt()}); ${lista.filter((e) => e.abierto).length} siguen en la última década.`);
  }

  // un año: lista de los países extractivos de ese año con sus tres criterios
  function pintarAnioPaises() {
    const y = E.anio, M = paisesDe(unidadesAnio(y, 'P'), unidadesAnio(y, 'T'));
    const lista = [...M.values()].filter((r) => r.ext && pasaRegion(r.t)).sort((a, b) => b.n - a.n || b.nF - a.nF || b.wmax - a.wmax);
    leyendaPaises();
    if (!lista.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio(`Ningún país cumple los criterios en ${y}.`); resumen(''); return; }
    const { svg, W, H } = svgNuevo();
    const m = { t: 34, r: 12, b: 4, l: 8 }, disp = H - m.t - m.b, [i0, i1] = paginar(lista.length, Math.max(1, Math.floor(disp / 17)));
    const vis = lista.slice(i0, i1), rh = Math.min(24, disp / Math.max(vis.length, 1)), fs = clamp(rh * 0.6, 10.5, 12.5);
    const cRk = 28, cNom = clamp(W * 0.22, 100, 200), cCh = 60, resto = W - m.l - m.r - cRk - cNom - cCh;
    const xF = m.l + cRk + cNom + cCh, aF = resto * 0.34, xB = xF + aF + 10, aB = resto * 0.22, xC = xB + aB + 42;
    const icS = clamp(rh - 6, 12, 18), maxIc = Math.max(1, Math.floor((aF - 34) / (icS + 2)));
    const xw = d3.scaleLog([1e-3, 1], [0, aB]).clamp(true);
    const ge = svg.append('g').attr('class', 'eje');
    [[m.l + cRk, 'territorio'], [m.l + cRk + cNom, 'F P E'], [xF, `focos (≥ ${E.nf})`], [xB, `mayor cuota (≥ ${E.wp} %)`], [xC, `E: ÷ DMI ≥ ${E.spx} %`]]
      .forEach(([xx, t]) => ge.append('text').attr('x', xx).attr('y', m.t - 12).attr('font-size', 11).attr('fill', C_TINTA).text(t));
    const hl = svg.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((r, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${m.t + i * rh})`), cy = rh / 2;
      g.append('text').attr('x', m.l + cRk - 8).attr('y', cy + 4).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text(i0 + i + 1);
      g.append('rect').attr('x', m.l + cRk - 4).attr('y', cy - 6).attr('width', 5).attr('height', 12).attr('fill', RAMPA_PAIS[r.n - 1]);
      g.append('text').attr('x', m.l + cRk + 6).attr('y', cy + fs * 0.36).attr('font-size', fs).style('font-family', 'var(--sans)').style('font-style', esHist(r.t) ? 'italic' : null)
        .attr('fill', C_TINTA).text(etqT(r.t).slice(0, Math.floor((cNom - 10) / (fs * 0.52))));
      ['A', 'B', 'C'].forEach((c, k) => {
        const x0 = m.l + cRk + cNom + k * 18;
        g.append('rect').attr('x', x0).attr('y', cy - 7).attr('width', 15).attr('height', 14).attr('fill', r[c] ? C_TINTA : '#fff').attr('stroke', C_TINTA).attr('stroke-width', 1.2);
        g.append('text').attr('x', x0 + 7.5).attr('y', cy + 3.5).attr('text-anchor', 'middle').attr('font-size', 9.5).attr('font-weight', 700).attr('fill', r[c] ? '#fff' : C_GRIS).text(CRIT[c][0]);
      });
      const ks = [...new Map(r.focos.map((u) => [claveIcono(u.d.p), u])).values()];
      ks.slice(0, maxIc).forEach((u, k) => { const gg = g.append('g').attr('transform', `translate(${xF + icS / 2 + k * (icS + 2)},${cy})`); pintarFicha(gg, claveIcono(u.d.p), FAM[u.d.fam], icS / 2); });
      g.append('text').attr('x', xF + Math.min(ks.length, maxIc) * (icS + 2) + 4).attr('y', cy + 4).attr('font-size', 10.5).attr('fill', C_GRIS).text(r.nF ? (ks.length > maxIc ? `+${ks.length - maxIc} · ${r.nF}` : r.nF) : '—');
      if (r.nF) {
        g.append('rect').attr('x', xB).attr('y', cy - 4).attr('width', Math.max(1, xw(r.wmax))).attr('height', 8).attr('fill', r.B ? C_TINTA : '#bdb6a8');
        g.append('text').attr('x', xB + xw(r.wmax) + 4).attr('y', cy + 4).attr('font-size', 10.5).attr('fill', C_TINTA).text(pc(r.wmax)).call(halo);
      }
      r.fams.filter((u) => u.sp).forEach((u, k) => {
        const x0 = xC + k * 58;
        g.append('rect').attr('x', x0).attr('y', cy - 5).attr('width', 10).attr('height', 10).attr('fill', spOk(u.sp) ? FAM[u.d.fam] : '#fff').attr('stroke', FAM[u.d.fam]).attr('stroke-width', 1.4);
        g.append('text').attr('x', x0 + 14).attr('y', cy + 4).attr('font-size', 10.5).attr('fill', C_TINTA).text(u.sp.rx < -9.99 ? '<−999 %' : pc(u.sp.rx));
      });
    });
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => { const i = Math.floor((d3.pointer(ev)[1] - m.t) / rh), r = vis[i]; if (!r) { tip(null); hl.style('display', 'none'); return; } hl.attr('y', m.t + i * rh).style('display', null); tip(`${tipCriterios(r, y)}<br><span class="gris">pulsa para ver su trayectoria</span>`, ev); })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => { const r = vis[Math.floor((d3.pointer(ev)[1] - m.t) / rh)]; if (r) clicPais(r.t); });
    resumen(`${y}: ${lista.length} países extractivos (${reglaTxt()}). F muchos focos, P un foco que pesa, E exportación dominante (cuadrito lleno: la cumple esa familia).`);
  }

  // un país: año a año, cada criterio y el resultado
  function pintarPaisPaises() {
    const t = E.pais, O = opc();
    const rsP = R.uP.filter((r) => r.par.t === t), rsT = R.uT.filter((r) => r.par.t === t);
    elPag.innerHTML = ''; elCab.classList.remove('con-pag');
    if (!rsP.length && !rsT.length) { elLey.innerHTML = ''; vacio(`${esc(nomT(t))} no tiene cifras para medir estos criterios.`); resumen(''); return; }
    leyendaPaises();
    const anual = [];
    for (let y = A0; y <= R.a1; y++) {
      const ev = (rs) => rs.map((r) => { const u = evaluar(r.d, r.par, y, y, O, 1); if (u) juzgar(u, O); return u; }).filter(Boolean);
      const usP = ev(rsP), usT = ev(rsT);
      anual.push(usP.length || usT.length ? paisesDe(usP, usT).get(t) : null);
    }
    const famsT = [...new Set(rsT.map((r) => r.d.fam))];
    const filas = [['A', `F · muchos focos (≥ ${E.nf})`], ['B', `P · un foco ≥ ${E.wp} % del mundo`], ...famsT.map((f) => [`C:${f}`, `E · ${FAM_NOM[f].toLowerCase()}`]), ['R', 'país extractivo']];
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.27, 150, 240), m = { t: 22, r: 40, b: 22, l: lw };
    const rh = Math.min(64, (H - m.t - m.b) / filas.length);
    let a0 = R.a1; anual.forEach((r, k) => { if (r) a0 = Math.min(a0, A0 + k); });
    a0 = Math.max(A0, Math.floor(a0 / 10) * 10);
    const x = d3.scaleLinear([a0, R.a1 + 1], [m.l, W - m.r]), cw = x(a0 + 1) - x(a0), yE = m.t + filas.length * rh + 15;
    const ge = svg.append('g').attr('class', 'eje');
    for (let a = Math.ceil(a0 / 10) * 10; a <= R.a1; a += 10) {
      ge.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', m.t - 2).attr('y2', m.t + filas.length * rh).attr('stroke', a % 50 ? '#f1ede5' : '#ddd7cb');
      if (a % (R.a1 - a0 > 90 ? 20 : 10) === 0 && x(a) - x(a0) > 40 && x(R.a1 + 1) - x(a) > 46) ge.append('text').attr('x', x(a)).attr('y', yE).attr('text-anchor', 'middle').attr('font-size', 11).text(a);
    }
    ge.append('text').attr('x', x(a0)).attr('y', yE).attr('text-anchor', 'start').attr('font-size', 11).text(a0);
    ge.append('text').attr('x', x(R.a1 + 1)).attr('y', yE).attr('text-anchor', 'end').attr('font-size', 11).text(R.a1);
    const nFmax = d3.max(anual, (r) => r?.nF) || 1;
    filas.forEach(([k, nom], i) => {
      const g = svg.append('g').attr('transform', `translate(0,${m.t + i * rh})`), h = rh - 6;
      g.append('text').attr('x', m.l - 8).attr('y', rh / 2 + 4).attr('text-anchor', 'end').attr('font-size', 12).style('font-family', 'var(--sans)').attr('font-weight', k === 'R' ? 700 : 400).attr('fill', C_TINTA).text(nom);
      anual.forEach((r, kk) => {
        const a = A0 + kk;
        if (!r || a < a0) return;
        let fill = null, hh = h;
        if (k === 'A') { fill = r.A ? '#9e1b22' : C_MEDIDO; hh = Math.max(2, h * (r.nF / nFmax)); }
        else if (k === 'B') fill = !r.nF ? null : r.B ? '#9e1b22' : C_MEDIDO;
        else if (k === 'R') fill = r.ext ? RAMPA_PAIS[r.n - 1] : C_MEDIDO;
        else { const u = r.fams.find((q) => `C:${q.d.fam}` === k); fill = !u?.sp ? null : spOk(u.sp) ? FAM[u.d.fam] : C_MEDIDO; }
        if (!fill) return;
        g.append('rect').attr('x', x(a)).attr('y', 3 + h - hh).attr('width', cw + 0.3).attr('height', hh).attr('fill', fill);
      });
    });
    const marca = svg.append('line').attr('y1', m.t).attr('y2', m.t + filas.length * rh).attr('stroke', C_TINTA).attr('stroke-opacity', 0.5).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', filas.length * rh).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const a = Math.floor(x.invert(d3.pointer(ev)[0])), r = anual[a - A0];
        if (a < a0 || a > R.a1) { tip(null); marca.style('display', 'none'); return; }
        marca.attr('x1', x(a + 0.5)).attr('x2', x(a + 0.5)).style('display', null);
        tip(r ? tipCriterios(r, a) : `<b>${esc(nomT(t))}</b> · ${a}<br><span class="gris">sin cifras para medir ese año</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); marca.style('display', 'none'); });
    const anios = anual.filter((r) => r?.ext).length;
    resumen(`${nomT(t)}: ${anios ? `${anios} años como país extractivo` : 'ningún año como país extractivo'} (${reglaTxt()}). En la fila de focos, la altura es el número de focos de ese año.`);
  }

  // ═════════════════════ vista 1 · décadas (matriz país × década) ═════════════════════
  function filasPais() {
    const M = new Map();
    for (const r of R.u) {
      const t = r.par.t;
      if (!pasaRegion(t)) continue;
      let F = M.get(t);
      if (!F) { F = { t, c: R.decs.map(() => ({ med: 0, fo: [], g: -1, best: null })) }; M.set(t, F); }
      r.dec.forEach((u, j) => {
        if (!u) return;
        const c = F.c[j]; c.med++;
        if (califica(u)) c.fo.push(u);
        if (u.g > c.g || (u.g === c.g && u.w > (c.best?.w || 0))) { c.g = u.g; c.best = u; }
      });
    }
    const filas = [...M.values()].filter((F) => F.c.some((c) => c.fo.length));
    for (const F of filas) {
      F.n = F.c.filter((c) => c.fo.length).length;
      F.ini = F.c.findIndex((c) => c.fo.length);
      F.nf = d3.sum(F.c, (c) => c.fo.length);
    }
    const reg = (F) => REGIONES.indexOf(regionT(F.t));
    const porNombre = (a, b) => nomT(a.t).localeCompare(nomT(b.t), 'es');
    filas.sort(E.orden === 'decadas' ? (a, b) => b.n - a.n || b.nf - a.nf || porNombre(a, b)
      : E.orden === 'nombre' ? porNombre
        : E.orden === 'region' ? (a, b) => reg(a) - reg(b) || a.ini - b.ini || b.n - a.n
          : (a, b) => a.ini - b.ini || b.n - a.n || porNombre(a, b));
    return filas;
  }
  function leyendaFocos(extra = '') {
    const fams = FAM_ORD.filter((f) => E.fams.has(f) && (E.nivel !== 'familias' || f === 'biomasa' || f === 'fosiles'));
    const base = E.modo === 'umbral'
      ? `<span class="it">${E.nivel === 'familias' ? 'cumplen' : 'focos de'}</span>${fams.map((f) => `<span class="it"><i class="sw" style="background:${FAM[f]}"></i>${FAM_CORTO[f]}</span>`).join('')}
        <span class="it"><i class="sw" style="background:${C_MEDIDO}"></i>medido, sin foco</span>`
      : `<span class="it">grado <span class="rampa">${RAMPA.map((c, g) => `<i style="background:${c}" title="grado ${g}"></i>`).join('')}</span> 0 → 6</span>
        <span class="it">se listan los que llegan al grado ${E.gmin}</span>`;
    elLey.innerHTML = `${base}<span class="it"><i class="sw vacio"></i>sin las dos cifras</span>
      ${E.est ? '<span class="it"><i class="sw rayado"></i>sobre todo estimado por la base</span>' : ''}${extra}`;
  }
  function pintarDecadas() {
    leyendaFocos();
    const filas = filasPais();
    if (!filas.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio('Ningún país cumple los criterios con estas opciones.'); return; }
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.2, 104, 168), m = { t: 24, r: 34, b: 4, l: lw };
    const disp = H - m.t - m.b, minH = H > 680 ? 16 : 14;
    const por = Math.max(1, Math.floor(disp / minH));
    const [i0, i1] = paginar(filas.length, por);
    const vis = filas.slice(i0, i1);
    const rh = Math.min(22, disp / Math.max(vis.length, 1));
    const nd = R.decs.length, cw = (W - m.l - m.r) / nd;
    const fs = clamp(rh * 0.74, 10.5, 13);
    // cabecera de décadas
    const gc = svg.append('g').attr('class', 'eje');
    // la primera y la última década siempre rotuladas, con el año entero
    R.decs.forEach((pr, j) => {
      const extremo = j === 0 || j === nd - 1;
      if (cw < 24 && !extremo && (pr.a % 50 !== 0 || j < 2 || j > nd - 4)) return;   // estrecho: solo cada medio siglo
      const etq = pr.a % 50 === 0 || extremo || cw > 30 ? String(pr.a) : `’${String(pr.a).slice(2)}`;
      gc.append('text').attr('x', m.l + j * cw + cw / 2).attr('y', m.t - 8).attr('text-anchor', 'middle')
        .attr('font-size', clamp(cw * 0.36, 9, 12)).attr('fill', pr.a % 50 === 0 || extremo ? C_TINTA : C_GRIS).text(etq);
    });
    svg.append('text').attr('x', W - m.r + 4).attr('y', m.t - 8).attr('font-size', 10.5).attr('fill', C_GRIS)
      .text(E.modo === 'umbral' ? 'déc.' : 'máx.');
    const gF = svg.append('g');
    const hl = gF.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((F, i) => {
      const y = m.t + i * rh, g = gF.append('g').attr('transform', `translate(0,${y})`);
      g.append('text').attr('x', m.l - 6).attr('y', rh / 2 + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs)
        .style('font-family', 'var(--sans)').attr('fill', C_TINTA).text(etqT(F.t));
      F.c.forEach((c, j) => {
        if (!c.med) return;
        const x = m.l + j * cw + 0.5, w = cw - 1, h = rh - 1.5;
        if (E.modo === 'umbral') {
          g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', C_MEDIDO);
          if (c.fo.length) {
            const porF = FAM_ORD.map((f) => [f, c.fo.filter((u) => u.d.fam === f).length]).filter(([, n]) => n);
            let xx = x;
            for (const [f, n] of porF) {
              const ww = (w * n) / c.fo.length;
              g.append('rect').attr('x', xx).attr('y', 0.5).attr('width', ww).attr('height', h).attr('fill', FAM[f]);
              xx += ww;
            }
            if (E.est && c.fo.every((u) => u.fe > 0.5)) g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', 'url(#xv-raya)');
            if (c.fo.length > 1 && w >= 16 && h >= 11) {
              g.append('text').attr('x', x + w / 2).attr('y', h / 2 + 4).attr('text-anchor', 'middle').attr('font-size', Math.min(10.5, h - 2))
                .attr('fill', '#fff').attr('font-weight', 600).attr('pointer-events', 'none').text(c.fo.length)
                .attr('paint-order', 'stroke').attr('stroke', 'rgba(0,0,0,.35)').attr('stroke-width', 2);
            }
          }
        } else {
          g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', RAMPA[Math.max(0, c.g)]);
          if (E.est && c.best && c.best.fe > 0.5) g.append('rect').attr('x', x).attr('y', 0.5).attr('width', w).attr('height', h).attr('fill', 'url(#xv-raya)');
          if (c.g >= E.gmin && w >= 12 && h >= 11) {
            g.append('text').attr('x', x + w / 2).attr('y', h / 2 + 4).attr('text-anchor', 'middle').attr('font-size', Math.min(10.5, h - 2))
              .attr('fill', '#fff').attr('pointer-events', 'none').text(c.g);
          }
        }
      });
      g.append('text').attr('x', W - m.r + 4).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_GRIS)
        .text(E.modo === 'umbral' ? F.n : d3.max(F.c, (c) => c.g));
    });
    // lectura: una capa encima que calcula fila y columna
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent')
      .style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const [mx, my] = d3.pointer(ev);
        const i = Math.floor((my - m.t) / rh), j = Math.floor((mx - m.l) / cw), F = vis[i];
        if (!F) { tip(null); hl.style('display', 'none'); return; }
        hl.attr('y', m.t + i * rh).style('display', null);
        if (j < 0 || j >= nd) { tip(`<b>${esc(nomT(F.t))}</b><br><span class="gris">pulsa para ver su trayectoria</span>`, ev); return; }
        const c = F.c[j], pr = R.decs[j];
        if (!c.med) { tip(`<b>${esc(nomT(F.t))}</b> · ${pr.a}-${pr.b}<br><span class="gris">ningún producto con producción y exportación medidas</span>`, ev); return; }
        const lista = (E.modo === 'umbral' ? c.fo : c.fo.length ? c.fo : [c.best]).slice().sort((a, b) => (b.g - a.g) || (b.w - a.w));
        const filasTip = lista.slice(0, 7).map((u) => `<i style="display:inline-block;width:9px;height:9px;background:${FAM[u.d.fam]};margin-right:5px"></i>${esc(nomP(u.d.p))}
          <span class="n">${pc(u.w)}</span> <span class="gris">del mundo ·</span> <span class="n">${u.s > 1.5 ? '>150 %' : pc(u.s)}</span> <span class="gris">${u.bal ? 'sale' : 'exportado'}${E.modo === 'grados' ? ` · grado ${u.g}` : ''}${u.fe > 0.5 ? ' · estimado' : ''}</span>`);
        const cab = E.modo === 'umbral'
          ? `${c.fo.length ? `${c.fo.length} foco${c.fo.length === 1 ? '' : 's'}` : 'ningún foco'} de ${c.med} producto${c.med === 1 ? '' : 's'} medido${c.med === 1 ? '' : 's'}`
          : `grado máximo ${c.g} · ${c.med} producto${c.med === 1 ? '' : 's'} medido${c.med === 1 ? '' : 's'}`;
        tip(`<b>${esc(nomT(F.t))}</b> · ${pr.a}-${pr.b}<br><span class="gris">${cab}</span>${filasTip.length ? '<br>' + filasTip.join('<br>') : ''}
          ${lista.length > 7 ? `<br><span class="gris">y ${lista.length - 7} más</span>` : ''}<br><span class="gris">pulsa para ver su trayectoria</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => {
        const i = Math.floor((d3.pointer(ev)[1] - m.t) / rh), F = vis[i];
        if (F) { tip(null); E.pais = F.t; E.vista = 'pais'; E.pag = 0; refrescar(); }
      });
    const nF = d3.sum(filas, (F) => F.nf);
    resumen(E.modo === 'umbral'
      ? (E.nivel === 'familias' ? `${filas.length} territorios con alguna familia que cumple; ${num(nF)} pares país × familia × década. Cada fila, un territorio; cada columna, una década; el color, la familia.`
        : `${filas.length} territorios con al menos un foco; ${num(nF)} focos país × producto × década. Cada fila, un territorio; cada columna, una década; el color, la familia de sus focos.`)
      : `${filas.length} territorios llegan alguna década al grado ${E.gmin}. El color es el grado más alto de sus productos en esa década.`);
  }

  // ═════════════════════ vista 2 · episodios (rachas de décadas) ═════════════════════
  function episodios() {
    const out = [], nd = R.decs.length;
    for (const r of R.u) {
      if (!pasaRegion(r.par.t)) continue;
      const q = r.dec.map((u) => !!u && califica(u)), ev = r.dec.map(Boolean);
      let j = 0;
      while (j < nd) {
        if (!q[j]) { j++; continue; }
        let k = j;
        while (k + 1 < nd && (q[k + 1] || (!ev[k + 1] && k + 2 < nd && q[k + 2]))) k += q[k + 1] ? 1 : 2;
        const us = r.dec.slice(j, k + 1).filter((u) => u && califica(u));
        out.push({ r, j, k, dur: k - j + 1, us, abierto: k === nd - 1, censura: j === 0 || !ev[j - 1],
          w: d3.mean(us, (u) => u.w), fe: d3.mean(us, (u) => u.fe), huecos: r.dec.slice(j, k + 1).filter((u) => !u).length });
        j = k + 1;
      }
    }
    return out.filter((e) => e.dur >= E.dmin);
  }
  function pintarEpisodios() {
    elLey.innerHTML = `${FAM_ORD.filter((f) => E.fams.has(f)).map((f) => `<span class="it"><i class="sw" style="background:${FAM[f]}"></i>${FAM_CORTO[f]}</span>`).join('')}
      <span class="it">▸ sigue en la última década</span><span class="it">◁ comienzo no observado</span><span class="it"><i class="sw" style="background:#e9e4da"></i>década sin medir</span>
      ${E.est ? '<span class="it"><i class="sw rayado"></i>sobre todo estimado</span>' : ''}`;
    const eps = episodios();
    if (!eps.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio('No hay episodios con estas opciones.'); return; }
    const porNombre = (a, b) => nomT(a.r.par.t).localeCompare(nomT(b.r.par.t), 'es');
    eps.sort(E.orden === 'decadas' ? (a, b) => b.dur - a.dur || a.j - b.j
      : E.orden === 'nombre' ? (a, b) => porNombre(a, b) || a.j - b.j
        : E.orden === 'region' ? (a, b) => REGIONES.indexOf(regionT(a.r.par.t)) - REGIONES.indexOf(regionT(b.r.par.t)) || a.j - b.j
          : (a, b) => a.j - b.j || b.dur - a.dur || b.w - a.w);
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.3, 150, 250), m = { t: 24, r: 44, b: 6, l: lw };
    const disp = H - m.t - m.b, por = Math.max(1, Math.floor(disp / 13));
    const [i0, i1] = paginar(eps.length, por);
    const vis = eps.slice(i0, i1), rh = Math.min(20, disp / Math.max(vis.length, 1)), fs = clamp(rh * 0.7, 10, 12.5);
    const a0 = R.decs[0].a, aF = R.a1 + 1;
    const x = d3.scaleLinear([a0, aF], [m.l, W - m.r]);
    const ge = svg.append('g').attr('class', 'eje');
    // rótulos: siempre el primer año y el último (el último año con cobertura suficiente); entre medias, cada 25 años
    for (let a = Math.ceil(a0 / 25) * 25; a <= aF; a += 25) {
      ge.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', m.t - 4).attr('y2', m.t + vis.length * rh).attr('stroke', a % 50 ? '#f1ede5' : '#e4dfd4');
      if (Math.abs(x(a) - x(a0)) > 38 && Math.abs(x(aF) - x(a)) > 44) ge.append('text').attr('x', x(a)).attr('y', m.t - 8).attr('text-anchor', 'middle').attr('font-size', 11).text(a);
    }
    ge.append('text').attr('x', x(a0)).attr('y', m.t - 8).attr('text-anchor', 'start').attr('font-size', 11).text(a0);
    ge.append('text').attr('x', x(aF)).attr('y', m.t - 8).attr('text-anchor', 'end').attr('font-size', 11).text(R.a1);
    const hl = svg.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((e, i) => {
      const y = m.t + i * rh, g = svg.append('g').attr('transform', `translate(0,${y})`);
      const pr0 = R.decs[e.j], pr1 = R.decs[e.k], col = FAM[e.r.d.fam];
      g.append('text').attr('x', m.l - 6).attr('y', rh / 2 + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs).style('font-family', 'var(--sans)')
        .attr('fill', C_TINTA).text(`${etqT(e.r.par.t)} · ${nomP(e.r.d.p)}`.slice(0, Math.floor(lw / (fs * 0.5))));
      const bh = Math.max(4, rh * 0.62), by = (rh - bh) / 2;
      const x0 = x(pr0.a), x1 = x(pr1.b + 1);
      g.append('rect').attr('x', x0).attr('y', by).attr('width', Math.max(2, x1 - x0)).attr('height', bh).attr('fill', col).attr('rx', 1.5);
      // décadas sin medir dentro de la racha: más claras
      e.r.dec.slice(e.j, e.k + 1).forEach((u, jj) => {
        if (u) return;
        const pr = R.decs[e.j + jj];
        g.append('rect').attr('x', x(pr.a)).attr('y', by).attr('width', x(pr.b + 1) - x(pr.a)).attr('height', bh).attr('fill', '#fff').attr('fill-opacity', 0.7);
      });
      if (E.est && e.fe > 0.5) g.append('rect').attr('x', x0).attr('y', by).attr('width', Math.max(2, x1 - x0)).attr('height', bh).attr('fill', 'url(#xv-raya)');
      if (e.censura) g.append('path').attr('d', `M${x0 - 1},${by} L${x0 - 1 - bh * 0.7},${by + bh / 2} L${x0 - 1},${by + bh} Z`).attr('fill', '#fff').attr('stroke', col).attr('stroke-width', 1.2);
      if (e.abierto) g.append('path').attr('d', `M${x1 + 1},${by} L${x1 + 1 + bh * 0.7},${by + bh / 2} L${x1 + 1},${by + bh} Z`).attr('fill', col);
      g.append('text').attr('x', W - m.r + 6).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_GRIS).text(pc(e.w));
    });
    svg.append('text').attr('x', W - m.r + 6).attr('y', m.t - 8).attr('font-size', 10.5).attr('fill', C_GRIS).text('cuota');
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const i = Math.floor((d3.pointer(ev)[1] - m.t) / rh), e = vis[i];
        if (!e) { tip(null); hl.style('display', 'none'); return; }
        hl.attr('y', m.t + i * rh).style('display', null);
        const pr0 = R.decs[e.j], pr1 = R.decs[e.k];
        tip(`<b>${esc(nomT(e.r.par.t))} · ${esc(nomP(e.r.d.p))}</b><br>${pr0.a}-${pr1.b}: ${e.us.length} década${e.us.length === 1 ? '' : 's'} con foco${e.huecos ? ` y ${e.huecos} sin medir en medio` : ''}
          <br>cuota mundial media <span class="n">${pc(e.w)}</span> · ${E.neto ? 'exportación neta' : 'exportado'} medio <span class="n">${pc(d3.mean(e.us, (u) => Math.min(u.s, 1.5)))}</span>
          ${e.censura ? '<br><span class="gris">no se ve el comienzo: la década anterior no tiene las dos cifras</span>' : ''}
          ${e.abierto ? '<br><span class="gris">sigue en la última década medida</span>' : ''}
          ${e.fe > 0.5 ? '<br><span class="gris">más de la mitad de los años con estimación o cero por regla</span>' : ''}<br><span class="gris">pulsa para ver el país</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => {
        const e = vis[Math.floor((d3.pointer(ev)[1] - m.t) / rh)];
        if (e) { tip(null); E.pais = e.r.par.t; E.vista = 'pais'; E.pag = 0; refrescar(); }
      });
    const abiertos = eps.filter((e) => e.abierto).length;
    resumen(`${eps.length} episodios: rachas de décadas seguidas en que un par país × producto es foco${E.dmin > 1 ? ` (al menos ${E.dmin} décadas)` : ''}; ${abiertos} siguen en la última década. Una década sin medir en medio no corta la racha.`);
  }

  // ═════════════════════ vista 3 · nueve casillas (Cuadro 1.1 de Gudynas) ═════════════════════
  function pintarCuadro() {
    elPag.innerHTML = ''; elCab.classList.remove('con-pag');
    const O = opc(), y = epoca().etq;
    const us = unidadesEpoca().filter((u) => pasaRegion(u.par.t));
    const col = (u) => (u.w < 0.001 ? 0 : u.vol ? 2 : 1);
    const fila = (u) => (u.s >= O.s ? 0 : u.s >= 0.1 ? 1 : 2);
    const C = [0, 1, 2].map(() => [0, 1, 2].map(() => []));
    us.forEach((u) => C[fila(u)][col(u)].push(u));
    C.forEach((f) => f.forEach((c) => c.sort((a, b) => b.w - a.w)));
    elLey.innerHTML = `<span class="it txt">Pares país × producto de ${y}: volumen por cuota en la extracción mundial (columnas) y destino por parte exportada (filas), como el cuadro 1.1 de Gudynas (2015, p. 13); solo la casilla recuadrada es extractivismo.${O.granel ? ` Un cultivo que exporta menos de ${num(O.granel, 1)} Mt al año no pasa de «medio».` : ''} La barra reparte cada casilla por familias.</span>`;
    const GUD = [
      ['Alimentos orgánicos', 'Flores de invernadero', 'EXTRACTIVISMO: minerales, hidrocarburos, monocultivos de exportación'],
      ['', '', ''],
      ['Fibras vegetales para cestería, techos, etc.', 'Frutas y verduras convencionales para mercados nacionales', 'Arenas y gravas para construcción'],
    ];
    const FIL = [`Exporta<br>≥ ${E.s} %${E.neto ? ' (neto)' : ''}`, `Mixto<br>10-${E.s} %`, 'Dentro<br>< 10 %'];
    const COL = ['Bajo · < 0,1 %', `Medio · 0,1-${num(E.w, 1)} %`, `Alto · ≥ ${num(E.w, 1)} %`];
    const filasCas = 30;   // se recortan después a lo que quepa en cada casilla
    let html = '<div class="xv-cuadro"><div></div>' + COL.map((c) => `<div class="ej col">${c}</div>`).join('');
    for (let i = 0; i < 3; i++) {
      html += `<div class="ej">${FIL[i]}</div>`;
      for (let j = 0; j < 3; j++) {
        const L = C[i][j], ext = i === 0 && j === 2;
        const fams = FAM_ORD.map((f) => [f, L.filter((u) => u.d.fam === f).length]).filter(([, n]) => n);
        const nl = ext ? filasCas : filasCas;
        html += `<div class="cas${ext ? ' ext' : ''}" data-n="${L.length}">
          <div class="k"><b>${num(L.length)}</b>${ext ? '<span class="t">focos</span>' : ''}<span class="mix" title="${fams.map(([f, n]) => `${n} ${FAM_CORTO[f]}`).join(', ')}">${fams.map(([f, n]) => `<i style="flex:${n};background:${FAM[f]}"></i>`).join('')}</span></div>
          <div class="g">${GUD[i][j] ? `Gudynas: ${GUD[i][j].replace('EXTRACTIVISMO: ', 'extractivismo: ')}` : i === 1 ? 'fila del visor (no está en Gudynas)' : '&nbsp;'}</div>
          <ol>${L.slice(0, nl).map((u) => `<li data-k="${esc(u.par.t)}|${esc(u.d.p.id)}"><i style="background:${FAM[u.d.fam]}"></i><span>${esc(etqT(u.par.t))} · ${esc(nomP(u.d.p))}</span><em>${pc(u.w)}</em></li>`).join('')}
          ${L.length > nl ? `<li class="mas">y ${num(L.length - nl)} más</li>` : ''}</ol></div>`;
      }
    }
    elPlot.innerHTML = html + '</div>';
    elPlot.querySelectorAll('.cas').forEach((cas) => {
      const ol = cas.querySelector('ol'), total = +cas.dataset.n, lim = cas.getBoundingClientRect().bottom - 5;
      const items = [...ol.querySelectorAll('li[data-k]')];
      let mas = ol.querySelector('li.mas');
      const fondo = () => (mas || items[items.length - 1])?.getBoundingClientRect().bottom ?? 0;
      while (items.length && fondo() > lim) {
        items.pop().remove();
        if (!mas) { mas = document.createElement('li'); mas.className = 'mas'; ol.appendChild(mas); }
        mas.textContent = `y ${num(total - items.length)} más`;
      }
    });
    const idx = new Map(us.map((u) => [`${u.par.t}|${u.d.p.id}`, u]));
    elPlot.querySelectorAll('li[data-k]').forEach((li) => {
      li.addEventListener('pointermove', (ev) => tip(tipUnidad(idx.get(li.dataset.k)), ev));
      li.addEventListener('pointerleave', () => tip(null));
    });
    const ext = C[0][2].length, altoDentro = C[2][2].length + C[1][2].length;
    resumen(`${y}: ${num(us.length)} pares país × producto con producción y exportación medidas; ${ext} cumplen las tres condiciones. Volumen alto que se queda sobre todo dentro o se reparte: ${altoDentro}.`);
  }

  // ═════════════════════ vista 4 · un año (ranking) ═════════════════════
  function pintarRanking() {
    const y = E.anio;
    const us = unidadesAnio(y).filter((u) => pasaRegion(u.par.t));
    const lista = (E.modo === 'umbral' ? us.filter((u) => u.foco).sort((a, b) => b.w - a.w)
      : us.filter((u) => u.g >= 1).sort((a, b) => b.sc - a.sc || b.w - a.w));
    elLey.innerHTML = E.modo === 'umbral'
      ? `<span class="it"><i class="sw" style="background:${C_TINTA}"></i>cuota en la extracción mundial del producto</span>
        <span class="it"><i class="sw c" style="background:${C_TINTA}"></i>parte ${E.neto ? 'exportada en neto' : 'exportada'} (raya: ${E.s} %)</span>
        ${FAM_ORD.filter((f) => E.fams.has(f)).map((f) => `<span class="it"><i class="sw" style="background:${FAM[f]}"></i>${FAM_CORTO[f]}</span>`).join('')}
        ${E.est ? '<span class="it"><i class="sw rayado"></i>cifra estimada por la base</span>' : ''}`
      : `<span class="it">puntuación de 0 a 1 y grado <span class="rampa">${RAMPA.map((c) => `<i style="background:${c}"></i>`).join('')}</span> 0 → 6</span>
        <span class="it"><i class="sw c" style="background:${C_TINTA}"></i>parte exportada</span>`;
    if (!lista.length) { elPag.innerHTML = ''; elCab.classList.remove('con-pag'); vacio(`Ningún par país × producto cumple los criterios en ${y}.`); resumen(`${y}: ${num(us.length)} pares medidos, ninguno cumple.`); return; }
    const { svg, W, H } = svgNuevo();
    const m = { t: 38, r: 14, b: 4, l: 8 };
    const disp = H - m.t - m.b, por = Math.max(1, Math.floor(disp / 15));
    const [i0, i1] = paginar(lista.length, por);
    const vis = lista.slice(i0, i1), rh = Math.min(22, disp / Math.max(vis.length, 1)), fs = clamp(rh * 0.68, 10, 12.5);
    const cRk = 30, cLab = clamp(W * 0.3, 150, 280), resto = W - m.l - m.r - cRk - cLab;
    const xA = m.l + cRk + cLab, anchoA = resto * 0.46, xB = xA + anchoA + 18, anchoB = resto * 0.54 - 22;
    const wMax = E.modo === 'umbral' ? Math.max(d3.max(lista, (u) => u.w), 0.02) : 1;
    const xw = d3.scaleLinear([0, wMax], [0, anchoA]), xs = d3.scaleLinear([0, 1.5], [0, anchoB]);
    const ge = svg.append('g').attr('class', 'eje');
    ge.append('text').attr('x', xA).attr('y', m.t - 22).attr('font-size', 11).attr('fill', C_TINTA).text(E.modo === 'umbral' ? 'cuota en la extracción mundial' : 'puntuación (grado)');
    ge.append('text').attr('x', xB).attr('y', m.t - 22).attr('font-size', 11).attr('fill', C_TINTA).text(`${E.neto ? 'exportación neta' : 'exportado'} ÷ extraído`);
    [0, 0.5, 1, 1.5].forEach((v) => {
      ge.append('line').attr('x1', xB + xs(v)).attr('x2', xB + xs(v)).attr('y1', m.t - 2).attr('y2', m.t + vis.length * rh).attr('stroke', v === 1 ? '#d6d0c4' : '#efebe3');
      ge.append('text').attr('x', xB + xs(v)).attr('y', m.t - 7).attr('text-anchor', v === 0 ? 'start' : v === 1.5 ? 'end' : 'middle').attr('font-size', 10).attr('fill', C_GRIS)
        .text(`${num(v * 100)} %`);
    });
    svg.append('line').attr('x1', xB + xs(E.s / 100)).attr('x2', xB + xs(E.s / 100)).attr('y1', m.t - 2).attr('y2', m.t + vis.length * rh)
      .attr('stroke', C_TINTA).attr('stroke-dasharray', '3,3');
    const hl = svg.append('rect').attr('x', 0).attr('width', W).attr('height', rh).attr('fill', C_FILA).style('display', 'none');
    vis.forEach((u, i) => {
      const y0 = m.t + i * rh, g = svg.append('g').attr('transform', `translate(0,${y0})`);
      const bh = Math.max(4, rh * 0.56), by = (rh - bh) / 2, col = FAM[u.d.fam];
      g.append('text').attr('x', m.l + cRk - 6).attr('y', rh / 2 + 4).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text(i0 + i + 1);
      g.append('rect').attr('x', m.l + cRk).attr('y', rh / 2 - 4).attr('width', 8).attr('height', 8).attr('fill', col);
      g.append('text').attr('x', m.l + cRk + 13).attr('y', rh / 2 + fs * 0.36).attr('font-size', fs).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
        .text(`${etqT(u.par.t)} · ${nomP(u.d.p)}`.slice(0, Math.floor((cLab - 16) / (fs * 0.52))));
      if (E.modo === 'umbral') {
        g.append('rect').attr('x', xA).attr('y', by).attr('width', Math.max(1, xw(u.w))).attr('height', bh).attr('fill', col);
        if (E.est && u.fe > 0.5) g.append('rect').attr('x', xA).attr('y', by).attr('width', Math.max(1, xw(u.w))).attr('height', bh).attr('fill', 'url(#xv-raya)');
        g.append('text').attr('x', xA + xw(u.w) + 4).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_TINTA).text(pc(u.w)).call(halo);
      } else {
        g.append('rect').attr('x', xA).attr('y', by).attr('width', Math.max(1, xw(u.sc))).attr('height', bh).attr('fill', RAMPA[u.g]);
        g.append('text').attr('x', xA + xw(u.sc) + 4).attr('y', rh / 2 + 4).attr('font-size', 10.5).attr('fill', C_TINTA).text(`${num(u.sc, 2)} (${u.g})`).call(halo);
      }
      g.append('line').attr('x1', xB).attr('x2', xB + xs(clamp(u.s, 0, 1.5))).attr('y1', rh / 2).attr('y2', rh / 2).attr('stroke', '#c9c3b6').attr('stroke-width', 1);
      g.append('circle').attr('cx', xB + xs(clamp(u.s, 0, 1.5))).attr('cy', rh / 2).attr('r', Math.min(4.5, rh * 0.26)).attr('fill', C_TINTA)
        .attr('stroke', '#fff').attr('stroke-width', 1.2);
      if (u.s > 1.5) g.append('text').attr('x', xB + xs(1.5) - 8).attr('y', rh / 2 - 5).attr('font-size', 9.5).attr('fill', C_GRIS).text('›');
    });
    svg.append('rect').attr('x', 0).attr('y', m.t).attr('width', W).attr('height', vis.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const i = Math.floor((d3.pointer(ev)[1] - m.t) / rh), u = vis[i];
        if (!u) { tip(null); hl.style('display', 'none'); return; }
        hl.attr('y', m.t + i * rh).style('display', null);
        tip(tipUnidad(u) + '<br><span class="gris">pulsa para ver el país</span>', ev);
      })
      .on('pointerleave', () => { tip(null); hl.style('display', 'none'); })
      .on('click', (ev) => {
        const u = vis[Math.floor((d3.pointer(ev)[1] - m.t) / rh)];
        if (u) { tip(null); E.pais = u.par.t; E.vista = 'pais'; E.pag = 0; refrescar(); }
      });
    const paises = new Set(lista.map((u) => u.par.t)).size;
    resumen(E.modo === 'umbral'
      ? `${y}: ${lista.length} focos en ${paises} territorios, de ${num(us.length)} pares país × producto con producción y exportación medidas. Ordenados por cuota mundial.`
      : `${y}: ${num(us.length)} pares medidos, ordenados por su puntuación; grado ${E.gmin} o más: ${lista.filter((u) => u.g >= E.gmin).length}.`);
  }

  // ═════════════════════ vista 5 · un país (trayectoria) ═════════════════════
  function pintarPais() {
    const t = E.pais, O = opc();
    const rs = R.u.filter((r) => r.par.t === t);
    if (!rs.length) {
      elLey.innerHTML = ''; elPag.innerHTML = ''; elCab.classList.remove('con-pag');
      vacio(`${esc(nomT(t))} no tiene ningún producto con producción y exportación medidas en las bases (con las familias y opciones elegidas).`);
      resumen('');
      return;
    }
    const ws = E.modo === 'grados' && E.escala === 'rel' ? wsDelAnio() : null;
    const filas = rs.map((r) => {
      const anual = [];
      for (let y = A0; y <= R.a1; y++) {
        const u = evaluar(r.d, r.par, y, y, O, 1);
        if (u) { juzgar(u, O); if (E.modo === 'grados') graduar([u], O, ws ? ws[y - A0] : null); }
        anual.push(u);
      }
      const med = anual.filter(Boolean);
      return { r, anual, wmax: d3.max(med, (u) => u.w) || 0, nf: med.filter(califica).length, n1: med.filter((u) => u.n >= 1).length, gmax: d3.max(med, (u) => u.g) ?? -1 };
    }).filter((f) => f.anual.some(Boolean));
    filas.sort((a, b) => b.nf - a.nf || (E.modo === 'grados' ? b.gmax - a.gmax : 0) || b.n1 - a.n1 || b.wmax - a.wmax);
    leyendaFocos(E.modo === 'umbral' ? `<span class="it"><i class="sw" style="background:${C_UNA}"></i>cumple una de las dos (volumen o destino)</span>` : '');
    const { svg, W, H } = svgNuevo();
    const lw = clamp(W * 0.24, 130, 210), m = { t: 22, r: 58, b: 22, l: lw };
    const disp = H - m.t - m.b, por = Math.max(1, Math.floor(disp / 15));
    const [i0, i1] = paginar(filas.length, por);
    const vis = filas.slice(i0, i1), rh = Math.min(30, disp / Math.max(vis.length, 1)), fs = clamp(rh * 0.5, 10.5, 13);
    let a0 = R.a1;
    filas.forEach((f) => { const k = f.anual.findIndex(Boolean); if (k >= 0) a0 = Math.min(a0, A0 + k); });
    a0 = Math.max(A0, Math.floor(a0 / 10) * 10);
    const x = d3.scaleLinear([a0, R.a1 + 1], [m.l, W - m.r]);
    const ge = svg.append('g').attr('class', 'eje');
    // rótulos: siempre el primer año y el último; entre medias, cada 10 o 20 años si no chocan con ellos
    const yE = m.t + vis.length * rh + 15;
    for (let a = Math.ceil(a0 / 10) * 10; a <= R.a1; a += 10) {
      ge.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', m.t - 2).attr('y2', m.t + vis.length * rh).attr('stroke', a % 50 ? '#f1ede5' : '#ddd7cb');
      if (a % (R.a1 - a0 > 90 ? 20 : 10) === 0 && x(a) - x(a0) > 40 && x(R.a1 + 1) - x(a) > 46) {
        ge.append('text').attr('x', x(a)).attr('y', yE).attr('text-anchor', 'middle').attr('font-size', 11).text(a);
      }
    }
    ge.append('text').attr('x', x(a0)).attr('y', yE).attr('text-anchor', 'start').attr('font-size', 11).text(a0);
    ge.append('text').attr('x', x(R.a1 + 1)).attr('y', yE).attr('text-anchor', 'end').attr('font-size', 11).text(R.a1);
    svg.append('text').attr('x', W - 4).attr('y', m.t - 7).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text('cuota máx.');
    const cwid = x(a0 + 1) - x(a0);
    vis.forEach((f, i) => {
      const y0 = m.t + i * rh, g = svg.append('g').attr('transform', `translate(0,${y0})`), col = FAM[f.r.d.fam];
      g.append('rect').attr('x', 6).attr('y', rh / 2 - 4).attr('width', 8).attr('height', 8).attr('fill', col);
      g.append('text').attr('x', 19).attr('y', rh / 2 + fs * 0.36).attr('font-size', fs).style('font-family', 'var(--sans)').attr('fill', C_TINTA)
        .text(nomP(f.r.d.p).slice(0, Math.floor((lw - 26) / (fs * 0.5))));
      const h = Math.max(3, rh - 3);
      f.anual.forEach((u, k) => {
        if (!u) return;
        const a = A0 + k; if (a < a0) return;
        const fill = E.modo === 'umbral' ? (u.foco ? col : u.n === 1 ? C_UNA : C_MEDIDO) : RAMPA[u.g];
        g.append('rect').attr('x', x(a)).attr('y', 1.5).attr('width', cwid + 0.3).attr('height', h).attr('fill', fill);
        if (E.est && u.fe > 0.5 && (E.modo === 'grados' || u.n > 0)) g.append('rect').attr('x', x(a)).attr('y', 1.5).attr('width', cwid + 0.3).attr('height', h).attr('fill', 'url(#xv-raya)');
      });
      g.append('text').attr('x', W - 4).attr('y', rh / 2 + 4).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', C_GRIS).text(pc(f.wmax));
    });
    const marca = svg.append('line').attr('y1', m.t).attr('y2', m.t + vis.length * rh).attr('stroke', C_TINTA).attr('stroke-opacity', 0.5).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', vis.length * rh).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const [mx, my] = d3.pointer(ev);
        const f = vis[Math.floor((my - m.t) / rh)], a = Math.floor(x.invert(mx));
        if (!f || a < a0 || a > R.a1) { tip(null); marca.style('display', 'none'); return; }
        marca.attr('x1', x(a + 0.5)).attr('x2', x(a + 0.5)).style('display', null);
        const u = f.anual[a - A0];
        tip(u ? tipUnidad(u) : `<b>${esc(nomT(t))} · ${esc(nomP(f.r.d.p))}</b> · ${a}<br><span class="gris">sin producción y exportación medidas ese año</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); marca.style('display', 'none'); });
    // resumen: rachas de décadas con foco por producto
    const rachas = rs.map((r) => {
      const js = r.dec.map((u, j) => (u && califica(u) ? j : -1)).filter((j) => j >= 0);
      if (!js.length) return null;
      const tramos = []; let ini = js[0], prev = js[0];
      for (const j of js.slice(1)) { if (j > prev + 2) { tramos.push([ini, prev]); ini = j; } prev = j; }
      tramos.push([ini, prev]);
      return { p: r.d.p, tramos, n: js.length };
    }).filter(Boolean).sort((a, b) => a.tramos[0][0] - b.tramos[0][0]);
    const txt = rachas.slice(0, 6).map((q) => `${nomP(q.p).toLowerCase()} (${q.tramos.map(([i, j]) => `${R.decs[i].a}-${R.decs[j].b}`).join(', ')})`);
    resumen(rachas.length
      ? `${E.modo === 'umbral' ? 'Décadas con foco' : `Décadas en grado ${E.gmin} o más`}: ${txt.join('; ')}${rachas.length > 6 ? `; y ${rachas.length - 6} productos más` : ''}. Abajo, año a año.`
      : `Ningún producto ${E.modo === 'umbral' ? 'es foco' : `llega al grado ${E.gmin}`} en ninguna década con estas opciones; abajo, año a año, lo que se mide.`);
  }

  // ═════════════════════ criterios de cada nivel (ventana flotante) ═════════════════════
  function htmlCriterios(nivel) {
    const nProd = (f) => listaDe('P').filter((d) => d.fam === f).length;
    if (nivel === 'familias') return `<div class="xv-texto">
      <section><h3>La unidad: país × familia</h3>
        <p>Las mismas condiciones de cantidad y destino que los focos, pero sobre el total de una familia de materiales en un país. Solo hay total donde las bases suman una sola base física: la <b>biomasa agraria</b> (suma de los cultivos primarios, en toneladas de peso en fresco) y los <b>combustibles fósiles</b> (carbón, petróleo y gas en petajulios). Los minerales metálicos y no metálicos no tienen total: cada mineral va en su base física (mena bruta, metal contenido, masa bruta) y no se suman; se ven por producto, en «Focos de extracción».</p></section>
      <section><h3>Las condiciones, medidas</h3>
        <table><tr><th>Condición</th><th>Cómo se mide</th><th>Umbral</th></tr>
        <tr><td>Volumen alto</td><td>Cuota del país en el total mundial de la familia (suma de los años del periodo).</td><td><span class="umb">≥ ${num(E.w, 1)} %</span></td></tr>
        <tr><td>Destino exportador</td><td>${E.neto ? 'Exportación neta' : 'Exportación'} ÷ extracción de la familia. En fósiles, siempre neta: la exportación de la base lleva derivados y reexportación (nota de la base de fósiles).</td><td><span class="umb">≥ ${E.s} %</span></td></tr>
        <tr><td>Escaso procesamiento</td><td>Por construcción: cultivos primarios y energía primaria.</td><td>—</td></tr></table>
        <p>El umbral de granel de los cultivos (exportar al menos 1 Mt al año) no se aplica: es para cultivos sueltos. El 50 % es de Gudynas (2015, p. 13); el 1 %, del documento de trabajo «Sin transición material».</p></section>
      <section><h3>Lo que sale</h3>
        <p>En la biomasa casi ningún país grande exporta la mitad de todo lo que cosecha: la mayor parte se consume dentro, y la caña o la remolacha salen del país como azúcar, que no es un cultivo primario. Por eso el nivel de familia apenas encuentra extractivismo agrario y sí el de los fósiles; el agrario está en los productos sueltos (café, cacao, soja…), en «Focos de extracción».</p></section>
    </div>`;
    if (nivel === 'paises') return `<div class="xv-texto">
      <section><h3>¿Se puede hablar de países extractivos?</h3>
        <p>Gudynas califica actividades, no países. Extenderlo a «una estrategia, estilo o modelo de desarrollo nacional» son, para él, «usos exagerados del término» (Gudynas 2013, p. 7). Y advierte: «Una confusión usual es entender el concepto de extractivismo con el de una economía primario exportadora. Si bien un país volcado a las exportaciones de commodities seguramente albergará sectores extractivistas, también en este caso, la economía primario exportadora es un concepto distinto» (Gudynas 2015, p. 21).</p>
        <p>Por eso «país extractivo» es aquí una categoría del visor, declarada, que se apoya en los focos y en una medida física de la literatura de flujos de materiales. No es una definición de Gudynas.</p></section>
      <section><h3>La regla</h3>
        <p>Un territorio es país extractivo en un periodo si cumple <b>${E.regla === 1 ? 'al menos uno' : E.regla === 2 ? 'al menos dos' : 'los tres'}</b> de estos criterios (todo se cambia en las opciones):</p>
        <table><tr><th></th><th>Criterio</th><th>Cómo se mide</th><th>Umbral</th></tr>
        <tr><td><i class="xv-crit si">F</i></td><td>Muchos focos</td><td>Número de pares país × producto que cumplen las tres condiciones de Gudynas en el periodo.</td><td><span class="umb">≥ ${E.nf}</span></td></tr>
        <tr><td><i class="xv-crit si">P</i></td><td>Un foco que pesa</td><td>Cuota mundial del mayor de sus focos.</td><td><span class="umb">≥ ${E.wp} %</span></td></tr>
        <tr><td><i class="xv-crit si">E</i></td><td>Exportación dominante</td><td>En biomasa o en fósiles (las familias con total): exportación ÷ insumo directo de materiales (DMI = extracción + importaciones), con la extracción propia como mayor parte del DMI. En fósiles, exportación neta.</td><td><span class="umb">≥ ${E.spx} %</span> y <span class="umb">≥ 50 %</span></td></tr></table></section>
      <section><h3>De dónde sale cada criterio</h3>
        <p><b>Muchos focos.</b> El documento de trabajo «Sin transición material» cruza los focos con una lista de países por dependencia exportadora y llama «muchos» a tres focos o más, con pruebas de uno a cinco. El umbral por defecto es ese.</p>
        <p><b>Un foco que pesa.</b> El mismo documento muestra que el número de focos no mide el tamaño: Arabia Saudí o Chile tienen uno o dos. Por eso basta con un foco que sea una parte grande del suministro mundial de su producto. El 10 % es una elección del visor, no de la literatura.</p>
        <p><b>Exportación dominante.</b> Schaffartzik y Pichler entienden las economías extractivas, en términos materiales, como las «characterized by the domestic extraction of materials for export», y las identifican cuando las exportaciones «biophysically dominate material use by accounting for more than 50% of all material input (from domestic extraction and imports)» (Schaffartzik y Pichler 2017, p. 4). Además, para no contar a quien reexporta, debían «domestically extract the majority of the total material available to them (DE/DMI >50%)», y lo midieron también por tipo de material, «to allow for economies behaving in an extractive manner with regard to one or several types of materials but not with regard to others» (p. 5). Con todos los materiales y en 2010, «We found a small and inhomogeneous group of seven countries to meet the criteria for export-dominated extractive economies» (p. 8). Aquí se aplica a las dos familias que las bases suman (biomasa en toneladas, fósiles en PJ), sin juntar familias.</p></section>
      <section><h3>Lo que esta categoría no ve</h3>
        <ul>
          <li><b>El valor.</b> El documento de trabajo mide los países por el peso de combustibles, menas, metales, oro y gemas en sus exportaciones y por las rentas: eso no está en estas bases, que son físicas.</li>
          <li><b>Los minerales sin total.</b> La exportación dominante solo se mide en biomasa y fósiles; los metales y no metálicos entran por sus focos.</li>
          <li><b>Las entidades históricas sin comercio de familia.</b> La URSS o la India británica solo pueden entrar por sus focos de minerales.</li>
        </ul></section>
      <section><h3>Referencias</h3>
        <p class="ref">Gudynas, Eduardo (2013). Extracciones, extractivismos y extrahecciones. Un marco conceptual sobre la apropiación de recursos naturales. Observatorio del Desarrollo 18, CLAES.</p>
        <p class="ref">Gudynas, Eduardo (2015). Extractivismos: ecología, economía y política de un modo de entender el desarrollo y la Naturaleza. Cochabamba: CEDIB y CLAES.</p>
        <p class="ref">Schaffartzik, Anke; Pichler, Melanie (2017). Extractive Economies in Material and Political Terms: Broadening the Analytical Scope. Sustainability 9 (7), 1047.</p>
        <p class="ref">Documento de trabajo «Sin transición material» (equipo de Juan Infante-Amate, en preparación, 2026): focos, «muchos» focos y el cruce entre focos y países.</p></section>
    </div>`;
    return `<div class="xv-texto">
      <section><h3>La definición</h3>
        <p>Eduardo Gudynas define el extractivismo como</p>
        <blockquote>«un tipo de extracción de recursos naturales, en gran volumen o alta intensidad, y que están orientados esencialmente a ser exportados como materias primas sin procesar, o con un procesamiento mínimo»</blockquote>
        <p class="ref">Gudynas (2015, p. 13).</p>
        <p>Y da la regla de aplicación: los extractivismos «siempre deben cumplir simultáneamente tres condiciones: un alto volumen y/o intensidad en la extracción, ser recursos sin procesar o con escaso procesamiento, y donde se exportan el 50% o más de esos recursos» (Gudynas 2015, p. 17).</p>
        <p>La unidad es una actividad, no un país: Gudynas llama «usos exagerados del término» a extenderlo a «una estrategia, estilo o modelo de desarrollo nacional» (Gudynas 2013, p. 7). Aquí la unidad más fina posible con estas bases es el par <b>país × producto</b> en una década o en un año; un foco no es una mina ni una plantación, sino el producto de un país que cumple las tres condiciones.</p></section>
      <section><h3>Las tres condiciones, medidas</h3>
        <table><tr><th>Condición</th><th>Cómo se mide aquí</th><th>Umbral (en opciones)</th></tr>
        <tr><td>Volumen alto</td><td>Cuota en la extracción mundial del mismo producto (suma de los años del periodo ÷ suma del total mundial). En cultivos, además, exportación media al año.</td><td><span class="umb">≥ ${num(E.w, 1)} %</span>${E.granel ? `; cultivos <span class="umb">≥ ${num(E.granel, 1)} Mt</span>` : ''}</td></tr>
        <tr><td>Destino exportador</td><td>${E.neto ? '(Exportaciones − importaciones)' : 'Exportaciones'} ÷ extracción del mismo producto, en la misma unidad, sumando los años con las dos cifras. En carbón, petróleo y gas, siempre neta: la serie de la base lleva derivados y la reexportación de los centros de refino y de puerto, así que en bruto el cociente no mide extracción para fuera.</td><td><span class="umb">≥ ${E.s} %</span></td></tr>
        <tr><td>Escaso procesamiento</td><td>Solo productos en bruto: cultivos primarios, minerales sin procesar con producción y comercio en la misma base física, carbón, petróleo y gas.${E.balance ? ' Seis metales por balance de masas (abajo).' : ''}</td><td>filtro</td></tr></table>
        <p>Con las opciones de ahora entran ${nProd('biomasa')} cultivos, ${nProd('metales')} productos metálicos, ${nProd('minerales')} no metálicos y ${nProd('fosiles')} combustibles. Una década cuenta si tiene al menos tres años con las dos cifras (en la última, los que haya); un año, si tiene las dos.</p></section>
      <section><h3>De dónde salen los umbrales</h3>
        <p>Solo el 50 % es de Gudynas: «Se considera que la orientación exportadora prevalece cuando al menos el 50% del recurso extraído es destinado al comercio exterior» (Gudynas 2015, p. 13). Gudynas no da un umbral de volumen para el extractivismo; su único umbral de cantidad es el de la megaminería, más de un millón de toneladas de materia removida al año con su «mochila ecológica» y más de mil hectáreas (Gudynas 2015, p. 14).</p>
        <p>La cuota mundial de al menos el 1 % y, en los cultivos, la exportación de al menos un millón de toneladas al año («agricultura a granel») son los umbrales del documento de trabajo «Sin transición material», que los propone porque una cuota alta de un cultivo de nicho son pocas toneladas. Son decisiones de ese documento, no de Gudynas, y se pueden cambiar en las opciones.</p></section>
      <section><h3>Por qué la cuota mundial y no por habitante, por km² o por PIB</h3>
        <p>Gudynas pide medir el volumen contando «toda la materia extraída o removida, incorporando también aquella que no es utilizada» (Gudynas 2015, p. 12): eso no está en las bases. Cada producto va en su propia unidad (toneladas de cultivo, de mena, de metal contenido, petajulios), de modo que un umbral común por habitante o por PIB no significaría lo mismo para el cobre que para el trigo; y las bases no tienen superficie. Esas razones se usan sobre el total de materiales de una economía, como la intensidad extractiva en kilos por dólar de PIB de Lozano-Morra et al. (2026), que es otra pregunta. La cuota mundial compara cada producto consigo mismo.</p></section>
      <section><h3>El balance de masas de seis metales</h3>
        <p>Para el cobre, el plomo, el zinc, el estaño, el níquel y el cobalto, la base mide la extracción en contenido de metal y casi todo el comercio de concentrados en masa bruta: no se pueden dividir. Con la opción activada (como en el documento de trabajo), lo que sale del país es la producción de mina menos el consumo aparente de metal refinado que calcula la base, todo en contenido de metal: así cuenta lo exportado como concentrado y como refinado. Eso trata el refinado como procesamiento mínimo; Gudynas delimita el escaso procesamiento con el criterio de productos primarios de la División de Estadística de las Naciones Unidas que usa la CEPAL, y admite que en algunos productos harán falta «estudios más detallados» (Gudynas 2015, p. 16). Sin la opción, solo cuenta el contenido exportado en concentrados, que la base trae hasta 1999-2002.</p></section>
      <section><h3>El mapa de focos</h3>
        <p>Cada ficha es un recurso que hace foco en ese territorio en la época elegida (década, año o tramo). El color es la familia; el dibujo, el recurso (pictogramas propios del visor; los metales, con su símbolo químico en una ficha hexagonal); el área, la cuota del territorio en la extracción mundial de ese recurso, con un mínimo para que el dibujo se lea. Si un territorio tiene más focos que fichas permitidas, salen los de más cuota y una ficha blanca dice cuántos faltan.</p>
        <p>Las fichas parten del centro del territorio y se separan lo justo para no taparse; cuando se apartan, una línea fina las une a ese centro. Las entidades históricas (URSS, India británica…) se dibujan sobre su país de hoy, con contorno discontinuo y el nombre en cursiva, sin repartir su cifra entre países. Las tierras de los países con foco llevan un velo del color de su recurso con más cuota.</p></section>
      <section><h3>Episodios</h3>
        <p>Un episodio es una racha de décadas seguidas en que un par país × producto es foco (definición del documento de trabajo). Una década sin las dos cifras en medio no corta la racha; si la década anterior al comienzo no está medida, el comienzo no se ve (triángulo blanco). Entrar o salir de un episodio es cruzar un umbral, no empezar ni dejar de extraer.</p></section>
      <section><h3>Grados en lugar de umbrales</h3>
        <p>Markus Kröger propone graduar: «This is not a binary definition, as there are different degrees of extractivisms», en «a seven-value scale», con valores «not absolute, but relative, as all valuations depend on the unit of comparison and what it is being compared against» (Kröger 2022). Sus criterios son otros (borrar las formas de vida previas, extender monocultivos, dejar entornos yermos o tóxicos, crear desigualdad) y no se pueden medir con estas bases. El visor toma solo la idea de los grados: el volumen es la cuota mundial en una escala logarítmica fija (0 con el 0,1 % de la extracción mundial, 1 con el 50 %) o, si se elige, la posición de esa cuota entre todos los pares medidos del mismo periodo, relativa al conjunto como pide Kröger; en cultivos se multiplica por la exportación ÷ el umbral de granel, con tope 1. El destino es la parte exportada (tope 1), y se combinan «a la vez» (media geométrica: cero si falta una) o «casi todas» (media). La puntuación, de 0 a 1, se reparte en siete grados, del 0 al 6.</p></section>
      <section><h3>Lo que estos datos no pueden medir</h3>
        <ul>
          <li><b>La materia removida y la intensidad.</b> Ni la «mochila ecológica» ni la ecotoxicidad o los contaminantes (Gudynas 2015, p. 12): la cuota mundial es una aproximación relativa del volumen.</li>
          <li><b>La renta y el valor.</b> Todo va en toneladas o en energía, sin precios. Warnecke-Berger e Ickler (2024) ponen la renta en el centro: «They can only be siphoned off through political mechanisms», y critican los umbrales de exportación porque toman «an epiphenomenon as the starting point, usually export dependence».</li>
          <li><b>Impactos y conflictos.</b> No están en las bases. El EJAtlas es «a large convenience sample of recent and previously documented conflicts from an unknown total number of environmental conflicts worldwide» (Scheidel et al. 2020): asociarlo a estas series es un estudio aparte.</li>
          <li><b>El lugar.</b> El foco real es una mina, un campo o una plantación; aquí el país. Las entidades históricas (URSS, India británica…) no se reparten.</li>
          <li><b>Destinos y dueños.</b> Sin comercio bilateral ni propiedad: no se ve adónde va lo exportado ni quién controla la extracción.</li>
          <li><b>Lo exportado con procesamiento mínimo.</b> Harinas, aceites, azúcar o café tostado no entran (el producto de la producción y el del comercio deben coincidir). En la soja, Gudynas cuenta que «aproximadamente el 45% es exportado en bruto como grano, y un 47% es procesado dentro del país para obtener harina y aceite» (Gudynas 2015, p. 17): con estos datos solo se ve el 45 %.</li>
          <li><b>La cobertura.</b> Una casilla en blanco no es una casilla sin extracción: falta la exportación. El comercio de minerales empieza tarde para muchos productos y el del oro y la plata es parcial; los focos son una cota inferior.</li>
          <li><b>El petróleo de los refinadores.</b> En la base, las exportaciones de petróleo de algunos países superan con mucho su extracción (Países Bajos; Reino Unido en los años cincuenta y sesenta) o existen sin extracción (Singapur): incluyen derivados o reexportación. La cuota mundial los deja fuera casi siempre; la opción neta, del todo. En grandes productores que también refinan (Estados Unidos en los años 2020) puede empujar el cociente por encima del 50 %.</li>
        </ul></section>
      <section><h3>Referencias</h3>
        <p class="ref">Gudynas, Eduardo (2013). Extracciones, extractivismos y extrahecciones. Un marco conceptual sobre la apropiación de recursos naturales. Observatorio del Desarrollo 18, CLAES.</p>
        <p class="ref">Gudynas, Eduardo (2015). Extractivismos: ecología, economía y política de un modo de entender el desarrollo y la Naturaleza. Cochabamba: CEDIB y CLAES.</p>
        <p class="ref">Kröger, Markus (2022). Extractivisms, Existences, and Extinctions: Monoculture Plantations and Amazon Deforestation. Routledge.</p>
        <p class="ref">Lozano-Morra, Javier; Serrano, Ana; Iriarte-Goñi, Iñaki (2026). América Latina en la segunda globalización: recursos naturales y perfiles extractivos (1970-2019). Investigaciones de Historia Económica.</p>
        <p class="ref">Schaffartzik, Anke; Pichler, Melanie (2017). Extractive Economies in Material and Political Terms: Broadening the Analytical Scope. Sustainability.</p>
        <p class="ref">Scheidel, Arnim, et al. (2020). Environmental conflicts and defenders: A global overview. Global Environmental Change.</p>
        <p class="ref">Warnecke-Berger, Hannes; Ickler, Jan (eds.) (2024). The Political Economy of Extractivism: Global Perspectives on the Seduction of Rent. Routledge.</p>
        <p class="ref">Documento de trabajo «Sin transición material» (equipo de Juan Infante-Amate, en preparación, 2026): umbrales de volumen, agricultura a granel, balance de masas y episodios.</p></section>
    </div>`;
  }
  // lo que antes iba en letra pequeña bajo el título y en la leyenda larga, en una ventana (Juan, 6-dic-2026: «todo ese
  // texto chico, tanto en la web como en el móvil, que intente minimizarse … ventanas flotantes»)
  let LEY_LARGA = '';
  function ventanaResumen() {
    const res = ctx.titulo.querySelector('.xv-res')?.textContent || '';
    abrirVentana(esc(H1[E.vista]()), `${res ? `<p>${esc(res)}</p>` : ''}${E.vista === 'mapa' && LEY_LARGA ? `<h3>Cómo se lee el mapa</h3><ul>${LEY_LARGA}</ul>` : ''}
      <p class="nota">Los criterios de cada nivel, en el botón «Criterios».</p>`);
  }
  function ventanaCriterios() {
    const nom = NIVELES.find(([k]) => k === E.nivel)[1];
    abrirVentana(`Criterios · ${nom}`, htmlCriterios(E.nivel), true);
  }

  // ───────── título, resumen ─────────
  const epL = () => (R.decs.length ? epoca().largo : '');
  const epE = () => (R.decs.length ? epoca().etq : '');
  const H1T = {
    focos: {
      mapa: () => `Focos extractivistas ${epL()}`,
      graf: () => (E.gr === 'cuadro' ? `Las nueve casillas de Gudynas, ${epE()}` : `Focos: cuánto se extrae y cuánto se exporta, ${epE()}`),
      decadas: () => 'Focos extractivistas, década a década', episodios: () => '¿Cuánto duraron los focos extractivistas?',
      anio: () => `Los focos extractivistas de ${E.anio}`, pais: () => `${nomT(E.pais)}: ¿cuándo fue foco, y de qué?`,
    },
    familias: {
      mapa: () => `Familias extractivas ${epL()}`, graf: () => `Familias: cuánto extrae y exporta cada país, ${epE()}`,
      decadas: () => 'Familias extractivas, década a década', episodios: () => '¿Cuánto duró cada familia extractiva?',
      anio: () => `Familias extractivas en ${E.anio}`, pais: () => `${nomT(E.pais)}: biomasa y fósiles, año a año`,
    },
    paises: {
      mapa: () => `Países extractivos ${epL()}`, graf: () => `Muchos focos o focos que pesan, ${epE()}`,
      decadas: () => 'Países extractivos, década a década', episodios: () => '¿Cuánto tiempo fue extractivo cada país?',
      anio: () => `Países extractivos en ${E.anio}`, pais: () => `${nomT(E.pais)}: ¿cuándo fue país extractivo?`,
    },
  };
  const H1 = new Proxy({}, { get: (o, v) => H1T[E.nivel][v] || (() => '') });
  function titulo() {
    const modo = E.nivel === 'paises' ? 'categoría de país' : E.modo === 'umbral' ? 'tres condiciones de Gudynas' : 'grados a la manera de Kröger';
    ctx.titulo.innerHTML = `<div class="xv-niv"><div class="seg xv-niv-seg" role="group" aria-label="Nivel">${NIVELES.map(([k, t, u]) => `<button type="button" data-nivel="${k}" aria-pressed="${k === E.nivel}">${t}<small>${u}</small></button>`).join('')}</div>
      <button type="button" class="btn xv-critbtn" data-crit="1" title="Criterios de este nivel">Criterios</button><span class="xv-modo">${modo}</span></div>
      <div class="xv-h1-fila"><h1 class="xv-h1">${esc(H1[E.vista]())}</h1><button type="button" class="ayuda-btn xv-resbtn" data-res="1" aria-label="Qué se ve" title="Qué se ve y cómo se lee">?</button></div><p class="xv-res" hidden></p>`;
  }
  ctx.titulo.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-crit]')) { ventanaCriterios(); return; }
    if (ev.target.closest('[data-res]')) { ventanaResumen(); return; }
    const b = ev.target.closest('[data-nivel]');
    if (b && b.dataset.nivel !== E.nivel) aplicar('nivel', b.dataset.nivel, b);
  });
  function resumen(txt) { const p = ctx.titulo.querySelector('.xv-res'); if (p) p.textContent = txt; }

  // ───────── barra de años ─────────
  // Nueve casillas y un año: barra de años. Mapa y países: barra de época (década, año o tramo de años). Ninguna pasa
  // del último año con cobertura suficiente (R.a1, la regla de a1_bueno sobre los pares medidos).
  const conEpoca = () => CON_EPOCA.includes(E.vista);
  const modoBarra = () => (!conEpoca() ? 'anio' : E.per);
  const anioIni = () => (conEpoca() ? A0 : 1870);
  function barraAnios() {
    const conAnio = E.vista === 'anio';
    elAnios.hidden = !conAnio && !conEpoca();
    if (elAnios.hidden) { pararPlay(); return; }
    const mb = modoBarra(), ep = conEpoca() ? epoca() : null;
    const play = `<button type="button" class="xv-play" aria-label="Reproducir" aria-pressed="${!!E.play}">${E.play ? '❚❚' : '▶'}</button>`;
    // bajo cada deslizador, el primer y el último año siempre rotulados; entre medias, cada medio siglo si cabe
    const marca = (pos, txt, cl = '') => `<span class="${cl}" style="left:${pos}%">${txt}</span>`;
    const marcas = (a0, a1, paso = 50) => {
      const L = [marca(0, a0, 'ini')];
      for (let a = Math.ceil((a0 + 1) / paso) * paso; a < a1; a += paso) L.push(marca((100 * (a - a0)) / (a1 - a0), a));
      return `<div class="xv-decs-m">${L.join('')}${marca(100, a1, 'fin')}</div>`;
    };
    let h;
    if (mb === 'anio') {
      h = `${play}<span class="xv-anio">${E.anio}</span><div class="xv-decs"><input type="range" data-b="anio" min="${anioIni()}" max="${R.a1}" step="1" value="${E.anio}" aria-label="Año">
        ${marcas(anioIni(), R.a1)}</div>`;
    } else if (mb === 'decada') {
      const nd = R.decs.length, ul = R.decs[nd - 1];
      const L = R.decs.map((pr, j) => (j > 0 && j < nd - 1 && pr.a % 50 === 0 ? marca((100 * j) / Math.max(1, nd - 1), pr.a) : '')).join('');
      h = `${play}<span class="xv-anio xv-anio-l">${ep.etq}</span><div class="xv-decs"><input type="range" data-b="dec" min="0" max="${nd - 1}" step="1" value="${ep.j}" aria-label="Década">
        <div class="xv-decs-m">${marca(0, R.decs[0].a, 'ini')}${L}${marca(100, ul.b > ul.a ? `${ul.a}-${String(ul.b).slice(2)}` : ul.a, 'fin')}</div></div>`;
    } else {
      h = `${play}<span class="xv-anio xv-anio-l">${ep.etq}</span><label class="xv-tr"><span>desde</span><div class="xv-decs"><input type="range" data-b="t0" min="${A0}" max="${R.a1}" step="1" value="${E.t0}" aria-label="Desde">${marcas(A0, R.a1, 1e9)}</div></label>
        <label class="xv-tr"><span>hasta</span><div class="xv-decs"><input type="range" data-b="t1" min="${A0}" max="${R.a1}" step="1" value="${E.t1}" aria-label="Hasta">${marcas(A0, R.a1, 1e9)}</div></label>`;
    }
    elAnios.innerHTML = h;
    elAnios.classList.toggle('xv-anios-ep', conEpoca());
    elAnios.querySelectorAll('.xv-decs-m').forEach((mk) => {   // quita las marcas de en medio que choquen con otras
      const sp = [...mk.children], puestas = [sp[0], sp[sp.length - 1]].map((e) => e.getBoundingClientRect());
      for (const e of sp.slice(1, -1)) {
        const r = e.getBoundingClientRect();
        if (puestas.some((q) => r.left < q.right + 6 && q.left < r.right + 6)) e.remove(); else puestas.push(r);
      }
    });
    elAnios.querySelectorAll('input[type=range]').forEach((inp) => {
      inp.addEventListener('input', () => {
        pararPlay();
        const v = +inp.value, b = inp.dataset.b;
        if (b === 'anio') E.anio = v;
        else if (b === 'dec') E.dj = R.decs[v].a;
        else if (b === 't0') { E.t0 = v; if (E.t1 < v) E.t1 = v; }
        else if (b === 't1') { E.t1 = v; if (E.t0 > v) E.t0 = v; }
        ponerBarra();
        pintarEpoca(b === 'dec' ? 380 : 0);
      });
      inp.addEventListener('change', guardar);
    });
    elAnios.querySelector('.xv-play').addEventListener('click', () => (E.play ? pararPlay() : arrancarPlay()));
  }
  function ponerBarra() {   // pone la barra en la época actual sin rehacerla
    const s = elAnios.querySelector('.xv-anio'), mb = modoBarra();
    if (s) s.textContent = mb === 'anio' ? E.anio : epoca().etq;
    const set = (b, v) => { const i = elAnios.querySelector(`input[data-b="${b}"]`); if (i) i.value = v; };
    if (mb === 'anio') set('anio', E.anio);
    else if (mb === 'decada') set('dec', epoca().j);
    else { set('t0', E.t0); set('t1', E.t1); }
  }
  function pintarEpoca(dur) {
    const h1 = ctx.titulo.querySelector('h1');
    if (h1) h1.textContent = H1[E.vista]();
    if (E.vista === 'mapa' && MP && MP.svg.node().isConnected) marcarMapa(dur);
    else pintarVista();
  }
  function avanzar() {   // un paso de la animación; false si ya está en el final
    const mb = modoBarra();
    if (mb === 'anio') { if (E.anio >= R.a1) return false; E.anio++; return true; }
    if (mb === 'decada') { const j = epoca().j; if (j >= R.decs.length - 1) return false; E.dj = R.decs[j + 1].a; return true; }
    if (E.t1 >= R.a1) return false;
    E.t0++; E.t1++;
    return true;
  }
  function arrancarPlay() {
    const mb = modoBarra();
    if (mb === 'anio' && E.anio >= R.a1) E.anio = anioIni();
    if (mb === 'decada' && epoca().j >= R.decs.length - 1) E.dj = R.decs[0].a;
    if (mb === 'tramo' && E.t1 >= R.a1) { const w = E.t1 - E.t0; E.t0 = A0; E.t1 = A0 + w; }
    const ms = !conEpoca() ? 260 : mb === 'decada' ? 1500 : 420, dur = mb === 'decada' ? 750 : conEpoca() ? 300 : 0;
    const paso = () => {
      if (!avanzar()) { pararPlay(); return; }   // se para en el último año con cobertura suficiente
      ponerBarra(); pintarEpoca(dur);
    };
    ponerBarra(); pintarEpoca(dur);
    E.play = setInterval(paso, ms);
    const b = elAnios.querySelector('.xv-play'); if (b) { b.textContent = '❚❚'; b.setAttribute('aria-pressed', 'true'); }
  }
  function pararPlay() {
    if (!E.play) return;
    clearInterval(E.play); E.play = null; guardar();
    const b = elAnios.querySelector('.xv-play'); if (b) { b.textContent = '▶'; b.setAttribute('aria-pressed', 'false'); }
  }

  // ───────── opciones (columna derecha) ─────────
  const pastillas = (k, ops, sel) => `<div class="xv-pastillas" data-g="${k}">${ops.map(([v, t]) => `<button type="button" class="btn" data-k="${k}" data-v="${v}" aria-pressed="${String(v) === String(sel)}">${t}</button>`).join('')}</div>`;
  const selector = (k, txt, ops, sel) => `<label class="xv-fila"><span>${txt}</span><select data-k="${k}">${ops.map(([v, t]) => `<option value="${v}" ${String(v) === String(sel) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const casilla = (k, on, txt) => `<label class="xv-cas"><input type="checkbox" data-k="${k}" ${on ? 'checked' : ''}><span>${txt}</span></label>`;
  const info = (k) => `<button type="button" class="ayuda-btn xv-info" data-info="${k}" aria-label="¿Qué es?" title="¿Qué es?">?</button>`;
  const TERR_CON = () => [...new Set(R.u.map((r) => r.par.t))].sort((a, b) => nomT(a).localeCompare(nomT(b), 'es'));
  function opciones() {
    let n = 0;
    const paso = (t, i = '') => `<h4 class="xv-paso"><span class="n">${++n}</span><span>${t}</span>${i}</h4>`;
    const v = E.vista, nv = E.nivel;
    let h = paso('Vista') + pastillas('vista', VISTAS, v);
    if (CON_EPOCA.includes(v)) {
      h += paso('Época', info('epoca')) + pastillas('per', [['decada', 'Década'], ['anio', 'Un año'], ['tramo', 'Tramo de años']], E.per);
      if (v === 'mapa') h += selector('icn', 'Fichas por país', [[3, 'hasta 3 (las de más cuota)'], [5, 'hasta 5'], [8, 'hasta 8'], [0, 'todas']], E.icn);
    }
    if (v === 'graf' && nv !== 'paises') {
      h += paso('Gráfica', info('graf'));
      if (nv === 'focos') h += pastillas('gr', [['disp', 'Dispersión'], ['cuadro', 'Nueve casillas']], E.gr);
      if (nv === 'familias' || E.gr === 'disp') {
        if (nv === 'focos') h += selector('pu', 'Puntos', [['todo', 'cada par país × producto'], ['prod', 'uno por país: su producto más extractivo']], E.pu);
        else h += selector('pan', 'Paneles', [['juntas', 'biomasa y fósiles juntos'], ['familia', 'uno por familia']], E.pan);
        h += `<div class="xv-fila"><span>Eje horizontal</span>${pastillas('eje', [['cuota', 'Cuota mundial'], ['hab', 'Por habitante']], E.eje)}</div>`;
        if (E.eje === 'hab') {
          h += selector('hab', 'Por habitante', [[1, '≥ la media mundial'], [2, '≥ 2 veces la media'], [5, '≥ 5 veces la media'], [10, '≥ 10 veces la media']], E.hab)
            + '<p class="xv-nota">Umbral elegido por el visor (no está en Gudynas ni en el documento de trabajo): la media mundial es la referencia neutra.</p>';
        }
      }
    }
    if (nv === 'paises') {
      h += paso('País extractivo', info('regla'))
        + selector('regla', 'Regla', [[1, 'cumple uno de los tres'], [2, 'cumple dos o más'], [3, 'cumple los tres']], E.regla)
        + selector('nf', 'F · muchos focos', [[2, '≥ 2 focos'], [3, '≥ 3 focos (documento de trabajo)'], [4, '≥ 4 focos'], [5, '≥ 5 focos']], E.nf)
        + selector('wp', 'P · un foco que pesa', [[5, '≥ 5 % del mundo'], [10, '≥ 10 % del mundo'], [20, '≥ 20 % del mundo'], [30, '≥ 30 % del mundo']], E.wp)
        + selector('spx', 'E · exportación', [[40, '≥ 40 % del DMI'], [50, '≥ 50 % del DMI (Schaffartzik y Pichler)'], [60, '≥ 60 % del DMI']], E.spx)
        + '<p class="xv-nota"><b>E</b> exige además que la extracción propia sea al menos el 50 % del DMI (extracción + importaciones). Solo en biomasa y fósiles. Los focos de F y P se juzgan con las condiciones de abajo.</p>';
    } else {
      h += paso('Cómo se juzga', info('juzga')) + pastillas('modo', [['umbral', 'Umbrales (Gudynas)'], ['grados', 'Grados (Kröger)']], E.modo);
      if (E.modo === 'grados') {
        h += selector('comb', 'Combinar', [['vez', 'a la vez (media geométrica)'], ['casi', 'casi todas (media)']], E.comb)
          + selector('escala', 'Volumen', [['log', 'escala fija (0,1 % a 50 % del mundo)'], ['rel', 'posición entre los pares del periodo']], E.escala)
          + selector('gmin', 'Destacar desde', [1, 2, 3, 4, 5, 6].map((g) => [g, `el grado ${g}`]), E.gmin);
      }
    }
    h += paso('Volumen o intensidad', info('volumen'))
      + selector('w', 'Cuota mundial', [[0.1, '≥ 0,1 %'], [0.5, '≥ 0,5 %'], [1, '≥ 1 % (documento de trabajo)'], [2, '≥ 2 %'], [5, '≥ 5 %']], E.w);
    if (nv !== 'familias') h += selector('granel', 'Cultivos: exportan', [[0, 'sin umbral'], [0.1, '≥ 0,1 Mt al año'], [0.5, '≥ 0,5 Mt al año'], [1, '≥ 1 Mt al año (granel)'], [2, '≥ 2 Mt al año']], E.granel);
    h += paso('Destino exportador', info('destino'))
      + selector('s', 'Exportado', [[40, '≥ 40 % de lo extraído'], [50, '≥ 50 % (Gudynas)'], [60, '≥ 60 % de lo extraído']], E.s)
      + casilla('neto', E.neto, 'neto: exportaciones − importaciones (en fósiles, siempre)');
    if (nv !== 'familias') {
      h += paso('Escaso procesamiento', info('procesado'))
        + casilla('balance', E.balance, 'cobre, plomo, zinc, estaño, níquel y cobalto por balance de masas (lo que sale como concentrado o refinado)')
        + casilla('sinCA', E.sinCA, 'añadir minerales cuya producción y comercio la base no casa (menos seguro)');
    }
    const famsV = nv === 'familias' ? ['biomasa', 'fosiles'] : FAM_ORD;
    h += paso('Familias') + `<div class="xv-fams">${famsV.map((f) => `<label class="xv-cas"><input type="checkbox" data-k="fam" data-v="${f}" ${E.fams.has(f) ? 'checked' : ''}><i style="background:${FAM[f]}"></i><span>${FAM_CORTO[f]}</span></label>`).join('')}</div>`
      + (nv === 'familias' ? '<p class="xv-nota">Metales y no metálicos no tienen total (no se suman materiales): se ven por producto, en focos.</p>' : '');
    h += paso('Países') + selector('region', 'Región', [['todas', 'todo el mundo'], ...REGIONES.map((r) => [r, REGION_ES[r]])], E.region);
    if (v === 'mapa' && E.region !== 'todas') h += '<p class="xv-nota">El mapa se acerca a la región y solo enseña sus territorios.</p>';
    if (v === 'decadas' || v === 'episodios') {
      h += selector('orden', 'Ordenar por', [['inicio', 'primera década'], ['decadas', v === 'decadas' ? 'nº de décadas' : 'duración'], ['region', 'región'], ['nombre', 'nombre']], E.orden);
    }
    if (v === 'episodios') h += selector('dmin', 'Duración', [[1, 'una década o más'], [2, 'dos o más'], [3, 'tres o más'], [5, 'cinco o más']], E.dmin);
    if (v === 'pais') {
      h += `<label class="xv-fila"><span>País</span><input class="xv-buscar" type="search" list="xv-lista" placeholder="Escribe un país…" value="${esc(nomT(E.pais))}" aria-label="País"></label>
        <datalist id="xv-lista">${TERR_CON().map((t) => `<option value="${esc(nomT(t))}"></option>`).join('')}</datalist>
        <div class="xv-chips">${SUGERIDOS.filter((t) => I.terr.has(t)).map((t) => `<button type="button" class="btn" data-k="pais" data-v="${t}" aria-pressed="${t === E.pais}">${esc(etqT(t))}</button>`).join('')}</div>`;
    }
    h += paso('Procedencia') + casilla('est', E.est, 'señalar estimaciones y ceros por regla (rayado)')
      + casilla('obs', E.obs, 'excluir años con estimaciones o ceros por regla en los componentes territoriales utilizados');
    h += `<div class="xv-falta"><b>Lo que estos datos no miden</b>La materia removida, la intensidad, la renta, los impactos y los conflictos, el lugar exacto, el destino y los dueños.
      <button type="button" class="btn xv-critbtn2" data-crit="1">Criterios y límites</button></div>`;
    ctx.opciones.innerHTML = `<div class="xv-op">${h}</div>`;
    const bus = ctx.opciones.querySelector('.xv-buscar');
    if (bus) {
      const buscar = () => {
        const q = bus.value.trim().toLowerCase(); if (!q) return;
        const L = TERR_CON();
        const t = L.find((id) => nomT(id).toLowerCase() === q || id.toLowerCase() === q) || L.find((id) => nomT(id).toLowerCase().startsWith(q))
          || L.find((id) => nomT(id).toLowerCase().includes(q));
        if (t && t !== E.pais) { E.pais = t; E.pag = 0; refrescar(); }
      };
      bus.addEventListener('change', buscar);
      bus.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') buscar(); });
    }
  }
  function aplicar(k, v, el) {
    const recalc = ['modo', 'comb', 'escala', 'w', 'granel', 's', 'neto', 'balance', 'sinCA', 'fam', 'obs'];
    if (k === 'vista') { E.vista = v; pararPlay(); }
    else if (k === 'nivel') { E.nivel = v; pararPlay(); ponerNivel(); }
    else if (k === 'gr') E.gr = v;
    else if (k === 'regla') E.regla = +v;
    else if (k === 'nf') E.nf = +v;
    else if (k === 'wp') E.wp = +v;
    else if (k === 'spx') E.spx = +v;
    else if (k === 'pais') E.pais = v;
    else if (k === 'per') {
      pararPlay();
      const ep = epoca();
      if (v === 'tramo') { E.t0 = ep.a; E.t1 = Math.min(R.a1, Math.max(ep.b, ep.a + 9)); }
      if (v === 'anio') E.anio = ep.b;
      if (v === 'decada') E.dj = (R.decs.find((pr) => pr.a <= ep.b && ep.b <= pr.b) || R.decs[R.decs.length - 1]).a;
      E.per = v;
    }
    else if (k === 'icn') E.icn = +v;
    else if (k === 'pu') E.pu = v;
    else if (k === 'pan') E.pan = v;
    else if (k === 'eje') E.eje = v;
    else if (k === 'hab') E.hab = +v;
    else if (k === 'modo') E.modo = v;
    else if (k === 'comb') E.comb = v;
    else if (k === 'escala') E.escala = v;
    else if (k === 'obs') E.obs = el.checked;
    else if (k === 'gmin') E.gmin = +v;
    else if (k === 'w') E.w = +v;
    else if (k === 'granel') E.granel = +v;
    else if (k === 's') E.s = +v;
    else if (k === 'neto') E.neto = el.checked;
    else if (k === 'balance') E.balance = el.checked;
    else if (k === 'sinCA') E.sinCA = el.checked;
    else if (k === 'est') E.est = el.checked;
    else if (k === 'region') E.region = v;
    else if (k === 'orden') E.orden = v;
    else if (k === 'dmin') E.dmin = +v;
    else if (k === 'fam') { if (el.checked) E.fams.add(v); else if (E.fams.size > 1) E.fams.delete(v); else el.checked = true; }
    E.pag = 0;
    if (recalc.includes(k) && D.length) calcular();
    refrescar();
  }
  ctx.opciones.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-crit]')) { ventanaCriterios(); return; }
    if (ev.target.closest('[data-res]')) { ventanaResumen(); return; }
    const i = ev.target.closest('[data-info]');
    if (i) { if (i.dataset.info === 'regla') ventanaCriterios(); else ventana(i.dataset.info); return; }
    const b = ev.target.closest('button[data-k]'); if (b) aplicar(b.dataset.k, b.dataset.v, b);
  });
  ctx.opciones.addEventListener('change', (ev) => {
    const el = ev.target.closest('[data-k]'); if (!el || el.tagName === 'BUTTON') return;
    aplicar(el.dataset.k, el.type === 'checkbox' ? (el.dataset.v ?? null) : el.value, el);
  });

  // ───────── ventana de ayuda ─────────
  let dlg = null;
  const AYUDA = {
    epoca: ['Época', `<p><b>Década</b>: suma los años de la década (cuenta si tiene al menos tres años con las dos cifras; la última, con los que haya). <b>Un año</b>: solo ese año. <b>Tramo</b>: cualquier intervalo, sumando sus años del mismo modo.</p>
      <p>La animación avanza década a década, año a año o corriendo el tramo, y se para en ${R.a1 || 'el último año con cobertura suficiente'}: el último año en que hay cifras de producción y exportación para al menos el 60 % de los pares de los diez años anteriores (la misma regla que el último año bueno de cada producto).</p>`],
    graf: ['La gráfica de dispersión', `<p>Cada punto es una unidad del nivel (en focos, un par país × producto; en familias, un país en biomasa o en fósiles). Horizontal: cuota en la extracción mundial (o extracción por habitante frente a la del mundo); vertical: parte exportada de lo extraído, neta en fósiles. El cuadrante sombreado son los que cumplen a la vez los dos umbrales de cantidad y destino.</p>
      <ul><li><b>Cada par país × producto</b> (por defecto en focos): todos los puntos.</li>
      <li><b>Uno por país: su producto más extractivo</b>: de todos los que el país extrae y exporta con cifra, el que mejor cumple a la vez los dos umbrales (el mayor de los mínimos de cuota ÷ umbral y exportado ÷ umbral). El tamaño dice cuántos de sus productos caen en el cuadrante.</li>
      <li><b>Nueve casillas</b>: el cuadro 1.1 de Gudynas (2015, p. 13), volumen por destino.</li></ul>
      <p><b>Por habitante</b>: la extracción del país por habitante dividida por la del mundo (extracción mundial ÷ población mundial, suma de los países de hoy de la base de población), en los mismos años. Las entidades históricas no tienen población en la base y no salen. El umbral (la media mundial, o un múltiplo) lo elige el visor.</p>
      <p>Los umbrales de cuota (1 %) y de cultivos a granel son del documento de trabajo «Sin transición material»; el 50 % exportado es de Gudynas (2015, p. 13). En fósiles la exportación es siempre neta.</p>`],
    juzga: ['Umbrales o grados', `<p><b>Umbrales (Gudynas).</b> Un par país × producto es foco cuando cumple a la vez las tres condiciones: «los extractivismos siempre deben cumplir simultáneamente tres condiciones: un alto volumen y/o intensidad en la extracción, ser recursos sin procesar o con escaso procesamiento, y donde se exportan el 50% o más de esos recursos».</p><p class="ref">Gudynas (2015), Extractivismos, p. 17.</p>
      <p><b>Grados (Kröger).</b> Kröger propone no cortar en dos: «This is not a binary definition, as there are different degrees of extractivisms», y gradúa en «a seven-value scale», con valores relativos al conjunto que se compara.</p><p class="ref">Kröger (2022), Extractivisms, Existences, and Extinctions.</p>
      <p>Sus categorías (borrar formas de vida, monocultivo, entornos tóxicos, desigualdad) no se pueden medir con estas bases. El visor toma solo la idea: una puntuación continua con el volumen (la cuota mundial en una escala fija, de 0 con el 0,1 % del mundo a 1 con el 50 %, o su posición entre todos los pares del periodo, que es relativa al conjunto como pide Kröger) y el destino (parte exportada, tope 100 %), combinados a la vez o en media, y repartida en siete grados.</p>`],
    volumen: ['Volumen o intensidad', `<p>Gudynas pide contar «toda la materia extraída o removida, incorporando también aquella que no es utilizada» (2015, p. 12). Su único umbral de cantidad es el de la megaminería: más de un millón de toneladas de materia removida al año, con su mochila, y más de mil hectáreas (p. 14). No da umbral de volumen para el extractivismo.</p>
      <p>Las bases miden el producto, no la materia removida. El visor usa la <b>cuota en la extracción mundial</b> del mismo producto, con el umbral del documento de trabajo «Sin transición material» (1 %). En los cultivos exige además una <b>exportación</b> media de al menos un millón de toneladas al año («agricultura a granel», del mismo documento), porque una cuota alta de un cultivo de nicho son pocas toneladas.</p>
      <p>No se usa la extracción por habitante, por km² ni por PIB: cada producto va en su unidad y un umbral común no significaría lo mismo para el cobre que para el trigo.</p>`],
    destino: ['Destino exportador', `<blockquote>«Se considera que la orientación exportadora prevalece cuando al menos el 50% del recurso extraído es destinado al comercio exterior»</blockquote><p class="ref">Gudynas (2015), p. 13.</p>
      <p>Aquí: exportaciones ÷ extracción del mismo producto y en la misma unidad, sumando los años con las dos cifras. La opción <b>neta</b> resta las importaciones del mismo producto: aparta a quien reexporta, pero Schaffartzik y Pichler (2017) avisan de que «even countries that are not physical net exporters may be extracting/producing for foreign demand». Por eso el bruto va por defecto, salvo en los combustibles fósiles: su exportación lleva derivados y reexportación (Países Bajos exporta más de cien veces el petróleo que extrae), así que ahí se usa siempre la neta (nota de la base de fósiles).</p>
      <p>Por encima del 100 %: el país exporta más de lo que extrae ese año (existencias, reexportación o, en el petróleo, derivados).</p>`],
    procesado: ['Escaso procesamiento', `<p>Gudynas delimita el escaso procesamiento con el criterio de productos primarios de la División de Estadística de las Naciones Unidas, usado por la CEPAL, y admite que en algunos productos harán falta «estudios más detallados» (2015, p. 16).</p>
      <p>Aquí solo entran productos en bruto: cultivos primarios, minerales sin procesar cuya producción y comercio están en la misma base física (la base calcula su consumo aparente) más el nitrato natural, y carbón, petróleo y gas como energía primaria. Fuera, el azufre recuperado en refinerías y la mena bruta de cobre y antimonio, que no es lo que se exporta.</p>
      <p><b>Balance de masas</b> (como el documento de trabajo): en cobre, plomo, zinc, estaño, níquel y cobalto, lo que sale del país = producción de mina − consumo aparente de metal refinado de la base, en contenido de metal. Cuenta lo exportado como concentrado y como refinado: trata el refinado como procesamiento mínimo.</p>`],
  };
  function abrirVentana(t, html, ancha = false) {
    pararPlay(); tip(null);
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'xv-ventana';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('.xv-cerrar')) dlg.close(); });
    }
    dlg.classList.toggle('ancha', ancha);
    dlg.innerHTML = `<header><h2>${t}</h2><button type="button" class="xv-cerrar" aria-label="Cerrar">×</button></header><div class="cuerpo">${html}</div>`;
    dlg.showModal();
  }
  function ventana(k) { const [t, html] = AYUDA[k] || ['', '']; abrirVentana(t, html); }

  // ───────── pintar ─────────
  function pintarVista() {
    tip(null);
    if (!D.length) return;
    elCab.hidden = false;
    const f = (E.nivel === 'paises'
      ? { mapa: pintarMapa, graf: pintarGrafPaises, decadas: pintarDecPaises, episodios: pintarEpiPaises, anio: pintarAnioPaises, pais: pintarPaisPaises }
      : { mapa: pintarMapa, graf: () => (E.nivel === 'focos' && E.gr === 'cuadro' ? pintarCuadro() : pintarPaises()), decadas: pintarDecadas, episodios: pintarEpisodios, anio: pintarRanking, pais: pintarPais })[E.vista];
    ctx.titulo.querySelector('h1').textContent = H1[E.vista]();
    const h0 = elPlot.clientHeight, w0 = elPlot.clientWidth;
    f();
    // el resumen del título o la leyenda pueden cambiar de alto: si el hueco de la gráfica cambia, se vuelve a dibujar
    if (elPlot.clientHeight !== h0 || elPlot.clientWidth !== w0) f();
  }
  function refrescar() { guardar(); titulo(); opciones(); barraAnios(); pintarVista(); }
  const pintar = () => pintarVista();

  // ───────── arranque: minerales y fósiles primero, cultivos después ─────────
  titulo(); opciones();
  G = await pGeo;
  TIERRAS = { type: 'FeatureCollection', features: G.fc.features.filter((f) => f.iso3 !== 'ATA') };
  const barra = elPlot.querySelector('.barra i');
  const rapidos = candidatos.filter((p) => p.base !== 'agricultura'), cultivos = candidatos.filter((p) => p.base === 'agricultura');
  const refinados = new Map();
  await enLotes([...new Set(Object.values(BALANCE))].filter((id) => I.prod.has(id)), 6, async (id) => { refinados.set(id, await leer(id)); });
  await enLotes(rapidos, 6, async (p) => {
    const f = await leer(p.id);
    const fr = BALANCE[p.id] ? refinados.get(BALANCE[p.id]) : null;
    D.push(digerir(p, f, fr));
  }, (h, n) => { if (barra) barra.style.width = `${(100 * h) / n}%`; });
  refinados.clear();
  // los dos totales de familia del visor (biomasa en t, fósiles en PJ): nivel «familias» y criterio E de los países
  for (const id of ['fam:fosiles', 'fam:biomasa']) {
    const p = I.prod.get(id);
    if (p) { try { DT.push(digerir(p, await leer(id), null)); } catch (e) { console.warn('extractivismo:', id, e.message); } }
  }
  calcular();
  refrescar();
  elEst.textContent = cultivos.length ? `leyendo los cultivos: 0 de ${cultivos.length}…` : '';
  let ultimo = 0;
  await enLotes(cultivos, 6, async (p) => { D.push(digerir(p, await leer(p.id), null)); }, (h, n) => {
    elEst.textContent = `leyendo los cultivos: ${h} de ${n}…`;
    if (h === n || h - ultimo >= 70) { ultimo = h; calcular(); titulo(); pintarVista(); }
  });
  elEst.textContent = '';
  calcular();
  refrescar();
  window.__veta.extractivismo = { productos: D.length, familias: DT.length, pares: d3.sum(D, (d) => d.pares.length), a1: R.a1 };
  ctx.listo();

  return {
    redibujar: () => { if (D.length) pintarVista(); },
    destruir: () => { pararPlay(); tip(null); dlg?.remove(); },
  };
}

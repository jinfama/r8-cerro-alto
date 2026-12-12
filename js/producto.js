// Estudio por producto de VETA (producto.html).
// Sin ?p= es el selector: una ficha por producto de extracción (cada mineral una vez, cada cultivo primario, carbón,
// petróleo y gas) con su pictograma, la extracción mundial en miniatura y un buscador; los derivados agrarios (solo
// comercio) y los minerales sin serie de extracción propia, aparte y plegados. Sin sumas EW-MFA ni totales de familia.
// Con ?p=<material | id de producto> es el estudio de un recurso en nueve paneles a pantalla completa: resumen,
// geografía, fronteras de la mercancía, focos extractivistas, exportadores, concentración, comercio y consumo,
// procedencia y datos. Arriba, la cadena del mineral: sus series de extracción y lo que se deriva de ellas.
// El visor no estima nada: todo número sale de data/. Lo que se calcula aquí (sumas de territorios, cuotas, HHI, saldos,
// cocientes, puestos, centros de gravedad y recuentos de estados) se dice en el pie de cada panel.
// Escala: las evoluciones de magnitudes (total mundial, mayores territorios) parten en logarítmica, con botón a lineal
// (?esc=lin); los ceros y negativos quedan en blanco y la gráfica dice cuántos. Cuotas, HHI y recuentos, siempre lineales.
// Todo eje de años rotula siempre el primer y el último año.
import {
  cabecera, idx, producto, cargar, valor, estado, cantidad, pct, num, tip, esc, param, ponerParam, geoMundo,
  centroidePrincipal, PUNTOS_EXTRA, HEX, ESTADO, FLUJO_NOMBRE, FLUJO_CORTO, escalaUnidad, ranking, slug, estadoYAviso, origenDato, estadoDato, aviso,
} from './comun.js';
import { iconoSVG, claveIcono, fichaSVG, pintarFicha } from './iconos.js';

cabecera('producto.html');
const I = await idx();
const C = HEX.claro;
const raiz = document.getElementById('raiz');

// ───────── constantes ─────────
const FAMILIAS = ['metales', 'minerales', 'fosiles', 'biomasa'];
const FAM_NOMBRE = { biomasa: 'Biomasa agraria', metales: 'Minerales metálicos', minerales: 'Minerales no metálicos', fosiles: 'Combustibles fósiles' };
const FAM_CORTO = { biomasa: 'Biomasa', metales: 'Metales', minerales: 'No metálicos', fosiles: 'Fósiles' };
const ORDEN = ['produccion', 'exportaciones', 'importaciones', 'consumo'];
// Ocho tintas para territorios, validadas con el comprobador de la skill dataviz (modo claro, fondo blanco).
const PALETA = ['#2f6fd0', '#e8703a', '#16a085', '#e0a100', '#e67fa8', '#2f8f3a', '#6f52d9', '#c8423f'];
const GRIS = '#9aa3ad';
// Flujos de un mismo producto: la producción lleva la tinta de su familia; las otras tres, validadas con ella.
const COLOR_FLUJO = {
  biomasa: { exportaciones: '#e0a100', importaciones: '#6f52d9', consumo: '#c8423f' },
  metales: { exportaciones: '#e0a100', importaciones: '#6f52d9', consumo: '#16a085' },
  minerales: { exportaciones: '#c8423f', importaciones: '#6f52d9', consumo: '#16a085' },
  fosiles: { exportaciones: '#e0a100', importaciones: '#16a085', consumo: '#c8423f' },
};
const GRUPO = { o: 'o', r: 'o', d: 'd', e: 'e', z: 'z', c: 'c' };
const UNIDAD_LARGA = { t: 'toneladas', PJ: 'petajulios (poder calorífico inferior)', quilates: 'quilates' };
const QUIEN = { produccion: 'productor', exportaciones: 'exportador', importaciones: 'importador', consumo: 'consumidor', neta: 'exportador neto' };
const NOMBRE_FLUJO_MIN = { produccion: 'producción', exportaciones: 'exportaciones', importaciones: 'importaciones', consumo: 'consumo aparente' };
const MUNDIAL = { produccion: 'producción mundial', exportaciones: 'exportaciones mundiales', importaciones: 'importaciones mundiales', consumo: 'consumo aparente mundial' };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const GRUPOS_FAO = ['Cereales', 'Raíces y tubérculos', 'Cultivos azucareros', 'Legumbres', 'Frutos de cáscara', 'Oleaginosas', 'Aceites vegetales',
  'Hortalizas', 'Frutas', 'Fibras', 'Bebidas estimulantes (café, cacao, té…)', 'Especias', 'Otros cultivos'];

const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nombreT = (id) => I.terr.get(id)?.nombre || id;
const esHist = (id) => { const t = I.terr.get(id); return !!t && t.tipo !== 'pais'; };
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');
const nT = (n) => `${num(n)} ${n === 1 ? 'territorio' : 'territorios'}`;
const cuota = (x) => (x == null || !isFinite(x) ? '—' : x > 0 && x < 0.001 ? '<0,1 %' : pct(x, x < 0.1 ? 1 : 0));
const movil = () => matchMedia('(max-width: 860px)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fin = Number.isFinite;
const lienzoTxt = document.createElement('canvas').getContext('2d');
function anchoTexto(t, px = 11, fam = 'IBM Plex Sans') { lienzoTxt.font = `${px}px "${fam}", sans-serif`; return lienzoTxt.measureText(t).width; }
function corta(t, max) { return t.length > max ? t.slice(0, max - 1) + '…' : t; }
function ajusta(t, ancho, px = 11) {
  if (anchoTexto(t, px) <= ancho) return t;
  for (let n = t.length - 1; n >= 3; n--) { const c = t.slice(0, n).trimEnd() + '…'; if (anchoTexto(c, px) <= ancho) return c; }
  return '';
}
function tintaSobre(hex) { const c = d3.hsl(hex); const l = d3.lab(hex).l; return l > 62 || (c.h > 40 && c.h < 75 && l > 55) ? '#14181d' : '#fff'; }
function fechaEs(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? `${+m[3]} de ${MESES[+m[2] - 1]} de ${m[1]}` : ''; }
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const formula = (t) => t.replace(/\b([A-Z][A-Za-z]*\d[A-Za-z0-9]*)\b/g, (f) => f.replace(/\d/g, (d) => SUB[d]));

// ════════════════════════════════ CATÁLOGO ════════════════════════════════
// Una entrada por producto de extracción. Un mineral es un material de la base de minerales con todas sus series:
// las de extracción (sin procesar: contenido de mina, mena y concentrado, contenido recuperable, en óxido, en bruto…) y
// las derivadas (procesado: fundición, refinado, aleaciones, compuestos…). Su serie de partida es la de extracción con
// más cifras (territorios × años con producción, de data/mundo_produccion.json); si no tiene ninguna, la procesada con más.
const MP = await cargar('data/mundo_produccion.json');
const cifrasDe = (pid) => (MP[pid]?.n ? d3.sum(MP[pid].n) : 0);
const esExtr = (p) => !!p.extraccion || p.etapa === 'sin procesar';
// orden de los derivados: de la fundición al metal y los compuestos (solo para ordenar los botones)
const ORDEN_ETAPA = [[/alumina/, 1], [/smelter|matte|pig_iron|dri|calcined|clinker/, 2], [/refined_primary/, 3.1], [/refined_secondary/, 3.2],
  [/refined/, 3], [/crude_steel|^cement/, 4], [/ferroalloy/, 5], [/semis|unwrought|metal/, 6], [/compound|ground/, 7]];
const rangoEt = (p) => { const s = p.nodo?.split('__')[1] || ''; for (const [re, r] of ORDEN_ETAPA) if (re.test(s)) return r; return 8; };
const MATS = new Map();
for (const p of I.productos) {
  if (p.base !== 'minerales' || p.agregado_visor || !p.material) continue;
  if (!MATS.has(p.material)) MATS.set(p.material, { mat: p.material, nombre: p.nombre, familia: p.familia, categoria: p.categoria, nodos: [] });
  MATS.get(p.material).nodos.push(p);
}
for (const m of MATS.values()) {
  const conProd = (p) => p.flujos.includes('produccion') && cifrasDe(p.id) > 0;
  m.ext = m.nodos.filter(esExtr); m.der = m.nodos.filter((p) => !esExtr(p));
  const mas = (a, b) => cifrasDe(b.id) - cifrasDe(a.id) || (b.n_paises || 0) - (a.n_paises || 0);
  const cand = m.ext.filter(conProd).sort(mas);
  m.conExt = cand.length > 0;
  m.def = (cand[0] || m.der.filter(conProd).sort(mas)[0] || m.ext[0] || m.der[0]).id;
  m.ext.sort((a, b) => (b.id === m.def) - (a.id === m.def) || mas(a, b));
  m.der.sort((a, b) => rangoEt(a) - rangoEt(b) || mas(a, b));
}
// nombre corto de una serie (etapa) para botones y fichas; el detalle completo va en el título
function etapaCorta(p) {
  if (!p) return '';
  if (p.base === 'agricultura') return p.extraccion ? 'cultivo primario' : 'producto comerciado';
  if (p.base === 'fosiles') return p.detalle || 'energía primaria';
  if (p.agregado_visor) return 'suma del visor';
  let t = (p.detalle || '').replace(/\s*\((no )?procesado\)\s*$/, '').replace(/ de la producción( minera)?/, '');
  t = t.split(',')[0].replace(/\s*\([^)]*\)\s*$/, '').trim();
  return formula(t);
}
const UNI = { t: 't', PJ: 'PJ', quilates: 'quilates' };
const icoMat = (m, px) => iconoSVG({ id: `min:${m.mat}`, material: m.mat, familia: m.familia, base: 'minerales' }, { px });
// entradas del selector
const ENTRADAS = [];
for (const m of MATS.values()) {
  ENTRADAS.push({ clave: m.mat, tipo: m.conExt ? 'mineral' : 'sinext', familia: m.familia, categoria: m.categoria, nombre: m.nombre, def: m.def, m, peso: cifrasDe(m.def) });
}
for (const p of I.productos) {
  if (p.agregado_visor || p.agregado || p.base === 'minerales' || p.id.startsWith('fam:') || p.id.startsWith('agg:')) continue;
  const tipo = p.base === 'fosiles' ? 'fosil' : p.extraccion ? 'cultivo' : 'derivado';
  ENTRADAS.push({ clave: p.id, tipo, familia: p.familia, categoria: p.categoria, nombre: p.nombre, def: p.id, m: null, peso: cifrasDe(p.id) });
}
// Sinónimos de búsqueda (solo para encontrar; los nombres que se enseñan son los de las bases). Cada palabra vale si
// aparece ella o una de sus alternativas; las claves se aceptan también a medio escribir (tres letras o más).
const ALT = {
  salitre: ['nitrato sodico'], caliche: ['nitrato sodico'], saltpeter: ['nitrato'], nitrate: ['nitrato'], hulla: ['carbon'], lignito: ['carbon'],
  antracita: ['carbon'], coal: ['carbon'], crudo: ['petroleo'], oil: ['petroleo'], petroleum: ['petroleo'], tungsteno: ['wolframio'],
  wolfram: ['wolframio'], goma: ['caucho'], rubber: ['caucho'], acero: ['acero', 'hierro'], steel: ['hierro'], bauxite: ['bauxita'],
  wheat: ['trigo'], rice: ['arroz'], maize: ['maiz'], corn: ['maiz'], barley: ['cebada'], oats: ['avena'], rye: ['centeno'],
  sorghum: ['sorgo'], millet: ['mijo'], potato: ['patata'], potatoes: ['patata'], cassava: ['yuca', 'mandioca'], sugar: ['azucar', 'cana', 'remolacha'],
  sugarcane: ['cana de azucar'], beet: ['remolacha'], soy: ['soja'], soybean: ['soja'], soybeans: ['soja'], groundnut: ['cacahuete', 'mani'],
  peanut: ['cacahuete', 'mani'], coconut: ['coco'], palm: ['palma'], olive: ['aceituna', 'oliva'], olives: ['aceituna', 'oliva'],
  sunflower: ['girasol'], rapeseed: ['colza'], cotton: ['algodon'], banana: ['platano', 'banana'], bananas: ['platano', 'banana'],
  orange: ['naranja'], apple: ['manzana'], grape: ['uva'], grapes: ['uva'], coffee: ['cafe'], cocoa: ['cacao'], cacao: ['cacao'],
  tea: ['te'], tobacco: ['tabaco'], jute: ['yute'], flax: ['lino'], hemp: ['canamo'], salt: ['sal'], gold: ['oro'], silver: ['plata'],
  diamond: ['diamante'], phosphate: ['fosfato'], potash: ['potasa'], gas: ['gas'], mate: ['mate'], te: ['te'],
};
const ALT_CLAVES = Object.keys(ALT);
for (const e of ENTRADAS) {
  const p = I.prod.get(e.def);
  e.txt = norm([e.nombre, e.clave.replace(/^(agr|fos):/, '').replace(/_/g, ' '), e.categoria, FAM_NOMBRE[e.familia],
    ...(e.m ? e.m.nodos.map((n) => n.detalle) : [p?.detalle || ''])].join(' '));
}
function buscar(q, lista = ENTRADAS) {
  const qn = norm(q).trim();
  if (!qn) return [];
  // las alternativas cortas («te») valen solo como palabra entera; lo que escribe el lector, como trozo
  const toks = qn.split(/\s+/).filter(Boolean).map((t) => {
    const alts = [t];
    for (const k of ALT_CLAVES) if (k === t || (t.length >= 3 && k.startsWith(t))) alts.push(...ALT[k].map((a) => (a.length <= 3 ? ` ${a} ` : a)));
    return alts;
  });
  const vale = (txt, alts) => alts.some((a) => ` ${txt.replace(/[^a-z0-9]+/g, ' ')} `.includes(a));
  return lista.filter((e) => toks.every((alts) => vale(e.txt, alts))).map((e) => {
    const nn = norm(e.nombre);
    const s = toks.every((alts) => alts.some((a) => nn.startsWith(a.trim()))) ? 0 : toks.every((alts) => vale(nn, alts)) ? 1 : 2;
    return { e, s };
  }).sort((a, b) => a.s - b.s || b.e.peso - a.e.peso).map((x) => x.e);
}
// qué se estudia: ?p= es un material (copper), un id de producto (min:copper__refined, agr:656, fos:oil) o un enlace viejo
function resolver(p) {
  if (!p) return null;
  const mat = p.replace(/^min:/, '');
  if (MATS.has(mat) && !p.includes('__')) { const M = MATS.get(mat); return { P: I.prod.get(M.def), M }; }
  if (I.prod.has(p)) { const P = I.prod.get(p); return { P, M: P.base === 'minerales' && !P.agregado_visor ? MATS.get(P.material) || null : null }; }
  return null;
}
// Miniatura de la extracción mundial de una serie (data/mundo_produccion.json) sobre la regla común 1850-2025, hasta su
// último año con cobertura suficiente; logarítmica de partida (los ceros y negativos quedan en blanco).
function primerAnio(s, a1) { for (let i = 0; i < s.v.length && s.a0 + i <= a1; i++) if (s.v[i] != null) return s.a0 + i; return null; }
function sparkSVG(pid, { w = 200, h = 30, log = true, regla = true } = {}) {
  const s = MP[pid], p = I.prod.get(pid);
  if (!s) return '';
  const a1 = Math.min(p?.a1_bueno?.produccion ?? 9999, s.a0 + s.v.length - 1);
  let mx = 0, mn = Infinity;
  for (let i = 0; i <= a1 - s.a0; i++) { const v = s.v[i]; if (v > mx) mx = v; if (v > 0 && v < mn) mn = v; }
  const lg = log && mx > 0 && mn < mx, l0 = lg ? Math.log10(mn) : 0, l1 = lg ? Math.log10(mx) : 1;
  const X = (a) => (((a - 1850) / 175) * (w - 2) + 1).toFixed(1);
  const Y = (v) => (h - 1.5 - (lg ? (Math.log10(v) - l0) / (l1 - l0) : Math.max(0, v) / (mx || 1)) * (h - 4)).toFixed(1);
  let d = '', da = '', pen = false, ult = null;
  for (let i = 0; i <= a1 - s.a0; i++) {
    const v = s.v[i], a = s.a0 + i;
    if (v == null || (lg && !(v > 0))) { if (pen) da += `L${X(ult)},${h - 1}Z`; pen = false; continue; }
    if (!pen) { d += `M${X(a)},${Y(v)}`; da += `M${X(a)},${h - 1}L${X(a)},${Y(v)}`; } else { d += `L${X(a)},${Y(v)}`; da += `L${X(a)},${Y(v)}`; }
    pen = true; ult = a;
  }
  if (pen) da += `L${X(ult)},${h - 1}Z`;
  const reg = regla ? [1900, 1950, 2000].map((a) => `<line class="r" x1="${X(a)}" x2="${X(a)}" y1="${h - 4}" y2="${h}"/>`).join('') : '';
  return `<svg class="sp" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><line class="b" x1="0" x2="${w}" y1="${h - 0.5}" y2="${h - 0.5}"/>${reg}<path class="a" d="${da}"/><path class="l" d="${d}"/></svg>`;
}
function aniosDe(p) {
  const s = MP[p.id];
  if (s) { const a1 = Math.min(p.a1_bueno?.produccion ?? 9999, s.a0 + s.v.length - 1); return `${primerAnio(s, a1) ?? p.a0}–${a1}`; }
  return `${p.a0}–${p.a1}`;
}

// ════════════════════════════════ SELECTOR ════════════════════════════════

async function selector(aviso) {
  document.title = 'Productos · VETA';
  const est = { fam: FAMILIAS.includes(param('fam')) ? param('fam') : 'metales', cat: '*', q: '', log: param('esc') !== 'lin' };
  const nExt = ENTRADAS.filter((e) => ['mineral', 'cultivo', 'fosil'].includes(e.tipo)).length;
  raiz.className = 'pr-raiz el';
  raiz.innerHTML = `
    <div class="el-cab">
      <div class="el-tit"><p class="antetitulo">Estudio por producto</p>
        <h1>Elige un producto <em>de extracción</em></h1>
        <p>${aviso ? `<b>${aviso}</b> ` : ''}Cada mineral una vez, con sus series de extracción y lo que se deriva de ellas dentro de su estudio; cada cultivo primario; carbón, petróleo y gas.
        La línea es la extracción mundial de 1850 a 2025, hasta el último año con cobertura suficiente.</p></div>
      <div class="el-busca"><label class="el-q"><span aria-hidden="true">⌕</span><input type="search" id="q" placeholder="Busca: cobre, litio, salitre, café, wheat, copper…" autocomplete="off" aria-label="Buscar un producto"></label>
        <div class="el-qpie"><span id="q-n">${num(nExt)} productos de extracción</span><span class="el-esc">extracción mundial en escala <span class="seg" role="group" aria-label="Escala de las miniaturas"><button type="button" data-esc="log" aria-pressed="${est.log}">log.</button><button type="button" data-esc="lin" aria-pressed="${!est.log}">lineal</button></span></span></div></div>
    </div>
    <div class="el-cols">
      <nav class="el-fam" id="el-fam" aria-label="Familias"></nav>
      <section class="el-grid" id="el-grid" aria-live="polite"></section>
      <nav class="el-cat" id="el-cat" aria-label="Categorías"></nav>
    </div>`;

  const subDe = (e, p) => (e.m ? `${etapaCorta(p)} · ${UNI[p.unidad] || p.unidad}` : e.tipo === 'fosil' ? 'energía primaria · PJ' : '');
  function tarjeta(e, { ruta = false } = {}) {
    const p = I.prod.get(e.def);
    const ico = e.m ? icoMat(e.m, 40) : iconoSVG(p, { px: 40 });
    const sub = subDe(e, p);
    const et = e.m && e.m.nodos.length > 1
      ? `<span class="pc-et" title="Dentro: ${e.m.ext.length} ${e.m.ext.length === 1 ? 'serie' : 'series'} de extracción y ${e.m.der.length} derivadas o procesadas">${e.m.ext.length} ${e.m.ext.length === 1 ? 'serie' : 'series'} de extracción${e.m.der.length ? ` <i>→</i> ${e.m.der.length} ${e.m.der.length === 1 ? 'derivada' : 'derivadas'}` : ''}</span>` : '';
    return `<a class="pc" href="producto.html?p=${encodeURIComponent(e.clave)}" style="--c:${C[e.familia]}">
      <span class="pc-ico">${ico}</span>
      <span class="pc-nom">${ruta ? `<small class="pc-ruta">${FAM_CORTO[e.familia]} · ${esc(e.categoria)}</small>` : ''}<b>${esc(e.nombre)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${et}
      <span class="pc-sp">${sparkSVG(e.def, { log: est.log }) || '<span class="pc-solo">sin extracción en la base</span>'}</span>
      <span class="pc-pie"><span>${aniosDe(p)}</span><span>${p.n_paises ? `${num(p.n_paises)} <span class="tl">${p.n_paises === 1 ? 'territorio' : 'territorios'}</span><span class="tc">terr.</span>` : 'solo comercio'}</span></span></a>`;
  }
  function fila(e) {
    const p = I.prod.get(e.def);
    const ico = e.m ? icoMat(e.m, 22) : iconoSVG(p, { px: 22 });
    const sub = e.m ? `${etapaCorta(p)}${p.flujos.includes('produccion') ? '' : ' · solo comercio'}` : e.tipo === 'derivado' ? 'solo comercio' : '';
    return `<a class="pc-fila" href="producto.html?p=${encodeURIComponent(e.clave)}" style="--c:${C[e.familia]}">${ico}<span><b>${esc(e.nombre)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><em>${p.a0}–${p.a1}</em></a>`;
  }
  const plegado = (id, titulo, sub, xs, abierto) => `<details class="pc-plegado" id="${id}"${abierto ? ' open' : ''}><summary><b>${titulo}</b> <small>${sub}</small><span>${xs.length}</span></summary>
    <div class="pc-filas">${xs.map(fila).join('')}</div></details>`;
  const seccion = (t, xs, sub = '') => `<section class="pc-sec"><h3>${esc(t)} <small>${sub || `${xs.length} ${xs.length === 1 ? 'producto' : 'productos'}`}</small></h3><div class="pc-grid">${xs.map((e) => tarjeta(e)).join('')}</div></section>`;
  const ordGrupo = (g) => { const i = GRUPOS_FAO.indexOf(g); return i < 0 ? 99 : i; };
  const deFam = (f) => ENTRADAS.filter((e) => e.familia === f);
  function categorias(f) {
    const es = deFam(f);
    if (f === 'biomasa') {
      const g = d3.groups(es.filter((e) => e.tipo === 'cultivo'), (e) => e.categoria).sort((a, b) => ordGrupo(a[0]) - ordGrupo(b[0]));
      return [...g.map(([c, xs]) => ({ c, n: xs.length })), { c: '__der', t: 'Derivados (solo comercio)', n: es.filter((e) => e.tipo === 'derivado').length, plegado: true }];
    }
    if (f === 'fosiles') return [];
    const g = d3.groups(es.filter((e) => e.tipo === 'mineral'), (e) => e.categoria).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'es'));
    const sin = es.filter((e) => e.tipo === 'sinext').length;
    return [...g.map(([c, xs]) => ({ c, n: xs.length })), ...(sin ? [{ c: '__sin', t: 'Sin serie de extracción', n: sin, plegado: true }] : [])];
  }

  function pintarFam() {
    const hits = est.q ? buscar(est.q) : null;
    document.getElementById('el-fam').innerHTML = FAMILIAS.map((f) => {
      const es = deFam(f), ppal = es.filter((e) => ['mineral', 'cultivo', 'fosil'].includes(e.tipo));
      const otros = es.length - ppal.length;
      const mos = ppal.slice().sort((a, b) => b.peso - a.peso).slice(0, f === 'fosiles' ? 3 : 6)
        .map((e) => (e.m ? icoMat(e.m, 22) : iconoSVG(I.prod.get(e.def), { px: 22 }))).join('');
      const nh = hits ? hits.filter((e) => e.familia === f).length : null;
      const que = { metales: 'minerales con extracción', minerales: 'minerales con extracción', fosiles: 'combustibles en energía primaria', biomasa: 'cultivos primarios' }[f];
      return `<button type="button" data-f="${f}" style="--c:${C[f]}" class="menu-item${!est.q && f === est.fam ? ' activo' : ''}${hits && !nh ? ' apagado' : ''}"><b>${FAM_NOMBRE[f]}</b>
        <small>${hits ? `${nh} ${nh === 1 ? 'resultado' : 'resultados'}` : `${ppal.length} ${que}${otros ? ` · ${otros} ${f === 'biomasa' ? 'derivados' : 'sin extracción propia'}` : ''}`}</small>
        <span class="mos">${mos}</span></button>`;
    }).join('') + `<p class="el-nota">Sin sumas: cada producto en su propia base física. Dentro de cada mineral, primero su extracción (mena, contenido de mina, en óxido…) y después lo que se deriva (fundición, refinado, aleaciones…), cada serie en su unidad.</p>`;
  }
  function pintarCat() {
    const cont = document.getElementById('el-cat');
    if (est.q) {
      const hits = buscar(est.q);
      cont.innerHTML = `<h5>Resultados</h5>${FAMILIAS.map((f) => [f, hits.filter((e) => e.familia === f).length]).filter(([, n]) => n)
        .map(([f, n]) => `<button type="button" data-ir="${f}" style="--c:${C[f]}">${FAM_NOMBRE[f]}<span>${n}</span></button>`).join('') || '<p class="el-vacio">Nada.</p>'}`;
      return;
    }
    const cats = categorias(est.fam);
    if (!cats.length) { cont.innerHTML = `<h5>Categorías</h5><p class="el-catnota">Carbón, petróleo y gas: tres series de la base de combustibles fósiles, en energía primaria (petajulios, poder calorífico inferior). Su suma no se ofrece aquí: cada uno se estudia por separado.</p>`; return; }
    const tot = deFam(est.fam).filter((e) => ['mineral', 'cultivo'].includes(e.tipo)).length;
    cont.innerHTML = `<h5>${est.fam === 'biomasa' ? 'Grupos FAOSTAT' : 'Categorías de la base'}</h5>
      <button type="button" data-c="*" style="--c:${C[est.fam]}" class="${est.cat === '*' ? 'activo' : ''}">Todos<span>${tot}</span></button>
      ${cats.map((x) => `${x.plegado ? '<h5>Aparte</h5>' : ''}<button type="button" data-c="${esc(x.c)}" style="--c:${C[est.fam]}" class="${est.cat === x.c ? 'activo' : ''}">${esc(x.t || x.c)}<span>${x.n}</span></button>`).join('')}`;
  }
  function pintarGrid() {
    const cont = document.getElementById('el-grid');
    const nq = document.getElementById('q-n');
    if (est.q) {
      const hits = buscar(est.q);
      nq.textContent = hits.length ? `${num(hits.length)} ${hits.length === 1 ? 'resultado' : 'resultados'} para «${est.q}»` : `nada para «${est.q}»`;
      if (!hits.length) { cont.innerHTML = `<p class="el-vacio">Ningún producto contiene «${esc(est.q)}». Prueba con el nombre en español (cobre, café, nitrato) o en inglés (copper, wheat).</p>`; cont.scrollTop = 0; return; }
      // familias en el orden de su mejor resultado
      cont.innerHTML = [...new Set(hits.map((e) => e.familia))].map((f) => {
        const xs = hits.filter((e) => e.familia === f), ppal = xs.filter((e) => ['mineral', 'cultivo', 'fosil'].includes(e.tipo)), otros = xs.filter((e) => !ppal.includes(e));
        return `<section class="pc-sec" id="res-${f}"><h3>${FAM_NOMBRE[f]} <small>${xs.length} ${xs.length === 1 ? 'resultado' : 'resultados'}</small></h3>
          ${ppal.length ? `<div class="pc-grid">${ppal.map((e) => tarjeta(e, { ruta: true })).join('')}</div>` : ''}
          ${otros.length ? plegado(`res-otros-${f}`, f === 'biomasa' ? 'Derivados y productos animales' : 'Sin serie de extracción propia', f === 'biomasa' ? 'solo comercio' : 'procesados o solo comercio', otros, true) : ''}</section>`;
      }).join('');
      cont.scrollTop = 0;
      return;
    }
    nq.textContent = `${num(nExt)} productos de extracción`;
    const es = deFam(est.fam);
    let html = '';
    if (est.fam === 'biomasa') {
      const g = d3.groups(es.filter((e) => e.tipo === 'cultivo'), (e) => e.categoria).sort((a, b) => ordGrupo(a[0]) - ordGrupo(b[0]));
      html = g.filter(([c]) => est.cat === '*' || est.cat === c).map(([c, xs]) => seccion(c, xs.sort((a, b) => b.peso - a.peso))).join('');
      if (est.cat === '*' || est.cat === '__der') {
        html += plegado('pl-der', 'Derivados y productos animales', 'solo comercio: harinas, aceites, carnes, azúcar… la base agraria no trae su producción', es.filter((e) => e.tipo === 'derivado').sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), est.cat === '__der');
      }
    } else if (est.fam === 'fosiles') {
      html = seccion('Combustibles fósiles', es.sort((a, b) => b.peso - a.peso), 'energía primaria · petajulios');
    } else {
      const mins = es.filter((e) => e.tipo === 'mineral' && (est.cat === '*' || est.cat === e.categoria)).sort((a, b) => b.peso - a.peso);
      if (est.cat !== '__sin') html = seccion(est.cat === '*' ? `${FAM_NOMBRE[est.fam]}` : est.cat, mins, `${mins.length} con serie de extracción · de más a menos cifras`);
      const sin = es.filter((e) => e.tipo === 'sinext').sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      if (sin.length && (est.cat === '*' || est.cat === '__sin')) html += plegado('pl-sin', 'Sin serie de extracción propia', 'la base solo trae su producción procesada o su comercio', sin, est.cat === '__sin');
    }
    cont.innerHTML = html;
    cont.scrollTop = 0;
  }
  function todo() {
    pintarFam(); pintarCat(); pintarGrid();
    if (movil()) { const b = document.querySelector('#el-fam button.activo'); if (b) b.parentElement.scrollLeft = b.offsetLeft - 8; }
  }
  todo();

  document.getElementById('el-fam').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-f]'); if (!b) return;
    if (est.q) { document.getElementById(`res-${b.dataset.f}`)?.scrollIntoView({ block: 'start' }); return; }
    est.fam = b.dataset.f; est.cat = '*';
    ponerParam('fam', est.fam === 'metales' ? null : est.fam); todo();
  });
  document.getElementById('el-cat').addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.ir) { document.getElementById(`res-${b.dataset.ir}`)?.scrollIntoView({ block: 'start' }); return; }
    est.cat = b.dataset.c; pintarCat(); pintarGrid();
  });
  raiz.querySelector('.el-esc').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-esc]'); if (!b) return;
    const lg = b.dataset.esc === 'log'; if (lg === est.log) return;
    const cont = document.getElementById('el-grid'), y = cont.scrollTop;
    est.log = lg; ponerParam('esc', lg ? null : 'lin');
    raiz.querySelectorAll('.el-esc button').forEach((x) => x.setAttribute('aria-pressed', String((x.dataset.esc === 'log') === lg)));
    pintarGrid(); cont.scrollTop = y;
  });
  const q = document.getElementById('q');
  q.addEventListener('input', () => { est.q = q.value.trim(); todo(); });
  q.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      const e = est.q ? buscar(est.q)[0] : null;
      if (e) location.href = `producto.html?p=${encodeURIComponent(e.clave)}`;
      else { const a = document.querySelector('#el-grid a.pc'); if (a) location.href = a.href; }
    }
    if (ev.key === 'Escape') { q.value = ''; est.q = ''; todo(); }
  });
  if (!movil()) q.focus({ preventScroll: true });
}

// ════════════════════════════════ ESTUDIO ════════════════════════════════

let V; // estado de la vista del estudio (lo leen las gráficas)

async function estudio(P, M) {
  document.title = `${P.nombre}${P.base === 'minerales' && P.detalle ? ` (${etapaCorta(P)})` : ''} · VETA`;
  const [D, geo] = await Promise.all([producto(P.id), geoMundo()]);
  const TIERRAS = { type: 'FeatureCollection', features: geo.fc.features.filter((f) => f.iso3 !== 'ATA') };
  const fam = P.familia, CF = C[fam];
  const FL = ORDEN.filter((f) => (D.flujos?.[f] && Object.keys(D.flujos[f]).length) || D.mundo?.[f]);
  const PRINC = FL.includes('produccion') ? 'produccion' : FL[0];
  const COLF = { produccion: CF, ...COLOR_FLUJO[fam] };
  const hayComercio = FL.includes('exportaciones') || FL.includes('importaciones');
  // Procedencia: lo observado en un tono medio de la tinta de la familia, lo derivado más claro, lo estimado en gris oscuro
  // (lo que se quiere ver) y los ceros en papel.
  const PROC = { o: d3.interpolateRgb(CF, '#ffffff')(0.42), d: d3.interpolateRgb(CF, '#ffffff')(0.72), e: '#6f7882', c: '#c9c3b6', z: '#e3ded3' };
  PROC.r = PROC.o;
  const fUrl = param('f');
  // Exportadores: en fósiles la exportación de la base lleva derivados y reexportación (nota de la base de fósiles),
  // así que la vista de partida es la exportación neta.
  const esFosil = fam === 'fosiles';
  const EXP_DEF = esFosil ? 'neta' : 'bruta';
  V = {
    panel: param('v', 'resumen'), flujo: FL.includes(fUrl) ? fUrl : PRINC, anio: +param('a', 0) || null,
    // mapa de geografía: burbujas de partida (Juan, 6-dic: «en productos… mapas burbujas por defecto»); ?m=coro las cambia
    vista: 'total', log: param('esc') !== 'lin', modo: param('m') === 'coro' ? 'coro' : 'burb', escala: 'periodo', marcar: true,
    // en Comercio, los mayores de partida son los consumidores (o importadores): los exportadores tienen su panel
    topFlujo: ['consumo', 'importaciones', 'exportaciones'].find((f) => FL.includes(f)) || FL.find((f) => f !== 'produccion') || PRINC,
    balance: 'saldo', anioC: null, pesar: 'volumen', cada: 10, jugando: false,
    expModo: ['bruta', 'neta'].includes(param('x')) ? param('x') : EXP_DEF, expVista: 'lineas', anioX: null,
    // exportadores: carrera de barras (de partida), puestos o cuotas
    xv: ['carrera', 'puestos', 'cuotas'].includes(param('xv')) ? param('xv') : 'carrera',
    // fronteras: quién extraía, el centro se mueve o épocas
    frv: ['reparto', 'centro', 'epocas'].includes(param('fv')) ? param('fv') : 'reparto', anioF: null,
    // focos: década elegida, destino neto, balance de masas
    fdec: null, fneta: param('fn') === '1', fbal: param('fb') !== '0',
  };

  // ───────── cálculos sobre las cifras de la base (sumas, cuotas, recuentos) ─────────
  const CACHE = {};
  function calc(f) {
    if (f in CACHE) return CACHE[f];
    const terr = D.flujos?.[f] || {}, m = D.mundo?.[f];
    let A0 = 9999, A1 = -1;
    for (const s of Object.values(terr)) { A0 = Math.min(A0, s.a0); A1 = Math.max(A1, s.a0 + s.v.length - 1); }
    if (m) { A0 = Math.min(A0, m.a0); A1 = Math.max(A1, m.a0 + m.v.length - 1); }
    if (A1 < 0) return (CACHE[f] = null);
    const n = A1 - A0 + 1, z = () => new Float64Array(n);
    const o = { f, terr, m, A0, A1, suma: z(), npos: z(), ncif: z(), vol: { o: z(), d: z(), e: z() },
      cnt: { o: z(), d: z(), e: z(), z: z(), c: z() }, base: new Array(n).fill(null), den: new Array(n).fill(null),
      parc: new Set(m?.parcial || []), rk: new Map() };
    for (const s of Object.values(terr)) {
      for (let i = 0; i < s.v.length; i++) {
        const v = s.v[i]; if (v == null) continue;
        const k = s.a0 + i - A0, g = GRUPO[s.e ? s.e[i] : 'o'] || 'o';
        o.ncif[k]++; o.cnt[g][k]++;
        if (v > 0) { o.suma[k] += v; o.npos[k]++; if (o.vol[g]) o.vol[g][k] += v; }
      }
    }
    if (m) m.v.forEach((v, i) => { if (v != null) o.base[m.a0 + i - A0] = v; });
    // la base de minerales deja fuera del total lo que se solapa entre dos territorios (suma − solape = total; capataz de
    // minerales, 6-dic): se resta antes de comparar la suma con el total
    const sol = new Float64Array(n);
    if (m?.solape) m.solape.forEach((v, i) => { if (v) sol[m.a0 + i - A0] = v; });
    for (let k = 0; k < n; k++) { const d = Math.max(o.base[k] ?? 0, o.suma[k] - sol[k]); o.den[k] = d > 0 ? d : null; }
    let k0 = 0; while (k0 < n && o.den[k0] == null) k0++;
    let k1 = n - 1; while (k1 >= 0 && o.den[k1] == null) k1--;
    if (k0 > k1) return (CACHE[f] = null);
    const bueno = D.a1_bueno?.[f] ?? P.a1_bueno?.[f] ?? A0 + k1;
    o.a0 = A0 + k0; o.ultimo = A0 + k1; o.a1 = Math.max(o.a0, Math.min(bueno, o.ultimo));
    const K = (a) => a - A0;
    const dentro = (a) => a >= A0 && a <= A1;
    o.tot = (a) => (dentro(a) ? o.den[K(a)] : null); // denominador de las cuotas
    o.mundo = (a) => (dentro(a) ? o.base[K(a)] ?? (o.suma[K(a)] || null) : null); // total mundial que se enseña
    o.deBase = (a) => dentro(a) && o.base[K(a)] != null;
    const nt = m?.nota || '';
    o.etiq = (a) => (!o.deBase(a) || /visor/.test(nt) ? 'suma de los territorios' : /sin asignar/.test(nt) ? 'países de hoy + sin asignar' : /carbón/.test(nt) ? 'suma de carbón, petróleo y gas' : 'total de la base');
    o.np = (a) => (dentro(a) ? o.npos[K(a)] : 0);
    o.nc = (a) => (dentro(a) ? o.ncif[K(a)] : 0);
    o.rank = (a) => { if (!o.rk.has(a)) o.rk.set(a, ranking(terr, a)); return o.rk.get(a); };
    o.ok = (a) => o.np(a) >= 3 && o.tot(a) > 0; // regla de las cuotas: cifra de al menos tres territorios
    o.estFrac = (a) => { if (!dentro(a)) return null; const k = K(a); const t = o.vol.o[k] + o.vol.d[k] + o.vol.e[k]; return t > 0 ? o.vol.e[k] / t : null; };
    o.estMundo = (a) => { const fr = o.estFrac(a); return fr == null ? '.' : fr >= 0.5 ? 'e' : 'o'; };
    o.suma_ = (a) => (dentro(a) ? o.suma[K(a)] : 0);
    return (CACHE[f] = o);
  }
  // Exportadores, bruta o neta. Bruta: las exportaciones de la base. Neta: exportaciones − importaciones del mismo
  // producto, solo donde el territorio tiene las dos cifras ese año (estado «estimado» si una de las dos lo es).
  // Cuota = cifra ÷ suma de las cifras positivas de los territorios (en neta, de los saldos positivos), sin el total
  // de la base; solo con al menos tres territorios.
  const CEXP = {};
  function calcExp(modo) {
    if (modo in CEXP) return CEXP[modo];
    const ox = calc('exportaciones'), om = calc('importaciones');
    if (!ox || (modo === 'neta' && !om)) return (CEXP[modo] = null);
    let terr = ox.terr, b0 = ox.a0, b1 = ox.a1;
    if (modo === 'neta') {
      terr = {};
      for (const [id, sx] of Object.entries(ox.terr)) {
        const sm = om.terr[id]; if (!sm) continue;
        const a0 = Math.max(sx.a0, sm.a0), a1 = Math.min(sx.a0 + sx.v.length, sm.a0 + sm.v.length) - 1;
        if (a1 < a0) continue;
        const v = [], e = [];
        for (let a = a0; a <= a1; a++) {
          const x = valor(sx, a), m = valor(sm, a);
          if (x == null || m == null) { v.push(null); e.push('.'); continue; }
          const ex = estado(sx, a), em = estado(sm, a);
          v.push(x - m); e.push(ex === 'e' || em === 'e' ? 'e' : ex === 'z' && em === 'z' ? 'z' : 'd');
        }
        terr[id] = { a0, v, e: e.join('') };
      }
      b0 = Math.max(ox.a0, om.a0); b1 = Math.min(ox.a1, om.a1);
    }
    const rk = new Map(), tt = new Map();
    const rank = (a) => { if (!rk.has(a)) rk.set(a, ranking(terr, a)); return rk.get(a); };
    const tot = (a) => { if (!tt.has(a)) tt.set(a, d3.sum(rank(a), (x) => x.v) || null); return tt.get(a); };
    let a0 = b0; while (a0 <= b1 && !rank(a0).length) a0++;
    if (a0 > b1) return (CEXP[modo] = null);
    const o = { f: modo === 'neta' ? 'neta' : 'exportaciones', modo, terr, a0, a1: b1, rank, tot,
      np: (a) => rank(a).length, ok: (a) => rank(a).length >= 3 && tot(a) > 0 };
    return (CEXP[modo] = o);
  }
  // quién pesó más: cuota máxima (años con al menos tres territorios), años como primero y cuota acumulada
  const pesos = (f) => pesosDe(calc(f));
  function pesosDe(o) {
    if (!o) return [];
    if (o._pesos) return o._pesos;
    const st = new Map(); let sumDen = 0;
    for (let a = o.a0; a <= o.a1; a++) {
      const den = o.tot(a); if (!den) continue;
      sumDen += den;
      const ok = o.ok(a);
      o.rank(a).forEach((x, i) => {
        let t = st.get(x.id);
        if (!t) st.set(x.id, (t = { id: x.id, max: 0, amax: null, lider: 0, acum: 0 }));
        t.acum += x.v;
        if (ok) { const c = Math.min(1, x.v / den); if (c > t.max) { t.max = c; t.amax = a; } if (i === 0) t.lider++; }
      });
    }
    const l = [...st.values()];
    l.forEach((t) => { t.cuotaAcum = sumDen ? t.acum / sumDen : 0; });
    l.sort((p, q) => q.max - p.max || q.acum - p.acum);
    return (o._pesos = l);
  }
  const relevo = (f) => relevoDe(calc(f));
  function relevoDe(o) {
    const segs = [];
    for (let a = o.a0; a <= o.a1; a++) {
      const r = o.ok(a) ? o.rank(a)[0] : null;
      const id = r?.id ?? null, c = r ? Math.min(1, r.v / o.tot(a)) : 0;
      const u = segs[segs.length - 1];
      if (u && u.id === id) { u.a1 = a; u.cmax = Math.max(u.cmax, c); u.n++; } else segs.push({ id, a0: a, a1: a, cmax: c, n: 1 });
    }
    return segs;
  }
  // Colores de territorio: siguen al territorio en todos los paneles. Ocho tintas: primero hasta cuatro que encabezaron
  // la serie principal diez años o más y hasta dos que encabezaron la exportación diez años o más (por años al frente);
  // luego los que más pesaron en una u otra (cuota del acumulado + media cuota máxima); si sobran, los mayores de los
  // otros flujos; el resto, gris (siempre con rótulo).
  const COLOR = new Map();
  {
    const add = (id) => { if (!COLOR.has(id) && COLOR.size < PALETA.length) COLOR.set(id, PALETA[COLOR.size]); };
    const pP = pesos(PRINC), pX = pesosDe(calcExp(EXP_DEF));
    const largos = (lst) => lst.filter((t) => t.lider >= 10).sort((p, q) => q.lider - p.lider);
    largos(pP).slice(0, 4).forEach((t) => add(t.id));
    largos(pX).filter((t) => !COLOR.has(t.id)).slice(0, 2).forEach((t) => add(t.id));
    const peso = new Map();
    const puntuar = (lst) => lst.forEach((t) => peso.set(t.id, Math.max(peso.get(t.id) || 0, t.cuotaAcum + 0.5 * t.max)));
    puntuar(pP); puntuar(pX);
    [...peso].sort((p, q) => q[1] - p[1]).forEach(([id]) => add(id));
    FL.filter((f) => f !== PRINC).forEach((f) => pesos(f).slice().sort((p, q) => q.acum - p.acum).slice(0, 4).forEach((t) => add(t.id)));
  }
  const colorDe = (id) => COLOR.get(id) || GRIS;
  function coloresLocales(ids) {
    const usados = new Set(ids.map((id) => COLOR.get(id)).filter(Boolean));
    const libres = PALETA.filter((c) => !usados.has(c) && ![...COLOR.values()].includes(c));
    return new Map(ids.map((id) => [id, COLOR.get(id) || libres.shift() || GRIS]));
  }

  // ───────── armazón ─────────
  const hayExport = !!calcExp('bruta');
  const oProd = FL.includes('produccion') ? calc('produccion') : null;
  const hayFront = !!oProd && d3.range(oProd.a0, oProd.a1 + 1).some((a) => oProd.ok(a));
  const extrVerbo = P.extraccion ? 'extracción' : 'producción';
  const PANELES = [
    { id: 'resumen', t: 'Resumen', s: 'qué es, total mundial, relevo del primero y quién pesó más', f: pResumen },
    { id: 'geo', t: 'Geografía', s: 'mapa año a año y ranking', f: pGeo },
    { id: 'fronteras', t: 'Fronteras de la mercancía', s: hayFront ? `de dónde salía y cómo se movió el centro de la ${extrVerbo}` : 'hacen falta tres territorios con cifra', f: pFronteras, off: !hayFront },
    { id: 'focos', t: 'Focos extractivistas', s: esBruto() ? 'dónde extrae mucho y exporta la mitad o más (Gudynas)' : 'solo para la extracción en bruto', f: pFocos },
    { id: 'export', t: 'Exportadores', s: hayExport ? 'la carrera de los primeros, sus puestos y sus cuotas' : 'la base no trae exportaciones de esta serie en la misma base física', f: pExport, off: !hayExport },
    { id: 'conc', t: 'Concentración', s: 'cuota de los primeros e índice HHI', f: pConc },
    { id: 'comercio', t: 'Comercio y consumo', s: hayComercio ? 'mundo, importadores, consumo aparente y saldos' : 'la base no trae comercio de esta serie', f: pComercio, off: !hayComercio },
    { id: 'proc', t: 'Procedencia', s: 'parte observada, estimada o cero, año a año', f: pProc },
    { id: 'datos', t: 'Datos', s: 'todas las cifras con su estado; CSV', f: pDatos },
  ];
  if (!PANELES.some((p) => p.id === V.panel && !p.off)) V.panel = 'resumen';
  raiz.className = 'pr-raiz es';
  document.body.style.setProperty('--c', CF);
  const NOMBRE = M ? M.nombre : P.nombre;
  const CATEG = M?.categoria || P.categoria || '';
  const icoGrande = M ? icoMat(M, 46) : iconoSVG(P, { px: 46 });
  raiz.innerHTML = `
    <nav class="pr-indice" aria-label="Partes del estudio">
      <div class="pr-prod"><a class="pr-volver" href="producto.html?fam=${fam}">← Todos los productos</a>
        <div class="pr-ident"><span class="pr-ico">${icoGrande}</span><div><p class="pr-fam">${FAM_CORTO[fam]}${CATEG && CATEG !== NOMBRE && CATEG !== FAM_NOMBRE[fam] ? ` · ${esc(CATEG.replace(/\s*\(.*\)$/, ''))}` : ''}</p>
        <h1${NOMBRE.length > 20 ? ' class="largo"' : ''}>${esc(NOMBRE)}</h1></div></div>
        <p class="pr-det" title="${esc(cap(P.detalle || ''))}"><b>${M ? (esExtr(P) ? 'Extracción' : 'Derivado') : P.extraccion ? 'Extracción' : 'Comercio'}:</b> ${esc(etapaCorta(P))} · ${esc(P.base_fisica || '')}${P.base_fisica ? ', ' : ''}${esc(UNI[P.unidad] || P.unidad)}</p></div>
      ${PANELES.map((p, i) => `<button type="button" data-v="${p.id}"${p.off ? ' disabled' : ''}><span class="num">0${i + 1}</span><span><b>${p.t}</b><small>${p.s}</small></span></button>`).join('')}
      <p class="pr-aviso"><b>Provisional.</b> Cifras de trabajo de bases sin publicar. El visor solo suma, divide y cuenta, y lo dice en el pie de cada panel.</p>
    </nav>
    <div class="pr-main"><nav class="pr-cadena" id="cadena" aria-label="Series del producto">${cadenaHTML()}</nav><p class="pr-aviso-com" id="aviso-com" hidden></p><main class="pr-panel" id="panel"></main></div>`;
  const panelEl = document.getElementById('panel');
  // La cadena: cada serie del mismo material (extracción → derivados) abre su estudio; la URL conserva el panel.
  document.getElementById('cadena').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-p]'); if (!b || b.classList.contains('activo')) return;
    const u = new URL(location.href);
    ['p', 'f', 'a', 'x', 'fn', 'fb'].forEach((k) => u.searchParams.delete(k));
    u.searchParams.set('p', b.dataset.p);
    location.href = `producto.html${u.search}`;
  });
  // Dos filas: arriba las series de extracción del mineral; abajo, lo que se deriva de ellas. Cada botón lleva la
  // producción mundial en miniatura (o, a trazos, «solo comercio»); el título da el detalle, la base física y la unidad.
  function cadenaHTML() {
    const uni = `${esc(cap(P.base_fisica || ''))}${P.base_fisica ? ' · ' : ''}${{ t: 'toneladas', PJ: 'petajulios', quilates: 'quilates' }[P.unidad] || esc(P.unidad)}`;
    const pill = (p, pref) => {
      const conP = MP[p.id] && p.flujos.includes('produccion');
      const tit = `${cap(p.detalle || p.nombre)} · ${cap(p.base_fisica || '')}, ${UNIDAD_LARGA[p.unidad] || p.unidad} · ${p.n_paises ? nT(p.n_paises) + ' con producción' : 'sin producción: solo comercio'} · ${p.flujos.map((f) => NOMBRE_FLUJO_MIN[f]).join(', ')}`;
      return `<button type="button" data-p="${esc(pref)}" class="cd-p${p.id === P.id ? ' activo' : ''}${conP ? '' : ' solo'}" title="${esc(tit)}" aria-pressed="${p.id === P.id}"><span>${esc(etapaCorta(p))}</span>${conP ? sparkSVG(p.id, { w: 30, h: 12, regla: false }) : ''}</button>`;
    };
    const fila = (g, cosas, cl = '') => `<div class="cd-r${cl}"><span class="cd-g">${g}</span><div class="cd-ps">${cosas}</div></div>`;
    let h = '';
    if (M) {
      const pref = (p) => (p.id === M.def ? M.mat : p.id);
      h = M.ext.length ? fila('Extracción', M.ext.map((p) => pill(p, pref(p))).join('')) : fila('Extracción', '<span class="cd-nada">la base no trae serie de extracción de este material</span>');
      if (M.der.length) h += fila('<span aria-hidden="true">↳ </span>Derivados', M.der.map((p) => pill(p, pref(p))).join(''), ' der');
    } else if (P.agregado_visor || P.id.startsWith('fam:')) {
      h = fila('Suma del visor', `<span class="cd-p activo static"><span>${esc(P.detalle || P.nombre)}</span></span>`);
    } else {
      h = fila(P.extraccion ? 'Extracción' : 'Derivado', `<span class="cd-p activo static"><span>${esc(etapaCorta(P))}</span></span><span class="cd-u">${uni}</span>`);
    }
    return h;
  }
  let ACT = {}; // panel activo: {dibujar, parar}
  let GEN = 0;  // generación del panel abierto (los paneles que leen más datos comprueban que siguen abiertos)
  function abrir(id) {
    ACT.parar?.();
    tip(null);
    GEN++;
    V.panel = id;
    ponerParam('v', id === 'resumen' ? null : id);
    raiz.querySelectorAll('.pr-indice button').forEach((b) => b.classList.toggle('activo', b.dataset.v === id));
    if (movil()) raiz.querySelector('.pr-indice button.activo')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    ACT = {};
    PANELES.find((p) => p.id === id).f(panelEl);
    ACT.dibujar?.();
    avisoComercio(id);
  }
  // El comercio de un mineral puede estar en otra serie de la base que su extracción (la capataz de minerales, 6-dic: el
  // del oro está en «metal», masa bruta, y la extracción en contenido de Au solo trae tres filas de mena). Si otra serie
  // del mismo material tiene cifras de ese flujo de muchos más territorios, se avisa y se enlaza; nunca se suman.
  const COB = new Map();
  function cobertura(Dp, f) {   // máximo de territorios con cifra positiva en un mismo año, y años con alguna
    const cnt = new Map();
    for (const s of Object.values(Dp?.flujos?.[f] || {})) s.v.forEach((v, i) => { if (v > 0) cnt.set(s.a0 + i, (cnt.get(s.a0 + i) || 0) + 1); });
    if (!cnt.size) return { max: 0 };
    let max = 0, amax = null;
    for (const [a, n] of cnt) if (n > max || (n === max && a > amax)) { max = n; amax = a; }
    return { max, amax, a0: Math.min(...cnt.keys()), a1: Math.max(...cnt.keys()) };
  }
  async function avisoComercio(id) {
    const el = document.getElementById('aviso-com');
    const f = id === 'export' ? 'exportaciones' : id === 'comercio' ? (V.flujo === 'importaciones' ? 'importaciones' : 'exportaciones') : V.flujo;
    const gen = GEN;
    el.hidden = true;
    if (!M || !['exportaciones', 'importaciones'].includes(f)) return;
    const aqui = cobertura(D, f);
    const otros = M.nodos.filter((p) => p.id !== P.id && p.flujos.includes(f));
    if (!otros.length) return;
    const res = await Promise.all(otros.map(async (p) => {
      const k = `${p.id}|${f}`;
      if (!COB.has(k)) COB.set(k, producto(p.id).then((Dp) => cobertura(Dp, f)).catch(() => ({ max: 0 })));
      return { p, c: await COB.get(k) };
    }));
    if (gen !== GEN) return;
    const umbral = Math.max(10, 3 * aqui.max);
    const pasa = res.filter((x) => x.c.max >= umbral).sort((a, b) => b.c.max - a.c.max);
    // la mejor de cada fila de la cadena (extracción y derivados), para no esconder la mena tras el refinado
    const elegidas = [pasa.find((x) => esExtr(x.p)), pasa.find((x) => !esExtr(x.p))].filter(Boolean);
    if (!elegidas.length) return;
    const nf = NOMBRE_FLUJO_MIN[f];
    const ir = (q) => `producto.html?p=${encodeURIComponent(q.id)}&v=${id === 'resumen' ? 'geo' : id}&f=${f}`;
    const una = ({ p: q, c }) => `en «<a href="${ir(q)}">${esc(etapaCorta(q))}</a>» (${esc(q.base_fisica || '')}), de ${nT(c.max)} (${c.amax}), entre ${c.a0} y ${c.a1}`;
    el.innerHTML = `<b>Las ${nf} de ${esc(M.nombre.toLowerCase())} están, sobre todo, en otra${elegidas.length > 1 ? 's series' : ' serie'} de la base.</b> `
      + `En esta (${esc(etapaCorta(P))}, ${esc(P.base_fisica || '')}) hay cifras de ${aqui.max ? `${nT(aqui.max)} como mucho en un año` : 'ningún territorio'}; `
      + `${elegidas.map(una).join('; ')}. Son series distintas de la base: no se suman y no dan consumo aparente.`;
    el.hidden = false;
  }
  raiz.querySelector('.pr-indice').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-v]'); if (!b || b.disabled) return;
    abrir(b.dataset.v);
  });
  // controles: botones segmentados y casillas de todos los paneles
  panelEl.addEventListener('click', (ev) => {
    const b = ev.target.closest('.seg button'); if (!b || b.disabled) return;
    const k = b.closest('.seg').dataset.k; let v = b.dataset.v;
    if (k === 'cada') v = +v;
    if (k === 'log' || k === 'fneta' || k === 'fbal') v = v === '1';
    if (V[k] === v) return;
    V[k] = v;
    if (k === 'flujo') { ponerParam('f', v === PRINC ? null : v); V.anio = null; V.anioC = null; }
    if (k === 'log') ponerParam('esc', v ? null : 'lin');
    if (k === 'expModo') ponerParam('x', v === EXP_DEF ? null : v);
    if (k === 'xv') ponerParam('xv', v === 'carrera' ? null : v);
    if (k === 'frv') ponerParam('fv', v === 'reparto' ? null : v);
    if (k === 'modo') ponerParam('m', v === 'burb' ? null : v);
    if (k === 'fneta') ponerParam('fn', v ? 1 : null);
    if (k === 'fbal') ponerParam('fb', v ? null : 0);
    abrir(V.panel);
  });
  panelEl.addEventListener('change', (ev) => {
    const c = ev.target.closest('input[data-k=marcar]'); if (!c) return;
    V.marcar = c.checked; ACT.dibujar?.();
  });
  let tRes;
  new ResizeObserver(() => { clearTimeout(tRes); tRes = setTimeout(() => ACT.dibujar?.(), 90); }).observe(panelEl);

  // ───────── piezas comunes de los paneles ─────────
  const optFlujos = (lista = FL) => lista.map((f) => [f, FLUJO_CORTO[f]]);
  function segCtl(etq, k, opciones, actual) {
    return `<div class="pr-ctl">${etq ? `<span>${etq}</span>` : ''}<div class="seg" role="group" aria-label="${etq || k}" data-k="${k}">${opciones.map(([v, t, dis]) =>
      `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(actual)}"${dis ? ' disabled' : ''}>${t}</button>`).join('')}</div></div>`;
  }
  const chkMarcar = () => `<label class="pr-chk"><input type="checkbox" data-k="marcar"${V.marcar ? ' checked' : ''}> señalar lo estimado</label>`;
  function cabPanel(n, ante, titulo, herr) {
    n = PANELES.findIndex((p) => p.id === V.panel) + 1 || n;
    return `<header class="pr-pcab"><div><p class="antetitulo">0${n} · ${ante}</p><h2>${titulo}</h2></div><div class="pr-herr">${herr}</div></header>`;
  }
  const notaMundo = (f) => {
    const nt = D.mundo?.[f]?.nota;
    if (!nt) return 'Total mundial: suma de los territorios con cifra, calculada por el visor.';
    if (/visor/.test(nt)) return 'Total mundial: suma de los territorios con cifra, calculada por el visor (la base no publica total mundial).';
    return `Total mundial: ${nt}.`;
  };
  const notaLog = () => (V.log ? 'Escala logarítmica (cada marca del eje multiplica por diez; botón «Lineal» para cambiarla): los ceros y negativos no se pueden dibujar, quedan en blanco y la gráfica dice cuántos hay. ' : '');
  const REGLA_CUOTA = 'Cuota = cifra del territorio ÷ total mundial del año, solo en años con cifra positiva de al menos tres territorios (y, si la suma de los territorios supera el total de la base, ÷ esa suma; en minerales, antes de comparar se resta lo que la base deja fuera por solaparse dos territorios).';
  const leyEst = (o, a0, a1) => (V.marcar && d3.range(a0, a1 + 1).some((a) => o.estMundo(a) === 'e') ? '<span><i class="est"></i>tramo con la mitad o más estimada por la base</span>' : '');
  function tipMundo(o, a, { titulo = 'Mundo' } = {}) {
    const v = o.mundo(a);
    if (v == null) return `<b>${a}</b><br><span class="gris">sin total este año</span>`;
    const fr = o.estFrac(a), r = o.rank(a)[0];
    return `<b>${a}</b> · ${titulo}: <span class="n">${cantidad(v, P.unidad)}</span><br><span class="gris">${o.etiq(a)} · ${nT(o.np(a))} con cifra positiva</span>`
      + (fr != null ? `<br>Parte estimada por la base: ${pct(fr, 0)}` : '')
      + (o.parc.has(a) ? '<br><span style="color:#e2bd45">La base marca este total como parcial</span>' : '')
      + (o.ok(a) && r ? `<br>Primer ${QUIEN[o.f]}: ${esc(nombreT(r.id))} (${pct(r.v / o.tot(a), 0)}, ${ESTADO[r.e]?.t || ''})` : '');
  }
  function tipTerr(o, id, a) {
    const s = o.terr[id]; const v = valor(s, a), e = estado(s, a);
    const r = o.rank(a), pos = r.findIndex((x) => x.id === id);
    let h = `<b>${esc(nombreT(id))}</b> <span class="gris">${a}</span><br>`;
    if (v != null) {
      h += `<span class="n">${cantidad(v, P.unidad)}</span>${v > 0 && o.ok(a) ? ` · ${pct(v / o.tot(a), 1)} del total mundial` : ''}${pos >= 0 ? ` · n.º ${pos + 1}` : ''}`
        + `<br><span class="gris">${estadoYAviso(s, a)}</span>`;
    } else h += '<span class="gris">sin cifra este año</span>';
    if (esHist(id)) h += '<br><span class="gris">Territorio histórico de la base: su cifra no se reparte entre los países de hoy.</span>';
    return h;
  }
  function fila_rk(o, x, i, a, max) {
    const est = 'ez'.includes(x.e) && V.marcar;
    return `<div class="rk" data-id="${esc(x.id)}"><span class="pos">${i + 1}</span><span class="nm">${esc(nombreT(x.id))}${esHist(x.id) ? '<span class="h">histórico</span>' : ''}</span>
      <span class="v">${cantidad(x.v, P.unidad)}${o.ok(a) ? ` <small>${cuota(x.v / o.tot(a))}</small>` : ''}</span>
      <span class="b"><i class="${est ? 'est' : ''}" style="width:${(100 * x.v / (max || 1)).toFixed(1)}%"></i></span></div>`;
  }
  function barraAnios(id, a0, a1, a, nota) {
    return `<div class="pr-anios" id="${id}"><button type="button" class="play" aria-label="Reproducir">▶</button><span class="an">${a}</span>
      <span class="lim">${a0}</span><input type="range" min="${a0}" max="${a1}" value="${a}" aria-label="Año"><span class="lim">${a1}</span>
      ${nota ? `<span class="nota-a">${nota}</span>` : ''}</div>`;
  }
  function animador(barra, a0, a1, alCambiar, ms = 120, etq = (a) => a) {
    const btn = barra.querySelector('.play'), rango = barra.querySelector('input'), an = barra.querySelector('.an');
    let t = null;
    const poner = (a) => { rango.value = a; an.textContent = etq(a); alCambiar(a, t ? ms : 0); };
    const parar = () => { clearTimeout(t); t = null; btn.textContent = '▶'; btn.setAttribute('aria-label', 'Reproducir'); };
    const paso = () => { const a = +rango.value; if (a >= a1) { parar(); return; } poner(a + 1); t = setTimeout(paso, ms); };
    btn.addEventListener('click', () => {
      if (t) { parar(); return; }
      if (+rango.value >= a1) poner(a0);
      btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Pausa'); t = setTimeout(paso, ms);
    });
    rango.addEventListener('input', () => { parar(); poner(+rango.value); });
    return { parar, poner };
  }
  const notaCobertura = (o) => `Hasta ${o.a1}: último año con cobertura suficiente${o.ultimo > o.a1 ? `; ${o.ultimo > o.a1 + 1 ? `${o.a1 + 1}–${o.ultimo} reúnen` : `${o.ultimo} reúne`} pocos territorios (en Datos)` : ''}.`;

  // ═════════ 01 · Resumen ═════════
  function pResumen(el) {
    const f = V.flujo, o = calc(f);
    if (!o) { el.innerHTML = `${cabPanel(1, 'Resumen', esc(P.nombre), segCtl('Flujo', 'flujo', optFlujos(), f))}<div class="pr-pcuerpo"><p class="nota">Sin cifras de este flujo.</p></div>`; return; }
    const a0 = o.a0, a1 = o.a1, v0 = o.mundo(a0), v1 = o.mundo(a1);
    let amx = a0, vmx = -Infinity;
    for (let a = a0; a <= a1; a++) { const v = o.mundo(a); if (v != null && v > vmx) { vmx = v; amx = a; } }
    const nFlujo = NOMBRE_FLUJO_MIN[f];
    const titulo = `${esc(P.nombre)}: <em>${MUNDIAL[f]} de</em> ${cantidad(v0, P.unidad)} <em>en</em> ${a0} <em>a</em> ${cantidad(v1, P.unidad)} <em>en</em> ${a1}`;
    const herr = segCtl('Flujo', 'flujo', optFlujos(), f) + segCtl('Ver', 'vista', [['total', 'Total'], ['apilado', 'Por territorio']], V.vista)
      + segCtl('Escala', 'log', [['1', 'Log.', V.vista === 'apilado'], ['0', 'Lineal']], V.log && V.vista !== 'apilado' ? '1' : '0') + chkMarcar();
    const hayParc = [...o.parc].some((a) => a >= a0 && a <= a1);
    el.innerHTML = cabPanel(1, 'Resumen', titulo, herr) + `
      <div class="pr-pcuerpo p-resumen">
        <section class="t-cifras cifras" id="cifras"></section>
        <section class="tarj t-mundo"><header><h3>${cap(MUNDIAL[f])}${V.vista === 'apilado' ? ' por territorio' : ''}</h3><div class="ley" id="ley-mundo"></div></header>
          <div class="g" id="g-mundo"></div></section>
        <section class="tarj t-relevo"><header><h3>El relevo del primer ${QUIEN[f]}</h3><span class="sub">quién encabezó cada año · rayado: años con cifra de menos de tres territorios</span></header>
          <div class="g" id="g-relevo"></div></section>
        <aside class="tarj t-ficha" id="ficha"></aside>
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${notaMundo(f)} ${REGLA_CUOTA} ${V.marcar ? 'Trazo claro punteado: años en que la parte estimada por la base pesa la mitad o más del total. ' : ''}${hayParc ? 'Columnas rayadas: años que la base marca como total parcial. ' : ''}${V.vista === 'apilado' ? 'Las áreas apiladas van siempre en escala lineal. ' : notaLog()}${notaCobertura(o)}</p>`;
    fichaResumen(o, { amx, vmx });
    ACT.dibujar = () => {
      const top = pesos(f).filter((t) => COLOR.has(t.id)).slice().sort((p, q) => q.acum - p.acum).slice(0, 6);
      let ley = '';
      if (V.vista === 'apilado') {
        const capas = top.map((t) => ({ nombre: nombreT(t.id), color: colorDe(t.id), val: (a) => valor(o.terr[t.id], a) }));
        capas.push({ nombre: 'Resto del mundo', color: '#d9d4c9', val: (a) => { const d = o.tot(a); if (!d) return 0; return Math.max(0, d - d3.sum(top, (t) => Math.max(0, valor(o.terr[t.id], a) || 0))); } });
        ley = capas.map((c) => `<span><i style="background:${c.color}"></i>${esc(corta(c.nombre, 22))}</span>`).join('');
        grafApiladas(document.getElementById('g-mundo'), {
          capas, a0, a1, unidad: P.unidad, parciales: o.parc,
          tipHtml: (a) => {
            const d = o.tot(a); if (!d) return `<b>${a}</b><br><span class="gris">sin cifra</span>`;
            return `<b>${a}</b> · total ${cantidad(d, P.unidad)}<br>` + capas.slice().reverse().map((c, i) => {
              const v = c.val(a); if (!v) return '';
              const t = i > 0 ? top[top.length - i] : null;
              const e = t ? estado(o.terr[t.id], a) : null;
              return `<span style="color:${c.color}">■</span> ${esc(c.nombre)}: <span class="n">${cantidad(v, P.unidad)}</span> <span class="gris">${pct(v / d, 0)}${e && e !== '.' ? ` · ${ESTADO[e].t}` : ''}</span>`;
            }).filter(Boolean).join('<br>');
          },
        });
      } else {
        ley = `<span><i class="lin" style="background:${CF}"></i>Mundo</span>${leyEst(o, a0, a1)}${hayParc ? '<span><i class="parc"></i>total parcial según la base</span>' : ''}`;
        grafLineas(document.getElementById('g-mundo'), {
          series: [{ nombre: 'Mundo', color: CF, val: (a) => ({ v: o.mundo(a), e: o.estMundo(a) }), area: true }],
          a0, a1, unidad: P.unidad, log: V.log, parciales: o.parc, tipHtml: (a) => tipMundo(o, a),
        });
      }
      document.getElementById('ley-mundo').innerHTML = ley;
      grafRelevo(document.getElementById('g-relevo'), o, relevo(f), a0, a1);
      rellenarPesaron(o);
    };
  }
  function fuenteTexto() {
    const E = I.entradas || {};
    if (P.base === 'minerales') return `Base histórica de minerales${E.min_long?.version ? `, versión ${E.min_long.version.replace(/^v/, '')}` : ''}`;
    if (P.base === 'fosiles') return `Base histórica de combustibles fósiles${E.fos_long?.version ? `, versión ${E.fos_long.version.replace(/^v/, '')}` : ''}`;
    const ent = !P.extraccion && P.detalle === 'comercio' ? E.agr_comercio : E.agr_cultivos;
    const fe = fechaEs(ent?.version?.match(/\d{4}-\d{2}-\d{2}/)?.[0]);
    return `Base histórica de la agricultura${fe ? `, publicación del ${fe}` : ''}`;
  }
  const enlaceP = (id) => { const p = I.prod.get(id); return p ? `<a href="producto.html?p=${encodeURIComponent(id)}">${esc(p.base === 'minerales' && !p.agregado_visor ? cap(p.detalle.replace(/ \((no )?procesado\)$/, '')) : p.nombre)}</a>` : esc(id); };
  function fichaResumen(o, { amx, vmx }) {
    const f = o.f, a1 = o.a1;
    let que;
    if (P.id.startsWith('fam:')) que = esc(I.fam.get(fam)?.que || P.detalle);
    else if (P.agregado_visor) {
      const ms = P.miembros || [];
      que = `Suma, hecha por el visor, de ${ms.length} series de la base en la misma base física: ${ms.slice(0, 6).map(enlaceP).join(', ')}${ms.length > 6 ? ` y ${ms.length - 6} más` : ''}.`;
    } else if (P.base === 'minerales') que = esc(cap(P.detalle));
    else if (P.base === 'fosiles') que = `${esc(P.nombre)}, ${esc(P.detalle)}`;
    else que = P.extraccion ? 'Cultivo primario: producción, comercio y consumo aparente' : 'Producto agrario comerciado (derivado o de origen animal)';
    const clasif = [P.mfa ? `<span class="cod">${esc(P.mfa)}</span> en las cuentas EW-MFA` : 'sin código EW-MFA (no es extracción primaria)'];
    if (P.base === 'agricultura' && !P.agregado_visor && !/^Derivados|^Totales/.test(P.categoria)) clasif.push(`grupo FAOSTAT: ${esc(P.categoria)}`);
    if (P.base === 'minerales' && !P.agregado_visor) clasif.push(`categoría: ${esc(P.categoria)}`);
    if (P.en_total) clasif.push(`entra en el total de ${FAM_NOMBRE[P.en_total].toLowerCase()}`);
    let rel = '';
    if (M) {
      const esE = esExtr(P);
      rel = `<dt>Etapa</dt><dd>${esE ? 'Extracción' : 'Derivado o procesado'}: ${M.nodos.length} ${M.nodos.length === 1 ? 'serie' : 'series'} de ${esc(M.nombre.toLowerCase())} en la base (${M.ext.length} de extracción, ${M.der.length} ${M.der.length === 1 ? 'derivada' : 'derivadas'}), en la cadena de arriba; no se suman entre sí.</dd>`;
    }
    const r1 = o.ok(a1) ? o.rank(a1)[0] : null;
    let aRef = o.a0; while (aRef < a1 && !o.ok(aRef)) aRef++;
    const vRef = o.mundo(aRef), v1 = o.mundo(a1), fac = vRef > 0 && v1 != null ? v1 / vRef : null;
    const cifras = [
      { t: `${cap(MUNDIAL[f])} en ${a1}`, v: cantidad(v1, P.unidad), s: `${nT(o.np(a1))} con cifra` },
      { t: 'Máximo de la serie', v: cantidad(vmx, P.unidad), s: `en ${amx}${amx === a1 ? ' (el último año)' : ''}` },
      { t: `Primer ${QUIEN[f]} en ${a1}`, v: r1 ? esc(nombreT(r1.id)) : '—', s: r1 ? `${pct(r1.v / o.tot(a1), 0)} · ${ESTADO[r1.e]?.t || ''}` : 'menos de tres territorios con cifra' },
      fac ? { t: `De ${aRef} a ${a1}`, v: `×${num(fac, fac < 10 ? 1 : 0)}`, s: `${cantidad(vRef, P.unidad)} → ${cantidad(v1, P.unidad)}` }
        : { t: 'Años con total', v: num(d3.range(o.a0, a1 + 1).filter((a) => o.mundo(a) != null).length), s: `${o.a0}–${a1}` },
    ];
    document.getElementById('cifras').innerHTML = cifras.map((c) => `<div><div class="t">${c.t}</div><div class="v${String(c.v).length > 13 ? ' largo' : ''}" title="${esc(String(c.v).replace(/<[^>]+>/g, ''))}">${c.v}</div><div class="s" title="${esc(c.s)}">${c.s}</div></div>`).join('');
    document.getElementById('ficha').innerHTML = `<header><h3>Qué es</h3></header>
      <dl class="ficha-dl">
        <dt>Qué mide</dt><dd>${que}</dd>
        <dt>Base física</dt><dd>${esc(cap(P.base_fisica || '—'))} · ${UNIDAD_LARGA[P.unidad] || esc(P.unidad)}</dd>
        <dt>Fuente</dt><dd>${fuenteTexto()}${P.agregado_visor ? ' (suma del visor)' : ''}</dd>
        <dt>Clasificación</dt><dd>${clasif.join(' · ')}</dd>
        <dt>Cobertura</dt><dd>${o.a0}–${a1}${o.ultimo > a1 ? ` (hasta ${o.ultimo} con pocos territorios)` : ''} · ${Object.keys(o.terr).length} territorios con alguna cifra</dd>
        ${rel}
      </dl>
      <div class="pesaron"><header><h3>Los que más pesaron</h3></header><p class="sub">Cuota máxima en el total mundial, su año y años como primer ${QUIEN[f]}; la línea es su cuota en el tiempo.</p>
        <div id="pesaron" style="flex:1;min-height:0;overflow:hidden"></div></div>`;
  }
  function rellenarPesaron(o) {
    const cont = document.getElementById('pesaron'); if (!cont) return;
    const pp = pesos(o.f).filter((t) => t.max > 0);
    if (!pp.length) { cont.innerHTML = '<p class="nota">Ningún año tiene cifra de al menos tres territorios: no se calculan cuotas.</p>'; return; }
    const n = movil() ? 10 : Math.max(3, Math.floor((cont.clientHeight - 20) / 20));
    const xs = pp.slice(0, n);
    const anios = d3.range(o.a0, o.a1 + 1);
    const mxC = d3.max(xs, (t) => t.max) || 1;
    const W = 74, H = 16;
    const spark = (id) => {
      const s = o.terr[id];
      const pts = anios.map((a) => [a, o.ok(a) && valor(s, a) > 0 ? valor(s, a) / o.tot(a) : null]);
      const x = d3.scaleLinear([o.a0, o.a1], [1, W - 1]), y = d3.scaleLinear([0, mxC], [H - 1, 1]);
      const d = d3.line().defined((p) => p[1] != null).x((p) => x(p[0])).y((p) => y(p[1]))(pts);
      return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><line x1="0" x2="${W}" y1="${H - .5}" y2="${H - .5}" stroke="#e3dfd6"/><path d="${d || ''}" fill="none" stroke="${colorDe(id)}" stroke-width="1.4"/></svg>`;
    };
    cont.innerHTML = `<table class="tabla-pes"><colgroup><col><col style="width:44px"><col style="width:40px"><col style="width:46px"><col style="width:${W + 8}px"></colgroup>
      <thead><tr><th>Territorio</th><th class="n">Máx.</th><th class="n">Año</th><th class="n" title="Años como primero">1.º</th><th>Cuota</th></tr></thead>
      <tbody>${xs.map((t) => `<tr data-id="${esc(t.id)}"><td><i class="pt" style="background:${colorDe(t.id)}"></i>${esc(nombreT(t.id))}</td><td class="n">${pct(t.max, 0)}</td><td class="n">${t.amax ?? '—'}</td><td class="n">${t.lider || '—'}</td><td>${spark(t.id)}</td></tr>`).join('')}</tbody></table>`;
    recortar(cont, 'tbody tr');
    cont.querySelectorAll('tbody tr').forEach((tr) => {
      const t = xs.find((x) => x.id === tr.dataset.id);
      tr.addEventListener('pointermove', (ev) => tip(`<b>${esc(nombreT(t.id))}</b><br>Cuota máxima: ${pct(t.max, 1)} en ${t.amax}<br>Años como primer ${QUIEN[o.f]}: ${t.lider}<br>Cuota del total acumulado ${o.a0}–${o.a1}: ${pct(t.cuotaAcum, 1)}<br><span class="gris">Pulsa para ver su ficha de país</span>`, ev));
      tr.addEventListener('pointerleave', () => tip(null));
      tr.addEventListener('click', () => { location.href = `pais.html?id=${encodeURIComponent(t.id)}`; });
    });
  }

  // ═════════ 02 · Geografía ═════════
  function pGeo(el) {
    const f = V.flujo, o = calc(f);
    if (!o) { el.innerHTML = cabPanel(2, 'Geografía', 'Sin cifras de este flujo', segCtl('Flujo', 'flujo', optFlujos(), f)); return; }
    let a = V.anio && V.anio >= o.a0 && V.anio <= o.a1 ? V.anio : o.a1;
    const herr = segCtl('Flujo', 'flujo', optFlujos(), f) + segCtl('Mapa', 'modo', [['coro', 'Coropletas'], ['burb', 'Burbujas']], V.modo)
      + segCtl('Color', 'escala', [['periodo', 'Todo el periodo'], ['anio', 'Este año']], V.escala) + chkMarcar();
    el.innerHTML = cabPanel(2, 'Geografía', `¿Dónde? <em>${cap(NOMBRE_FLUJO_MIN[f])} de ${esc(P.nombre.toLowerCase())} por territorio, año a año</em>`, herr) + `
      <div class="pr-pcuerpo p-geo">
        <section class="tarj t-mapa"><div class="g" id="g-mapa"></div><div class="mapa-anio" id="m-anio"></div><div class="mapa-ley" id="m-ley"></div></section>
        <aside class="tarj t-rank"><header><h3 id="rk-t"></h3></header><p class="rank-tot" id="rk-tot"></p><div class="rank-lista" id="rk"></div><div class="hist" id="hist"></div></aside>
        ${barraAnios('barra-geo', o.a0, o.a1, a, notaCobertura(o))}
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${notaMundo(f)} ${REGLA_CUOTA} Las entidades históricas (URSS, India británica…) no tienen dibujo en el mapa de hoy: se listan con su cifra, en coropletas se rayan los países de hoy que caían dentro y en burbujas se dibujan a trazos sobre un país de hoy solo para situarlas; su cifra nunca se reparte.</p>`;
    let M = null;
    const actualizar = (an) => { a = an; V.anio = an; ponerParam('a', an === o.a1 ? null : an); if (M) M.anio(an); rankGeo(o, an); };
    const anim = animador(document.getElementById('barra-geo'), o.a0, o.a1, actualizar);
    ACT.parar = anim.parar;
    ACT.dibujar = () => { M = mapa(document.getElementById('g-mapa'), o); M.anio(a); rankGeo(o, a); };
    document.getElementById('rk').addEventListener('click', (ev) => { const d = ev.target.closest('.rk'); if (d) location.href = `pais.html?id=${encodeURIComponent(d.dataset.id)}`; });
    document.getElementById('rk').addEventListener('pointermove', (ev) => { const d = ev.target.closest('.rk'); if (d) tip(tipTerr(o, d.dataset.id, a), ev); else tip(null); });
    document.getElementById('rk').addEventListener('pointerleave', () => tip(null));
  }
  function rankGeo(o, a) {
    const r = o.rank(a), cont = document.getElementById('rk');
    const n = movil() ? 12 : Math.max(4, Math.floor(cont.clientHeight / 26.5));
    document.getElementById('rk-t').textContent = `${cap(NOMBRE_FLUJO_MIN[o.f])} en ${a}`;
    const t = o.mundo(a);
    document.getElementById('rk-tot').innerHTML = `Mundo: <b>${cantidad(t, P.unidad)}</b> · ${o.etiq(a)} · ${o.np(a)} con cifra${o.parc.has(a) ? ' · <span style="color:#8f6205">total parcial</span>' : ''}`;
    cont.innerHTML = r.length ? r.slice(0, n + 2).map((x, i) => fila_rk(o, x, i, a, r[0].v)).join('') : '<p class="nota">Sin cifras este año.</p>';
    recortar(cont, '.rk');
    const hist = r.filter((x) => esHist(x.id));
    const h = document.getElementById('hist');
    h.innerHTML = hist.length ? `<b>Entidades históricas con cifra en ${a}</b> (sin dibujo propio): ${hist.slice(0, 5).map((x) => `<a href="pais.html?id=${encodeURIComponent(x.id)}">${esc(nombreT(x.id))}</a>${o.ok(a) ? ` ${cuota(x.v / o.tot(a))}` : ''}`).join(' · ')}${hist.length > 5 ? ` · y ${hist.length - 5} más` : ''}` : `Ninguna entidad histórica tiene cifra en ${a}.`;
  }
  function mapa(cont, o) {
    const { svg, W, H } = lienzo(cont);
    const proy = d3.geoEqualEarth().fitExtent([[8, 6], [W - 8, H - 38]], { type: 'Sphere' });
    const path = d3.geoPath(proy);
    const defs = svg.append('defs');
    defs.append('pattern').attr('id', 'p-est').attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
      .append('rect').attr('width', 2).attr('height', 5).attr('fill', '#fff').attr('opacity', 0.75);
    defs.append('pattern').attr('id', 'p-hist').attr('width', 4).attr('height', 4).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(-45)')
      .append('rect').attr('width', 1.3).attr('height', 4).attr('fill', '#14181d').attr('opacity', 0.55);
    svg.append('path').attr('d', path({ type: 'Sphere' })).attr('fill', '#f8f6f0').attr('stroke', '#d8d3c8');
    svg.append('path').attr('d', path(d3.geoGraticule10())).attr('fill', 'none').attr('stroke', '#ece8df').attr('stroke-width', 0.5);
    const feats = geo.fc.features;
    const gP = svg.append('g');
    const paises = gP.selectAll('path').data(feats).join('path').attr('class', 'pais').attr('d', path);
    const capaEst = svg.append('g').attr('pointer-events', 'none').selectAll('path').data(feats).join('path').attr('d', path).attr('fill', 'url(#p-est)');
    const capaHist = svg.append('g').attr('pointer-events', 'none').selectAll('path').data(feats).join('path').attr('d', path).attr('fill', 'url(#p-hist)')
      .attr('stroke', '#14181d').attr('stroke-width', 0.4).attr('stroke-opacity', 0.5);
    svg.append('path').attr('d', path(geo.borde)).attr('fill', 'none').attr('stroke', '#fff').attr('stroke-width', 0.4).attr('pointer-events', 'none');
    const gB = svg.append('g');
    // máximo del periodo (o del año) para que el color sea comparable
    let mxP = 0;
    for (const s of Object.values(o.terr)) for (let i = 0; i < s.v.length; i++) { const a = s.a0 + i; if (a >= o.a0 && a <= o.a1 && s.v[i] > mxP) mxP = s.v[i]; }
    const pos = new Map();
    const posDe = (id) => {
      if (pos.has(id)) return pos.get(id);
      const t = I.terr.get(id); const iso = t?.tipo === 'pais' || !t ? id : t.ancla;
      const fe = geo.porIso.get(iso); const ll = fe ? centroidePrincipal(fe) : PUNTOS_EXTRA[iso];
      const p = ll ? proy(ll) : null; pos.set(id, p); return p;
    };
    let aAct = null, miembro = new Map();
    paises.on('pointermove', (ev, d) => {
      if (aAct == null) return;
      const id = d.iso3;
      if (id && o.terr[id] && valor(o.terr[id], aAct) != null) tip(tipTerr(o, id, aAct), ev);
      else if (id && miembro.has(id)) { const h = miembro.get(id); tip(`<b>${esc(d.properties?.name ? nombreT(id) : id)}</b> <span class="gris">${aAct}</span><br>Sin cifra propia: en ${aAct} caía dentro de <b>${esc(nombreT(h))}</b>, que tiene ${cantidad(valor(o.terr[h], aAct), P.unidad)}${o.ok(aAct) ? ` (${pct(valor(o.terr[h], aAct) / o.tot(aAct), 1)} del total)` : ''}.<br><span class="gris">La base no reparte esa cifra entre los países de hoy.</span>`, ev); }
      else tip(`<b>${esc(id ? nombreT(id) : d.properties?.name || '')}</b> <span class="gris">${aAct}</span><br><span class="gris">sin cifra este año</span>`, ev);
    }).on('pointerleave', () => tip(null))
      .on('click', (ev, d) => { const id = d.iso3; if (id && (o.terr[id] || miembro.has(id))) location.href = `pais.html?id=${encodeURIComponent(o.terr[id] ? id : miembro.get(id))}`; });
    const ley = document.getElementById('m-ley');
    function anio(a) {
      aAct = a;
      document.getElementById('m-anio').textContent = a;
      const fl = o.terr;
      const hist = Object.keys(fl).filter((id) => esHist(id) && valor(fl[id], a) > 0);
      miembro = new Map();
      hist.forEach((h) => (I.terr.get(h)?.miembros || []).forEach((m) => { if (!(valor(fl[m], a) > 0) && !miembro.has(m)) miembro.set(m, h); }));
      let mx = mxP;
      if (V.escala === 'anio') { mx = 0; for (const s of Object.values(fl)) { const v = valor(s, a); if (v > mx) mx = v; } }
      mx = mx || 1;
      const color = d3.scaleSequentialSqrt([0, mx], d3.interpolateRgb('#efe9dc', d3.color(CF).darker(1.1).formatHex())).clamp(true);
      const burb = V.modo === 'burb';
      paises.attr('fill', (d) => {
        const v = valor(fl[d.iso3], a);
        if (burb) return v != null || miembro.has(d.iso3) ? '#e9e4d8' : '#f0ede6';
        if (v == null) return miembro.has(d.iso3) ? '#e9e4d8' : '#e3dfd6';
        return v > 0 ? color(v) : '#f6f3ec';
      }).classed('con', (d) => valor(fl[d.iso3], a) != null || miembro.has(d.iso3));
      capaEst.attr('display', (d) => (!burb && V.marcar && valor(fl[d.iso3], a) > 0 && 'ez'.includes(estado(fl[d.iso3], a)) ? null : 'none'));
      capaHist.attr('display', (d) => (miembro.has(d.iso3) ? null : 'none'));
      // burbujas
      const R = d3.scaleSqrt([0, mx], [0, Math.max(14, Math.min(W, H) * 0.075)]).clamp(true);
      const datos = [];
      if (burb) {
        const ocup = new Map();
        o.rank(a).forEach((x) => {
          const p = posDe(x.id); if (!p) return;
          const hst = esHist(x.id);
          let px = p[0];
          if (hst) { const k = ocup.get(p.join()) || 0; ocup.set(p.join(), k + 1); px += k * R(x.v) * 1.1; }
          datos.push({ ...x, x: px, y: p[1], r: Math.max(1.5, R(x.v)), hst });
        });
      }
      gB.selectAll('circle').data(datos, (d) => d.id).join('circle')
        .attr('cx', (d) => d.x).attr('cy', (d) => d.y).attr('r', (d) => d.r)
        .attr('fill', CF).attr('fill-opacity', (d) => (V.marcar && 'ez'.includes(d.e) ? 0.28 : 0.72))
        .attr('stroke', (d) => (d.hst ? '#14181d' : V.marcar && 'ez'.includes(d.e) ? CF : '#fff'))
        .attr('stroke-width', (d) => (d.hst ? 1.3 : 1)).attr('stroke-dasharray', (d) => (d.hst ? '3,2' : V.marcar && 'ez'.includes(d.e) ? '2,2' : null))
        .style('cursor', 'pointer')
        .on('pointermove', (ev, d) => tip(tipTerr(o, d.id, aAct) + (d.hst ? `<br><span class="gris">Dibujada sobre ${esc(nombreT(I.terr.get(d.id)?.ancla))} solo para situarla.</span>` : ''), ev))
        .on('pointerleave', () => tip(null))
        .on('click', (ev, d) => { location.href = `pais.html?id=${encodeURIComponent(d.id)}`; });
      // leyenda
      const mk = (fill, t) => `<span class="mk"><i style="background:${fill}"></i>${t}</span>`;
      const marcas = (V.marcar ? (burb ? `<span class="mk"><svg width="14" height="14"><circle cx="7" cy="7" r="5.5" fill="${CF}" fill-opacity=".28" stroke="${CF}" stroke-dasharray="2,2"/></svg>estimado por la base</span>`
        : mk(`repeating-linear-gradient(45deg, ${CF} 0 2px, #fff 2px 4px)`, 'estimado por la base')) : '')
        + (hist.length ? (burb ? `<span class="mk"><svg width="14" height="14"><circle cx="7" cy="7" r="5.5" fill="${CF}" fill-opacity=".7" stroke="#14181d" stroke-dasharray="3,2"/></svg>entidad histórica (situada)</span>` : '') + mk('repeating-linear-gradient(-45deg, #8a8f95 0 1.3px, #e9e4d8 1.3px 4px)', 'dentro de una entidad histórica con cifra') : '')
        + mk('#e3dfd6', 'sin cifra');
      if (burb) {
        const vs = [mx, mx / 4].map((v) => ({ v, r: R(v) }));
        const hh = Math.ceil(vs[0].r * 2 + 12);   // 10 px de margen arriba para el rótulo del círculo mayor
        ley.innerHTML = `<svg width="${Math.ceil(vs[0].r * 2 + 130)}" height="${hh}">${vs.map((c) => `<circle cx="${vs[0].r + 2}" cy="${hh - 2 - c.r}" r="${c.r}" fill="none" stroke="#5f6873"/><line x1="${vs[0].r + 2}" x2="${vs[0].r * 2 + 10}" y1="${hh - 2 - 2 * c.r}" y2="${hh - 2 - 2 * c.r}" stroke="#a3abb4"/><text x="${vs[0].r * 2 + 13}" y="${hh + 1.5 - 2 * c.r}">${cantidad(c.v, P.unidad)}</text>`).join('')}</svg>${marcas}`;
      } else {
        const st = d3.range(0, 1.0001, 0.1).map((t) => `<stop offset="${t}" stop-color="${color(t * t * mx)}"/>`).join('');
        ley.innerHTML = `<svg width="190" height="26"><defs><linearGradient id="gr-m">${st}</linearGradient></defs><rect x="0" y="2" width="180" height="9" fill="url(#gr-m)"/><text x="0" y="23">0</text><text x="180" y="23" text-anchor="end">${cantidad(mx, P.unidad)}</text></svg><span class="mk">color en raíz cuadrada · ${V.escala === 'anio' ? 'máximo de este año' : `máximo de ${o.a0}–${o.a1}`}</span>${marcas}`;
      }
    }
    return { anio };
  }

  // ───────── geometría común de los paneles de fronteras y focos ─────────
  // islas pequeñas sin dibujo en el mapa de 110 m ni en comun.js (solo para situarlas; como en el análisis de focos)
  const ISLAS = { CXR: [105.63, -10.49], MNP: [145.75, 15.18], BLM: [-62.83, 17.9], MAF: [-63.06, 18.07], SJM: [15.6, 78.2], TKL: [-171.85, -9.2] };
  const LL = new Map();
  function lonlat(id) {   // centro del territorio principal; entidades históricas, en su país ancla de hoy
    if (LL.has(id)) return LL.get(id);
    const t = I.terr.get(id);
    let p = null;
    for (const c of [id, t?.ancla].filter(Boolean)) {
      const f = geo.porIso.get(c);
      if (f) { p = centroidePrincipal(f); break; }
      if (PUNTOS_EXTRA[c] || ISLAS[c]) { p = PUNTOS_EXTRA[c] || ISLAS[c]; break; }
    }
    LL.set(id, p);
    return p;
  }
  const OCEANO = '#f3f1ec', RETICULA = '#e6e1d7', TIERRA = '#e0d9cb', BORDE = '#f8f6f1', C_ACENTO = '#ee7a40', C_TINTA = '#14181d';
  const halo = (s) => s.attr('paint-order', 'stroke').attr('stroke', '#fff').attr('stroke-width', 3.2).attr('stroke-linejoin', 'round');
  const km = (p, q) => d3.geoDistance([p.lon, p.lat], [q.lon, q.lat]) * 6371;
  const fmtLat = (v) => `${num(Math.abs(v), 0)}° ${v >= 0 ? 'N' : 'S'}`;
  const fmtLon = (v) => `${num(Math.abs(v), 0)}° ${v >= 0 ? 'E' : 'O'}`;
  const rampa = () => d3.interpolateLab(d3.interpolateLab('#ffffff', CF)(0.32), d3.color(CF).darker(1.1).formatHex());
  const claveIco = M ? claveIcono({ id: `min:${M.mat}`, material: M.mat, familia: M.familia, base: 'minerales' }) : claveIcono(P);
  const icoP = (px) => fichaSVG(claveIco, CF, px);
  function colocar(g, items, W, H, { fs = 12, peso = 500, ocupadas = [] } = {}) {   // rótulos sin solapes (o no se ponen)
    const puestas = [...ocupadas];
    for (const it of items) {
      const t = g.append('text').attr('font-size', fs).attr('font-weight', peso).attr('fill', C_TINTA).attr('class', 's').text(it.texto).call(halo);
      const tw = t.node().getComputedTextLength(), th = fs, r = it.r || 0;
      const ops = [[it.x + r + 4, it.y + th * 0.35, 'start'], [it.x - r - 4, it.y + th * 0.35, 'end'], [it.x, it.y - r - 5, 'middle'], [it.x, it.y + r + th + 1, 'middle']];
      let ok = false;
      for (const [x, y, an] of ops) {
        const x0 = an === 'start' ? x : an === 'end' ? x - tw : x - tw / 2;
        const c = [x0 - 2, y - th + 1, x0 + tw + 2, y + 3];
        if (c[0] < 1 || c[2] > W - 1 || c[1] < 1 || c[3] > H - 1) continue;
        if (puestas.some((b) => !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]))) continue;
        t.attr('x', x).attr('y', y).attr('text-anchor', an); puestas.push(c); ok = true; break;
      }
      if (!ok) t.remove();
    }
    return puestas;
  }
  function defsMapa(svg) {
    const defs = svg.append('defs');
    defs.append('pattern').attr('id', 'pm-raya').attr('patternUnits', 'userSpaceOnUse').attr('width', 5).attr('height', 5)
      .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 5).attr('fill', '#fff').attr('fill-opacity', 0.75);
    const f = defs.append('filter').attr('id', 'pm-sombra').attr('x', '-5%').attr('y', '-5%').attr('width', '110%').attr('height', '110%');
    f.append('feDropShadow').attr('dx', 0).attr('dy', 0.7).attr('stdDeviation', 0.9).attr('flood-color', '#4a3f2c').attr('flood-opacity', 0.22);
    const gr = defs.append('linearGradient').attr('id', 'pm-fundido').attr('x1', 0).attr('x2', 0).attr('y1', 0).attr('y2', 1);
    [[0, 0.95], [0.07, 0], [0.9, 0], [1, 0.95]].forEach(([o, a]) => gr.append('stop').attr('offset', o).attr('stop-color', '#fff').attr('stop-opacity', a));
  }
  let dlg = null;
  function ventana(titulo, html) {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'pr-ventana';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('.cerrar')) dlg.close(); });
    }
    dlg.innerHTML = `<header><h2>${titulo}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></header><div class="cuerpo">${html}</div>`;
    dlg.showModal();
  }
  const btnInfo = (k) => `<button type="button" class="ayuda-btn pr-info" data-info="${k}" aria-label="¿Qué es?" title="¿Qué es?">?</button>`;
  panelEl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-info]'); if (b && AYUDA[b.dataset.info]) ventana(...AYUDA[b.dataset.info]); });
  // Textos de ayuda: las citas vienen, tal cual, de los módulos de análisis «Fronteras de la mercancía» y «Focos y países
  // extractivistas» (js/analisis/fronteras.js y extractivismo.js), con sus comprobaciones.
  const AYUDA = {
    frontera: ['Fronteras de la mercancía', `<p>Jason W. Moore llama frontera de las mercancías al movimiento por el que el capitalismo busca nuevas fuentes:</p>
      <blockquote>«Su tesis central plantea la frontera de mercancías como un modelo histórico-geográfico de sobreapropiación secuencial, mediante el cual el capitalismo se adueña –y después agota rápidamente– fuentes regionales, de tal forma que termina forzando una expansión geográfica renovada.»</blockquote>
      <p class="ref">Moore (2013), «El auge de la ecología-mundo capitalista (I)», Laberinto 38.</p>
      <p>Edward Barbier la define por la abundancia relativa: «The term frontier, as employed here, refers to an area or source of unusually abundant natural resources and land relative to labor and capital», y separa las fronteras horizontales (tierra cultivable y biomasa) de las verticales (combustibles fósiles, menas y minerales).</p>
      <p class="ref">Barbier (2011), Scarcity and Frontiers, Cambridge University Press.</p>
      <p>Y no todas las fronteras se desplazan: para la minería mexicana, «Instead of extending a commodity frontier into untapped regions, capitalist forms of mining in Mexico (and most of Latin America) avoided the pinch of increasing metal scarcity through intensification».</p>
      <p class="ref">Studnicki-Gizbert, en McNeill y Vrtis (eds.) (2017), Mining North America, University of California Press.</p>
      <p><b>Qué hace el visor.</b> Cuota de cada territorio en la ${extrVerbo} mundial del mismo producto y año; el centro de gravedad es la media de las posiciones de los territorios (el centro de su territorio principal; las entidades históricas, en su país de hoy), pesada por lo que ${P.extraccion ? 'extrae' : 'produce'} cada uno, promediada sobre la esfera. Mide el desplazamiento entre países, no dentro de ellos; no ve la intensificación ni la frontera que avanza dentro de un mismo país, y salta cuando un país entra en la base.</p>`],
    focos: ['Focos extractivistas', `<p>Eduardo Gudynas define el extractivismo como</p>
      <blockquote>«un tipo de extracción de recursos naturales, en gran volumen o alta intensidad, y que están orientados esencialmente a ser exportados como materias primas sin procesar, o con un procesamiento mínimo»</blockquote>
      <p class="ref">Gudynas (2015, p. 13).</p>
      <p>Y da la regla de aplicación: los extractivismos «siempre deben cumplir simultáneamente tres condiciones: un alto volumen y/o intensidad en la extracción, ser recursos sin procesar o con escaso procesamiento, y donde se exportan el 50% o más de esos recursos» (Gudynas 2015, p. 17).</p>
      <p>La unidad es una actividad, no un país; aquí, el par país × producto en una década: un foco no es una mina ni una plantación, sino el producto de un país que cumple las tres condiciones.</p>
      <p><b>Cómo se mide aquí.</b> Volumen: cuota en la extracción mundial del mismo producto, ≥ 1 %; en cultivos, además, exportación media ≥ 1 Mt al año («agricultura a granel»). Destino: exportado ÷ extraído ≥ 50 %, en la misma unidad, sumando los años con las dos cifras. Escaso procesamiento: solo series en bruto. Solo el 50 % es de Gudynas: «Se considera que la orientación exportadora prevalece cuando al menos el 50% del recurso extraído es destinado al comercio exterior» (Gudynas 2015, p. 13). La cuota del 1 % y el millón de toneladas son umbrales del documento de trabajo «Sin transición material».</p>
      <p><b>Fósiles.</b> En carbón, petróleo y gas, siempre neta (exportaciones − importaciones): la exportación de la base lleva derivados y la reexportación de los centros de refino y de puerto (nota de la base de fósiles).</p>
      <p><b>Balance de masas.</b> En cobre, plomo, zinc, estaño, níquel y cobalto la base mide la extracción en contenido de metal y casi todo el comercio de concentrados en masa bruta. Con el balance (como el documento de trabajo), lo que sale del país es la producción de mina menos el consumo aparente de metal refinado que calcula la base, todo en contenido de metal: cuenta lo exportado como concentrado y como refinado, y trata el refinado como procesamiento mínimo. Sin él, solo cuenta el contenido exportado en concentrados, que la base trae hasta 1999-2002.</p>
      <p><b>Lo que no mide.</b> La materia removida y la intensidad, la renta, los impactos y los conflictos, el lugar exacto, el destino y los dueños. Una casilla en blanco no es una casilla sin extracción: falta la exportación. Para cambiar los umbrales y ver todos los productos juntos: Análisis › Focos y países extractivistas.</p>
      <p class="ref">Gudynas, Eduardo (2015). Extractivismos: ecología, economía y política de un modo de entender el desarrollo y la Naturaleza. Cochabamba: CEDIB y CLAES.</p>
      <p class="ref">Documento de trabajo «Sin transición material» (equipo de Juan Infante-Amate, en preparación, 2026): umbrales de volumen, agricultura a granel, balance de masas y episodios.</p>`],
  };

  // ═════════ 03 · Fronteras de la mercancía ═════════
  // De dónde salió el recurso (cuota de cada territorio, 100 % apilado), cómo se movió el centro de gravedad de la
  // extracción y el mapa en varias épocas. Viene del análisis «Fronteras de la mercancía» (js/analisis/fronteras.js).
  let FR = null;
  function frontera(o) {   // centro de gravedad: media de vectores unitarios pesada por la extracción (≥ 3 territorios)
    if (FR) return FR;
    const out = [], R = Math.PI / 180;
    const ent = Object.entries(o.terr).map(([id, s]) => [s, lonlat(id)]).filter(([, p]) => p);
    for (let a = o.a0; a <= o.a1; a++) {
      if (o.parc.has(a)) continue;
      let x = 0, y = 0, z = 0, w = 0, n = 0;
      for (const [s, p] of ent) {
        const v = valor(s, a); if (!(v > 0)) continue;
        const lo = p[0] * R, la = p[1] * R;
        x += v * Math.cos(la) * Math.cos(lo); y += v * Math.cos(la) * Math.sin(lo); z += v * Math.sin(la); w += v; n++;
      }
      if (w > 0 && n >= 3) out.push({ a, lon: Math.atan2(y, x) / R, lat: Math.atan2(z, Math.hypot(x, y)) / R, n });
    }
    return (FR = out);
  }
  function pFronteras(el) {
    const o = oProd, a0 = o.a0, a1 = o.a1;
    let a = V.anioF && V.anioF >= a0 && V.anioF <= a1 ? V.anioF : a1;
    const fr = frontera(o), vista = V.frv;
    const nom = NOMBRE.toLowerCase(), extr = extrVerbo;
    // territorios con color: los que más pesaron (cuota acumulada + media cuota máxima), apilados por el año de su cuota máxima
    const pp = pesos('produccion').filter((t) => t.max > 0).sort((p, q) => (q.cuotaAcum + 0.5 * q.max) - (p.cuotaAcum + 0.5 * p.max));
    const cols = coloresLocales(pp.slice(0, 9).map((t) => t.id));
    const top = pp.slice(0, 9).filter((t) => cols.get(t.id) !== GRIS).slice(0, 7).sort((p, q) => (p.amax ?? 9999) - (q.amax ?? 9999));
    const colF = (id) => cols.get(id) || GRIS;
    let titulo;
    if (vista === 'centro') {
      titulo = fr.length >= 2 ? `<em>El centro de la ${extr} de ${esc(nom)} se desplazó</em> ${num(km(fr[0], fr[fr.length - 1]), 0)} km <em>de ${fr[0].a} a ${fr[fr.length - 1].a}</em>` : `${esc(NOMBRE)}: <em>sin recorrido</em>`;
    } else if (vista === 'epocas') titulo = `¿Dónde estaba la frontera? <em>${cap(extr)} de ${esc(nom)} por épocas, ${a0}–${a1}</em>`;
    else titulo = `¿De dónde salía ${esc(nom)}? <em>Cuota de cada territorio en la ${extr} mundial, ${a0}–${a1}</em>`;
    const herr = segCtl('Ver', 'frv', [['reparto', 'Quién extraía'], ['centro', 'El centro se mueve'], ['epocas', 'Épocas']], vista) + chkMarcar() + btnInfo('frontera');
    el.innerHTML = cabPanel(3, 'Fronteras de la mercancía', titulo, herr) + `
      <div class="pr-pcuerpo p-front v-${vista}">
        ${vista !== 'epocas' ? '<section class="cifras f-kpis" id="f-kpis"></section>' : ''}
        <section class="tarj t-fg"><header><h3 id="f-h"></h3><div class="ley" id="f-ley"></div></header><div class="g" id="g-f"></div></section>
        ${vista !== 'epocas' ? barraAnios('barra-f', a0, a1, a, notaCobertura(o)) : ''}
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> Cuota = ${extr} del territorio ÷ total mundial del año, solo con cifra positiva de al menos tres territorios; «sin desglose» es lo que el total de la base supera a la suma de los territorios. Centro de gravedad: media de las posiciones de los territorios (el centro de su territorio principal; las entidades históricas, en su país de hoy) pesada por lo que ${P.extraccion ? 'extrae' : 'produce'} cada uno, sobre la esfera, sin los años que la base marca como total parcial. Es un promedio, no un lugar: puede caer en el mar, y salta cuando un territorio entra en la base. ${notaCobertura(o)}</p>`;
    const kpis = (an) => {
      const k = document.getElementById('f-kpis'); if (!k) return;
      const r = o.rank(an), d = o.tot(an), ok = o.ok(an), fe = o.estFrac(an);
      const cs = [
        { t: `Total mundial ${an}${o.parc.has(an) ? ' (parcial)' : ''}`, v: cantidad(o.mundo(an), P.unidad), s: o.etiq(an) },
        { t: 'Primero', v: r[0] ? esc(nombreT(r[0].id)) : '—', s: r[0] && ok ? `${pct(r[0].v / d, 0)} del total` : 'sin cuota (menos de tres)' },
        { t: 'Los tres primeros', v: ok ? pct(Math.min(1, d3.sum(r.slice(0, 3), (x) => x.v) / d), 0) : '—', s: 'del total mundial' },
        { t: 'Territorios con cifra', v: num(o.np(an)), s: `cifra positiva en ${an}` },
        { t: 'Estimado por la base', v: fe == null ? '—' : pct(fe, 0), s: 'parte del volumen del año' },
      ];
      k.innerHTML = cs.map((c) => `<div><div class="t">${c.t}</div><div class="v${String(c.v).length > 13 ? ' largo' : ''}" title="${esc(String(c.v).replace(/<[^>]+>/g, ''))}">${c.v}</div><div class="s">${c.s}</div></div>`).join('');
    };
    let marcar = () => {};
    const anim = vista !== 'epocas' ? animador(document.getElementById('barra-f'), a0, a1, (an) => { a = an; V.anioF = an; kpis(an); marcar(an); }) : null;
    if (anim) ACT.parar = anim.parar;
    const fijar = (an) => { anim?.parar(); anim?.poner(clamp(an, a0, a1)); };

    // ── quién extraía: 100 % apilado ──
    function reparto() {
      const cont = document.getElementById('g-f');
      document.getElementById('f-h').textContent = `Cuota en la ${extr} mundial`;
      const filas = d3.range(a0, a1 + 1).map((an) => {
        const ok = o.ok(an), den = ok ? o.tot(an) : 0, r = { a: an, ok };
        let st = 0;
        for (const t of top) { const v = Math.max(0, valor(o.terr[t.id], an) || 0); r[t.id] = den ? v / den : 0; st += v; }
        r._resto = den ? Math.max(0, o.suma_(an) - st) / den : 0;
        r._sin = den && o.deBase(an) ? Math.max(0, o.mundo(an) - o.suma_(an)) / den : 0;
        r._est = den ? o.estFrac(an) : null;
        return r;
      });
      const conSin = filas.some((r) => r._sin > 0.001);
      const keys = [...top.map((t) => t.id), '_resto', ...(conSin ? ['_sin'] : [])];
      const colK = (k) => (k === '_resto' ? '#c9c3b7' : k === '_sin' ? '#e9e5dc' : colF(k));
      const nomK = (k) => (k === '_resto' ? 'resto de territorios' : k === '_sin' ? 'sin desglose por territorio' : nombreT(k));
      const huecos = filas.filter((r) => !r.ok).length;
      document.getElementById('f-ley').innerHTML = keys.map((k) => `<span><i style="background:${colK(k)}"></i>${esc(corta(nomK(k), 22))}</span>`).join('')
        + (huecos ? `<span class="gris">en blanco: ${huecos} ${huecos === 1 ? 'año' : 'años'} con menos de tres territorios</span>` : '');
      const { svg, W, H } = lienzo(cont);
      const mv = W < 520, m = { t: 16, r: 12, b: 22, l: 42 }, gap = 12, hE = V.marcar ? clamp(H * 0.1, 24, 38) : 0;
      const hP = H - m.t - m.b - (V.marcar ? gap + hE : 0);
      const x = d3.scaleLinear([a0, a1], [m.l, W - m.r]);
      const y = d3.scaleLinear([0, 1], [m.t + hP, m.t]);
      const yE = d3.scaleLinear([0, 1], [m.t + hP + gap + hE, m.t + hP + gap]);
      const series = d3.stack().keys(keys)(filas);
      const area = d3.area().defined((p) => p.data.ok).x((p) => x(p.data.a)).y0((p) => y(p[0])).y1((p) => y(p[1]));
      const ge = svg.append('g').attr('class', 'eje');
      [0, 0.25, 0.5, 0.75, 1].forEach((t) => {
        ge.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', Math.round(y(t)) + 0.5).attr('y2', Math.round(y(t)) + 0.5).attr('stroke', '#ece8df');
        ge.append('text').attr('x', m.l - 6).attr('y', y(t) + 3.5).attr('text-anchor', 'end').text(`${num(t * 100)} %`);
      });
      svg.append('g').selectAll('path').data(series).join('path').attr('d', area).attr('fill', (s) => colK(s.key))
        .attr('fill-opacity', (s) => (s.key.startsWith('_') ? 1 : 0.9)).attr('stroke', '#fff').attr('stroke-width', 1).attr('stroke-linejoin', 'round');
      if (V.marcar) {
        svg.append('rect').attr('x', m.l).attr('y', yE(1)).attr('width', W - m.r - m.l).attr('height', hE).attr('fill', '#f3f1ec');
        svg.append('path').datum(filas).attr('d', d3.area().defined((r) => r._est != null).x((r) => x(r.a)).y0(yE(0)).y1((r) => yE(r._est))).attr('fill', '#9aa3ad').attr('fill-opacity', 0.55);
        svg.append('path').datum(filas).attr('d', d3.line().defined((r) => r._est != null).x((r) => x(r.a)).y((r) => yE(r._est))).attr('fill', 'none').attr('stroke', '#5f6873').attr('stroke-width', 1.2);
        svg.append('text').attr('class', 's').attr('x', m.l + 4).attr('y', yE(1) + 11).attr('font-size', 10.5).attr('fill', '#5f6873').text('parte del total estimada por la base (franja de 0 a 100 %)');
      }
      ejeX(svg, x, H - m.b, a0, a1);
      // rótulos dentro de cada banda, donde es más ancha y sin pisarse
      const gEt = svg.append('g').attr('pointer-events', 'none'), puestas = [], margen = Math.max(2, Math.round(filas.length * 0.04));
      for (const s of series) {
        if (s.key === '_sin') continue;
        const cands = s.map((p, i) => ({ g: p.data.ok ? y(p[0]) - y(p[1]) : 0, p, i })).filter((c) => c.i >= margen && c.i < s.length - margen && c.g >= 15).sort((p, q) => q.g - p.g);
        if (!cands.length) continue;
        const col = colK(s.key);
        const t = gEt.append('text').attr('class', 's').attr('font-size', mv ? 11 : 12.5).attr('font-weight', 500).attr('fill', tintaSobre(col)).attr('text-anchor', 'middle')
          .text(s.key === '_resto' ? 'resto' : corta(nombreT(s.key), 24));
        const tw = t.node().getComputedTextLength();
        // el rótulo solo donde la banda existe y es gruesa a lo largo de todo su ancho
        const medio = Math.ceil((tw / 2 + 3) / Math.max(0.5, (W - m.l - m.r) / Math.max(1, a1 - a0)));
        const cabe = (c) => { for (let j = c.i - medio; j <= c.i + medio; j++) { const q = s[j]; if (!q || !q.data.ok || y(q[0]) - y(q[1]) < 13) return false; } return true; };
        let ok = false;
        for (const c of cands.filter(cabe).slice(0, 40)) {
          const cx = clamp(x(c.p.data.a), m.l + tw / 2 + 3, W - m.r - tw / 2 - 3), cy = y((c.p[0] + c.p[1]) / 2) + 4;
          const caja = [cx - tw / 2 - 2, cy - 12, cx + tw / 2 + 2, cy + 3];
          if (puestas.some((b) => !(caja[2] < b[0] || caja[0] > b[2] || caja[3] < b[1] || caja[1] > b[3]))) continue;
          t.attr('x', cx).attr('y', cy); puestas.push(caja); ok = true; break;
        }
        if (!ok) t.remove();
      }
      const bot = V.marcar ? yE(0) : m.t + hP;
      const gM = svg.append('g').attr('pointer-events', 'none');
      const hov = svg.append('line').attr('y1', m.t).attr('y2', bot).attr('stroke', C_TINTA).attr('stroke-opacity', 0.35).style('display', 'none');
      svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.r - m.l).attr('height', bot - m.t).attr('fill', 'transparent').style('cursor', 'crosshair')
        .on('pointermove', (ev) => {
          const an = clamp(Math.round(x.invert(d3.pointer(ev)[0])), a0, a1), r = filas[an - a0];
          hov.attr('x1', x(an)).attr('x2', x(an)).style('display', null);
          if (!r.ok) { tip(`<b>${an}</b><br><span class="gris">${nT(o.np(an))} con cifra: sin cuota (hacen falta al menos tres)</span>`, ev); return; }
          const ls = [...keys].reverse().filter((k) => r[k] > 0).map((k) => {
            const abs = k === '_resto' ? r._resto * o.tot(an) : k === '_sin' ? r._sin * o.tot(an) : valor(o.terr[k], an);
            const e = k.startsWith('_') ? '' : estado(o.terr[k], an) === 'e' ? ' · estimada' : '';
            return `<span style="color:${colK(k)}">■</span> <span class="n">${pct(r[k], r[k] < 0.1 ? 1 : 0)}</span> ${esc(nomK(k))} <span class="gris">${cantidad(abs, P.unidad)}${e}</span>`;
          });
          tip(`<b>${an}</b> · total ${cantidad(o.mundo(an), P.unidad)}<br>${ls.join('<br>')}${r._est != null ? `<br><span class="gris">estimado por la base: ${pct(r._est, 0)}</span>` : ''}<br><span class="gris">pulsa para fijar el año</span>`, ev);
        })
        .on('pointerleave', () => { tip(null); hov.style('display', 'none'); })
        .on('click', (ev) => fijar(Math.round(x.invert(d3.pointer(ev)[0]))));
      marcar = (an) => {
        gM.selectAll('*').remove();
        gM.append('line').attr('x1', x(an)).attr('x2', x(an)).attr('y1', m.t - 3).attr('y2', bot).attr('stroke', C_TINTA).attr('stroke-width', 1.3);
        gM.append('text').attr('x', clamp(x(an), m.l + 14, W - m.r - 16)).attr('y', m.t - 4).attr('text-anchor', 'middle').attr('font-size', 11.5).attr('font-weight', 600).attr('fill', C_TINTA).text(an).call(halo);
      };
      marcar(a);
    }

    // ── el centro se mueve ──
    function centro() {
      const cont = document.getElementById('g-f');
      document.getElementById('f-h').textContent = `Centro de gravedad de la ${extr}, año a año`;
      if (fr.length < 2) { vacio(cont, 'Hacen falta al menos dos años con tres o más territorios con cifra para dibujar el recorrido.'); return; }
      const ramp = rampa(), ini = fr[0], fn = fr[fr.length - 1];
      document.getElementById('f-ley').innerHTML = `<span>${ini.a}<i style="width:64px;height:8px;background:linear-gradient(90deg,${ramp(0)},${ramp(1)})"></i>${fn.a}</span>
        <span><i style="background:${C_ACENTO};border-radius:50%"></i>año elegido</span><span><i style="background:${CF};opacity:.35;border-radius:50%"></i>territorios del año (área ∝ cuota)</span><span class="gris">es un promedio, no un lugar: puede caer en el mar</span>`;
      const { svg, W, H } = lienzo(cont);
      let [lo0, lo1] = d3.extent(fr, (p) => p.lon), [la0, la1] = d3.extent(fr, (p) => p.lat);
      const cLo = (lo0 + lo1) / 2, cLa = (la0 + la1) / 2;
      const sLo = Math.max(90, (lo1 - lo0) * 1.5), sLa = Math.max(46, (la1 - la0) * 1.5);
      lo0 = cLo - sLo / 2; lo1 = cLo + sLo / 2; la0 = clamp(cLa - sLa / 2, -58, 80); la1 = clamp(cLa + sLa / 2, -58, 82);
      const caja = { type: 'MultiPoint', coordinates: [[lo0, la0], [lo1, la0], [lo0, la1], [lo1, la1], [cLo, la0], [cLo, la1]] };
      const proj = d3.geoEqualEarth().rotate([-cLo, 0]).fitExtent([[10, 10], [W - 10, H - 10]], caja);
      const path = d3.geoPath(proj);
      defsMapa(svg);
      svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', OCEANO);
      svg.append('path').datum(d3.geoGraticule10()).attr('d', path).attr('fill', 'none').attr('stroke', RETICULA).attr('stroke-width', 0.6);
      svg.append('g').attr('filter', 'url(#pm-sombra)').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.6);
      const gT = svg.append('g'), gR = svg.append('g'), gMk = svg.append('g').attr('pointer-events', 'none'), gL = svg.append('g').attr('pointer-events', 'none');
      const t01 = (an) => (fn.a > ini.a ? (an - ini.a) / (fn.a - ini.a) : 1);
      const pts = fr.map((p) => ({ ...p, xy: proj([p.lon, p.lat]) }));
      for (let i = 1; i < pts.length; i++) {
        gR.append('path').attr('d', path({ type: 'LineString', coordinates: [[pts[i - 1].lon, pts[i - 1].lat], [pts[i].lon, pts[i].lat]] }))
          .attr('fill', 'none').attr('stroke', ramp(t01(pts[i].a))).attr('stroke-width', 2.8).attr('stroke-linecap', 'round');
      }
      gR.selectAll('circle').data(pts.filter((p) => p.a % 10 === 0)).join('circle').attr('cx', (p) => p.xy[0]).attr('cy', (p) => p.xy[1]).attr('r', 3.4)
        .attr('fill', (p) => ramp(t01(p.a))).attr('stroke', '#fff').attr('stroke-width', 1.5);
      const rot = pts.filter((p, i) => i === 0 || i === pts.length - 1 || p.a % 50 === 0);
      const orden = [rot[0], rot[rot.length - 1], ...rot.slice(1, -1)];
      const Rmax = clamp(Math.min(W, H) / 9, 16, 46);
      marcar = (an) => {
        // territorios del año, tenues, con área ∝ cuota (para ver quién empuja el centro)
        const ok = o.ok(an), d = o.tot(an);
        const fs = ok ? o.rank(an).map((x_) => ({ ...x_, ll: lonlat(x_.id) })).filter((f) => f.ll).map((f) => ({ ...f, xy: proj(f.ll), s: f.v / d })) : [];
        gT.selectAll('circle').data(fs.filter((f) => f.xy && fin(f.xy[0])), (f) => f.id).join('circle')
          .attr('cx', (f) => f.xy[0]).attr('cy', (f) => f.xy[1]).attr('r', (f) => Math.max(1.5, Rmax * Math.sqrt(f.s / 0.5)))
          .attr('fill', (f) => (cols.get(f.id) && cols.get(f.id) !== GRIS ? cols.get(f.id) : CF)).attr('fill-opacity', 0.28).attr('stroke', '#fff').attr('stroke-width', 0.8)
          .on('pointermove', (ev, f) => tip(tipTerr(o, f.id, an), ev)).on('pointerleave', () => tip(null));
        gMk.selectAll('*').remove(); gL.selectAll('*').remove();
        let p = null;
        for (const q of pts) if (q.a <= an) p = q;
        let ocup = [];
        if (p) {
          gMk.append('circle').attr('cx', p.xy[0]).attr('cy', p.xy[1]).attr('r', 7).attr('fill', C_ACENTO).attr('stroke', '#fff').attr('stroke-width', 2);
          ocup = colocar(gL, [{ x: p.xy[0], y: p.xy[1], r: 7, texto: String(p.a) }], W, H, { fs: 13, peso: 700, ocupadas: [[p.xy[0] - 8, p.xy[1] - 8, p.xy[0] + 8, p.xy[1] + 8]] });
        }
        colocar(gL, orden.filter((q) => !p || q.a !== p.a).map((q) => ({ x: q.xy[0], y: q.xy[1], r: 4, texto: String(q.a) })), W, H, { fs: 11.5, ocupadas: ocup });
      };
      marcar(a);
      const del = d3.Delaunay.from(pts, (p) => p.xy[0], (p) => p.xy[1]);
      const anillo = svg.append('circle').attr('r', 5.5).attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.5).style('display', 'none').attr('pointer-events', 'none');
      gR.attr('pointer-events', 'none');
      svg.on('pointermove', (ev) => {
        if (ev.target.closest && ev.target.closest('g') === gT.node()) return;
        const [mx, my] = d3.pointer(ev), p = pts[del.find(mx, my)];
        if (Math.hypot(p.xy[0] - mx, p.xy[1] - my) > 26) { anillo.style('display', 'none'); return; }
        anillo.attr('cx', p.xy[0]).attr('cy', p.xy[1]).style('display', null);
        tip(`<b>${p.a}</b><br>centro en <span class="n">${fmtLat(p.lat)}, ${fmtLon(p.lon)}</span><br><span class="gris">${nT(p.n)} con cifra · a ${num(km(pts[0], p), 0)} km del punto de ${pts[0].a}</span><br><span class="gris">pulsa para fijar el año</span>`, ev);
      }).on('pointerleave', () => { tip(null); anillo.style('display', 'none'); })
        .on('click', (ev) => { const [mx, my] = d3.pointer(ev), p = pts[del.find(mx, my)]; if (p && Math.hypot(p.xy[0] - mx, p.xy[1] - my) <= 26) fijar(p.a); });
    }

    // ── épocas: el mapa en pequeño, varias veces ──
    function epocas() {
      const cont = document.getElementById('g-f');
      const ok = d3.range(a0, a1 + 1).filter((an) => o.ok(an));
      if (!ok.length) { vacio(cont, 'Ningún año tiene cifra de al menos tres territorios.'); return; }
      const W = cont.clientWidth, H = cont.clientHeight;
      // rejilla: la que da mapas más grandes (ancho del mapa × √número de épocas), entre 6 y 12 épocas
      let nc = 2, nf = 3, mejor = -1;
      if (!movil()) {
        for (let f = 1; f <= 4; f++) for (let c = 2; c <= 6; c++) {
          const n_ = c * f; if (n_ < 6 || n_ > 12) continue;
          const wm = Math.min(W / c - 10, (H / f - 34) * 2.05), s_ = wm * Math.sqrt(n_);
          if (wm > 120 && s_ > mejor) { mejor = s_; nc = c; nf = f; }
        }
      }
      const n = nc * nf, b0 = ok[0], b1 = ok[ok.length - 1];
      // n años repartidos por igual entre el primero y el último con cuota (redondeados a cinco), llevados al año con
      // cuota más cercano; el primero y el último, siempre
      const redondo = (b1 - b0) / Math.max(1, n - 1) >= 8 ? 5 : 1;
      let ys = d3.range(n).map((i) => (i === 0 ? b0 : i === n - 1 ? b1 : Math.round((b0 + (i * (b1 - b0)) / (n - 1)) / redondo) * redondo));
      ys = [...new Set(ys.map((y) => ok.reduce((m_, q) => (Math.abs(q - y) < Math.abs(m_ - y) ? q : m_), ok[0])))].sort((p, q) => p - q);
      document.getElementById('f-h').textContent = `${ys.length} épocas, de ${ys[0]} a ${ys[ys.length - 1]}`;
      document.getElementById('f-ley').innerHTML = `${top.slice(0, 6).map((t) => `<span><i style="background:${colF(t.id)};border-radius:50%"></i>${esc(corta(nombreT(t.id), 18))}</span>`).join('')}<span><i style="background:${GRIS};border-radius:50%"></i>otros</span>
        <span>área ∝ cuota del año</span><span><i style="background:${C_ACENTO};border-radius:50%"></i>centro de gravedad y su recorrido</span>`;
      cont.innerHTML = `<div class="fe-grid" style="grid-template-columns:repeat(${nc},minmax(0,1fr))">${ys.map((y) => `<div class="fe-c" data-a="${y}"><div class="fe-t"><b>${y}</b><span></span></div><div class="fe-m"></div></div>`).join('')}</div>`;
      const marco = { type: 'MultiPoint', coordinates: [[-170, -50], [180, -50], [-170, 78], [180, 78], [0, -50], [0, 78]] };
      cont.querySelectorAll('.fe-c').forEach((c) => {
        const an = +c.dataset.a, caja = c.querySelector('.fe-m');
        const w = Math.max(80, caja.clientWidth), h = Math.max(50, caja.clientHeight);
        const proj = d3.geoEqualEarth().fitExtent([[2, 2], [w - 2, h - 2]], marco), path = d3.geoPath(proj);
        const svg = d3.select(caja).append('svg').attr('width', w).attr('height', h);
        svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.4);
        const d = o.tot(an), r = o.rank(an);
        c.querySelector('.fe-t span').textContent = r[0] ? `${corta(nombreT(r[0].id), 22)} ${pct(r[0].v / d, 0)}` : '';
        const Rm = clamp(Math.min(w, h * 2) / 10, 7, 30);
        const fs = r.map((x_) => ({ ...x_, ll: lonlat(x_.id) })).filter((f) => f.ll).map((f) => ({ ...f, xy: proj(f.ll), s: f.v / d }))
          .filter((f) => f.xy && fin(f.xy[0])).sort((p, q) => q.v - p.v);
        const recorrido = fr.filter((p) => p.a <= an);
        if (recorrido.length > 1) svg.append('path').attr('d', path({ type: 'LineString', coordinates: recorrido.map((p) => [p.lon, p.lat]) })).attr('fill', 'none').attr('stroke', C_ACENTO).attr('stroke-opacity', 0.45).attr('stroke-width', 1.2);
        svg.append('g').selectAll('circle').data(fs).join('circle').attr('cx', (f) => f.xy[0]).attr('cy', (f) => f.xy[1]).attr('r', (f) => Math.max(1.3, Rm * Math.sqrt(f.s / 0.5)))
          .attr('fill', (f) => (V.marcar && 'ez'.includes(f.e) ? '#fff' : colF(f.id))).attr('fill-opacity', 0.85)
          .attr('stroke', (f) => (V.marcar && 'ez'.includes(f.e) ? colF(f.id) : '#fff')).attr('stroke-width', (f) => (V.marcar && 'ez'.includes(f.e) ? 1.3 : 0.7))
          .on('pointermove', (ev, f) => tip(tipTerr(o, f.id, an), ev)).on('pointerleave', () => tip(null))
          .on('click', (ev, f) => { location.href = `pais.html?id=${encodeURIComponent(f.id)}`; }).style('cursor', 'pointer');
        const pc = recorrido[recorrido.length - 1];
        if (pc && pc.a === an) { const xy = proj([pc.lon, pc.lat]); svg.append('circle').attr('cx', xy[0]).attr('cy', xy[1]).attr('r', 4).attr('fill', C_ACENTO).attr('stroke', '#fff').attr('stroke-width', 1.4).attr('pointer-events', 'none'); }
        if (w > 150) colocar(svg.append('g').attr('pointer-events', 'none'), fs.slice(0, 2).map((f) => ({ x: f.xy[0], y: f.xy[1], r: Math.max(1.3, Rm * Math.sqrt(f.s / 0.5)), texto: corta(nombreT(f.id), 16) })), w, h, { fs: 10.5 });
      });
    }
    ACT.dibujar = () => { tip(null); if (vista !== 'epocas') kpis(a); ({ reparto, centro, epocas })[vista](); };
  }

  // ═════════ 04 · Focos extractivistas ═════════
  // El mapa de focos del análisis «Focos y países extractivistas», solo con este producto: cada territorio que es foco en
  // la década (cuota mundial ≥ 1 %, exporta ≥ 50 % de lo que extrae; cultivos, además, ≥ 1 Mt exportado al año) lleva el
  // pictograma del producto con área ∝ su cuota; al lado, la matriz territorio × década.
  const BALANCE = {
    'min:copper__mine_content': 'min:copper__refined', 'min:lead__mine_content': 'min:lead__refined',
    'min:zinc__mine_content': 'min:zinc__refined', 'min:tin__mine_content': 'min:tin__refined',
    'min:nickel__mine_content': 'min:nickel__refined', 'min:cobalt__mine_content': 'min:cobalt__refined',
  };
  const EXCLUIR = { 'min:sulfur__crude': 'incluye el azufre recuperado en refinerías, que no es extracción', 'min:copper__ore': 'es mena bruta, y lo que se exporta son concentrados (productos distintos)', 'min:antimony__ore': 'es mena bruta, y lo que se exporta son concentrados (productos distintos)' };
  function esBruto() { return !P.agregado_visor && !P.id.startsWith('fam:') && esExtr(P) && FL.includes('produccion') && (P.base !== 'agricultura' || P.extraccion); }
  const UMB = { w: 0.01, s: 0.5, granel: 1e6 };
  const AGREG = new Set(I.territorios.filter((t) => t.tipo === 'agregado').map((t) => t.id));
  let FC = null;
  async function datosFocos() {
    const usaBal = V.fbal && !!BALANCE[P.id];
    const ox = calc('exportaciones'), om = calc('importaciones'), op = oProd;
    const neta = !usaBal && !!om && (esFosil || V.fneta);
    const clave = `${usaBal}|${neta}`;
    if (FC?.clave === clave) return FC;
    if (!usaBal && !ox) return (FC = { clave, sin: true });
    let CA = null, b1 = op.a1;
    if (usaBal) {
      const R = await producto(BALANCE[P.id]);
      CA = R.flujos?.consumo || {};
      b1 = Math.min(b1, R.a1_bueno?.consumo ?? b1);
    } else { b1 = Math.min(b1, ox.a1); if (neta) b1 = Math.min(b1, om.a1); }
    const decs = [];
    for (let d = Math.floor(op.a0 / 10) * 10; d <= b1; d += 10) {
      const b = Math.min(d + 9, b1);
      decs.push({ a: Math.max(d, op.a0), b, d, etq: b < d + 9 ? `${d}-${String(b).slice(2)}` : `${d}s`, largo: b < d + 9 ? `${Math.max(d, op.a0)}-${b}` : `la década de ${d}` });
    }
    const bio = P.base === 'agricultura';
    const porT = new Map();
    for (const [t, sp] of Object.entries(op.terr)) {
      if (AGREG.has(t) || !I.terr.has(t)) continue;
      const sx = ox?.terr[t], sm = om?.terr[t], sc = CA?.[t];
      if (usaBal ? !sc : !sx) continue;
      const fila = decs.map((dc) => {
        let sP = 0, sW = 0, nP = 0, sx_ = 0, sp_ = 0, nS = 0, est = 0, sX = 0, nX = 0;
        for (let an = dc.a; an <= dc.b; an++) {
          const p = valor(sp, an); if (!(p > 0)) continue;
          if (op.ok(an)) { sP += p; sW += op.tot(an); nP++; }
          let x = NaN;
          const X = valor(sx, an);
          if (usaBal) { const c = valor(sc, an); if (c != null) x = p - c; }
          else if (X != null) x = neta ? (valor(sm, an) != null ? X - valor(sm, an) : NaN) : X;
          if (fin(x)) { sx_ += x; sp_ += p; nS++; if (estado(sp, an) === 'e' || (!usaBal && estado(sx, an) === 'e') || (usaBal && estado(sc, an) === 'e')) est++; }
          if (X != null) { sX += X; nX++; }
        }
        if (nS < Math.min(3, dc.b - dc.a + 1) || !nP) return null;
        const u = { t, dc, w: sP / sW, s: sx_ / sp_, xm: nX ? sX / nX : null, nS, fe: est / nS, pm: sP / nP };
        u.volW = u.w >= UMB.w; u.volG = !bio || (u.xm != null && u.xm >= UMB.granel);
        u.vol = u.volW && u.volG; u.exp = u.s >= UMB.s; u.foco = u.vol && u.exp;
        return u;
      });
      if (fila.some(Boolean)) porT.set(t, fila);
    }
    return (FC = { clave, usaBal, neta, decs, porT, b1, bio });
  }
  function pFocos(el) {
    const cab = (titulo, herr = btnInfo('focos')) => cabPanel(4, 'Focos extractivistas', titulo, herr);
    const ir = (p) => `<a href="producto.html?p=${encodeURIComponent(M && p.id === M.def ? M.mat : p.id)}&v=focos">${esc(etapaCorta(p))}</a>`;
    if (!esBruto()) {
      const ext = M ? M.ext.filter((p) => p.flujos.includes('produccion') && MP[p.id]) : [];
      const txt = P.base === 'agricultura' ? 'Es un producto comerciado (derivado o de origen animal): la base agraria no trae su producción, así que no se puede saber qué parte de lo extraído se exporta.'
        : `Esta serie es un derivado (${esc(etapaCorta(P))}). Gudynas exige que los recursos sean «sin procesar o con escaso procesamiento» (2015, p. 17): los focos se miden sobre la extracción en bruto.${ext.length ? ` Mira la extracción de ${esc(NOMBRE.toLowerCase())}: ${ext.map(ir).join(' · ')}.` : ''}`;
      el.innerHTML = cab(`${esc(NOMBRE)}: <em>los focos se miden sobre la extracción en bruto</em>`) + `<div class="pr-pcuerpo sin-comercio"><p class="pr-msg">${txt}</p></div>`;
      return;
    }
    if (EXCLUIR[P.id]) {
      const otras = M ? M.ext.filter((p) => p.id !== P.id && p.flujos.includes('exportaciones') && p.flujos.includes('produccion')) : [];
      el.innerHTML = cab(`${esc(NOMBRE)}: <em>esta serie queda fuera de los focos</em>`) + `<div class="pr-pcuerpo sin-comercio"><p class="pr-msg">Como en el análisis de focos, esta serie no entra: ${EXCLUIR[P.id]}.${otras.length ? ` Prueba con ${otras.map(ir).join(' · ')}.` : ''}</p></div>`;
      return;
    }
    const gen = GEN;
    el.innerHTML = cab(`${esc(NOMBRE)}: <em>calculando los focos…</em>`) + '<div class="pr-pcuerpo sin-comercio"><p class="pr-msg">Leyendo las cifras…</p></div>';
    datosFocos().then((F) => { if (gen === GEN) pintarFocos(el, F); }).catch((e) => { console.warn('focos', e); if (gen === GEN) el.innerHTML = cab('No se pudo leer la serie') + `<div class="pr-pcuerpo sin-comercio"><p class="pr-msg">${esc(e.message)}</p></div>`; });
  }
  function pintarFocos(el, F) {
    const nom = NOMBRE.toLowerCase();
    const hayBal = !!BALANCE[P.id], om = calc('importaciones');
    const herr = (esFosil ? '' : om && !F.usaBal ? segCtl('Destino', 'fneta', [['0', 'Exportación bruta'], ['1', 'Neta']], V.fneta ? '1' : '0') : '')
      + (hayBal ? segCtl('Lo que sale', 'fbal', [['1', 'Balance de masas'], ['0', 'Solo concentrados']], V.fbal ? '1' : '0') : '') + chkMarcar() + btnInfo('focos');
    if (F.sin || !F.decs.length) {
      const otras = M ? M.ext.filter((p) => p.id !== P.id && p.flujos.includes('exportaciones') && p.flujos.includes('produccion') && !EXCLUIR[p.id]) : [];
      el.innerHTML = cabPanel(4, 'Focos extractivistas', `${esc(NOMBRE)}: <em>la base no trae exportaciones de esta serie</em>`, herr)
        + `<div class="pr-pcuerpo sin-comercio"><p class="pr-msg">Sin exportaciones en la misma base física no se puede medir el destino exportador.${otras.length ? ` Prueba con la extracción en ${otras.map((p) => `<a href="producto.html?p=${encodeURIComponent(M && p.id === M.def ? M.mat : p.id)}&v=focos">${esc(etapaCorta(p))}</a>`).join(' · ')}.` : ''}</p></div>`;
      return;
    }
    const decs = F.decs, nd = decs.length;
    let j = V.fdec != null && V.fdec < nd ? V.fdec : nd - 1;
    const filas = [...F.porT].map(([t, fl]) => ({ t, fl, nF: fl.filter((u) => u?.foco).length, j0: fl.findIndex((u) => u?.foco) })).filter((r) => r.nF)
      .sort((p, q) => p.j0 - q.j0 || q.nF - p.nF);
    const largo = filas.slice().sort((p, q) => q.nF - p.nF)[0];
    const titulo = filas.length
      ? `${filas.length} ${filas.length === 1 ? 'territorio fue' : 'territorios fueron'} <em>foco extractivista de ${esc(nom)} alguna década;</em> ${esc(nombreT(largo.t))}<em>, ${largo.nF} ${largo.nF === 1 ? 'década' : 'décadas'}</em>`
      : `${esc(NOMBRE)}: <em>ningún territorio cumple las tres condiciones en ninguna década</em>`;
    const seguro = P.base !== 'minerales' || P.flujos.includes('consumo') || P.id === 'min:sodium_nitrate__crude' || F.usaBal;
    const avisos = [
      esFosil ? 'Fósiles: exportación neta (exportaciones − importaciones), porque la de la base lleva derivados y reexportación.' : '',
      !seguro ? 'La base no casa la producción y el comercio de esta serie (no calcula su consumo aparente): el cociente exportado ÷ extraído es menos seguro.' : '',
      F.usaBal ? `Lo que sale del país = producción de mina − consumo aparente de ${esc(nom)} refinado (balance de masas, en contenido de metal).` : '',
    ].filter(Boolean);
    el.innerHTML = cabPanel(4, 'Focos extractivistas', titulo, herr) + `
      <div class="pr-pcuerpo p-focos${avisos.length ? ' con-aviso' : ''}">
        ${avisos.length ? `<p class="pr-xaviso">${avisos.join(' ')}</p>` : ''}
        <section class="tarj t-fmapa"><div class="g" id="g-fm"></div><div class="fm-ley" id="fm-ley"></div></section>
        <aside class="tarj t-fmat"><header><h3>Década a década</h3><div class="ley"><span><i style="background:${CF}"></i>foco</span><span><i style="background:#c9c3b6"></i>una condición</span><span><i style="background:#ebe7de"></i>medido, ninguna</span></div></header>
          <p class="sub">Territorios que fueron foco alguna década; en blanco, sin las dos cifras.</p><div class="g" id="g-fmat"></div></aside>
        <div class="pr-anios" id="barra-fo"><button type="button" class="play" aria-label="Reproducir">▶</button><span class="an an-l">${decs[j].etq}</span>
          <span class="lim">${decs[0].etq}</span><input type="range" min="0" max="${nd - 1}" value="${j}" aria-label="Década"><span class="lim">${decs[nd - 1].etq}</span>
          <span class="nota-a">Hasta ${F.b1}: último año con cobertura suficiente de la ${P.extraccion ? 'extracción' : 'producción'} y ${F.usaBal ? 'del consumo de refinado' : 'de las exportaciones'}.</span></div>
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> Por década (cuenta con al menos tres años con las dos cifras; la última, con los que haya): cuota = Σ ${P.extraccion ? 'extracción' : 'producción'} del territorio ÷ Σ total mundial, en los años con tres territorios o más; ${F.usaBal ? 'lo que sale = Σ (producción de mina − consumo aparente de refinado)' : F.neta ? 'exportado = Σ (exportaciones − importaciones)' : 'exportado = Σ exportaciones'} ÷ Σ ${P.extraccion ? 'extracción' : 'producción'}, en los años con las dos cifras${F.bio ? '; en cultivos, además, exportación media ≥ 1 Mt al año' : ''}. Foco: cuota ≥ 1 % y exportado ≥ 50 % (Gudynas 2015, p. 13; la cuota y el millón de toneladas, del documento de trabajo «Sin transición material»). Botón «?»: criterios y citas.</p>`;
    // ── mapa ──
    let MPf = null;
    function mapaInit() {
      const cont = document.getElementById('g-fm');
      const { svg, W, H } = lienzo(cont);
      const pad = 4;
      const proj = d3.geoEqualEarth().rotate([-11, 0]).fitExtent([[pad, pad], [W - pad, H - pad]], TIERRAS), path = d3.geoPath(proj);
      defsMapa(svg);
      svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', OCEANO);
      svg.append('path').datum(d3.geoGraticule10()).attr('d', path).attr('fill', 'none').attr('stroke', RETICULA).attr('stroke-width', 0.6);
      const tierras = svg.append('g').attr('filter', 'url(#pm-sombra)').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.55);
      svg.append('rect').attr('width', W).attr('height', H).attr('fill', 'url(#pm-fundido)').attr('pointer-events', 'none');
      MPf = { svg, W, H, proj, path, tierras, pos: MPf?.pos || new Map(), gH: svg.append('g'), gD: svg.append('g'), gA: svg.append('g'), gL: svg.append('g').attr('pointer-events', 'none'),
        gN: svg.append('g'), gE: svg.append('g').attr('pointer-events', 'none'), gW: svg.append('g').attr('pointer-events', 'none') };
    }
    const tipU = (u) => {
      const si = (b) => (b ? '<b style="color:#8fe0b4">sí</b>' : '<b style="color:#ff9b9b">no</b>');
      const coc = F.usaBal ? 'sale del país (balance de masas)' : F.neta ? 'exportación neta ÷ extracción' : 'exportado ÷ extraído';
      return `<b>${esc(nombreT(u.t))}</b> · ${u.dc.a === u.dc.b ? u.dc.a : `${u.dc.a}-${u.dc.b}`}${esHist(u.t) ? `<br><span class="gris">entidad histórica: se dibuja en ${esc(nombreT(I.terr.get(u.t)?.ancla))}, sin repartir su cifra</span>` : ''}
        <br>cuota mundial <span class="n">${cuota(u.w)}</span> (≥ 1 %): ${si(u.volW)}${F.bio ? `<br>exporta ${u.xm != null ? cantidad(u.xm, P.unidad) : '—'} al año (≥ 1 Mt): ${si(u.volG)}` : ''}
        <br>${coc} <span class="n">${u.s > 1.5 ? 'más del 150 %' : u.s < -1.5 ? 'muy negativo' : pct(u.s, Math.abs(u.s) < 0.1 ? 1 : 0)}</span> (≥ 50 %): ${si(u.exp)}
        <br><span class="gris">${P.extraccion ? 'extracción' : 'producción'} media ${cantidad(u.pm, P.unidad)} al año · ${u.nS} año${u.nS === 1 ? '' : 's'} con las dos cifras${u.fe > 0 ? ` · ${pct(u.fe, 0)} con cifra estimada por la base` : ''}</span>
        <br><span class="gris">${u.foco ? 'foco extractivista' : u.vol ? 'extrae mucho, exporta menos de la mitad' : u.exp ? 'exporta la mitad o más, pero con poca cuota' : 'ninguna de las dos'} · pulsa para ver su ficha</span>`;
    };
    function mapaDec(jj, dur = 0) {
      if (!MPf) return;
      const Mp = MPf, W = Mp.W, H = Mp.H, dc = decs[jj];
      const us = [...F.porT.values()].map((fl) => fl[jj]).filter(Boolean);
      const focos = us.filter((u) => u.foco).sort((p, q) => q.w - p.w), vols = us.filter((u) => !u.foco && u.vol), exps = us.filter((u) => !u.foco && !u.vol && u.exp);
      const estrecho = W < 600;
      const Rmax = estrecho ? 13 : clamp(Math.min(W / 26, H / 11), 14, 34), Rmin = estrecho ? 6 : clamp(W / 100, 7.5, 11);
      const radio = (w) => clamp(Rmax * Math.sqrt(w / 0.5), Rmin, Rmax * 1.25);
      const nodos = [];
      for (const u of [...focos, ...vols]) {
        const ll = lonlat(u.t), xy = ll && Mp.proj(ll);
        if (!xy || !fin(xy[0])) continue;
        nodos.push({ id: u.t, u, ax: xy[0], ay: xy[1], r: u.foco ? radio(u.w) : Math.max(4, radio(u.w) * 0.9), anillo: !u.foco });
      }
      for (const n of nodos) { const p = Mp.pos.get(n.id); if (p) { n.x = p[0]; n.y = p[1]; } else { n.x = n.ax; n.y = n.ay; } }
      let s = 7;
      const sim = d3.forceSimulation(nodos).randomSource(() => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296)).alphaDecay(0.03)
        .force('x', d3.forceX((n) => n.ax).strength(0.22)).force('y', d3.forceY((n) => n.ay).strength(0.22))
        .force('c', d3.forceCollide((n) => n.r + 1.2).strength(1).iterations(4)).stop();
      for (let i = 0; i < 240; i++) { sim.tick(); for (const n of nodos) { n.x = clamp(n.x, n.r + 1, W - n.r - 1); n.y = clamp(n.y, n.r + 1, H - n.r - 1); } }
      const prev = Mp.pos;
      Mp.pos = new Map(nodos.map((n) => [n.id, [n.x, n.y]]));
      const tr = (sel) => (dur ? sel.transition().duration(dur).ease(d3.easeCubicInOut) : sel);
      // velo en las tierras de los países con foco
      const tinte = new Set(focos.map((u) => (esHist(u.t) ? I.terr.get(u.t)?.ancla : u.t)).filter(Boolean));
      tr(Mp.tierras).attr('fill', (f) => (tinte.has(f.iso3) ? d3.interpolateLab(TIERRA, CF)(0.32) : TIERRA));
      Mp.gH.selectAll('path').data(focos.filter((u) => esHist(u.t) && geo.porIso.get(I.terr.get(u.t)?.ancla)), (u) => u.t).join('path')
        .attr('d', (u) => Mp.path(geo.porIso.get(I.terr.get(u.t).ancla))).attr('fill', CF).attr('fill-opacity', 0.07).attr('stroke', CF).attr('stroke-width', 1.2).attr('stroke-dasharray', '3.5 2.5').attr('pointer-events', 'none');
      // exportan la mitad o más con poca cuota: punto pequeño en su sitio
      const pd = exps.map((u) => { const ll = lonlat(u.t), xy = ll && Mp.proj(ll); return xy && fin(xy[0]) ? { u, x: xy[0], y: xy[1] } : null; }).filter(Boolean);
      Mp.gD.selectAll('circle').data(pd, (d) => d.u.t).join('circle').attr('cx', (d) => d.x).attr('cy', (d) => d.y).attr('r', 2.6)
        .attr('fill', '#8a8378').attr('stroke', '#fff').attr('stroke-width', 0.8).style('cursor', 'pointer')
        .on('pointermove', (ev, d) => tip(tipU(d.u), ev)).on('pointerleave', () => tip(null)).on('click', (ev, d) => { location.href = `pais.html?id=${encodeURIComponent(d.u.t)}`; });
      // fichas (focos) y anillos (extraen mucho, exportan menos de la mitad)
      const sel = Mp.gN.selectAll('g.pf').data(nodos, (n) => n.id);
      if (dur) sel.exit().transition().duration(dur * 0.5).attr('opacity', 0).remove(); else sel.exit().remove();
      const ent = sel.enter().append('g').attr('class', 'pf').attr('transform', (n) => { const p = prev.get(n.id) || [n.x, n.y]; return `translate(${p[0]},${p[1]})`; });
      const todos = ent.merge(sel);
      todos.each(function (n) {
        const firma = `${n.anillo ? 'a' : 'f'}|${V.marcar && n.u.fe > 0.5 ? 1 : 0}|${n.r.toFixed(2)}`;
        if (this.__firma === firma) return;
        this.__firma = firma;
        const g = d3.select(this); g.selectAll('*').remove();
        if (n.anillo) g.append('circle').attr('r', n.r).attr('fill', '#fff').attr('fill-opacity', 0.55).attr('stroke', CF).attr('stroke-width', 1.4).attr('stroke-dasharray', '3 2');
        else pintarFicha(g, claveIco, CF, n.r, { estimado: V.marcar && n.u.fe > 0.5, raya: 'pm-raya' });
      });
      if (dur) ent.attr('opacity', 0).transition().duration(dur).attr('opacity', 1);
      tr(todos).attr('transform', (n) => `translate(${n.x},${n.y})`);
      todos.style('cursor', 'pointer').on('pointerenter pointermove', (ev, n) => tip(tipU(n.u), ev)).on('pointerleave', () => tip(null))
        .on('click', (ev, n) => { location.href = `pais.html?id=${encodeURIComponent(n.id)}`; });
      todos.filter((n) => !n.anillo).raise();
      // líneas al centro del país cuando la ficha se ha apartado
      Mp.gL.selectAll('*').remove();
      for (const n of nodos.filter((q) => Math.hypot(q.x - q.ax, q.y - q.ay) > q.r + 4)) {
        const d = Math.hypot(n.x - n.ax, n.y - n.ay), ux = (n.x - n.ax) / d, uy = (n.y - n.ay) / d;
        Mp.gL.append('line').attr('x1', n.ax).attr('y1', n.ay).attr('x2', n.x - ux * n.r).attr('y2', n.y - uy * n.r).attr('stroke', '#7d7566').attr('stroke-width', 0.7);
        Mp.gL.append('circle').attr('cx', n.ax).attr('cy', n.ay).attr('r', 1.8).attr('fill', C_TINTA);
      }
      // época en grande, en una esquina libre
      Mp.gW.selectAll('*').remove();
      const fsW = clamp(W / 26, 18, 44), fs2 = clamp(fsW * 0.34, 10.5, 13);
      const t1 = Mp.gW.append('text').attr('font-size', fsW).attr('font-weight', 700).style('font-family', 'var(--display)').attr('fill', C_TINTA).attr('fill-opacity', 0.85).text(dc.etq);
      const t2 = Mp.gW.append('text').attr('font-size', fs2).attr('fill', '#5f6873').attr('class', 's').text(`${focos.length} ${focos.length === 1 ? 'foco' : 'focos'} · ${vols.length} sin destino exportador`);
      const tw = Math.max(t1.node().getComputedTextLength(), t2.node().getComputedTextLength()), th = fsW + fs2 + 7, mx = 10;
      const sitios = [[mx, H - th - 6], [W - tw - mx, H - th - 6], [mx, 8]];
      const libre = sitios.find(([x, y]) => !nodos.some((n) => n.x + n.r > x - 3 && n.x - n.r < x + tw + 3 && n.y + n.r > y - 3 && n.y - n.r < y + th + 3)) || sitios[0];
      t1.attr('x', libre[0]).attr('y', libre[1] + fsW * 0.8); t2.attr('x', libre[0] + 1).attr('y', libre[1] + th - 2);
      // nombres de los focos con más cuota
      Mp.gE.selectAll('*').remove();
      const ocup = nodos.map((n) => [n.x - n.r, n.y - n.r, n.x + n.r, n.y + n.r]).concat([[libre[0] - 3, libre[1] - 3, libre[0] + tw + 3, libre[1] + th + 3]]);
      const maxE = W < 560 ? 6 : W < 900 ? 12 : 20, fsE = W < 560 ? 10 : 11.5;
      let puestos = 0;
      for (const n of nodos.filter((q) => !q.anillo).sort((p, q) => q.u.w - p.u.w)) {
        if (puestos >= maxE) break;
        const t = Mp.gE.append('text').attr('class', 's').attr('font-size', fsE).attr('font-weight', 600).attr('fill', C_TINTA).style('font-style', esHist(n.id) ? 'italic' : null)
          .text(corta(nombreT(n.id).replace(/\s*\(.*\)\s*$/, ''), 22)).call(halo);
        const w_ = t.node().getComputedTextLength();
        const ops = [[n.x, n.y + n.r + fsE + 1, 'middle'], [n.x, n.y - n.r - 3, 'middle'], [n.x + n.r + 3, n.y + fsE * 0.35, 'start'], [n.x - n.r - 3, n.y + fsE * 0.35, 'end']];
        let ok = false;
        for (const [x, y, an] of ops) {
          const xa = an === 'start' ? x : an === 'end' ? x - w_ : x - w_ / 2, c = [xa - 1, y - fsE + 1, xa + w_ + 1, y + 2];
          if (c[0] < 2 || c[2] > W - 2 || c[1] < 2 || c[3] > H - 2) continue;
          if (ocup.some((b) => !(c[2] < b[0] || c[0] > b[2] || c[3] < b[1] || c[1] > b[3]))) continue;
          t.attr('x', x).attr('y', y).attr('text-anchor', an); ocup.push(c); ok = true; puestos++; break;
        }
        if (!ok) t.remove();
      }
      // clave
      const sinPos = focos.filter((u) => !nodos.some((n) => n.id === u.t)).map((u) => nombreT(u.t));
      const tam = [0.01, 0.1, 0.3].map((w) => `<span class="fm-t">${fichaSVG(claveIco, CF, Math.round(radio(w) * 2))}<em>${pct(w, 0)}${w === 0.01 && radio(w) <= Rmin ? ' (mín.)' : ''}</em></span>`).join('');
      document.getElementById('fm-ley').innerHTML = `<span class="it">${icoP(18)} foco: cuota mundial ≥ 1 % y exporta ≥ 50 % de lo que ${P.extraccion ? 'extrae' : 'produce'}${F.bio ? ' (y ≥ 1 Mt al año)' : ''}</span>
        <span class="it"><svg width="16" height="16"><circle cx="8" cy="8" r="6.5" fill="#fff" stroke="${CF}" stroke-width="1.4" stroke-dasharray="3 2"/></svg> extrae ≥ 1 %, exporta menos de la mitad</span>
        <span class="it"><svg width="10" height="10"><circle cx="5" cy="5" r="2.6" fill="#8a8378"/></svg> exporta ≥ 50 % con menos del 1 %</span>
        ${V.marcar ? `<span class="it"><i class="raya"></i> sobre todo estimado por la base</span>` : ''}
        <span class="it fm-tam">${tam}<small>área ∝ cuota mundial</small></span>${sinPos.length ? `<span class="it gris">sin sitio en el mapa: ${esc(sinPos.join(', '))}</span>` : ''}`;
    }
    // ── matriz territorio × década ──
    let MX = null;
    function matriz() {
      const cont = document.getElementById('g-fmat');
      if (!filas.length) { vacio(cont, `Ningún territorio cumple a la vez cuota ≥ 1 % y exportado ≥ 50 % en ninguna década${F.bio ? ' (con ≥ 1 Mt exportado al año)' : ''}.`); MX = null; return; }
      const { svg, W, H } = lienzo(cont);
      const top_ = 18, rowH = clamp((H - top_ - 4) / filas.length, 13, 20);
      const nMax = Math.max(1, Math.floor((H - top_ - 4) / rowH));
      const vis = filas.length > nMax ? filas.slice().sort((p, q) => q.nF - p.nF).slice(0, nMax - 1).sort((p, q) => p.j0 - q.j0 || q.nF - p.nF) : filas;
      const wL = Math.min(W * 0.42, Math.max(70, d3.max(vis, (r) => anchoTexto(corta(nombreT(r.t), 24), 11.5)) + 10));
      const cw = (W - wL - 4) / nd;
      const xD = (k) => wL + k * cw;
      const gh = svg.append('g').attr('class', 'eje');
      // primera y última década siempre rotuladas; entre medias, las de medio siglo que no choquen
      const etqD = (k) => String(k === nd - 1 ? decs[k].etq : decs[k].d);
      const anchoD = (k) => anchoTexto(etqD(k), 11, 'IBM Plex Mono') + 8;
      const xEt = (k) => clamp(xD(k) + cw / 2, wL + anchoD(k) / 2 - 4, W - anchoD(k) / 2);
      const marcas = nd > 1 ? [0, nd - 1] : [0];
      for (let k = 1; k < nd - 1; k++) if (decs[k].d % 50 === 0 && xEt(k) - xEt(0) > (anchoD(k) + anchoD(0)) / 2 && xEt(nd - 1) - xEt(k) > (anchoD(k) + anchoD(nd - 1)) / 2) marcas.push(k);
      marcas.forEach((k) => gh.append('text').attr('x', xEt(k)).attr('y', 11).attr('text-anchor', 'middle').attr('class', k === 0 || k === nd - 1 ? 'ext' : null).text(etqD(k)));
      const gc = svg.append('g');
      vis.forEach((r, i) => {
        const y = top_ + i * rowH;
        const g = gc.append('g').style('cursor', 'pointer').on('click', () => { location.href = `pais.html?id=${encodeURIComponent(r.t)}`; });
        g.append('text').attr('class', 's').attr('x', wL - 6).attr('y', y + rowH / 2 + 4).attr('text-anchor', 'end').attr('font-size', 11.5).attr('fill', C_TINTA)
          .style('font-style', esHist(r.t) ? 'italic' : null).text(ajusta(nombreT(r.t), wL - 8, 11.5));
        r.fl.forEach((u, k) => {
          if (!u) return;
          const col = u.foco ? CF : u.vol || u.exp ? '#c9c3b6' : '#ebe7de';
          g.append('rect').attr('x', xD(k) + 0.5).attr('y', y + 1).attr('width', Math.max(1, cw - 1)).attr('height', rowH - 2).attr('fill', col)
            .attr('fill-opacity', u.foco ? 0.45 + 0.55 * Math.min(1, Math.sqrt(u.w / 0.3)) : 1)
            .on('pointermove', (ev) => tip(tipU(u), ev)).on('pointerleave', () => tip(null));
          if (u.foco && V.marcar && u.fe > 0.5) g.append('rect').attr('x', xD(k) + 0.5).attr('y', y + 1).attr('width', Math.max(1, cw - 1)).attr('height', rowH - 2).attr('fill', 'url(#pmx-raya)').attr('pointer-events', 'none');
        });
      });
      svg.append('defs').append('pattern').attr('id', 'pmx-raya').attr('patternUnits', 'userSpaceOnUse').attr('width', 4).attr('height', 4).attr('patternTransform', 'rotate(45)')
        .append('rect').attr('width', 1.4).attr('height', 4).attr('fill', '#fff').attr('fill-opacity', 0.8);
      if (vis.length < filas.length) svg.append('text').attr('class', 's').attr('x', wL - 6).attr('y', top_ + vis.length * rowH + rowH / 2 + 4).attr('text-anchor', 'end').attr('font-size', 11).attr('fill', '#5f6873').text(`y ${filas.length - vis.length} más`);
      const col = svg.append('rect').attr('y', top_ - 2).attr('height', Math.min(vis.length + (vis.length < filas.length ? 1 : 0), nMax) * rowH + 3).attr('width', cw + 1).attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.4).attr('pointer-events', 'none');
      MX = (k) => col.attr('x', xD(k) - 0.5);
      MX(j);
    }
    const barra = document.getElementById('barra-fo');
    const anim = animador(barra, 0, nd - 1, (k, dur) => { j = k; V.fdec = k === nd - 1 ? null : k; mapaDec(k, dur ? 700 : 0); MX?.(k); }, 1500, (k) => decs[k].etq);
    ACT.parar = anim.parar;
    ACT.dibujar = () => {
      tip(null); mapaInit(); mapaDec(j); matriz();
      // la clave de debajo del mapa cambia de alto al rellenarse: si el hueco del mapa cambia, se vuelve a dibujar
      const g = document.getElementById('g-fm');
      if (g && MPf && (Math.abs(g.clientHeight - MPf.H) > 1 || Math.abs(g.clientWidth - MPf.W) > 1)) { MPf.pos = new Map(); mapaInit(); mapaDec(j); }
    };
    ACT.dibujar();   // el panel llega después de leer los datos: abrir() ya no lo dibuja
  }

  // ═════════ 03 · Concentración ═════════
  function pConc(el) {
    const f = V.flujo, o = calc(f);
    if (!o) { el.innerHTML = cabPanel(3, 'Concentración', 'Sin cifras de este flujo', segCtl('Flujo', 'flujo', optFlujos(), f)); return; }
    const a0 = o.a0, a1 = o.a1;
    const S = new Map();
    let best = null;
    for (let a = a0; a <= a1; a++) {
      if (!o.ok(a)) continue;
      const r = o.rank(a), d = o.tot(a);
      const c = (k) => Math.min(1, d3.sum(r.slice(0, k), (x) => x.v) / d);
      const hhi = d3.sum(r, (x) => (x.v / d) ** 2) * 10000;
      S.set(a, { c1: c(1), c3: c(3), c5: c(5), hhi, r, d });
      if (!best || c(1) > best.c) best = { c: c(1), a, id: r[0].id };
    }
    const titulo = best ? `El primer ${QUIEN[f]} llegó a reunir <em>el</em> ${pct(best.c, 0)} <em>del total</em> <em>(${esc(nombreT(best.id))}, ${best.a})</em>`
      : 'Ningún año tiene cifra de al menos tres territorios';
    const col1 = d3.interpolateRgb(CF, '#14181d')(0.45), col3 = CF, col5 = d3.interpolateRgb(CF, '#ffffff')(0.45);
    el.innerHTML = cabPanel(3, 'Concentración', titulo, segCtl('Flujo', 'flujo', optFlujos(), f) + chkMarcar()) + `
      <div class="pr-pcuerpo p-conc">
        <section class="tarj t-cuotas"><header><h3>Cuota de los primeros en el total mundial</h3><div class="ley"><span><i class="lin" style="background:${col1}"></i>el primero</span><span><i class="lin" style="background:${col3}"></i>los tres primeros</span><span><i class="lin" style="background:${col5}"></i>los cinco primeros</span></div></header>
          <p class="sub">Los primeros de cada año (cambian con el tiempo); la ventana dice quiénes eran.</p><div class="g" id="g-cuotas"></div></section>
        <section class="tarj t-hhi"><header><h3>Índice de Herfindahl-Hirschman (HHI)</h3></header><p class="sub">Suma de los cuadrados de las cuotas de todos los territorios × 10 000: 10 000 = un solo territorio; cuanto más bajo, más repartido.</p><div class="g" id="g-hhi"></div></section>
        <section class="tarj t-n"><header><h3>Territorios con cifra</h3></header><p class="sub">Cuántos territorios tienen cifra positiva cada año; por debajo de tres no se calculan cuotas.</p><div class="g" id="g-n"></div></section>
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${notaMundo(f)} ${REGLA_CUOTA} HHI = Σ cuota² × 10 000 sobre todos los territorios con cifra; «equivale a N territorios iguales» = 10 000 ÷ HHI. Las entidades históricas cuentan como un territorio. ${V.marcar ? 'Trazo claro punteado: años en que la parte estimada por la base pesa la mitad o más del total. ' : ''}${notaCobertura(o)}</p>`;
    ACT.dibujar = () => {
      const gv = (k) => (a) => { const s = S.get(a); return s ? { v: s[k], e: o.estMundo(a) } : null; };
      if (!S.size) { vacio(document.getElementById('g-cuotas'), 'Ningún año tiene cifra positiva de al menos tres territorios: con uno o dos, la «cuota» diría solo quién declaró.'); vacio(document.getElementById('g-hhi'), '—'); }
      else {
        grafLineas(document.getElementById('g-cuotas'), {
          series: [{ nombre: 'Cinco primeros', color: col5, val: gv('c5') }, { nombre: 'Tres primeros', color: col3, val: gv('c3') }, { nombre: 'El primero', color: col1, val: gv('c1') }],
          a0, a1, pct: true, yMax: 1, rotulos: !movil(),
          tipHtml: (a) => {
            const s = S.get(a); if (!s) return `<b>${a}</b><br><span class="gris">menos de tres territorios con cifra</span>`;
            return `<b>${a}</b> · ${nT(o.np(a))} con cifra<br>El primero: <span class="n">${pct(s.c1, 1)}</span> · tres: <span class="n">${pct(s.c3, 1)}</span> · cinco: <span class="n">${pct(s.c5, 1)}</span><br>`
              + s.r.slice(0, 5).map((x, i) => `${i + 1}. ${esc(nombreT(x.id))} ${pct(x.v / s.d, 1)} <span class="gris">${ESTADO[x.e]?.t || ''}</span>`).join('<br>')
              + (o.estFrac(a) != null ? `<br><span class="gris">Parte estimada del total: ${pct(o.estFrac(a), 0)}</span>` : '');
          },
        });
        grafLineas(document.getElementById('g-hhi'), {
          series: [{ nombre: 'HHI', color: CF, val: gv('hhi') }], a0, a1, unidad: '', yU: 'HHI', yMax: Math.max(1000, ...[...S.values()].map((s) => s.hhi)),
          yFmt: (d) => num(d, 0), rotulos: false,
          tipHtml: (a) => { const s = S.get(a); return s ? `<b>${a}</b><br>HHI: <span class="n">${num(s.hhi, 0)}</span><br><span class="gris">equivale a ${num(10000 / s.hhi, 1)} territorios iguales · ${o.np(a)} con cifra</span>` : `<b>${a}</b><br><span class="gris">menos de tres territorios con cifra</span>`; },
        });
      }
      grafLineas(document.getElementById('g-n'), {
        series: [{ nombre: 'Territorios', color: '#5f6873', val: (a) => ({ v: o.np(a), e: '.' }), area: true }], a0, a1, unidad: '', yU: 'territorios',
        yFmt: (d) => num(d, 0), rotulos: false, marcarEst: false, linea3: true,
        tipHtml: (a) => `<b>${a}</b><br><span class="n">${o.np(a)}</span> territorios con cifra positiva<br><span class="gris">${o.nc(a)} con alguna cifra (incluidos ceros)</span>`,
      });
    };
  }

  // ═════════ 04 · Exportadores ═════════
  // (a) ranking del año con su cuota; (b) cuota en el tiempo de los primeros (líneas o 100 % apilado) con (c) la banda del
  // relevo debajo, en la misma regla de años; (d) bruta o neta; (e) exportado ÷ extraído de los primeros del año.
  const ratioTxt = (q) => (q == null || !isFinite(q) ? '—' : q <= 2 ? pct(q, q < 0.1 ? 1 : 0) : `${num(q, q < 10 ? 1 : 0)} veces`);
  function pExport(el) {
    const netaOk = !!calcExp('neta');
    if (V.expModo === 'neta' && !netaOk) V.expModo = 'bruta';
    const neta = V.expModo === 'neta', o = calcExp(V.expModo);
    if (!o) { el.innerHTML = cabPanel(4, 'Exportadores', 'La base no trae exportaciones de esta serie', '') + '<div class="pr-pcuerpo sin-comercio"><p>Sin exportaciones en la misma base física.</p></div>'; return; }
    const ox = calc('exportaciones'), om = calc('importaciones'), op = calc('produccion');
    const a0 = o.a0, a1 = o.a1;
    let a = V.anioX && V.anioX >= a0 && V.anioX <= a1 ? V.anioX : a1;
    const quien = neta ? 'exportador neto' : 'exportador', quienes = neta ? 'exportadores netos' : 'exportadores';
    const verbo = P.extraccion ? 'extrae' : 'produce', extr = P.extraccion ? 'extracción' : 'producción';
    // título: el último año con cifra de al menos tres exportadores
    let aT = a1; while (aT > a0 && !o.ok(aT)) aT--;
    let titulo = `Ningún año tiene cifra de al menos tres ${quienes}`;
    if (o.ok(aT)) {
      const r = o.rank(aT), d = o.tot(aT);
      titulo = `${esc(nombreT(r[0].id))}<em>, primer ${quien} en ${aT}:</em> ${pct(r[0].v / d, 0)} <em>del total;</em> `
        + (r.length > 5 ? `<em>los cinco primeros,</em> ${pct(Math.min(1, d3.sum(r.slice(0, 5), (x) => x.v) / d), 0)}` : `<em>solo ${r.length} con cifra</em>`);
    }
    const herr = segCtl('Vista', 'xv', [['carrera', 'Carrera'], ['puestos', 'Puestos'], ['cuotas', 'Cuotas']], V.xv)
      + segCtl('Exportación', 'expModo', [['bruta', 'Bruta'], ['neta', 'Neta', !netaOk]], V.expModo)
      + (V.xv === 'cuotas' ? segCtl('Cuotas', 'expVista', [['lineas', 'Líneas'], ['apilado', 'Apiladas 100 %']], V.expVista) : '') + chkMarcar();
    // los primeros de la gráfica de cuotas: los que encabezaron algún año y, hasta K, los de mayor cifra acumulada
    const K = movil() ? 5 : 6;
    const pp = pesosDe(o).filter((t) => t.max > 0);
    const top = pp.filter((t) => t.lider > 0).sort((p, q) => q.lider - p.lider).slice(0, K);
    for (const t of pp.slice().sort((p, q) => q.acum - p.acum)) { if (top.length >= K) break; if (!top.includes(t)) top.push(t); }
    top.sort((p, q) => q.acum - p.acum);
    const colsTop = coloresLocales(top.map((t) => t.id));
    const colX = (id) => COLOR.get(id) || colsTop.get(id) || GRIS;
    // ocho tintas para todo el estudio: si se acaban, como mucho una línea gris (con rótulo); las demás van en «Resto»
    { let gris = 0; const quedan = top.filter((t) => colX(t.id) !== GRIS || ++gris === 1); top.splice(0, top.length, ...quedan); }
    const aviso = esFosil ? `<p class="pr-xaviso"><b>Fósiles.</b> La exportación de la base lleva derivados y la reexportación de los centros de refino y de puerto; para medir quién exporta lo que extrae se usa la neta (exportaciones − importaciones), vista de partida.${neta ? '' : ' <b>Ahora ves la bruta.</b>'}</p>` : '';
    const subQ = op ? `Mismo territorio, producto y base física. Pasada la raya del 100 %, ${neta ? 'el saldo supera' : 'exporta más de'} lo que ${verbo} (existencias, reexportación${esFosil ? ', derivados' : ''}…).` : '';
    const pieComun = `${neta ? 'Exportación neta = exportaciones − importaciones del mismo producto, solo donde el territorio tiene las dos cifras ese año; su cuota es el saldo ÷ la suma de los saldos positivos (los exportadores netos).' : 'Cuota = exportación del territorio ÷ suma de las exportaciones de los territorios con cifra ese año, no el total mundial de la base.'} Cuotas solo con cifra positiva de al menos tres territorios.`;
    if (V.xv === 'carrera') { vistaCarrera(); return; }
    if (V.xv === 'puestos') { vistaPuestos(); return; }
    el.innerHTML = cabPanel(4, 'Exportadores', titulo, herr) + `
      <div class="pr-pcuerpo p-export${aviso ? ' con-aviso' : ''}">
        ${aviso}
        <section class="tarj t-xrank"><header><h3 id="xr-t"></h3></header><p class="rank-tot" id="xr-tot"></p><div class="rank-lista" id="xr"></div></section>
        <section class="tarj t-xq"><header><h3 id="xq-t"></h3></header>${op ? `<p class="sub">${subQ}</p><div class="g" id="g-xq"></div>` : `<p class="nota xq-sin">${sinExtraccion()}</p>`}</section>
        <section class="tarj t-xc"><header><h3>Cuota de la exportación ${neta ? 'neta ' : ''}mundial</h3><div class="ley" id="ley-xc"></div></header>
          <p class="sub">${neta ? 'Saldo de cada uno ÷ suma de los saldos positivos del año' : 'Exportación de cada uno ÷ suma de todos los territorios con cifra'}; los que encabezaron algún año y los mayores en el acumulado.</p>
          <div class="g" id="g-xc"></div>
          <p class="sub xrel-t">El relevo del primer ${quien} · rayado: años con cifra de menos de tres territorios</p><div class="g g-xrel" id="g-xrel"></div></section>
        ${barraAnios('barra-x', a0, a1, a, `Hasta ${a1}: último año con cobertura suficiente de las exportaciones${neta ? ' y las importaciones' : ''}.`)}
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${neta ? 'Exportación neta = exportaciones − importaciones del mismo producto, solo donde el territorio tiene las dos cifras ese año; su cuota es el saldo ÷ la suma de los saldos positivos (los exportadores netos).' : 'Cuota = exportación del territorio ÷ suma de las exportaciones de los territorios con cifra ese año, no el total mundial de la base (se da aparte cuando difiere).'} Cuotas solo con cifra positiva de al menos tres territorios. ${op ? `Exportado ÷ ${P.extraccion ? 'extraído' : 'producido'} = ${neta ? 'saldo' : 'exportación'} ÷ ${extr} del mismo territorio y año. ` : ''}${V.marcar ? 'Rayado: cifra estimada por la base (en neta, si lo es una de las dos). ' : ''}Las cuotas van en escala lineal.</p>`;
    document.getElementById('ley-xc').innerHTML = top.map((t) => `<span><i class="lin" style="background:${colX(t.id)}"></i>${esc(corta(nombreT(t.id), 20))}</span>`).join('')
      + (V.expVista === 'apilado' ? '<span><i style="background:#d9d4c9"></i>Resto</span>' : '');

    function tipX(id, an) {
      const s = o.terr[id], v = valor(s, an);
      let h = `<b>${esc(nombreT(id))}</b> <span class="gris">${an}</span><br>`;
      if (neta) {
        const sx = ox.terr[id], sm = om?.terr[id];
        h += `Exportaciones: <span class="n">${cantidad(valor(sx, an), P.unidad)}</span> <span class="gris">${ESTADO[estado(sx, an)]?.t || ''}</span><br>`
          + `Importaciones: <span class="n">${cantidad(valor(sm, an), P.unidad)}</span> <span class="gris">${ESTADO[estado(sm, an)]?.t || ''}</span><br>`
          + (v == null ? '<span class="gris">sin las dos cifras este año</span>' : `Saldo: <span class="n">${cantidad(v, P.unidad)}</span> (${v > 0 ? 'exportador neto' : v < 0 ? 'importador neto' : 'saldo nulo'})`);
      } else h += v == null ? '<span class="gris">sin cifra este año</span>' : `Exportación: <span class="n">${cantidad(v, P.unidad)}</span> <span class="gris">${ESTADO[estado(s, an)]?.t || ''}</span>`;
      if (v > 0 && o.ok(an)) h += `<br>${pct(v / o.tot(an), 1)} de la exportación ${neta ? 'neta ' : ''}mundial · n.º ${o.rank(an).findIndex((x) => x.id === id) + 1}`;
      if (op) {
        const sp = op.terr[id], p = valor(sp, an);
        h += p != null ? `<br>${cap(extr)}: <span class="n">${cantidad(p, P.unidad)}</span> <span class="gris">${ESTADO[estado(sp, an)]?.t || ''}</span>`
          + (p > 0 && v != null ? `<br>${neta ? 'El saldo' : 'Exporta'} = <b>${ratioTxt(v / p)}</b> de lo que ${verbo}` : '')
          + (p > 0 && op.ok(an) ? ` <span class="gris">· ${pct(p / op.tot(an), 1)} de la ${extr} mundial</span>` : '')
          : `<br><span class="gris">Sin cifra de ${extr} este año</span>`;
      }
      if (esHist(id)) h += '<br><span class="gris">Territorio histórico de la base: su cifra no se reparte entre los países de hoy.</span>';
      return h;
    }
    function rankX(an) {
      const r = o.rank(an), cont = document.getElementById('xr');
      const n = movil() ? 10 : Math.max(4, Math.floor(cont.clientHeight / 26.5));
      document.getElementById('xr-t').textContent = `${neta ? 'Exportadores netos' : 'Primeros exportadores'} en ${an}`;
      const d = o.tot(an);
      let t = d ? `${neta ? 'Saldos positivos' : 'Suma'} de ${nT(o.np(an))}: <b>${cantidad(d, P.unidad)}</b>` : 'Sin cifras este año';
      const mb = ox.mundo(an);
      if (!neta && d && ox.deBase(an) && mb > 0 && Math.abs(mb - d) / mb > 0.005) t += ` · total de la base: <b>${cantidad(mb, P.unidad)}</b>${ox.parc.has(an) ? ' (parcial)' : ''}`;
      if (d && !o.ok(an)) t += ' · menos de tres: sin cuotas';
      document.getElementById('xr-tot').innerHTML = t;
      const ok = o.ok(an), mx = r[0]?.v || 1;
      cont.innerHTML = r.length ? r.slice(0, n + 2).map((x, i) => `<div class="rk" data-id="${esc(x.id)}" style="--c:${colX(x.id)}"><span class="pos">${i + 1}</span><span class="nm">${esc(nombreT(x.id))}${esHist(x.id) ? '<span class="h">histórico</span>' : ''}</span>
        <span class="v">${cantidad(x.v, P.unidad)}${ok ? ` <small>${cuota(x.v / d)}</small>` : ''}</span>
        <span class="b"><i class="${V.marcar && 'ez'.includes(x.e) ? 'est' : ''}" style="width:${(100 * x.v / mx).toFixed(1)}%"></i></span></div>`).join('')
        : `<p class="nota">Ningún ${quien} con cifra en ${an}.</p>`;
      recortar(cont, '.rk');
    }
    function ratioX(an) {
      document.getElementById('xq-t').textContent = `${neta ? 'Saldo exportador' : 'Exportado'} ÷ ${P.extraccion ? 'extraído' : 'producido'} en ${an}`;
      if (!op) return;
      const cont = document.getElementById('g-xq'), r = o.rank(an);
      if (!r.length) { vacio(cont, `Ningún ${quien} con cifra en ${an}.`); return; }
      const { svg, W, H } = lienzo(cont);
      const rowH = movil() ? 22 : Math.max(19, Math.min(26, (H - 18) / Math.min(r.length, 6)));
      const n = Math.max(1, Math.min(r.length, Math.floor((H - 18) / rowH)));
      const filas = r.slice(0, n).map((x) => { const s = op.terr[x.id], p = valor(s, an); return { ...x, p, ep: estado(s, an), q: p > 0 ? x.v / p : null }; });
      if (filas.every((f) => f.p == null)) {
        vacio(cont, `Ninguno de los primeros ${quienes} tiene cifra de ${extr} en ${an}.${an > op.a1 ? ` La ${extr} de esta serie llega, con cobertura suficiente, hasta ${op.a1}: mueve el año hacia atrás.` : ''}`);
        return;
      }
      const qMax = Math.min(2, Math.max(1, d3.max(filas, (f) => f.q ?? 0)));
      const wN = Math.min(W * 0.36, Math.max(60, d3.max(filas, (f) => anchoTexto(nombreT(f.id), 11.5)) + 12));
      const xL = wN, xR = W - 66;
      const sc = d3.scaleLinear([0, qMax], [xL, xR]);
      svg.append('defs').append('pattern').attr('id', 'p-est-x').attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
        .append('rect').attr('width', 2).attr('height', 5).attr('fill', '#fff').attr('opacity', 0.75);
      const y0 = 16, yN = y0 + n * rowH;
      const estrecho = xR - xL < 260;
      const marcas = qMax > 1.25 ? (estrecho ? [0, 1, 2] : [0, 0.5, 1, 1.5, 2]).filter((t) => t <= qMax + 1e-9) : estrecho ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1];
      const ge = svg.append('g').attr('class', 'eje');
      marcas.forEach((t) => {
        ge.append('line').attr('x1', sc(t)).attr('x2', sc(t)).attr('y1', y0 - 2).attr('y2', yN)
          .attr('stroke', t === 1 ? '#14181d' : '#ece8df').attr('stroke-dasharray', t === 1 ? '3,2' : null).attr('opacity', t === 1 ? 0.7 : 1);
        ge.append('text').attr('x', sc(t)).attr('y', 10).attr('text-anchor', t === 0 ? 'start' : 'middle').text(pct(t, 0));
      });
      filas.forEach((f, i) => {
        const y = y0 + i * rowH, yc = y + rowH / 2, hb = Math.min(11, rowH - 9);
        const g = svg.append('g').style('cursor', 'pointer');
        g.append('text').attr('x', xL - 8).attr('y', yc + 4).attr('text-anchor', 'end').attr('class', 's').attr('font-size', 11.5).attr('fill', '#14181d').text(ajusta(nombreT(f.id), wN - 12, 11.5));
        if (f.q == null) {
          g.append('text').attr('x', xL + 4).attr('y', yc + 4).attr('class', 's').attr('font-size', 11).attr('font-style', 'italic').attr('fill', '#8a929b')
            .text(f.p == null ? `sin cifra de ${extr} este año` : f.p === 0 ? `${extr} cero en la base` : `${extr} negativa en la base`);
        } else {
          const w = Math.max(1, sc(Math.min(f.q, qMax)) - xL), col = colX(f.id);
          g.append('rect').attr('x', xL).attr('y', yc - hb / 2).attr('width', w).attr('height', hb).attr('fill', col).attr('rx', 1.5);
          if (V.marcar && ('ez'.includes(f.e) || 'ez'.includes(f.ep))) g.append('rect').attr('x', xL).attr('y', yc - hb / 2).attr('width', w).attr('height', hb).attr('fill', 'url(#p-est-x)');
          if (f.q > qMax) g.append('path').attr('d', `M${xL + w + 1},${yc - hb / 2 - 1}L${xL + w + 8},${yc}L${xL + w + 1},${yc + hb / 2 + 1}Z`).attr('fill', col);
          g.append('text').attr('x', xR + 12).attr('y', yc + 4).attr('font-size', 11).attr('fill', '#39414a').text(f.q <= 2 ? ratioTxt(f.q) : `×${num(f.q, f.q < 10 ? 1 : 0)}`);
        }
        g.append('rect').attr('x', 0).attr('y', y).attr('width', W).attr('height', rowH).attr('fill', 'transparent')
          .on('pointermove', (ev) => tip(tipX(f.id, an), ev)).on('pointerleave', () => tip(null))
          .on('click', () => { location.href = `pais.html?id=${encodeURIComponent(f.id)}`; });
      });
    }
    function tipCuotas(an) {
      const tituloT = `<b>${an}</b> · cuota de la exportación ${neta ? 'neta ' : ''}mundial`;
      if (!o.ok(an)) return `${tituloT}<br><span class="gris">${o.np(an) ? `solo ${nT(o.np(an))} con cifra: sin cuotas` : 'sin cifras'}</span>`;
      const d = o.tot(an), r = o.rank(an);
      const filas = top.map((t) => ({ id: t.id, v: valor(o.terr[t.id], an), e: estado(o.terr[t.id], an) })).filter((x) => x.v > 0).sort((p, q) => q.v - p.v);
      let h = `${tituloT}<br>` + filas.map((x) => `<span style="color:${colX(x.id)}">■</span> ${esc(nombreT(x.id))}: <span class="n">${pct(x.v / d, 1)}</span> <span class="gris">${ESTADO[x.e]?.t || ''}</span>`).join('<br>');
      if (r[0] && !top.some((t) => t.id === r[0].id)) h += `<br>Primero del año: ${esc(nombreT(r[0].id))} ${pct(r[0].v / d, 1)}`;
      return h + `<br><span class="gris">${neta ? 'Saldos positivos' : 'Suma'}: ${cantidad(d, P.unidad)} · ${nT(o.np(an))}</span>`;
    }
    // ── carrera: los primeros exportadores, año a año (barras que se reordenan al reproducir) ──
    function vistaCarrera() {
      el.innerHTML = cabPanel(5, 'Exportadores', titulo, herr) + `
        <div class="pr-pcuerpo p-xrace${aviso ? ' con-aviso' : ''}">
          ${aviso}
          <section class="tarj t-race"><header><h3 id="race-t">${neta ? 'Exportadores netos' : 'Primeros exportadores'} en ${a}</h3><span class="rank-tot" id="race-s">&nbsp;</span></header><div class="g" id="g-race"></div></section>
          <section class="tarj t-xq"><header><h3 id="xq-t"></h3></header>${op ? `<p class="sub">${subQ}</p><div class="g" id="g-xq"></div>` : `<p class="nota xq-sin">${sinExtraccion()}</p>`}</section>
          <section class="tarj t-xmun"><header><h3>${neta ? 'Saldo de los exportadores netos' : 'Exportación de los territorios con cifra'}</h3></header><p class="sub">Suma de cada año${V.log ? ' · escala logarítmica' : ''}; la raya marca el año de la carrera.</p><div class="g" id="g-xmun"></div></section>
          ${barraAnios('barra-x', a0, a1, a, `Pulsa ▶ para ver la carrera hasta ${a1}, último año con cobertura suficiente de las exportaciones${neta ? ' y las importaciones' : ''}.`)}
        </div>
        <p class="pr-ppie"><b>Qué calcula el visor.</b> ${pieComun} Cada barra, la cifra del territorio en la base; el orden, de mayor a menor cada año. ${op ? `Exportado ÷ ${P.extraccion ? 'extraído' : 'producido'} = ${neta ? 'saldo' : 'exportación'} ÷ ${extr} del mismo territorio y año. ` : ''}${V.marcar ? 'Rayado: cifra estimada por la base. ' : ''}${notaLog()}</p>`;
      let R = null, mk = null;
      const raceInit = () => {
        const cont = document.getElementById('g-race');
        const { svg, W, H } = lienzo(cont);
        svg.append('defs').append('pattern').attr('id', 'p-est-r').attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
          .append('rect').attr('width', 2).attr('height', 5).attr('fill', '#fff').attr('opacity', 0.75);
        const wm = svg.append('text').attr('class', 'race-anio').attr('x', W - 12).attr('y', H - 12).attr('text-anchor', 'end').attr('font-size', clamp(Math.min(H / 3.6, W / 6), 40, 132));
        R = { svg, W, H, gEje: svg.append('g').attr('class', 'eje'), gB: svg.append('g'), wm };
      };
      function race(an, dur = 0) {
        if (!R) return;
        const { W, H } = R, top0 = 22;
        const rowH = clamp((H - top0 - 4) / 10, 21, 40), N = Math.max(3, Math.floor((H - top0 - 4) / rowH));
        const r = o.rank(an).slice(0, N), d = o.tot(an), ok = o.ok(an);
        const L = Math.min(W * 0.3, 176), xr = W - 116;
        const sc = d3.scaleLinear([0, r[0]?.v || 1], [L, xr]);
        document.getElementById('race-t').textContent = `${neta ? 'Exportadores netos' : 'Primeros exportadores'} en ${an}`;
        document.getElementById('race-s').innerHTML = d ? `${neta ? 'saldos positivos' : 'suma'} de ${nT(o.np(an))}: <b>${cantidad(d, P.unidad)}</b>${ok ? '' : ' · menos de tres: sin cuotas'}` : 'sin cifras este año';
        R.wm.text(an);
        R.gEje.selectAll('*').remove();
        sc.ticks(xr - L > 360 ? 4 : 2).filter((v) => v > 0).forEach((v) => {
          R.gEje.append('line').attr('x1', sc(v)).attr('x2', sc(v)).attr('y1', top0 - 5).attr('y2', top0 + N * rowH).attr('stroke', '#ece8df');
          R.gEje.append('text').attr('x', sc(v)).attr('y', 12).attr('text-anchor', 'middle').text(cantidad(v, P.unidad));
        });
        const y = (i) => top0 + i * rowH;
        const tr = (s) => (dur ? s.transition().duration(dur).ease(d3.easeLinear) : s);
        const sel = R.gB.selectAll('g.rb').data(r, (x) => x.id);
        const ent = sel.enter().append('g').attr('class', 'rb').attr('transform', `translate(0,${y(N)})`).attr('opacity', 0);
        ent.append('rect').attr('class', 'bar').attr('x', L).attr('y', 3).attr('height', rowH - 6).attr('width', 0).attr('rx', 2);
        ent.append('rect').attr('class', 'est').attr('x', L).attr('y', 3).attr('height', rowH - 6).attr('width', 0).attr('fill', 'url(#p-est-r)').attr('pointer-events', 'none');
        ent.append('text').attr('class', 'pos').attr('x', 2).attr('y', rowH / 2 + 4);
        ent.append('text').attr('class', 'nm s').attr('x', L - 8).attr('y', rowH / 2 + 4.5).attr('text-anchor', 'end');
        ent.append('text').attr('class', 'vl').attr('x', L + 6).attr('y', rowH / 2 + 4);
        ent.append('rect').attr('class', 'hit').attr('x', 0).attr('y', 0).attr('width', W).attr('height', rowH).attr('fill', 'transparent');
        const todos = ent.merge(sel);
        todos.select('rect.bar').attr('fill', (x) => colX(x.id));
        todos.select('text.pos').text((x, i) => i + 1);
        todos.select('text.nm').text((x) => ajusta(nombreT(x.id), L - 30, 12.5));
        todos.select('text.vl').text((x) => `${cantidad(x.v, P.unidad)}${ok ? ` · ${cuota(x.v / d)}` : ''}`);
        tr(todos).attr('transform', (x, i) => `translate(0,${y(i)})`).attr('opacity', 1);
        tr(todos.select('rect.bar')).attr('width', (x) => Math.max(1, sc(x.v) - L));
        tr(todos.select('rect.est')).attr('width', (x) => (V.marcar && 'ez'.includes(x.e) ? Math.max(1, sc(x.v) - L) : 0));
        tr(todos.select('text.vl')).attr('x', (x) => sc(x.v) + 6);
        todos.select('rect.hit').on('pointermove', (ev, x) => tip(tipX(x.id, an), ev)).on('pointerleave', () => tip(null))
          .on('click', (ev, x) => { location.href = `pais.html?id=${encodeURIComponent(x.id)}`; });
        if (dur) sel.exit().transition().duration(dur).attr('transform', `translate(0,${y(N)})`).attr('opacity', 0).remove(); else sel.exit().remove();
        R.svg.selectAll('text.vacio').remove();
        if (!r.length) R.svg.append('text').attr('class', 's vacio').attr('x', L).attr('y', top0 + 20).attr('fill', '#5f6873').text(`Ningún ${quien} con cifra en ${an}.`);
      }
      const anim = animador(document.getElementById('barra-x'), a0, a1, (an, dur) => { a = an; V.anioX = an; race(an, dur ? 330 : 0); ratioX(an); mk?.(an); }, 360);
      ACT.parar = anim.parar;
      ACT.dibujar = () => {
        raceInit(); race(a); ratioX(a);
        const res = grafLineas(document.getElementById('g-xmun'), {
          series: [{ nombre: neta ? 'Saldos positivos' : 'Exportación', color: COLF.exportaciones, val: (an) => ({ v: o.tot(an), e: '.' }), area: true }],
          a0, a1, unidad: P.unidad, log: V.log, rotulos: false, marcarEst: false,
          tipHtml: (an) => `<b>${an}</b><br>${neta ? 'Saldos positivos' : 'Suma de las exportaciones'}: <span class="n">${cantidad(o.tot(an), P.unidad)}</span><br><span class="gris">${nT(o.np(an))} con cifra</span>`,
        });
        mk = res ? marcador(res) : null; mk?.(a);
      };
    }
    // ── puestos: la clasificación de los primeros exportadores en el tiempo (gráfico de puestos) ──
    function vistaPuestos() {
      const okA = d3.range(a0, a1 + 1).filter((an) => o.ok(an));
      const b0 = okA[0], b1 = okA[okA.length - 1];
      const paso = okA.length ? [1, 2, 5, 10].find((p) => (b1 - b0) / p <= 36) || 10 : 1;
      const K = movil() ? 8 : 10;
      el.innerHTML = cabPanel(5, 'Exportadores', titulo, herr) + `
        <div class="pr-pcuerpo p-xbump${aviso ? ' con-aviso' : ''}">
          ${aviso}
          <section class="tarj t-bump"><header><h3>Puesto de los ${K} primeros ${quienes}${paso > 1 ? `, un año de cada ${paso}` : ''}</h3><div class="ley" id="bump-ley"></div></header>
            <p class="sub">Cada línea, un territorio; sale del dibujo cuando cae del puesto ${K}. En color, los territorios con color propio en el estudio; en gris, el resto. Pasa el ratón para seguir uno.</p><div class="g" id="g-bump"></div></section>
        </div>
        <p class="pr-ppie"><b>Qué calcula el visor.</b> Puesto = orden de los territorios por su ${neta ? 'saldo exportador' : 'exportación'} de cada año, de mayor a menor, solo en años con cifra positiva de al menos tres territorios; se toma un año de cada ${paso}${paso > 1 ? ', más el primero y el último' : ''}. ${pieComun}</p>`;
      ACT.dibujar = () => {
        const cont = document.getElementById('g-bump');
        if (!okA.length) { vacio(cont, `Ningún año tiene cifra positiva de al menos tres ${quienes}.`); return; }
        const ys = okA.filter((an) => an === b0 || an === b1 || (an % paso === 0 && an - b0 >= paso / 2 && b1 - an >= paso / 2));
        const rk = new Map(ys.map((an) => [an, new Map(o.rank(an).slice(0, K).map((x, i) => [x.id, { i: i + 1, v: x.v, e: x.e }]))]));
        const ids = [...new Set(ys.flatMap((an) => [...rk.get(an).keys()]))];
        const S = ids.map((id) => ({ id, col: colX(id), pts: ys.map((an) => ({ an, ...(rk.get(an).get(id) || { i: null }) })) }))
          .sort((p, q) => (p.col === GRIS) - (q.col === GRIS));
        const { svg, W, H } = lienzo(cont);
        const wR = Math.min(176, W * 0.24), m = { t: 8, r: wR, b: 24, l: 30 };
        const x = d3.scaleLinear([b0, b1], [m.l + 8, W - m.r - 10]);
        const y = d3.scaleLinear([1, K], [m.t + 9, H - m.b - 10]);
        const ge = svg.append('g').attr('class', 'eje');
        for (let i = 1; i <= K; i++) {
          ge.append('line').attr('x1', m.l + 2).attr('x2', W - m.r - 4).attr('y1', Math.round(y(i)) + 0.5).attr('y2', Math.round(y(i)) + 0.5).attr('stroke', '#f1eee7');
          ge.append('text').attr('x', m.l - 4).attr('y', y(i) + 4).attr('text-anchor', 'end').text(`${i}.º`);
        }
        ejeX(svg, x, H - m.b, b0, b1);
        const linea = d3.line().defined((p) => p.i != null).curve(d3.curveBumpX).x((p) => x(p.an)).y((p) => y(p.i));
        const gS = svg.append('g');
        const grupos = gS.selectAll('g.bs').data(S, (s) => s.id).join('g').attr('class', 'bs');
        grupos.append('path').attr('d', (s) => linea(s.pts)).attr('fill', 'none').attr('stroke', (s) => (s.col === GRIS ? '#cfc9bd' : s.col))
          .attr('stroke-width', (s) => (s.col === GRIS ? 1.3 : 2.6)).attr('stroke-linecap', 'round');
        grupos.selectAll('circle').data((s) => s.pts.filter((p) => p.i != null).map((p) => ({ ...p, s }))).join('circle')
          .attr('cx', (p) => x(p.an)).attr('cy', (p) => y(p.i)).attr('r', (p) => (p.s.col === GRIS ? 2 : 3.4))
          .attr('fill', (p) => (V.marcar && 'ez'.includes(p.e) ? '#fff' : p.s.col === GRIS ? '#bdb6a9' : p.s.col)).attr('stroke', (p) => (V.marcar && 'ez'.includes(p.e) ? (p.s.col === GRIS ? '#bdb6a9' : p.s.col) : '#fff')).attr('stroke-width', 1.2);
        // nombres: a la derecha los del último año; en medio, donde termina cada línea de color que cae antes
        const gL = svg.append('g').attr('pointer-events', 'none');
        const fin_ = rk.get(b1);
        for (const [id, q] of fin_) {
          const col = colX(id);
          gL.append('rect').attr('x', W - m.r + 2).attr('y', y(q.i) - 1.5).attr('width', 8).attr('height', 3).attr('fill', col === GRIS ? '#bdb6a9' : col);
          gL.append('text').attr('class', 's').attr('x', W - m.r + 14).attr('y', y(q.i) + 4).attr('font-size', 12).attr('fill', C_TINTA).text(ajusta(nombreT(id), m.r - 18, 12));
        }
        const ocup = [];
        S.filter((s) => s.col !== GRIS && !fin_.has(s.id)).forEach((s) => {
          const u = [...s.pts].reverse().find((p) => p.i != null);
          if (u) ocup.push(...colocar(gL, [{ x: x(u.an), y: y(u.i), r: 4, texto: corta(nombreT(s.id), 18) }], W - m.r, H - m.b, { fs: 11, ocupadas: ocup }).slice(ocup.length));
        });
        // seguir un territorio
        const todos = S.flatMap((s) => s.pts.filter((p) => p.i != null).map((p) => ({ ...p, s })));
        const del = d3.Delaunay.from(todos, (p) => x(p.an), (p) => y(p.i));
        const aro = svg.append('circle').attr('r', 6).attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.4).style('display', 'none').attr('pointer-events', 'none');
        svg.append('rect').attr('x', m.l).attr('y', 0).attr('width', W - m.l - m.r).attr('height', H - m.b).attr('fill', 'transparent')
          .on('pointermove', (ev) => {
            const [mx, my] = d3.pointer(ev), p = todos[del.find(mx, my)];
            if (!p || Math.hypot(x(p.an) - mx, y(p.i) - my) > 28) { aro.style('display', 'none'); grupos.attr('opacity', 1); tip(null); return; }
            grupos.attr('opacity', (s) => (s.id === p.s.id ? 1 : 0.18));
            aro.attr('cx', x(p.an)).attr('cy', y(p.i)).style('display', null);
            const d = o.tot(p.an);
            tip(`<b>${esc(nombreT(p.s.id))}</b> <span class="gris">${p.an}</span><br>Puesto <span class="n">${p.i}.º</span> · ${cantidad(p.v, P.unidad)} · ${cuota(p.v / d)} <span class="gris">${ESTADO[p.e]?.t || ''}</span><br><span class="gris">en el top ${K} en ${p.s.pts.filter((q) => q.i != null).length} de los ${ys.length} años tomados · mejor puesto: ${d3.min(p.s.pts, (q) => q.i)}.º</span><br><span class="gris">pulsa para ver su ficha</span>`, ev);
          })
          .on('pointerleave', () => { aro.style('display', 'none'); grupos.attr('opacity', 1); tip(null); })
          .on('click', (ev) => { const [mx, my] = d3.pointer(ev), p = todos[del.find(mx, my)]; if (p && Math.hypot(x(p.an) - mx, y(p.i) - my) <= 28) location.href = `pais.html?id=${encodeURIComponent(p.s.id)}`; });
        document.getElementById('bump-ley').innerHTML = S.filter((s) => s.col !== GRIS).slice(0, 8).map((s) => `<span><i class="lin" style="background:${s.col}"></i>${esc(corta(nombreT(s.id), 18))}</span>`).join('')
          + (S.some((s) => s.col === GRIS) ? '<span><i class="lin" style="background:#cfc9bd"></i>resto</span>' : '');
      };
    }
    let marcas = [];
    const marcarAnio = (an) => marcas.forEach((m) => m(an));
    ACT.dibujar = () => {
      rankX(a); ratioX(a);
      const cont = document.getElementById('g-xc');
      let res = null;
      if (!top.length) vacio(cont, `Ningún año tiene cifra positiva de al menos tres ${quienes}: con uno o dos, la «cuota» diría solo quién declaró.`);
      else if (V.expVista === 'apilado') {
        const capas = top.map((t) => ({ nombre: nombreT(t.id), color: colX(t.id), val: (an) => (o.ok(an) ? Math.max(0, valor(o.terr[t.id], an) || 0) : 0) }));
        capas.push({ nombre: 'Resto', color: '#d9d4c9', val: (an) => (o.ok(an) ? Math.max(0, o.tot(an) - d3.sum(top, (t) => Math.max(0, valor(o.terr[t.id], an) || 0))) : 0) });
        res = grafApiladas(cont, { capas, a0, a1, pct100: true, tipHtml: tipCuotas });
      } else {
        res = grafLineas(cont, {
          series: top.map((t) => ({ nombre: nombreT(t.id), color: colX(t.id), grosor: 1.8,
            val: (an) => { if (!o.ok(an)) return null; const v = valor(o.terr[t.id], an); return v > 0 ? { v: v / o.tot(an), e: estado(o.terr[t.id], an) } : null; } })),
          a0, a1, pct: true, rotulos: !movil(), tipHtml: tipCuotas,
        });
      }
      const rb = grafRelevo(document.getElementById('g-xrel'), o, relevoDe(o), a0, a1, { M: res?.M, col: colX });
      marcas = [res, rb].filter(Boolean).map(marcador);
      marcarAnio(a);
    };
    const anim = animador(document.getElementById('barra-x'), a0, a1, (an) => { a = an; V.anioX = an; rankX(an); ratioX(an); marcarAnio(an); });
    ACT.parar = anim.parar;
    const lista = document.getElementById('xr');
    lista.addEventListener('click', (ev) => { const d = ev.target.closest('.rk'); if (d) location.href = `pais.html?id=${encodeURIComponent(d.dataset.id)}`; });
    lista.addEventListener('pointermove', (ev) => { const d = ev.target.closest('.rk'); if (d) tip(tipX(d.dataset.id, a), ev); else tip(null); });
    lista.addEventListener('pointerleave', () => tip(null));
  }
  function sinExtraccion() {
    let t = `La base no trae ${P.extraccion ? 'la extracción' : 'la producción'} de esta serie en la misma base física: no se puede dividir lo exportado por lo ${P.extraccion ? 'extraído' : 'producido'}.`;
    if (P.base === 'minerales' && !P.agregado_visor) {
      const ext = I.productos.find((p) => p.base === 'minerales' && !p.agregado_visor && p.material === P.material && p.id !== P.id && p.extraccion && p.flujos.includes('produccion'));
      if (ext) t += ` La extracción de ${esc(P.nombre.toLowerCase())} está en otra serie y otra base física (${enlaceP(ext.id)}): no se mezclan.`;
    } else if (P.base === 'agricultura' && !P.extraccion) t += ' Es un producto comerciado (derivado o de origen animal): la base agraria no trae su producción.';
    return t;
  }

  // ═════════ 05 · Comercio y consumo ═════════
  function pComercio(el) {
    if (!hayComercio) { el.innerHTML = cabPanel(5, 'Comercio y consumo', 'La base no trae comercio de esta serie', '') + '<div class="pr-pcuerpo sin-comercio"><p>Sin exportaciones ni importaciones en la misma base física.</p></div>'; return; }
    const fx = calc('exportaciones'), fm = calc('importaciones'), fp = calc('produccion');
    if (!fx && !fm) { el.innerHTML = cabPanel(5, 'Comercio y consumo', 'Sin cifras de comercio', '') + '<div class="pr-pcuerpo sin-comercio"><p>La base no trae cifras de exportaciones ni importaciones de esta serie.</p></div>'; return; }
    const flujosM = FL.filter((f) => calc(f));
    const a0 = d3.min(flujosM, (f) => calc(f).a0), a1 = d3.max(flujosM, (f) => calc(f).a1);
    // años del saldo: los comunes a exportaciones e importaciones
    const s0 = fx && fm ? Math.max(fx.a0, fm.a0) : (fx || fm).a0, s1 = fx && fm ? Math.min(fx.a1, fm.a1) : (fx || fm).a1;
    const rangoOk = s1 >= s0;
    let aC = V.anioC && V.anioC >= s0 && V.anioC <= s1 ? V.anioC : s1;
    // título: cuánto de la producción mundial cruzó fronteras en el último año común
    let titulo = `Exportaciones, importaciones${FL.includes('consumo') ? ' y consumo aparente' : ''}`;
    const xn = esFosil ? calcExp('neta') : null;
    if (xn && fp) {
      // fósiles: la exportación bruta lleva derivados y reexportación; el título usa el saldo de los exportadores netos
      const aT = Math.min(xn.a1, fp.a1), vx = xn.tot(aT), vp = fp.mundo(aT);
      if (vx != null && vp > 0) titulo = `En ${aT} el saldo de los exportadores netos <em>equivalía al</em> ${pct(vx / vp, 0)} <em>de la producción mundial</em>`;
    } else if (fx && fp) {
      const aT = Math.min(fx.a1, fp.a1), vx = fx.mundo(aT), vp = fp.mundo(aT);
      if (vx != null && vp > 0) titulo = `En ${aT} se exportó <em>el equivalente al</em> ${pct(vx / vp, 0)} <em>de la producción mundial</em>`;
    }
    const topOpts = optFlujos(FL.filter((f) => f !== 'produccion' && calc(f)));
    if (!topOpts.some(([v]) => v === V.topFlujo)) V.topFlujo = topOpts[0]?.[0];
    const herr = segCtl('Mayores en', 'topFlujo', topOpts, V.topFlujo) + segCtl('Escala', 'log', [['1', 'Log.'], ['0', 'Lineal']], V.log ? '1' : '0')
      + (fx && fm ? segCtl('Barras', 'balance', [['saldo', 'Saldo neto'], ['brutos', 'Brutos']], V.balance) : '') + chkMarcar();
    el.innerHTML = cabPanel(5, 'Comercio y consumo', titulo, herr) + `
      <div class="pr-pcuerpo p-comercio">
        <section class="tarj t-cmundo"><header><h3>Mundo</h3><div class="ley">${flujosM.map((f) => `<span><i class="lin" style="background:${COLF[f]}"></i>${FLUJO_CORTO[f]}</span>`).join('')}</div></header>
          <p class="sub">Cada flujo hasta su último año con cobertura suficiente. Exportaciones e importaciones mundiales no tienen por qué cuadrar: no las declaran los mismos territorios.</p><div class="g" id="g-cm"></div></section>
        <section class="tarj t-ctop"><header><h3>Los cinco mayores en ${NOMBRE_FLUJO_MIN[V.topFlujo] || ''}</h3><div class="ley" id="ley-ctop"></div></header><div class="g" id="g-ct"></div></section>
        <section class="tarj t-saldo"><header><h3 id="saldo-t"></h3></header><p class="sub" id="saldo-s"></p><div class="g" id="g-saldo"></div></section>
        ${rangoOk ? barraAnios('barra-com', s0, s1, aC, 'Año de las barras; los años salen de los comunes a exportaciones e importaciones con cobertura suficiente.') : ''}
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${new Set(flujosM.map((f) => D.mundo?.[f]?.nota || '')).size === 1 ? notaMundo(flujosM[0]) : `Totales mundiales: ${flujosM.map((f) => `${FLUJO_CORTO[f].toLowerCase()}, ${(D.mundo?.[f]?.nota || 'suma de los territorios calculada por el visor')}`).join('; ')}.`} Saldo neto = exportaciones − importaciones, solo donde el territorio tiene las dos cifras ese año${xn ? '; el título suma los saldos positivos (exportadores netos) y los divide por la producción mundial' : ''}. ${P.base === 'agricultura' ? 'Consumo aparente = producción + importaciones − exportaciones (lo calcula el visor con las cifras de la base, donde están las tres).' : 'El consumo aparente lo trae calculado la propia base.'} ${notaLog()}Los primeros exportadores, su cuota y cuánto exportan de lo que extraen: panel Exportadores.</p>`;
    function dibSaldo() {
      const cont = document.getElementById('g-saldo');
      if (!rangoOk) { vacio(cont, 'Exportaciones e importaciones no coinciden en ningún año con cobertura suficiente.'); return; }
      const a = aC;
      const filas = [];
      const ids = new Set([...Object.keys(fx?.terr || {}), ...Object.keys(fm?.terr || {})]);
      for (const id of ids) {
        const x = valor(fx?.terr[id], a), m = valor(fm?.terr[id], a);
        filas.push({ id, x, m, ex: estado(fx?.terr[id], a), em: estado(fm?.terr[id], a) });
      }
      const ambos = filas.filter((r) => r.x != null && r.m != null);
      let modo = fx && fm ? V.balance : 'brutos';
      let aviso = '';
      if (modo === 'saldo' && ambos.length < 4) { modo = 'brutos'; aviso = ` Solo ${ambos.length} territorios tienen las dos cifras en ${a}: se enseñan los flujos brutos.`; }
      if (modo === 'saldo') {
        document.getElementById('saldo-t').textContent = `Saldo neto en ${a}: exportaciones − importaciones`;
        document.getElementById('saldo-s').textContent = `Arriba los mayores exportadores netos, abajo los mayores importadores netos. ${ambos.length} territorios tienen las dos cifras.`;
        grafSaldo(cont, ambos.map((r) => ({ ...r, s: r.x - r.m })), a);
      } else {
        document.getElementById('saldo-t').textContent = `Exportaciones e importaciones en ${a}`;
        document.getElementById('saldo-s').textContent = `Los mayores de cada lado, cada uno con su cifra bruta.${aviso}`;
        grafBrutos(cont, filas, a);
      }
    }
    function grafSaldo(cont, rows, a) {
      const { svg, W, H } = lienzo(cont);
      const pos = rows.filter((r) => r.s > 0).sort((p, q) => q.s - p.s), neg = rows.filter((r) => r.s < 0).sort((p, q) => p.s - q.s);
      const filasMax = Math.max(4, Math.floor((H - 24) / 19));
      const k = Math.max(2, Math.floor((filasMax - 1) / 2));
      const lista = [...pos.slice(0, k), null, ...neg.slice(0, k).reverse()];
      const h = Math.min(22, (H - 24) / lista.length);
      const x0 = W / 2, mx = d3.max(rows, (r) => Math.abs(r.s)) || 1;
      const L = W / 2 - 74;
      const sc = (v) => (Math.abs(v) / mx) * L;
      svg.append('line').attr('x1', x0).attr('x2', x0).attr('y1', 0).attr('y2', H).attr('stroke', '#c9c4b8');
      const colX = COLF.exportaciones, colM = COLF.importaciones;
      lista.forEach((r, i) => {
        const y = 20 + i * h;
        if (!r) { svg.append('text').attr('x', x0).attr('y', y + h / 2 + 4).attr('text-anchor', 'middle').attr('font-size', 10.5).attr('fill', '#8a929b').text('· · ·'); return; }
        const w = sc(r.s), est = V.marcar && ('ez'.includes(r.ex) || 'ez'.includes(r.em));
        const g = svg.append('g').style('cursor', 'pointer');
        const bx = r.s > 0 ? x0 + 1 : x0 - 1 - w;
        g.append('rect').attr('x', bx).attr('y', y + 2).attr('width', Math.max(1, w)).attr('height', h - 4).attr('fill', r.s > 0 ? colX : colM).attr('rx', 1.5);
        if (est) g.append('rect').attr('x', bx).attr('y', y + 2).attr('width', Math.max(1, w)).attr('height', h - 4).attr('fill', 'url(#p-est-s)');
        const nm = ajusta(nombreT(r.id), W / 2 - 10, 11.5);
        g.append('text').attr('x', r.s > 0 ? x0 - 6 : x0 + 6).attr('y', y + h / 2 + 4).attr('text-anchor', r.s > 0 ? 'end' : 'start')
          .attr('class', 's').attr('font-size', 11.5).attr('fill', '#14181d').text(nm);
        g.append('text').attr('x', r.s > 0 ? bx + w + 4 : bx - 4).attr('y', y + h / 2 + 3.5).attr('text-anchor', r.s > 0 ? 'start' : 'end')
          .attr('font-size', 10.5).attr('fill', '#4a535c').text(cantidad(r.s, P.unidad));
        g.append('rect').attr('x', 0).attr('y', y).attr('width', W).attr('height', h).attr('fill', 'transparent')
          .on('pointermove', (ev) => tip(`<b>${esc(nombreT(r.id))}</b> <span class="gris">${a}</span><br>Exportaciones: <span class="n">${cantidad(r.x, P.unidad)}</span> <span class="gris">${ESTADO[r.ex]?.t || ''}</span><br>Importaciones: <span class="n">${cantidad(r.m, P.unidad)}</span> <span class="gris">${ESTADO[r.em]?.t || ''}</span><br>Saldo: <span class="n">${cantidad(r.s, P.unidad)}</span> (${r.s > 0 ? 'exportador neto' : 'importador neto'})`, ev))
          .on('pointerleave', () => tip(null)).on('click', () => { location.href = `pais.html?id=${encodeURIComponent(r.id)}`; });
      });
      svg.append('defs').append('pattern').attr('id', 'p-est-s').attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
        .append('rect').attr('width', 2).attr('height', 5).attr('fill', '#fff').attr('opacity', 0.7);
      svg.append('text').attr('x', x0 + 6).attr('y', 11).attr('font-size', 10.5).attr('fill', '#4a535c').text('exportador neto →');
      svg.append('text').attr('x', x0 - 6).attr('y', 11).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', '#4a535c').text('← importador neto');
    }
    function grafBrutos(cont, filas, a) {
      const { svg, W, H } = lienzo(cont);
      const n = Math.max(3, Math.floor((H - 26) / 22));
      const xs = filas.filter((r) => r.x > 0).sort((p, q) => q.x - p.x).slice(0, n);
      const ms = filas.filter((r) => r.m > 0).sort((p, q) => q.m - p.m).slice(0, n);
      const mx = Math.max(d3.max(xs, (r) => r.x) || 0, d3.max(ms, (r) => r.m) || 0) || 1;
      const colW = (W - 16) / 2;
      [[xs, 'x', 'ex', 'Exportaciones', COLF.exportaciones, 0], [ms, 'm', 'em', 'Importaciones', COLF.importaciones, colW + 16]].forEach(([lst, k, ke, t, col, ox]) => {
        svg.append('text').attr('x', ox).attr('y', 12).attr('class', 's').attr('font-size', 12).attr('font-weight', 600).attr('fill', '#14181d').text(t);
        if (!lst.length) svg.append('text').attr('x', ox).attr('y', 34).attr('font-size', 11).attr('fill', '#8a929b').text('sin cifras');
        lst.forEach((r, i) => {
          const y = 22 + i * 22;
          const g = svg.append('g');
          g.append('text').attr('x', ox).attr('y', y + 9).attr('class', 's').attr('font-size', 11.5).attr('fill', '#14181d').text(ajusta(nombreT(r.id), colW - 70, 11.5));
          g.append('text').attr('x', ox + colW).attr('y', y + 9).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', '#4a535c').text(cantidad(r[k], P.unidad));
          g.append('rect').attr('x', ox).attr('y', y + 12).attr('width', colW).attr('height', 4).attr('fill', '#eeeae1');
          g.append('rect').attr('x', ox).attr('y', y + 12).attr('width', Math.max(1, (r[k] / mx) * colW)).attr('height', 4).attr('fill', col).attr('opacity', V.marcar && 'ez'.includes(r[ke]) ? 0.4 : 1);
          g.append('rect').attr('x', ox).attr('y', y - 2).attr('width', colW).attr('height', 22).attr('fill', 'transparent').style('cursor', 'pointer')
            .on('pointermove', (ev) => tip(`<b>${esc(nombreT(r.id))}</b> <span class="gris">${a}</span><br>${t}: <span class="n">${cantidad(r[k], P.unidad)}</span><br><span class="gris">${ESTADO[r[ke]]?.t || ''}</span>`, ev))
            .on('pointerleave', () => tip(null)).on('click', () => { location.href = `pais.html?id=${encodeURIComponent(r.id)}`; });
        });
      });
    }
    if (rangoOk) {
      const anim = animador(document.getElementById('barra-com'), s0, s1, (a) => { aC = a; V.anioC = a; dibSaldo(); });
      ACT.parar = anim.parar;
    }
    ACT.dibujar = () => {
      grafLineas(document.getElementById('g-cm'), {
        series: flujosM.map((f) => { const c = calc(f); return { nombre: FLUJO_CORTO[f], color: COLF[f], val: (a) => (a < c.a0 || a > c.a1 ? null : { v: c.mundo(a), e: c.estMundo(a) }) }; }),
        a0, a1, unidad: P.unidad, rotulos: !movil(), log: V.log,
        tipHtml: (a) => `<b>${a}</b><br>` + flujosM.map((f) => {
          const c = calc(f); const v = a >= c.a0 && a <= c.a1 ? c.mundo(a) : null;
          return `<span style="color:${COLF[f]}">■</span> ${FLUJO_CORTO[f]}: <span class="n">${cantidad(v, P.unidad)}</span>${v != null ? ` <span class="gris">${nT(c.np(a))}${c.estFrac(a) != null ? ` · ${pct(c.estFrac(a), 0)} estimado` : ''}${c.parc.has(a) ? ' · total parcial' : ''}</span>` : ''}`;
        }).join('<br>'),
      });
      const c = calc(V.topFlujo);
      if (c) {
        const top = pesos(V.topFlujo).slice().sort((p, q) => q.acum - p.acum).slice(0, 5);
        const cols = coloresLocales(top.map((t) => t.id));
        document.getElementById('ley-ctop').innerHTML = top.map((t) => `<span><i class="lin" style="background:${cols.get(t.id)}"></i>${esc(corta(nombreT(t.id), 20))}</span>`).join('');
        grafLineas(document.getElementById('g-ct'), {
          series: top.map((t) => ({ nombre: nombreT(t.id), color: cols.get(t.id), grosor: 1.7, val: (a) => ({ v: valor(c.terr[t.id], a), e: estado(c.terr[t.id], a) }) })),
          a0: c.a0, a1: c.a1, unidad: P.unidad, rotulos: !movil(), log: V.log,
          tipHtml: (a) => `<b>${a}</b> · ${NOMBRE_FLUJO_MIN[V.topFlujo]}<br>` + top.map((t) => {
            const v = valor(c.terr[t.id], a), e = estado(c.terr[t.id], a);
            return `<span style="color:${cols.get(t.id)}">■</span> ${esc(nombreT(t.id))}: <span class="n">${cantidad(v, P.unidad)}</span>${v != null ? ` <span class="gris">${ESTADO[e]?.t || ''}</span>` : ''}`;
          }).join('<br>'),
        });
      }
      dibSaldo();
    };
  }

  // ═════════ 06 · Procedencia ═════════
  function pProc(el) {
    const f = V.flujo, o = calc(f);
    if (!o) { el.innerHTML = cabPanel(6, 'Procedencia', 'Sin cifras de este flujo', segCtl('Flujo', 'flujo', optFlujos(), f)); return; }
    const a0 = o.a0, a1 = o.a1;
    let so = 0, sd = 0, se = 0;
    for (let a = a0; a <= a1; a++) { const k = a - o.A0; so += o.vol.o[k]; sd += o.vol.d[k]; se += o.vol.e[k]; }
    const tot = so + sd + se;
    const titulo = tot ? `${pct(so / tot, 0)} <em>del volumen acumulado ${a0}–${a1} está observado en fuente;</em> ${pct(se / tot, 0)} <em>lo estima la base</em>` : 'Sin volumen con cifra';
    const vol = V.pesar === 'volumen';
    el.innerHTML = cabPanel(6, 'Procedencia', titulo, segCtl('Flujo', 'flujo', optFlujos(), f) + segCtl('Contar', 'pesar', [['volumen', 'Por volumen'], ['territorios', 'Por territorios']], V.pesar)) + `
      <div class="pr-pcuerpo p-proc">
        <section class="tarj"><header><h3>${vol ? 'Parte del volumen mundial de cada año, según su estado' : 'Territorios con cifra cada año, según su estado'}</h3><div class="ley" id="ley-proc"></div></header>
          <p class="sub">${vol ? 'Cada año suma 100 %: qué parte de las toneladas (o PJ) de los territorios viene observada en fuente, derivada de otras cifras de la base o estimada por ella. Los ceros no pesan en volumen: cuenta por territorios para verlos.' : 'Cada año suma 100 %: qué parte de los territorios con cifra la tiene observada, derivada, estimada o en cero (por regla de la base o publicado).'}</p>
          <div class="g" id="g-proc"></div></section>
        <section class="tarj"><header><h3>Dónde pesan más las estimaciones</h3></header>
          <p class="sub">Territorios con al menos el 0,5 % del volumen acumulado, ordenados por la parte de su propia cifra que estima la base. La franja es su estado año a año.</p>
          <div id="t-proc" style="flex:1;min-height:0;overflow:hidden"></div></section>
      </div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> Solo cuenta: suma de las cifras de cada estado ÷ suma de todas (por volumen) o número de territorios en cada estado ÷ territorios con cifra. Estados de la base: observado (en fuente o reescalado), derivado de otras cifras de la base, estimado, cero por regla y cero publicado.${P.agregado_visor ? ' En esta suma del visor, cada territorio y año lleva «estimado» si la parte estimada de sus componentes pesa la mitad o más.' : ''} ${notaCobertura(o)}</p>`;
    const capasDef = vol
      ? [['o', 'observado en fuente'], ['d', 'derivado de cifras de la base'], ['e', 'estimado por la base']]
      : [['o', 'observado en fuente'], ['d', 'derivado de cifras de la base'], ['e', 'estimado por la base'], ['c', 'cero publicado'], ['z', 'cero por regla']];
    document.getElementById('ley-proc').innerHTML = capasDef.map(([k, t]) => `<span><i style="background:${PROC[k]}"></i>${t}</span>`).join('');
    ACT.dibujar = () => {
      const capas = capasDef.map(([k, t]) => ({ nombre: t, color: PROC[k], val: (a) => { if (a < o.A0 || a > o.A1) return 0; const i = a - o.A0; return vol ? o.vol[k][i] : o.cnt[k][i]; } }));
      grafApiladas(document.getElementById('g-proc'), {
        capas, a0, a1, pct100: true,
        tipHtml: (a) => {
          const i = a - o.A0; if (i < 0 || i > o.A1 - o.A0) return `<b>${a}</b>`;
          const vs = capas.map((c) => c.val(a)); const t = d3.sum(vs); if (!t) return `<b>${a}</b><br><span class="gris">sin cifras</span>`;
          return `<b>${a}</b> · ${vol ? cantidad(t, P.unidad) : `${t} territorios`}<br>` + capas.map((c, j) => (vs[j] ? `<span style="color:${c.color}">■</span> ${c.nombre}: <span class="n">${pct(vs[j] / t, 1)}</span> <span class="gris">${vol ? cantidad(vs[j], P.unidad) : `${vs[j]} terr.`}</span>` : '')).filter(Boolean).reverse().join('<br>');
        },
      });
      tablaProc(o);
    };
  }
  function tablaProc(o) {
    const cont = document.getElementById('t-proc');
    const filas = [];
    let totAll = 0;
    const est = {};
    for (const [id, s] of Object.entries(o.terr)) {
      let t = 0, e = 0, ne = 0;
      for (let i = 0; i < s.v.length; i++) {
        const a = s.a0 + i; if (a < o.a0 || a > o.a1) continue;
        const v = s.v[i]; if (!(v > 0)) continue;
        t += v; if (s.e && s.e[i] === 'e') { e += v; ne++; }
      }
      totAll += t; est[id] = { t, e, ne };
    }
    for (const [id, x] of Object.entries(est)) if (x.t > 0 && x.t / totAll >= 0.005) filas.push({ id, peso: x.t / totAll, fr: x.e / x.t, ne: x.ne });
    filas.sort((p, q) => q.fr - p.fr || q.peso - p.peso);
    if (!filas.length) { cont.innerHTML = '<p class="nota">Sin territorios con peso.</p>'; return; }
    const n = movil() ? 12 : Math.max(3, Math.floor((cont.clientHeight - 20) / 20));
    const xs = filas.slice(0, n);
    const span = o.a1 - o.a0 + 1;
    const franja = (id) => {
      const s = o.terr[id]; let r = '';
      for (let a = o.a0; a <= o.a1; a++) { const e = estado(s, a); if (e !== '.') r += `<rect x="${a - o.a0}" y="0" width="1.02" height="10" fill="${PROC[e] || '#ccc'}"/>`; }
      return `<svg viewBox="0 0 ${span} 10" preserveAspectRatio="none" width="100%" height="10" shape-rendering="crispEdges"><rect x="0" y="0" width="${span}" height="10" fill="#f6f3ec"/>${r}</svg>`;
    };
    const tramos = (id) => {
      const s = o.terr[id]; const out = []; let ini = null;
      for (let a = o.a0; a <= o.a1 + 1; a++) {
        const e = a <= o.a1 ? estado(s, a) : '.';
        if (e === 'e' && ini == null) ini = a;
        if (e !== 'e' && ini != null) { out.push(ini === a - 1 ? `${ini}` : `${ini}–${a - 1}`); ini = null; }
      }
      return out;
    };
    cont.innerHTML = `<table class="tabla-pes tabla-proc"><colgroup><col><col style="width:54px"><col style="width:64px"><col style="width:42%"></colgroup>
      <thead><tr><th>Territorio</th><th class="n">Peso</th><th class="n">Estimado</th><th>${o.a0}–${o.a1}</th></tr></thead>
      <tbody>${xs.map((r) => `<tr data-id="${esc(r.id)}"><td>${esc(nombreT(r.id))}</td><td class="n">${pct(r.peso, r.peso < 0.1 ? 1 : 0)}</td><td class="n">${r.fr > 0 && r.fr < 0.1 ? cuota(r.fr) : pct(r.fr, 0)}</td><td class="franja">${franja(r.id)}</td></tr>`).join('')}</tbody></table>`;
    recortar(cont, 'tbody tr');
    cont.querySelectorAll('tbody tr').forEach((tr) => {
      const r = xs.find((x) => x.id === tr.dataset.id);
      tr.addEventListener('pointermove', (ev) => {
        const tr_ = tramos(r.id);
        tip(`<b>${esc(nombreT(r.id))}</b><br>Peso en el volumen acumulado ${o.a0}–${o.a1}: ${pct(r.peso, 1)}<br>Parte de su cifra estimada por la base: <span class="n">${pct(r.fr, 1)}</span> (${r.ne} años)${tr_.length ? `<br><span class="gris">Años estimados: ${tr_.slice(0, 6).join(', ')}${tr_.length > 6 ? '…' : ''}</span>` : ''}`, ev);
      });
      tr.addEventListener('pointerleave', () => tip(null));
      tr.addEventListener('click', () => { location.href = `pais.html?id=${encodeURIComponent(r.id)}`; });
    });
  }

  // ═════════ 07 · Datos ═════════
  function pDatos(el) {
    const f = V.flujo, o = calc(f);
    if (!o) { el.innerHTML = cabPanel(7, 'Datos', 'Sin cifras de este flujo', segCtl('Flujo', 'flujo', optFlujos(), f)); return; }
    const herr = segCtl('Flujo', 'flujo', optFlujos(), f) + segCtl('Años', 'cada', [[10, 'Cada 10'], [5, 'Cada 5'], [1, 'Todos']], V.cada)
      + `<button type="button" class="btn" id="csv1">↓ CSV de este flujo</button>${FL.length > 1 ? '<button type="button" class="btn" id="csv2">↓ CSV de todos los flujos</button>' : ''}`;
    const anios = [];
    for (let a = o.a0; a <= o.ultimo; a++) if (V.cada === 1 || a % V.cada === 0 || a === o.a0 || a === o.a1 || a === o.ultimo) anios.push(a);
    let mx = 0; for (const a of anios) mx = Math.max(mx, o.mundo(a) || 0);
    const { k, u } = escalaUnidad(mx / 1000, P.unidad);
    const fmt = (v) => { if (v == null) return ''; const x = v / k, ax = Math.abs(x); return num(x, ax === 0 ? 0 : ax < 1 ? 3 : ax < 10 ? 2 : ax < 100 ? 1 : 0); };
    const terrs = Object.entries(o.terr).map(([id, s]) => ({ id, s, t: d3.sum(s.v, (v) => (v > 0 ? v : 0)) })).sort((p, q) => q.t - p.t);
    const cab = `<tr><th class="t">Territorio (${esc(u)})</th>${anios.map((a) => `<th${a > o.a1 ? ' title="Pocos territorios con cifra este año" style="color:#8f6205"' : ''}>${a}</th>`).join('')}</tr>`;
    const filaMundo = `<tr class="mundo"><td class="t">Mundo</td>${anios.map((a) => `<td data-m="${a}"${o.parc.has(a) ? ' class="p"' : ''}>${fmt(o.mundo(a))}</td>`).join('')}</tr>`;
    const cuerpo = terrs.map(({ id, s }) => `<tr data-id="${esc(id)}"><td class="t" title="${esc(nombreT(id))}">${esc(nombreT(id))}</td>${anios.map((a) => {
      const v = valor(s, a); if (v == null) return '<td></td>';
      const e = estado(s, a);
      return `<td data-a="${a}" class="${'ezcd'.includes(e) ? e : ''}">${fmt(v)}</td>`;
    }).join('')}</tr>`).join('');
    el.innerHTML = cabPanel(7, 'Datos', `${Object.keys(o.terr).length} territorios <em>·</em> ${o.a0}–${o.ultimo} <em>· cifras en ${u}</em>`, herr) + `
      <div class="pr-pcuerpo p-datos"><section class="tarj t-tabla">
        <div class="tabla-scroll"><table class="dt" id="dt"><thead>${cab}</thead><tbody>${filaMundo}${cuerpo}</tbody></table></div>
        <div class="dt-pie"><span><i>cursiva gris</i>: estimado por la base</span><span style="color:#b0aa9e">gris claro: cero por regla o publicado</span><span>subrayado ocre: total mundial parcial</span><span>años en ocre: después del último año con cobertura suficiente (${o.a1})</span><span>Pasa el ratón por una cifra para ver su estado.</span></div>
      </section></div>
      <p class="pr-ppie"><b>Qué calcula el visor.</b> ${notaMundo(f)} Las cifras de los territorios son las de la base, redondeadas a cinco cifras significativas; la tabla solo las divide por ${k === 1 ? 'uno' : num(k)} para leerlas en ${esc(u)}. El CSV trae las cifras sin escalar, con el código y el nombre de su estado.</p>`;
    const tabla = document.getElementById('dt');
    tabla.addEventListener('pointermove', (ev) => {
      const td = ev.target.closest('td[data-a], td[data-m]'); if (!td) { tip(null); return; }
      if (td.dataset.m) { tip(tipMundo(o, +td.dataset.m), ev); return; }
      const id = td.parentElement.dataset.id; tip(tipTerr(o, id, +td.dataset.a), ev);
    });
    tabla.addEventListener('pointerleave', () => tip(null));
    document.getElementById('csv1').addEventListener('click', () => descargar([f]));
    document.getElementById('csv2')?.addEventListener('click', () => descargar(FL));
  }
  function descargar(flujos) {
    const q = (s) => { const t = String(s ?? ''); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
    const L = ['producto_id,producto,detalle,base_fisica,unidad,flujo,territorio_id,territorio,tipo_territorio,anio,valor,estado,estado_texto,aviso,proyecto,entrada,version,sha256'];
    const pre = [P.id, P.nombre, P.detalle, P.base_fisica, P.unidad].map(q).join(',');
    for (const f of flujos) {
      const o = calc(f); if (!o) continue;
      for (let a = o.A0; a <= o.A1; a++) {
        const v = o.mundo(a); if (v == null) continue;
        L.push([pre, f, 'MUNDO', 'Mundo', 'total', a, v, '', (o.etiq(a) === 'suma de los territorios' ? 'suma de los territorios (visor)' : o.etiq(a)) + (o.parc.has(a) ? '; total parcial según la base' : ''), aviso(o.m,a), ...Object.values(origenDato(I,P.id,f,'MUNDO'))].map((x, i) => (i ? q(x) : x)).join(','));
      }
      for (const [id, s] of Object.entries(o.terr)) {
        const t = I.terr.get(id);
        for (let i = 0; i < s.v.length; i++) {
          if (s.v[i] == null) continue;
          const e = s.e ? s.e[i] : '';
          L.push([pre, f, id, t?.nombre || id, t?.tipo || '', s.a0 + i, s.v[i], e, estadoDato(P,e), aviso(s,s.a0+i), ...Object.values(origenDato(I,P.id,f,id))].map((x, j) => (j ? q(x) : x)).join(','));
        }
      }
    }
    const blob = new Blob(['﻿' + L.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `veta_${slug(P.id)}_${flujos.length > 1 ? 'todos' : flujos[0]}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  abrir(V.panel);
  // las listas se recortan a su caja: se vuelven a medir cuando llegan las tipografías
  document.fonts?.ready.then(() => ACT.dibujar?.());

  // ───────── relevo (banda) ─────────
  // M: márgenes de la gráfica de encima para que los años caigan en la misma vertical; col: color de cada territorio
  function grafRelevo(cont, o, segs, a0, a1, { M: Mx = null, col: colDe = colorDe } = {}) {
    const { svg, W, H } = lienzo(cont);
    const M = { l: Mx?.l ?? MARG.l, r: Mx?.r ?? MARG.r };
    const x = d3.scaleLinear([a0, a1], [M.l, W - M.r]);
    const xa = (a) => Math.max(M.l, Math.min(W - M.r, x(a)));
    const hb = Math.max(14, Math.min(30, H - 22));
    svg.append('defs').append('pattern').attr('id', 'p-gap').attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
      .append('rect').attr('width', 1.4).attr('height', 5).attr('fill', '#b5b0a6');
    segs.forEach((s) => {
      const x0 = xa(s.a0 - 0.5), x1 = xa(s.a1 + 0.5), w = x1 - x0;
      const col = s.id ? colDe(s.id) : 'url(#p-gap)';
      const g = svg.append('g');
      g.append('rect').attr('x', x0).attr('y', 2).attr('width', Math.max(0.6, w - (s.id ? 1 : 0))).attr('height', hb).attr('fill', col);
      if (s.id) {
        const t = ajusta(nombreT(s.id), w - 8, 11);
        if (t) g.append('text').attr('x', x0 + 4).attr('y', 2 + hb / 2 + 4).attr('class', 's').attr('font-size', 11).attr('fill', tintaSobre(col)).attr('pointer-events', 'none').text(t);
      }
      g.on('pointermove', (ev) => tip(s.id ? `<b>${esc(nombreT(s.id))}</b><br>Primer ${QUIEN[o.f]} de ${s.a0}${s.a1 > s.a0 ? ` a ${s.a1}` : ''} (${s.n} ${s.n === 1 ? 'año' : 'años'})<br>Cuota máxima en ese tramo: ${pct(s.cmax, 0)}` : `<b>${s.a0}${s.a1 > s.a0 ? `–${s.a1}` : ''}</b><br><span class="gris">Menos de tres territorios con cifra: no se dice quién era el primero.</span>`, ev))
        .on('pointerleave', () => tip(null));
    });
    ejeX(svg, x, 2 + hb + 1, a0, a1);
    return { svg, x, W, H, M: { ...M, t: 0, b: H - hb - 4 } };
  }
}

// ════════════════════════════════ GRÁFICAS ════════════════════════════════

const MARG = { t: 22, r: 14, b: 22, l: 54 };
function lienzo(cont) {
  cont.innerHTML = '';
  const W = Math.max(220, Math.floor(cont.clientWidth)), H = Math.max(60, Math.floor(cont.clientHeight));
  const svg = d3.select(cont).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
  return { svg, W, H };
}
function vacio(cont, msg) { cont.innerHTML = `<div class="vacio">${msg}</div>`; }
// quita filas del final hasta que la lista cabe en su caja (sin scroll interno)
function recortar(cont, sel, min = 3) {
  if (matchMedia('(max-width: 860px)').matches) return;
  const filas = () => cont.querySelectorAll(sel);
  while (cont.scrollHeight > cont.clientHeight + 1 && filas().length > min) filas()[filas().length - 1].remove();
}
// Eje de años: rotula siempre el primer y el último año; entre medias, años redondos que no choquen con ellos.
function ejeX(svg, x, y0, a0, a1, { W = null } = {}) {
  const g = svg.append('g').attr('class', 'eje');
  const [r0, r1] = x.range();
  const span = Math.max(1, a1 - a0);
  let p = 100;
  for (const c of [1, 2, 5, 10, 20, 25, 50, 100]) if (((r1 - r0) * c) / span >= 50) { p = c; break; }
  g.append('line').attr('x1', r0).attr('x2', r1).attr('y1', y0 + 0.5).attr('y2', y0 + 0.5).attr('stroke', '#c9c4b8');
  const ancho = anchoTexto('0000', 11, 'IBM Plex Mono') + 8;
  const ext = a1 > a0 ? [a0, a1] : [a0];
  const med = [];
  for (let a = Math.ceil(a0 / p) * p; a <= a1; a += p) if (a > a0 && a < a1 && Math.abs(x(a) - x(a0)) >= ancho && Math.abs(x(a1) - x(a)) >= ancho) med.push(a);
  const Wsvg = W ?? (+svg.attr('width') || r1 + 20);
  for (const a of [...ext, ...med]) {
    const fin_ = a === a1 && a1 > a0, ini = a === a0;
    g.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', y0).attr('y2', y0 + 3).attr('stroke', ini || fin_ ? '#8f8a80' : '#c9c4b8');
    // los extremos, dentro del lienzo aunque el eje empiece pegado al borde
    const tx = clamp(x(a), ancho / 2 - 3, Wsvg - ancho / 2 + 3);
    g.append('text').attr('x', tx).attr('y', y0 + 14).attr('text-anchor', 'middle').attr('class', ini || fin_ ? 'ext' : null).text(a);
  }
}
function fmtEje(d, k) { const x = d / k, ax = Math.abs(x); return num(x, ax === 0 ? 0 : ax < 0.1 ? 3 : ax < 1 ? 2 : ax < 10 && x % 1 ? 1 : 0); }
// En logarítmica cada marca lleva su propia unidad (10 kt, 1 Mt, 100 Mt…): el eje cruza varios órdenes de magnitud.
function fmtLog(d, unidad) {
  const { k, u } = escalaUnidad(d, unidad);
  const x = d / k;
  return `${num(x, x >= 1 ? 0 : Math.min(8, Math.round(-Math.log10(x))))} ${u}`.trim();
}
function ticksY(y, log) {
  const [b, t] = y.range();
  const nt = Math.max(2, Math.min(6, Math.floor((b - t) / 36)));
  let ticks = y.ticks(nt);
  if (log) {
    const p10 = ticks.filter((v) => Math.abs(Math.log10(v) - Math.round(Math.log10(v))) < 1e-9);
    // si hay que aclarar, se cuenta desde arriba para que la potencia de diez más alta siempre lleve rótulo
    const paso = Math.ceil(p10.length / nt);
    ticks = p10.length >= 2 ? p10.filter((_, i) => (p10.length - 1 - i) % paso === 0) : ticks.slice(0, nt);
  }
  return ticks;
}
// raya del año elegido sobre una gráfica ya dibujada ({svg, x, M, H}); devuelve la función que la mueve
function marcador(res) {
  const ln = res.svg.append('line').attr('y1', res.M.t).attr('y2', res.H - res.M.b).attr('stroke', '#14181d').attr('stroke-width', 1.2)
    .attr('stroke-dasharray', '3,2').attr('opacity', 0.65).attr('pointer-events', 'none');
  return (a) => ln.attr('x1', res.x(a)).attr('x2', res.x(a));
}
function ejeY(svg, y, M, W, { k = 1, u = '', fmt = null, log = false } = {}) {
  const g = svg.append('g').attr('class', 'eje');
  const [, t] = y.range();
  const ticks = ticksY(y, log);
  g.selectAll('line').data(ticks).join('line').attr('x1', M.l).attr('x2', W - M.r).attr('y1', (d) => Math.round(y(d)) + 0.5)
    .attr('y2', (d) => Math.round(y(d)) + 0.5).attr('stroke', '#ece8df');
  g.selectAll('text').data(ticks).join('text').attr('x', M.l - 6).attr('y', (d) => y(d) + 3.5).attr('text-anchor', 'end')
    .text((d) => (fmt ? fmt(d) : fmtEje(d, k)));
  if (u) g.append('text').attr('class', 'u').attr('x', anchoTexto(u, 11, 'IBM Plex Mono') > M.l - 8 ? 2 : M.l - 6).attr('y', t - 9).attr('text-anchor', anchoTexto(u, 11, 'IBM Plex Mono') > M.l - 8 ? 'start' : 'end').text(u);
}
function rayasParcial(svg, x, M, H, parciales, a0, a1) {
  if (!parciales?.size) return;
  const defs = svg.append('defs');
  defs.append('pattern').attr('id', 'p-parc').attr('width', 4).attr('height', 4).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(135)')
    .append('rect').attr('width', 1.3).attr('height', 4).attr('fill', '#b98a2a').attr('opacity', 0.45);
  const g = svg.append('g').attr('pointer-events', 'none');
  for (const a of parciales) {
    if (a < a0 || a > a1) continue;
    const x0 = Math.max(M.l, x(a - 0.5)), x1 = Math.min(x.range()[1], x(a + 0.5));
    g.append('rect').attr('x', x0).attr('y', M.t).attr('width', Math.max(1.2, x1 - x0)).attr('height', H - M.t - M.b).attr('fill', 'url(#p-parc)');
  }
}
function cursor(svg, x, M, H, a0, a1, tipHtml, puntos = []) {
  const g = svg.append('g').attr('pointer-events', 'none');
  const ln = g.append('line').attr('y1', M.t).attr('y2', H - M.b).attr('stroke', '#14181d').attr('opacity', 0);
  const dots = puntos.map((p) => g.append('circle').attr('r', 3.5).attr('fill', p.color).attr('stroke', '#fff').attr('stroke-width', 1.5).attr('opacity', 0));
  svg.append('rect').attr('x', M.l).attr('y', M.t).attr('width', Math.max(1, x.range()[1] - M.l)).attr('height', Math.max(1, H - M.t - M.b))
    .attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const [px] = d3.pointer(ev, svg.node());
      const a = Math.max(a0, Math.min(a1, Math.round(x.invert(px))));
      ln.attr('x1', x(a)).attr('x2', x(a)).attr('opacity', 0.3);
      puntos.forEach((p, i) => { const yy = p.y(a); dots[i].attr('cx', x(a)).attr('cy', yy ?? 0).attr('opacity', yy == null ? 0 : 1); });
      tip(tipHtml(a), ev);
    })
    .on('pointerleave', () => { ln.attr('opacity', 0); dots.forEach((d) => d.attr('opacity', 0)); tip(null); });
}

// series: [{nombre, color, val:(año) => {v, e} | null, grosor?, area?}]
function grafLineas(cont, { series, a0, a1, unidad = 't', log = false, pct: esPct = false, yFmt = null, yU = null, parciales = null,
  tipHtml, rotulos = true, marcarEst = true, yMax = null, linea3 = false }) {
  const vals = [];
  let n0 = 0; // en logarítmica: cifras cero o negativas, que no se pueden dibujar
  const S = series.map((s) => {
    const pts = [];
    for (let a = a0; a <= a1; a++) {
      const p = s.val(a); const v = p?.v ?? null;
      pts.push([a, v, p?.e || '.']);
      if (v != null) { if (!log || v > 0) vals.push(v); else n0++; }
    }
    return { ...s, pts };
  });
  if (!vals.length) { vacio(cont, log && n0 ? 'En escala logarítmica no se dibujan ceros ni negativos, y aquí solo hay de esos: pasa a lineal.' : 'Sin cifras en estos años.'); return null; }
  const { svg, W, H } = lienzo(cont);
  const etiq = rotulos && S.length > 1;
  const wEt = etiq ? Math.min(140, Math.max(...S.map((s) => anchoTexto(corta(s.nombre, 20), 11))) + 22) : 0;
  const M = { ...MARG, r: etiq ? wEt : MARG.r };
  const mx = Math.max(yMax ?? 0, d3.max(vals)), mn = d3.min(vals);
  const es = esPct ? { k: 0.01, u: '%' } : escalaUnidad(Math.max(Math.abs(mn), mx), unidad);
  const lo = log ? Math.max(mn, mx / 1e8) : null;
  // logarítmica: abajo, la potencia de diez bajo el mínimo; arriba, el máximo con un respiro (sin saltar a la década siguiente)
  const y = log ? d3.scaleLog([10 ** Math.floor(Math.log10(lo)), mx * 1.12], [H - M.b, M.t])
    : esPct ? d3.scaleLinear([0, Math.min(1, mx)], [H - M.b, M.t]).nice() : d3.scaleLinear([Math.min(0, mn), mx], [H - M.b, M.t]).nice();
  const fmtY = yFmt || (log ? (d) => fmtLog(d, unidad) : null);
  if (log) M.l = Math.max(MARG.l, Math.ceil(d3.max(ticksY(y, true), (d) => anchoTexto(fmtY(d), 11, 'IBM Plex Mono')) || 0) + 10);
  const x = d3.scaleLinear([a0, a1], [M.l, W - M.r]);
  rayasParcial(svg, x, M, H, parciales, a0, a1);
  ejeY(svg, y, M, W, { k: es.k, u: log ? 'escala log.' : yU ?? es.u, fmt: fmtY, log });
  ejeX(svg, x, H - M.b, a0, a1);
  if (log) {
    const nPeq = d3.sum(S, (s) => s.pts.filter((d) => d[1] > 0 && d[1] < lo).length);
    const partes = [n0 ? `${num(n0)} ${n0 === 1 ? 'cifra cero o negativa' : 'cifras cero o negativas'}, en blanco` : '', nPeq ? `${num(nPeq)} por debajo de la escala` : ''].filter(Boolean);
    if (partes.length) svg.append('text').attr('class', 's').attr('x', W - M.r).attr('y', 11).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', '#8f6205').text(partes.join(' · '));
  }
  if (!log && mn < 0) svg.append('line').attr('x1', M.l).attr('x2', W - M.r).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#9aa3ad');
  if (linea3 && y.domain()[1] >= 3) {
    svg.append('line').attr('x1', M.l).attr('x2', W - M.r).attr('y1', Math.round(y(3)) + 0.5).attr('y2', Math.round(y(3)) + 0.5).attr('stroke', '#b98a2a');
    svg.append('text').attr('x', W - M.r - 2).attr('y', y(3) - 4).attr('text-anchor', 'end').attr('font-size', 10).attr('fill', '#8f6205').text('tres territorios');
  }
  const ok = (d) => d[1] != null && (!log || d[1] >= lo);
  const yb = y.range()[0];
  for (const s of S) {
    if (s.area && !log) {
      svg.append('path').attr('d', d3.area().defined(ok).x((d) => x(d[0])).y0(yb).y1((d) => y(d[1]))(s.pts)).attr('fill', s.color).attr('opacity', 0.1);
    }
    const ln = d3.line().defined(ok).x((d) => x(d[0])).y((d) => y(d[1]));
    svg.append('path').attr('d', ln(s.pts)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.grosor || 2)
      .attr('stroke-linejoin', 'round').attr('stroke-linecap', 'round');
    s.pts.forEach((d, i) => {
      if (ok(d) && !(i > 0 && ok(s.pts[i - 1])) && !(i < s.pts.length - 1 && ok(s.pts[i + 1])))
        svg.append('circle').attr('cx', x(d[0])).attr('cy', y(d[1])).attr('r', 2.2).attr('fill', s.color);
    });
    if (marcarEst && V?.marcar) {
      const le = d3.line().defined((d) => ok(d) && 'ez'.includes(d[2])).x((d) => x(d[0])).y((d) => y(d[1]));
      svg.append('path').attr('d', le(s.pts)).attr('fill', 'none').attr('stroke', '#fff').attr('stroke-width', Math.max(1, (s.grosor || 2) * 0.6))
        .attr('stroke-dasharray', '2,3').attr('opacity', 0.95);
    }
  }
  if (etiq) {
    const lab = S.map((s) => { const u = [...s.pts].reverse().find(ok); return u ? { y: y(u[1]), y0: y(u[1]), x: x(u[0]), t: corta(s.nombre, 20), c: s.color } : null; })
      .filter(Boolean).sort((p, q) => p.y - q.y);
    for (let i = 1; i < lab.length; i++) if (lab[i].y - lab[i - 1].y < 13) lab[i].y = lab[i - 1].y + 13;
    for (let i = lab.length - 1; i >= 0; i--) { if (lab[i].y > yb) lab[i].y = yb; if (i > 0 && lab[i].y - lab[i - 1].y < 13) lab[i - 1].y = lab[i].y - 13; }
    const gl = svg.append('g').attr('pointer-events', 'none');
    lab.forEach((l) => {
      const xr = W - M.r + 4;
      if (xr - l.x > 6) gl.append('line').attr('x1', l.x + 3).attr('x2', xr).attr('y1', l.y0).attr('y2', l.y).attr('stroke', l.c).attr('stroke-width', 0.8).attr('stroke-dasharray', '1,2');
      gl.append('rect').attr('x', xr).attr('y', l.y - 1.5).attr('width', 8).attr('height', 3).attr('fill', l.c);
      gl.append('text').attr('x', xr + 11).attr('y', l.y + 4).attr('font-size', 11).attr('fill', '#14181d').attr('class', 's').text(l.t);
    });
  }
  cursor(svg, x, M, H, a0, a1, tipHtml, S.map((s) => ({ color: s.color, y: (a) => { const d = s.pts[a - a0]; return d && ok(d) ? y(d[1]) : null; } })));
  return { svg, x, M, W, H };
}

// capas: [{nombre, color, val:(año) => número}] apiladas; pct100 = cada año suma 100 %
function grafApiladas(cont, { capas, a0, a1, unidad = 't', pct100 = false, tipHtml, parciales = null }) {
  const anios = d3.range(a0, a1 + 1);
  const filas = anios.map((a) => {
    const o = { a }; let t = 0;
    capas.forEach((c, i) => { const v = Math.max(0, c.val(a) || 0); o[i] = v; t += v; });
    o.ok = t > 0;
    if (pct100 && t > 0) capas.forEach((c, i) => { o[i] /= t; });
    o.t = pct100 ? (t > 0 ? 1 : 0) : t;
    return o;
  });
  if (!filas.some((f) => f.ok)) { vacio(cont, 'Sin cifras en estos años.'); return null; }
  const pila = d3.stack().keys(capas.map((_, i) => i))(filas);
  const { svg, W, H } = lienzo(cont);
  const M = { ...MARG };
  const mx = pct100 ? 1 : d3.max(filas, (f) => f.t);
  const es = pct100 ? { k: 0.01, u: '%' } : escalaUnidad(mx, unidad);
  const x = d3.scaleLinear([a0, a1], [M.l, W - M.r]);
  const y = pct100 ? d3.scaleLinear([0, 1], [H - M.b, M.t]) : d3.scaleLinear([0, mx], [H - M.b, M.t]).nice();
  ejeY(svg, y, M, W, { k: es.k, u: es.u });
  ejeX(svg, x, H - M.b, a0, a1);
  const area = d3.area().defined((d) => d.data.ok).x((d) => x(d.data.a)).y0((d) => y(d[0])).y1((d) => y(d[1]));
  // Rótulo dentro de cada capa solo donde cabe a lo largo de todo su ancho (grosor mínimo de 14 px en los años que
  // cubre el texto); se dibujan al final para que ninguna capa los tape.
  const etiquetas = [];
  const pxAnio = (W - M.r - M.l) / Math.max(1, a1 - a0);
  pila.forEach((capa, i) => {
    svg.append('path').attr('d', area(capa)).attr('fill', capas[i].color).attr('stroke', '#fff').attr('stroke-width', 0.8).attr('stroke-linejoin', 'round');
    const t = ajusta(capas[i].nombre, 150, 11); if (!t) return;
    const med = Math.ceil((anchoTexto(t, 11) + 8) / pxAnio / 2);
    let mejor = null, gm = 0;
    for (let k = med; k < capa.length - med; k++) {
      let mn = Infinity;
      for (let j = k - med; j <= k + med && mn > gm; j++) { const q = capa[j]; mn = q.data.ok ? Math.min(mn, y(q[0]) - y(q[1])) : 0; }
      if (mn > gm) { gm = mn; mejor = capa[k]; }
    }
    if (mejor && gm >= 14) etiquetas.push({ x: x(mejor.data.a), y: (y(mejor[0]) + y(mejor[1])) / 2 + 4, t, c: capas[i].color });
  });
  etiquetas.forEach((l) => svg.append('text').attr('x', l.x).attr('y', l.y).attr('text-anchor', 'middle').attr('font-size', 11)
    .attr('class', 's').attr('fill', tintaSobre(l.c)).attr('pointer-events', 'none').text(l.t));
  rayasParcial(svg, x, M, H, parciales, a0, a1);
  cursor(svg, x, M, H, a0, a1, tipHtml);
  return { svg, x, M, W, H };
}

// ════════════════════════════════ ARRANQUE ════════════════════════════════
const pidUrl = param('p');
const R0 = resolver(pidUrl);
if (R0) await estudio(R0.P, R0.M);
else await selector(pidUrl ? `No hay ningún producto con la clave «${esc(pidUrl)}»: elige uno de la lista.` : '');
window.__veta.listo = true;

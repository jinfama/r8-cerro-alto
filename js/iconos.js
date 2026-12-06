// VETA · pictogramas propios de los recursos (sin logos ni dibujos de terceros).
//
// Cada pictograma es un dibujo blanco sobre una ficha del color de su familia, en una caja de 24 × 24 (centro 12, 12).
// Los metales llevan ficha hexagonal con su símbolo químico (la mena se reconoce por el elemento); el resto, ficha
// redonda con un dibujo: gota de petróleo, llama de gas, terrón de carbón, gema, cubo de sal, sacos de fertilizante
// (P, K, N), guano, cristales, bloques de cantera, espiga, mazorca, cuenco de arroz, grano de café, mazorca de cacao,
// caña, remolacha, gota de caucho, cápsula de algodón, vaina de soja, girasol, té, tabaco, plátano, fruta, uva, fibra,
// guindilla, palmera, aceituna, legumbre, patata, bellota, zanahoria y brote. Los metales sin símbolo llevan un pico.
//
// Uso (cualquier página):
//   iconoSVG(p, {px, color, aro, titulo})  → cadena SVG lista para HTML. p = producto del índice, id de producto
//                                            ('min:copper__mine_content', 'agr:656', 'fos:oil', 'fam:fosiles',
//                                            'agg:fao:…', 'agg:mf:…') o id de material ('copper', 'phosphate').
//                                            Sin color, el de su familia. Si no hay dibujo propio, el de su familia
//                                            (biomasa: brote · metales: pico · no metálicos: cristales · fósiles: carbón).
//   claveIcono(p) → clave del dibujo · familiaDe(p) → biomasa | metales | minerales | fosiles · nombreIcono(clave)
//   fichaSVG(clave, color, px, opts) → SVG de una clave · pintarFicha(gD3, clave, color, r, {estimado}) → dentro de
//   un <g> de d3, centrada en (0, 0), con rayado si es estimado (patrón #xv-raya, o el que se pase en raya).
// Solo necesita d3 para pintarFicha. No estima ni lee datos.
import { HEX as HEX_FAM } from './comun.js';

// primitivas: [tipo, atributos, tinta]  tinta: 'w' blanco, 'c' color de la ficha; trazo con s (grosor)
const P = (d, t = 'w') => ['path', { d }, t];
const L = (d, s = 1, t = 'c') => ['line', { d, s }, t];   // trazo sin relleno
const E = (cx, cy, rx, ry, rot = 0, t = 'w') => ['ellipse', { cx, cy, rx, ry, rot }, t];
const C = (cx, cy, r, t = 'w', s = 0) => ['circle', { cx, cy, r, s }, t];
const T = (x, y, txt, fs, t = 'c') => ['text', { x, y, txt, fs }, t];

function espiga() {
  const out = [L('M12 20.2V8.6', 1.3, 'w')];
  for (let k = 0; k < 3; k++) {
    const y = 9.8 + k * 2.9;
    out.push(E(10.1, y, 1.25, 2.3, -32), E(13.9, y, 1.25, 2.3, 32));
  }
  out.push(E(12, 6.4, 1.2, 2.2));
  return out;
}
function girasol() {
  const out = [];
  for (let k = 0; k < 10; k++) {
    const a = (k * 36 * Math.PI) / 180;
    out.push(E(12 + Math.sin(a) * 5.5, 12 - Math.cos(a) * 5.5, 1.5, 2.6, k * 36));
  }
  out.push(C(12, 12, 3.6, 'c'), C(12, 12, 2.2, 'w'), C(12, 12, 1.1, 'c'));
  return out;
}
function uva() {
  const out = [L('M12 6.4V3.4', 1.2, 'w'), P('M12.4 5c1.4-1.6 3.4-2 5.2-1.4c-1 1.6-3 2.2-5.2 1.4Z')];
  [[8.1, 8.6], [12, 8.6], [15.9, 8.6], [10, 12.2], [14, 12.2], [12, 15.8], [12, 15.8]].slice(0, 6)
    .forEach(([x, y]) => out.push(C(x, y, 2.15, 'w', 0.8)));
  return out;
}

export const ICONOS = {
  // ── fósiles ──
  petroleo: { n: 'Petróleo', g: [P('M12 3.6C12 3.6 6.6 10 6.6 14.2a5.4 5.4 0 0 0 10.8 0C17.4 10 12 3.6 12 3.6Z'), L('M9.3 14.4a2.7 2.7 0 0 0 2.3 2.8', 1.3)] },
  gas: { n: 'Gas natural', g: [P('M12.4 3.4c.6 3.4 4.8 5.6 4.8 10.4a5.2 5.2 0 0 1-10.4 0c0-2.6 1.3-4.3 2.6-5.4c-.1 1.9.6 3.1 1.8 3.6c-.4-3.3.3-6.1 1.2-8.6Z'),
    P('M12 19c-1.6 0-2.6-1.1-2.6-2.5c0-1.4 1.1-2.4 2-3.3c.1 1 .6 1.6 1.3 1.8c.3-.6.4-1.3.4-2c1 .9 1.6 2 1.6 3.4c0 1.5-1.1 2.6-2.7 2.6Z', 'c')] },
  carbon: { n: 'Carbón', g: [P('M4.8 13.6L7.6 7.4L13.4 5L18.6 8.2L19.4 14.4L15.2 18.8L8.4 18.6Z'),
    L('M7.6 7.4L11.2 11.6L13.4 5M11.2 11.6L18.6 8.2M11.2 11.6L8.4 18.6M11.2 11.6L19.4 14.4', 0.9)] },
  // ── no metálicos ──
  diamante: { n: 'Diamante', g: [P('M6.2 9.4L9.1 5.4H14.9L17.8 9.4L12 19.4Z'),
    L('M6.2 9.4H17.8M9.1 5.4L10.5 9.4L12 19.4M14.9 5.4L13.5 9.4L12 19.4M10.5 9.4L12 5.4L13.5 9.4', 0.85)] },
  sal: { n: 'Sal', g: [P('M12 4.2L18.8 8.1V15.9L12 19.8L5.2 15.9V8.1Z'), L('M5.2 8.1L12 12L18.8 8.1M12 12V19.8', 1)] },
  fosfato: { n: 'Fosfatos', g: [P('M8.6 5.2h6.8l-1.3 2.2c2.9 1.6 4.3 4.8 4.3 8.1c0 1.9-1.4 3.3-3.2 3.3H8.8c-1.8 0-3.2-1.4-3.2-3.3c0-3.3 1.4-6.5 4.3-8.1Z'), L('M9.8 7.5h4.4', 1), T(12, 16.6, 'P', 7.2)] },
  potasa: { n: 'Potasa', g: [P('M8.6 5.2h6.8l-1.3 2.2c2.9 1.6 4.3 4.8 4.3 8.1c0 1.9-1.4 3.3-3.2 3.3H8.8c-1.8 0-3.2-1.4-3.2-3.3c0-3.3 1.4-6.5 4.3-8.1Z'), L('M9.8 7.5h4.4', 1), T(12, 16.6, 'K', 7.2)] },
  nitrato: { n: 'Nitrato', g: [P('M8.6 5.2h6.8l-1.3 2.2c2.9 1.6 4.3 4.8 4.3 8.1c0 1.9-1.4 3.3-3.2 3.3H8.8c-1.8 0-3.2-1.4-3.2-3.3c0-3.3 1.4-6.5 4.3-8.1Z'), L('M9.8 7.5h4.4', 1), T(12, 16.6, 'N', 7.2)] },
  guano: { n: 'Guano', g: [P('M3.8 11.4c2.6-1.9 5.4-1.8 8.2 1.3c2.8-3.1 5.6-3.2 8.2-1.3c-2.6-.2-5.2.9-8.2 4.3c-3-3.4-5.6-4.5-8.2-4.3Z'),
    P('M6.6 19.4c1.2-1.6 3.2-2.4 5.4-2.4s4.2.8 5.4 2.4Z')] },
  cristal: { n: 'Minerales químicos', g: [P('M9.8 19.2V8.4L12 4.8L14.2 8.4V19.2Z'), P('M5.2 19.2V12.6L7 9.8L8.8 12.6V19.2Z'), P('M15.2 19.2V11.2L17 8.2L18.8 11.2V19.2Z'), L('M12 4.8V19.2', 0.8)] },
  cantera: { n: 'Rocas y arcillas', g: [P('M4.6 15.4h14.8v3.6H4.6Z'), P('M6.2 11h5.3v3.6H6.2Z'), P('M12.4 11h5.4v3.6h-5.4Z'), P('M8.6 6.6h6.8v3.6H8.6Z')] },
  // ── biomasa ──
  cereal: { n: 'Cereales', g: espiga() },
  maiz: { n: 'Maíz', g: [E(12, 10.6, 3.3, 6.6), L('M8.9 8.2h6.2M8.7 10.6h6.6M8.9 13h6.2M12 4.4v12.4', 0.7),
    P('M12 19.8c-3.6-.4-5.8-3.2-6.2-7.2c1.4 2.6 3.4 4 6.2 4.4Z'), P('M12 19.8c3.6-.4 5.8-3.2 6.2-7.2c-1.4 2.6-3.4 4-6.2 4.4Z')] },
  arroz: { n: 'Arroz', g: [P('M4.8 12.6h14.4c0 4-3.2 7-7.2 7s-7.2-3-7.2-7Z'), P('M6.4 11.6c.6-3.2 3-5 5.6-5s5 1.8 5.6 5Z'),
    E(10, 9.4, .55, 1, -30, 'c'), E(12.6, 8.6, .55, 1, 20, 'c'), E(14.6, 10, .55, 1, 50, 'c'), E(9, 11, .5, .9, 70, 'c')] },
  cafe: { n: 'Café', g: [E(12, 12, 5.1, 7.2, 35), ['line', { d: 'M12 4.8c-1.7 2.4-1.7 4.8 0 7.2s1.7 4.8 0 7.2', s: 1.3, rot: 35 }, 'c']] },
  cacao: { n: 'Cacao', g: [['path', { d: 'M12 4c3.1 1.7 4.8 4.7 4.8 8s-1.7 6.3-4.8 8c-3.1-1.7-4.8-4.7-4.8-8s1.7-6.3 4.8-8Z', rot: -32 }, 'w'],
    ['line', { d: 'M12 5.4V18.6M9.6 7c-.9 3.3-.9 6.7 0 10M14.4 7c.9 3.3.9 6.7 0 10', s: 0.8, rot: -32 }, 'c']] },
  cana: { n: 'Caña de azúcar', g: [P('M7.8 5.6l2.6-.8v15.4H7.8Z'), P('M13.6 7.6l2.6-.8v13.4h-2.6Z'), L('M7.8 10h2.6M7.8 15h2.6M13.6 11.6h2.6M13.6 16.4h2.6', 1.1),
    P('M10.4 10c2.6-3 5.8-4.2 9.4-3.8c-3.4.8-6.2 2.5-8.6 5Z')] },
  remolacha: { n: 'Remolacha', g: [P('M12 20.6c-.6-1.6-4.6-3.8-4.6-7.4c0-2.5 2.1-4.1 4.6-4.1s4.6 1.6 4.6 4.1c0 3.6-4 5.8-4.6 7.4Z'),
    P('M11.6 8.8c-.5-2.4-2-4.2-4.4-5c.2 2.5 1.8 4.3 4.4 5Z'), P('M12.4 8.8c.5-2.4 2-4.2 4.4-5c-.2 2.5-1.8 4.3-4.4 5Z'), L('M12 8.6V4', 1.1, 'w')] },
  caucho: { n: 'Caucho', g: [L('M6.4 5.2l5.6 3.4l5.6-3.4', 1.5, 'w'), L('M12 8.8v1.6', 1.1, 'w'),
    P('M12 10.6c0 0-3.9 4.3-3.9 7a3.9 3.9 0 0 0 7.8 0c0-2.7-3.9-7-3.9-7Z')] },
  algodon: { n: 'Algodón', g: [C(8, 11.2, 3.5), C(16, 11.2, 3.5), C(12, 7.8, 3.8), C(9.8, 14.4, 3.2), C(14.2, 14.4, 3.2),
    L('M12 9.4v5.2M8.9 12.4l3.1 2.2M15.1 12.4l-3.1 2.2', 0.9), P('M8.6 17.2c1.4 1.4 2.4 2.4 3.4 3.4c1-1 2-2 3.4-3.4c-1.2.4-2.3.6-3.4.6s-2.2-.2-3.4-.6Z')] },
  soja: { n: 'Soja', g: [L('M7.8 16.2L16.2 7.8', 4.6, 'w'), C(7.8, 16.2, 3), C(12, 12, 3.2), C(16.2, 7.8, 3), L('M16.9 6.2l2.2-2.4', 1.3, 'w'),
    L('M5.4 19.8l.9-.9', 1.2, 'w')] },
  oleaginosa: { n: 'Oleaginosas', g: girasol() },
  te: { n: 'Té y mate', g: [P('M11.6 19.8c-4.6-1.4-6.4-5.6-5.2-10.4c4 1.4 5.8 5 5.2 10.4Z'), P('M12.4 19.8c4.6-1.4 6.4-5.6 5.2-10.4c-4 1.4-5.8 5-5.2 10.4Z'),
    P('M12 12.4c-1.6-2-1.6-5.4 0-8.2c1.6 2.8 1.6 6.2 0 8.2Z'), L('M8.2 11.6c1.4 2 2.4 4.4 3 7.2M15.8 11.6c-1.4 2-2.4 4.4-3 7.2', 0.7)] },
  tabaco: { n: 'Tabaco', g: [P('M12 3.8c4.2 2.6 6 6.4 5.4 10.2c-.5 3.2-2.6 5.4-5.4 6.2c-2.8-.8-4.9-3-5.4-6.2c-.6-3.8 1.2-7.6 5.4-10.2Z'),
    L('M12 6v14M12 10l-2.6-2M12 10l2.6-2M12 13.6l-3.4-2.4M12 13.6l3.4-2.4M12 17l-3-2M12 17l3-2', 0.8)] },
  platano: { n: 'Plátano', g: [P('M5.4 5.6c-.6 7.6 4.8 13.4 12.6 13.6l1.4-2.4c-6.4-.8-10.2-5.8-10.2-11.8Z'), L('M5.2 5.8l1.4-2', 1.4, 'w')] },
  fruta: { n: 'Frutas', g: [P('M12 8.4c-1.6-1.2-4.4-1.4-5.8.8c-1.6 2.6-.6 7 1.4 9.2c1.2 1.4 2.6 1.6 4.4.8c1.8.8 3.2.6 4.4-.8c2-2.2 3-6.6 1.4-9.2c-1.4-2.2-4.2-2-5.8-.8Z'),
    L('M12 8.4c0-1.6.4-3 1.4-4', 1.2, 'w'), P('M13.2 5.6c1.2-1.2 2.8-1.4 4-1c-.6 1.4-2.2 2.2-4 1Z')] },
  uva: { n: 'Uva', g: uva() },
  fibra: { n: 'Fibras', g: [L('M8.6 4.4c-1.2 5 1.2 10.2 0 15.2M12 4.4c-1.2 5 1.2 10.2 0 15.2M15.4 4.4c-1.2 5 1.2 10.2 0 15.2', 1.5, 'w'), P('M6.4 10.4h11.2v3H6.4Z')] },
  especia: { n: 'Especias', g: [P('M17.4 9.6c-.2 5.4-4.4 9.6-10.6 10.6c-.9.1-1.1-.9-.4-1.3c4.2-2.4 6.6-5.6 7-9.6Z'),
    P('M13 9.2c.6-1.6 3-2.2 4.8-.6c-1.4.8-3.2 1.2-4.8.6Z'), L('M15.8 8.2c.2-1.6 1-2.8 2.4-3.6', 1.3, 'w')] },
  palma: { n: 'Coco y palma', g: [L('M12.6 20c.5-3.4.3-6.6-.8-9.6', 1.8, 'w'),
    P('M11.8 10.4c-2.2-2.6-5-3.4-7.6-2.4c2.6 1.2 4.8 2 7.6 2.4Z'), P('M11.8 10.4c-.2-3-2-5.2-4.8-6c1.4 2 2.8 3.8 4.8 6Z'),
    P('M11.8 10.4c1-2.8 3.4-4.4 6.2-4.4c-2 1.6-4 3-6.2 4.4Z'), P('M11.8 10.4c2.8-.8 5.8.2 7.6 2.6c-2.4-.8-5-1.6-7.6-2.6Z'),
    C(11, 12, 1.4), C(13.2, 12.2, 1.4)] },
  aceituna: { n: 'Aceituna', g: [E(9.4, 14.6, 2.7, 3.5, -22), E(14.8, 13, 2.7, 3.5, 22), L('M9.8 11.2c.6-2 1.6-3.4 2.6-4.2M14.4 9.6c-.4-1.2-1.2-2-2-2.6', 1, 'w'),
    P('M12.2 7c1.4-2.8 4.2-4.4 7.4-4.4c-1.4 2.8-4.2 4.2-7.4 4.4Z')] },
  legumbre: { n: 'Legumbres', g: [E(9.6, 10.2, 3.1, 4.6, -30), E(14.6, 14, 3.1, 4.6, -30), L('M8.4 10.8c.6.6 1.6.8 2.4.4M13.4 14.6c.6.6 1.6.8 2.4.4', 1)] },
  patata: { n: 'Patata y raíces', g: [P('M6 13.4c-.6-3.6 2-6.6 5.8-7.2c3.6-.6 6.4 1.2 6.4 4.4c0 3.8-2.8 7.4-6.8 7.6c-2.8.2-5-1.6-5.4-4.8Z'),
    C(9, 11.4, .75, 'c'), C(13.8, 9.6, .75, 'c'), C(12.6, 14.6, .75, 'c'), C(15.8, 12.6, .6, 'c')] },
  nuez: { n: 'Frutos de cáscara', g: [P('M6.2 10.4c0-3.1 2.6-5.4 5.8-5.4s5.8 2.3 5.8 5.4Z'), P('M7.2 11.4h9.6c0 4.4-2.1 7.7-4.8 8.7c-2.7-1-4.8-4.3-4.8-8.7Z'), L('M12 5V3.4', 1.3, 'w'),
    L('M8.2 8.6h7.6', 0.7)] },
  hortaliza: { n: 'Hortalizas', g: [P('M12 20.4l-3.3-10.6c-.3-1.6.9-3 3.3-3s3.6 1.4 3.3 3Z'), L('M9.9 12.4h1.9M12.4 15.2h1.4M10.8 9.8h1.6', 0.9),
    L('M12 6.6c-.6-1.6-1.8-2.6-3.2-2.8M12 6.6V3.4M12 6.6c.6-1.6 1.8-2.6 3.2-2.8', 1.2, 'w')] },
  brote: { n: 'Otros cultivos', g: [L('M12 20V11', 1.5, 'w'), P('M12 12.4c-.4-3.4-3-5.4-6.4-5.2c.2 3.4 2.8 5.4 6.4 5.2Z'), P('M12 10.6c.4-3.6 3.2-5.8 6.8-5.6c-.2 3.6-3.2 5.8-6.8 5.6Z'),
    L('M7.4 20h9.2', 1.3, 'w')] },
  // ── metal sin símbolo (y agregados de metales): pico de minero ──
  pico: { n: 'Metales', g: [['path', { d: 'M4.6 9.6c4.2-4.6 10.6-4.6 14.8 0c-4.6-2.2-10.2-2.2-14.8 0Z', rot: -28 }, 'w'],
    ['line', { d: 'M12 7.4V19.8', s: 2, rot: -28 }, 'w']] },
};
const RESPALDO = { biomasa: 'brote', metales: 'pico', minerales: 'cristal', fosiles: 'carbon' };

// símbolos de los metales (por material de la base de minerales)
export const SIMBOLO = {
  copper: 'Cu', iron: 'Fe', tin: 'Sn', gold: 'Au', silver: 'Ag', lead: 'Pb', zinc: 'Zn', nickel: 'Ni', cobalt: 'Co', aluminium: 'Al',
  manganese: 'Mn', chromium: 'Cr', tungsten: 'W', molybdenum: 'Mo', antimony: 'Sb', arsenic: 'As', bismuth: 'Bi', beryllium: 'Be',
  lithium: 'Li', platinum_group: 'Pt', platinum_group_other: 'Pt', platinum: 'Pt', palladium: 'Pd', rhodium: 'Rh', iridium: 'Ir',
  osmium: 'Os', ruthenium: 'Ru', titanium: 'Ti', zirconium: 'Zr', rare_earths: 'TR', uranium: 'U', vanadium: 'V', tantalum: 'Ta',
  niobium: 'Nb', tantalum_niobium: 'Ta', mercury: 'Hg', magnesium: 'Mg', cadmium: 'Cd', germanium: 'Ge', gallium: 'Ga', indium: 'In',
  selenium: 'Se', tellurium: 'Te', thorium: 'Th', hafnium: 'Hf', rhenium: 'Re', thallium: 'Tl',
};
const CANTERA = new Set(['common_clay', 'ball_clay', 'fire_clay', 'kaolin', 'bentonite', 'fullers_earth', 'sillimanite_minerals', 'gypsum',
  'dimension_stone', 'aggregates', 'silica_sand', 'dolomite', 'feldspar', 'talc', 'pyrophyllite', 'mica', 'diatomite', 'perlite', 'pumice',
  'nepheline_syenite', 'wollastonite', 'vermiculite', 'zeolites', 'garnet', 'iron_oxide_pigments', 'limestone', 'chalk', 'sand_gravel']);
const FAO = {
  cereal: [15, 44, 71, 75, 79, 83, 89, 108, 101, 68, 92, 97, 103], maiz: [56], arroz: [27], cafe: [656], cacao: [661], te: [667, 671],
  tabaco: [826], cana: [156], remolacha: [157], caucho: [836, 839], algodon: [767, 328, 329], soja: [236], aceituna: [260],
  oleaginosa: [267, 270, 292, 289, 296, 265, 333, 336, 339, 299, 280], palma: [249, 251, 256, 813, 254], platano: [486, 489],
  uva: [560, 561], fibra: [780, 789, 800, 809, 821, 777, 771, 782], especia: [689, 687, 693, 698, 720, 692, 723, 401, 702, 711],
  legumbre: [176, 181, 187, 191, 201, 242, 243, 195, 197, 203, 205, 210, 211], patata: [116, 125, 122, 137, 135, 136, 149],
  nuez: [221, 225, 220, 222, 226, 234, 224, 217, 216, 223],
  fruta: [515, 521, 523, 490, 495, 497, 507, 512, 526, 531, 534, 536, 544, 550, 568, 567, 569, 574, 577, 572, 571, 587, 600, 603, 619], hortaliza: [426, 388, 358, 372, 393, 403, 406, 420, 397, 399, 402, 430, 463],
};
const POR_FAO = new Map();
for (const [k, cs] of Object.entries(FAO)) for (const c of cs) POR_FAO.set(c, k);
const POR_CAT = [
  [/cereal/, 'cereal'], [/fruta/, 'fruta'], [/hortaliza/, 'hortaliza'], [/legumbre/, 'legumbre'], [/oleaginosa|aceites/, 'oleaginosa'],
  [/fibra/, 'fibra'], [/especia/, 'especia'], [/cascara/, 'nuez'], [/raices|tuberculo/, 'patata'], [/azucarero/, 'cana'],
  [/estimulante/, 'te'],
];
const llano = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const porCategoria = (...ts) => { for (const t of ts.map(llano)) for (const [re, k] of POR_CAT) if (re.test(t)) return k; return null; };

// materiales que la base de minerales trata como no metálicos aunque tengan símbolo (magnesita en bruto)
const NO_METAL = new Set(['magnesium']);
const comoObjeto = (p) => (typeof p === 'string' ? { id: p.includes(':') ? p : `min:${p}` } : p || {});
const materialDe = (o) => o.material || (o.id || '').replace(/^min:/, '').split('__')[0];

// familia (biomasa, metales, minerales, fosiles) de un producto, id de producto o id de material
export function familiaDe(p) {
  const o = comoObjeto(p), id = o.id || '';
  if (o.familia) return o.familia;
  if (id.startsWith('agr:') || id.startsWith('agg:fao') || id === 'fam:biomasa') return 'biomasa';
  if (id.startsWith('fos:') || id === 'fam:fosiles') return 'fosiles';
  if (id.startsWith('agg:mf:')) return /MF\.?2/i.test(id) ? 'metales' : 'minerales';
  const m = materialDe(o);
  return SIMBOLO[m] && !NO_METAL.has(m) ? 'metales' : 'minerales';
}

// clave del dibujo de un producto (objeto del índice), id de producto o id de material
export function claveIcono(p) {
  const o = comoObjeto(p), id = o.id || '', fam = familiaDe(o);
  if (id === 'fos:oil' || id === 'fam:fosiles') return 'petroleo';
  if (id === 'fos:gas') return 'gas';
  if (id === 'fos:coal') return 'carbon';
  if (id === 'fam:biomasa') return 'cereal';
  if (id.startsWith('agg:fao')) return porCategoria(o.nombre, id) || 'brote';
  if (id.startsWith('agg:mf')) return fam === 'metales' ? 'pico' : /MF\.3\.4$/.test(id) ? 'cristal' : 'cantera';
  if (o.base === 'minerales' || id.startsWith('min:')) {
    const m = materialDe(o);
    if (fam === 'metales') return `metal:${m}`;
    if (m === 'diamond') return 'diamante';
    if (m === 'salt') return 'sal';
    if (m === 'phosphate') return 'fosfato';
    if (m === 'potash') return 'potasa';
    if (m === 'sodium_nitrate') return 'nitrato';
    if (m === 'guano') return 'guano';
    return CANTERA.has(m) ? 'cantera' : 'cristal';
  }
  if (o.base === 'agricultura' || id.startsWith('agr:')) {
    const k = POR_FAO.get(+(o.item ?? id.split(':')[1]));
    if (k) return k;
    const kk = porCategoria(o.categoria);
    if (kk) return kk;
  }
  return RESPALDO[fam] || 'brote';
}
export const esMetal = (k) => k.startsWith('metal:');
export function nombreIcono(k) {
  if (esMetal(k)) return SIMBOLO[k.slice(6)] || ICONOS.pico.n;
  return ICONOS[k]?.n || k;
}

// ───────── dibujo ─────────
const HEX = (r) => Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return [r * Math.cos(a), r * Math.sin(a)]; });
const hexD = (r) => `M${HEX(r).map((q) => q.map((v) => v.toFixed(2)).join(' ')).join('L')}Z`;
function primSVG([tipo, a, tinta], col) {
  const ink = tinta === 'w' ? '#fff' : col;
  const rot = a.rot ? ` transform="rotate(${a.rot} 12 12)"` : '';
  if (tipo === 'path') return `<path d="${a.d}" fill="${ink}"${rot}/>`;
  if (tipo === 'line') return `<path d="${a.d}" fill="none" stroke="${ink}" stroke-width="${a.s}" stroke-linecap="round" stroke-linejoin="round"${rot}/>`;
  if (tipo === 'ellipse') return `<ellipse cx="${a.cx}" cy="${a.cy}" rx="${a.rx}" ry="${a.ry}" fill="${ink}"${a.rot ? ` transform="rotate(${a.rot} ${a.cx} ${a.cy})"` : ''}/>`;
  if (tipo === 'circle') return `<circle cx="${a.cx}" cy="${a.cy}" r="${a.r}" fill="${ink}"${a.s ? ` stroke="${col}" stroke-width="${a.s}"` : ''}/>`;
  if (tipo === 'text') return `<text x="${a.x}" y="${a.y}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="${a.fs}" fill="${ink}">${a.txt}</text>`;
  return '';
}
// cuerpo de la ficha en la caja de 24 × 24: el fondo es siempre el primer hijo (para el rayado de lo estimado)
function cuerpo(k, col, { aro = true } = {}) {
  const ring = aro ? ' stroke="#fff" stroke-width="1.6"' : '';
  if (esMetal(k) || k === 'pico') {
    const s = esMetal(k) ? SIMBOLO[k.slice(6)] : null;
    const fondo = `<path d="${hexD(11.6)}" transform="translate(12 12)" fill="${col}"${ring}/>`;
    if (!s) return fondo + ICONOS.pico.g.map((q) => primSVG(q, col)).join('');
    const fs = s.length > 1 ? 9.6 : 11.5;
    return `${fondo}<text x="12" y="${12 + fs * 0.36}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="${fs}" fill="#fff" letter-spacing="-.2">${s}</text>`;
  }
  const g = (ICONOS[k] || ICONOS.brote).g;
  return `<circle cx="12" cy="12" r="11.4" fill="${col}"${ring}/>` + g.map((q) => primSVG(q, col)).join('');
}
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// ficha de una clave como cadena SVG (para HTML: leyendas, listas, tooltips)
export function fichaSVG(k, col, px = 18, { aro = false, titulo = '' } = {}) {
  const t = titulo ? ` role="img" aria-label="${esc(titulo)}"><title>${esc(titulo)}</title` : ' aria-hidden="true"';
  return `<svg class="xv-ico" width="${px}" height="${px}" viewBox="-1 -1 26 26"${t}>${cuerpo(k, col, { aro })}</svg>`;
}
// pictograma de un producto, id de producto o id de material, con el color de su familia si no se da otro
export function iconoSVG(p, { px = 18, color = null, aro = false, titulo = '' } = {}) {
  return fichaSVG(claveIcono(p), color || HEX_FAM.claro[familiaDe(p)] || '#5f6873', px, { aro, titulo });
}
// ficha dentro de un <g> de d3, centrada en (0, 0), de radio r; estimado: rayado encima del fondo
export function pintarFicha(g, k, col, r, { estimado = false, raya = 'xv-raya' } = {}) {
  const inner = g.append('g').attr('transform', `scale(${(r / 12).toFixed(4)}) translate(-12 -12)`);
  inner.html(cuerpo(k, col));
  if (estimado) {
    const forma = esMetal(k) || k === 'pico' ? inner.insert('path', ':nth-child(2)').attr('d', hexD(11.6)).attr('transform', 'translate(12 12)')
      : inner.insert('circle', ':nth-child(2)').attr('cx', 12).attr('cy', 12).attr('r', 11.4);
    forma.attr('fill', `url(#${raya})`).attr('pointer-events', 'none');
  }
  return inner;
}

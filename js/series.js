// VETA · series. Seis temas a la izquierda (biomasa agraria, minerales metálicos, minerales no metálicos, combustibles
// fósiles, cuentas MFA del IRP y comparar) y, a la derecha, las opciones por pasos: ① indicador (uno o varios productos,
// o sus sumas por categoría), ② flujo, ③ territorios (países, entidades históricas, regiones y mundo) y ④ presentación
// (líneas, apilado o paneles; absoluta, por habitante, índice o % del mundo; escala; señalar lo estimado).
// Encima de los pasos, el buscador de productos (6-dic-2026): los 614 productos de las bases y las cuatro cuentas del IRP,
// por familia y categoría; con la caja vacía, el árbol de categorías. Elegir uno lleva a su tema y lo marca.
// En el centro, la gráfica del alto disponible (evolución, mapa, ranking o tabla) y, debajo, la barra de años con dos
// topes y el botón de reproducir, que nunca pasa del último año con cobertura suficiente del producto (a1_bueno).
// La evolución sale en escala logarítmica salvo que se pida lineal («pon log siempre», Juan, 6-dic-2026); lo apilado,
// las cuotas, los índices y el saldo van siempre en lineal, y la gráfica lo dice.
// El visor no estima nada: copia las series de data/ y solo calcula, a la vista y declarado en la página y en el CSV,
// sumas de territorios (regiones), saldos (exportaciones − importaciones), cuotas del mundo, índices, cifras por
// habitante y la altura de lo apilado. Nunca suma productos de unidad o base física distinta ni minerales distintos.
import {
  idx, producto, resumenPais, cantidad, escalaUnidad, num, tip, geoMundo, centroidePrincipal, PUNTOS_EXTRA,
  REGION_ES, mfaIrp, HEX, ESTADO, AVISO, cabecera, esc, origenDato,
} from './comun.js';
import { anosEje } from './graficas.js';

cabecera('series.html');
window.__veta = window.__veta || {};
window.__veta.listo = false;
const I = await idx();

// ───────── temas, flujos y paleta ─────────
const TEMAS = [
  { k: 'biomasa', t: 'Biomasa agraria', d: 'cultivos, grandes grupos y comercio', c: HEX.claro.biomasa, ico: HEX.oscuro.biomasa },
  { k: 'metales', t: 'Minerales metálicos', d: 'metal a metal, etapa a etapa', c: HEX.claro.metales, ico: HEX.oscuro.metales },
  { k: 'minerales', t: 'Minerales no metálicos', d: 'fosfatos, sal, yeso, arcillas…', c: HEX.claro.minerales, ico: HEX.oscuro.minerales },
  { k: 'fosiles', t: 'Combustibles fósiles', d: 'carbón, petróleo y gas, en energía', c: HEX.claro.fosiles, ico: HEX.oscuro.fosiles },
  { k: 'mfa', t: 'Cuentas MFA', d: 'IRP de la ONU · 1970-2019 · toneladas', c: '#7a6a55', ico: '#b9a17f' },
  { k: 'comparar', t: 'Comparar', d: 'varios productos y países a la vez', c: '#e8590c', ico: '#e8590c' },
];
const TEMA = (k) => TEMAS.find((t) => t.k === k);
const ICONO = {
  biomasa: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M32 46V9"/><path d="M32 17c-6-1-9-5-9-10 6 1 9 5 9 10zM32 17c6-1 9-5 9-10-6 1-9 5-9 10zM32 27c-6-1-9-5-9-10 6 1 9 5 9 10zM32 27c6-1 9-5 9-10-6 1-9 5-9 10zM32 37c-6-1-9-5-9-10 6 1 9 5 9 10zM32 37c6-1 9-5 9-10-6 1-9 5-9 10z"/><path d="M12 46h40"/></g></svg>',
  metales: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 44l4-9h15l4 9zM33 44l4-9h15l4 9zM20 35l4-9h15l4 9z"/><path d="M40 4l15 9M47 8l-8 14"/></g></svg>',
  minerales: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M14 44l-5-15 7-11 7 11-4 15zM30 44l-4-22 9-15 9 15-4 22zM46 44l-2-11 6-8 6 8-3 11z"/><path d="M35 7v37M6 44h52"/></g></svg>',
  fosiles: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M22 44l8-38 8 38"/><path d="M25 31h10M27 21h6M24 38l12-8M36 38l-12-8"/><path d="M6 44h52"/><path d="M48 44c0-5 4-6 4-11 0 5 4 6 4 11a4 4 0 0 1-8 0z"/></g></svg>',
  mfa: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 44h52"/><path d="M6 38c12-1 22-4 32-8 7-3 13-5 20-7"/><path d="M6 31c12-2 21-6 30-11 8-4 14-7 22-11"/><path d="M6 23c10-3 18-9 27-15"/><path d="M6 6v38"/></g></svg>',
  comparar: '<svg viewBox="0 0 64 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 40c10-1 14-14 24-16s16 6 26-15"/><path d="M6 18c12 0 16 18 28 16s13-9 22-7" stroke-dasharray="5 4"/><path d="M6 6v38h52"/></g></svg>',
};
const FLUJOS = ['produccion', 'exportaciones', 'importaciones', 'consumo', 'saldo'];
// tipos de gráfica de la evolución (Juan, 6-dic-2026: «opciones para área, porcentajes, etc.»)
const MODOS = ['lineas', 'area', 'apilado', 'apilado100', 'facetas'];
const MODO_CORTO = { lineas: 'líneas', area: 'área', apilado: 'apilada', apilado100: '100 %', facetas: 'paneles' };
const ICONO_MODO = {
  lineas: '<svg viewBox="0 0 30 18" aria-hidden="true"><path d="M2 15l7-5 6 3 6-8 7 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M2 11l7 1 6-4 6 2 7-6" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".55"/></svg>',
  area: '<svg viewBox="0 0 30 18" aria-hidden="true"><path d="M2 17V13l7-5 6 3 6-8 7 3v11z" fill="currentColor" opacity=".3"/><path d="M2 13l7-5 6 3 6-8 7 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  apilado: '<svg viewBox="0 0 30 18" aria-hidden="true"><path d="M2 17v-4l7-2 6 1 6-3 7-1v9z" fill="currentColor"/><path d="M2 13V9l7-3 6 2 6-5 7-1v7l-7 1-6 3-6-1-7 2z" fill="currentColor" opacity=".45"/></svg>',
  apilado100: '<svg viewBox="0 0 30 18" aria-hidden="true"><path d="M2 17V9l7 1 6-3 6 2 7-3v11z" fill="currentColor"/><path d="M2 9V1h26v5l-7 3-6-2-6 3z" fill="currentColor" opacity=".45"/></svg>',
  facetas: '<svg viewBox="0 0 30 18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="1" width="12" height="7"/><rect x="16.5" y="1" width="12" height="7"/><rect x="1.5" y="10" width="12" height="7"/><rect x="16.5" y="10" width="12" height="7"/></g><path d="M3 6l3-2 3 1 3-2M18 6l3-1 3 1 3-3M3 15l3-1 3-2 3 1M18 15l3-2 3 1 3-2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};
const FLUJO_TXT = { exportaciones: 'exportaciones', importaciones: 'importaciones', consumo: 'consumo aparente', saldo: 'saldo físico' };
// paleta de territorios y productos, validada con la skill dataviz (validate_palette.js, modo claro, superficie blanca:
// todas las comprobaciones pasan; CVD adyacente ≥ 8). Pasado el octavo, grises (nunca un tono nuevo) y rótulo directo.
const PALETA = ['#3a62c8', '#e0702b', '#1f9a72', '#b8860b', '#d16b9e', '#2aa0c8', '#7a52c7', '#cf3f47'];
const GRISES = ['#7f868e', '#a7adb3', '#5d646c', '#c3c7cb'];
const C_MUNDO = '#14181d';
const DASH_EST = '6 3.5', DASH_PAR = '2 3';
const NOMBRE_EXTRA = { MCO: 'Mónaco', SMR: 'San Marino' };
// nombres cortos para la leyenda y los rótulos de la gráfica (Juan, 7-dic-2026: «el nombre de los territorios igual se puede
// simplificar un pelín … para que no ocupe tanto espacio, que se priorice ver bien la gráfica»). El nombre entero sigue en la
// ventana emergente, la tabla, las opciones y el CSV. Las entidades históricas pierden el paréntesis («India británica»).
const REG_CORTO = { EAP: 'Asia or. y Pacífico', ECA: 'Europa y Asia c.', LAC: 'Am. Latina y Caribe', MNA: 'O. Medio y N. África',
  NAM: 'Norteamérica', SAS: 'Asia del Sur', SSA: 'África subsah.', WEU: 'Europa occ.' };
const CORTO_T = { COD: 'R. D. del Congo', CAF: 'R. Centroafricana', DOM: 'R. Dominicana', VCT: 'San Vicente y Gran.' };
// resto del mundo (Juan, 7-dic-2026: «que se dé la opción también de poner el resto … que se coloreen el top y luego que
// aparezca en gris el resto»): suma del visor de los territorios con cifra que no están elegidos, como las regiones
// gris cálido y claro, distinto de los grises fríos que llevan los territorios del noveno en adelante; su rótulo, más oscuro
const RESTO = 'RESTO', C_RESTO = '#c4beb2', C_RESTO_TXT = '#6b665e';

// regiones del Banco Mundial (las de la base de población y de CHE), sumadas por el visor
const REG = { EAP: 'East Asia & Pacific', ECA: 'Europe & Central Asia', LAC: 'Latin America & Caribbean', MNA: 'Middle East & North Africa',
  NAM: 'North America', SAS: 'South Asia', SSA: 'Sub-Saharan Africa', WEU: 'Western Europe' };
const MIEMBROS_REG = Object.fromEntries(Object.entries(REG).map(([k, r]) => [k, I.territorios.filter((t) => t.region_m === r && t.tipo !== 'agregado').map((t) => t.id)]));
const REG_DE = new Map(I.territorios.filter((t) => t.region_m).map((t) => [t.id, Object.keys(REG).find((k) => REG[k] === t.region_m)]));
const GRUPOS_FIJOS = [
  ['G7', 'USA,JPN,DEU,GBR,FRA,ITA,CAN'], ['BRICS', 'BRA,RUS,IND,CHN,ZAF'],
  ['América Latina', 'MEX,BRA,ARG,CHL,PER,COL,BOL,VEN'], ['África', 'ZAF,NGA,DZA,EGY,COD,ZMB,GHA,MAR'],
];

// ───────── catálogo: productos de las bases y las cuatro familias del IRP ─────────
// Lo que dice de cada familia del IRP sale de metodo.html («La vista en toneladas de las cuentas de materiales es otra base»).
const IRP_DEF = [
  ['biomasa', 'Biomasa', 'incluye residuos de cosecha, pastos y forrajes, madera y pesca'],
  ['metales', 'Minerales metálicos', 'mena bruta, antes de procesarla'],
  ['minerales', 'Minerales no metálicos', 'masa bruta'],
  ['fosiles', 'Combustibles fósiles', 'en toneladas, no en energía'],
];
const IRP = new Map(IRP_DEF.map(([k, n, d]) => [`irp:${k}`, {
  id: `irp:${k}`, base: 'irp', familia: k, categoria: 'Cuentas de materiales del IRP', nombre: n, detalle: d, unidad: 't',
  base_fisica: 'toneladas de las cuentas del IRP', extraccion: true, flujos: ['produccion', 'importaciones', 'exportaciones', 'consumo'],
  a0: 1970, a1: 2019, a1_bueno: { produccion: 2019, importaciones: 2019, exportaciones: 2019, consumo: 2019 },
}]));
const PROD = (pid) => IRP.get(pid) || I.prod.get(pid);
const CAT_NOMBRE = {
  'Totales de familia': 'Total de la familia', 'Grupos de cultivos (FAOSTAT)': 'Grandes grupos de cultivos (sumas)',
  'Categorías EW-MFA (sumas)': 'Grandes categorías (sumas de la base)', 'Derivados y productos animales': 'Derivados y productos animales (solo comercio)',
};
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function etapaCorta(p) {
  if (!p || p.base !== 'minerales' || p.agregado_visor) return '';
  return (p.detalle || '').split(/[,(]/)[0].trim().replace(/ de la producción minera$/, ' de mina').replace(/ de la producción$/, '');
}
function nomP(pid) {
  const p = PROD(pid);
  if (!p) return pid;
  const e = etapaCorta(p);
  return e ? `${p.nombre} · ${e}` : p.nombre;
}
// nombre del flujo «producción»: extracción para lo que se saca de la tierra, producción para lo procesado y los cultivos
function nombreProduccion(pids) {
  const ps = pids.map(PROD).filter(Boolean);
  if (ps.length && ps.every((p) => p.base === 'irp')) return 'extracción doméstica';
  const ext = (p) => p.base === 'fosiles' || (p.base === 'minerales' && p.extraccion);
  if (ps.length && ps.every(ext)) return 'extracción';
  if (ps.length && ps.every((p) => !ext(p))) return 'producción';
  return 'extracción o producción';
}
const nombreFlujo = (f, pids = E.prod) => (f === 'produccion' ? nombreProduccion(pids) : FLUJO_TXT[f]);
const tieneFlujo = (pid, f) => {
  const p = PROD(pid);
  if (!p) return false;
  return f === 'saldo' ? p.flujos.includes('exportaciones') && p.flujos.includes('importaciones') : p.flujos.includes(f);
};
function a1b(pid, f) {
  const p = PROD(pid), b = p?.a1_bueno || {};
  return f === 'saldo' ? Math.min(b.exportaciones ?? p.a1, b.importaciones ?? p.a1) : b[f] ?? p?.a1;
}
const nomT = (id) => (id === 'MUNDO' ? 'Mundo' : id === RESTO ? 'Resto del mundo' : id.startsWith('R:') ? REGION_ES[REG[id.slice(2)]] || id : I.terr.get(id)?.nombre || NOMBRE_EXTRA[id] || id);
const nomCorto = (id) => (id.startsWith('R:') ? REG_CORTO[id.slice(2)] || nomT(id) : CORTO_T[id] || nomT(id).replace(/\s*\([^)]*\)\s*$/, ''));
const tipoT = (id) => (id === 'MUNDO' ? 'mundo' : id === RESTO ? 'resto' : id.startsWith('R:') ? 'region' : I.terr.get(id)?.tipo || 'pais');

// ───────── índice del buscador de productos ─────────
// Juan, 6-dic-2026: «serie de productos un buscador con los productos por categorías». Cada producto se busca sin acentos
// por su nombre, su etapa, su categoría y su familia; en inglés (los cultivos primarios por su nombre FAOSTAT, copiado de
// la tabla de códigos de la base agraria, config/mappings/faostat_item_codes.csv; los minerales por el id de material de
// su base; los derivados ya se llaman en inglés en la base) y por palabras de uso (salitre, caliche, bauxita, coltán…),
// que solo sirven para encontrar y no se enseñan como nombre.
const NOMBRE_EN = { 15: 'Wheat', 27: 'Rice', 44: 'Barley', 56: 'Maize (corn)', 71: 'Rye', 75: 'Oats', 79: 'Millet', 83: 'Sorghum', 89: 'Buckwheat', 92: 'Quinoa', 94: 'Fonio', 97: 'Triticale', 101: 'Canary seed', 103: 'Mixed grain', 108: 'Cereals n.e.c.', 116: 'Potatoes', 122: 'Sweet potatoes', 125: 'Cassava, fresh', 135: 'Yautia', 136: 'Taro', 137: 'Yams', 149: 'Edible roots and tubers with high starch or inulin content, n.e.c., fresh', 156: 'Sugar cane', 157: 'Sugar beet', 161: 'Other sugar crops n.e.c.', 176: 'Beans, dry', 181: 'Broad beans and horse beans, dry', 187: 'Peas, dry', 191: 'Chick peas, dry', 195: 'Cow peas, dry', 197: 'Pigeon peas, dry', 201: 'Lentils, dry', 203: 'Bambara beans, dry', 205: 'Vetches', 210: 'Lupins', 211: 'Other pulses n.e.c.', 216: 'Brazil nuts, in shell', 217: 'Cashew nuts, in shell', 220: 'Chestnuts, in shell', 221: 'Almonds, in shell', 222: 'Walnuts, in shell', 223: 'Pistachios, in shell', 224: 'Kola nuts', 225: 'Hazelnuts, in shell', 226: 'Areca nuts', 234: 'Other nuts (excluding wild edible nuts and groundnuts), in shell, n.e.c.', 236: 'Soya beans', 242: 'Groundnuts, excluding shelled', 243: 'Groundnuts, shelled', 249: 'Coconuts, in shell', 251: 'Copra', 254: 'Oil palm fruit', 256: 'Palm kernels', 260: 'Olives', 263: 'Karite nuts (sheanuts)', 265: 'Castor oil seeds', 267: 'Sunflower seed', 270: 'Rape or colza seed', 275: 'Tung nuts', 277: 'Jojoba seeds', 280: 'Safflower seed', 289: 'Sesame seed', 292: 'Mustard seed', 296: 'Poppy seed', 299: 'Melonseed', 305: 'Tallowtree seeds', 310: 'Kapok fruit', 311: 'Kapokseed in shell', 328: 'Seed cotton, unginned', 329: 'Cotton seed', 333: 'Linseed', 336: 'Hempseed', 339: 'Other oil seeds, n.e.c.', 358: 'Cabbages', 366: 'Artichokes', 367: 'Asparagus', 372: 'Lettuce and chicory', 373: 'Spinach', 378: 'Cassava leaves', 388: 'Tomatoes', 393: 'Cauliflowers and broccoli', 394: 'Pumpkins, squash and gourds', 397: 'Cucumbers and gherkins', 399: 'Eggplants (aubergines)', 401: 'Chillies and peppers, green (Capsicum spp. and Pimenta spp.)', 402: 'Onions and shallots, green', 403: 'Onions and shallots, dry (excluding dehydrated)', 406: 'Green garlic', 407: 'Leeks and other alliaceous vegetables', 414: 'Other beans, green', 417: 'Peas, green', 420: 'Broad beans and horse beans, green', 423: 'String beans', 426: 'Carrots and turnips', 430: 'Okra', 446: 'Green corn (maize)', 449: 'Mushrooms and truffles', 459: 'Chicory roots', 461: 'Locust beans (carobs)', 463: 'Other vegetables, fresh n.e.c.', 486: 'Bananas', 489: 'Plantains and cooking bananas', 490: 'Oranges', 495: 'Tangerines, mandarins, clementines', 497: 'Lemons and limes', 507: 'Pomelos and grapefruits', 512: 'Other citrus fruit, n.e.c.', 515: 'Apples', 521: 'Pears', 523: 'Quinces', 526: 'Apricots', 530: 'Sour cherries', 531: 'Cherries', 534: 'Peaches and nectarines', 536: 'Plums and sloes', 541: 'Other stone fruits', 542: 'Other pome fruits', 544: 'Strawberries', 547: 'Raspberries', 549: 'Gooseberries', 550: 'Currants', 552: 'Blueberries', 554: 'Cranberries', 558: 'Other berries and fruits of the genus vaccinium n.e.c.', 560: 'Grapes', 561: 'Raisins', 567: 'Watermelons', 568: 'Cantaloupes and other melons', 569: 'Figs', 571: 'Mangoes, guavas and mangosteens', 572: 'Avocados', 574: 'Pineapples', 577: 'Dates', 587: 'Persimmons', 591: 'Cashewapple', 592: 'Kiwi fruit', 600: 'Papayas', 603: 'Other tropical fruits, n.e.c.', 619: 'Other fruits, n.e.c.', 636: 'Forage and silage, maize', 656: 'Coffee, green', 661: 'Cocoa beans', 667: 'Tea leaves', 671: 'Maté leaves', 677: 'Hop cones', 687: 'Pepper (Piper spp.), raw', 689: 'Chillies and peppers, dry (Capsicum spp., Pimenta spp.), raw', 692: 'Vanilla, raw', 693: 'Cinnamon and cinnamon-tree flowers, raw', 698: 'Cloves (whole stems), raw', 702: 'Nutmeg, mace, cardamoms, raw', 711: 'Anise, badian, coriander, cumin, caraway, fennel and juniper berries, raw', 720: 'Ginger, raw', 723: 'Other stimulant, spice and aromatic crops, n.e.c.', 748: 'Peppermint, spearmint', 754: 'Pyrethrum, dried flowers', 767: 'Cotton lint, ginned', 771: 'Flax, raw or retted', 777: 'True hemp, raw or retted', 778: 'Kapok fibre, raw', 780: 'Jute, raw or retted', 782: 'Kenaf, and other textile bast fibres, raw or retted', 788: 'Ramie, raw or retted', 789: 'Sisal, raw', 800: 'Agave fibres, raw, n.e.c.', 809: 'Abaca, manila hemp, raw', 813: 'Coir, raw', 821: 'Other fibre crops, raw, n.e.c.', 826: 'Unmanufactured tobacco', 836: 'Natural rubber in primary forms', 839: 'Balata, gutta-percha, guayule, chicle and similar natural gums in primary forms or in plates, sheets or strip' };
// palabras de uso por material (id de la base de minerales)
const ALIAS_MAT = {
  sodium_nitrate: 'salitre caliche nitrato de chile nitrato de sosa saltpeter', aluminium: 'aluminum', iron: 'siderurgia',
  tin: 'casiterita', lead: 'galena', zinc: 'blenda esfalerita calamina', mercury: 'azogue cinabrio quicksilver', tungsten: 'tungsteno volframio wolfram',
  tantalum_niobium: 'coltan columbita tantalita', tantalum: 'coltan', niobium: 'columbio coltan', sulfur: 'sulphur', phosphate: 'fosforita roca fosforica fosfatos',
  potash: 'potasio silvina silvita', salt: 'sal comun halita', asbestos: 'asbesto', rare_earths: 'lantanidos ree', platinum_group: 'platinoides pgm',
  platinum_group_other: 'platinoides pgm', uranium: 'yellowcake torio', cement: 'clinker', aggregates: 'grava arena', dimension_stone: 'marmol granito',
  limestone: 'piedra caliza', soda_ash: 'trona natron', boron: 'borax boratos', chromium: 'cromita', titanium: 'ilmenita rutilo', beryllium: 'berilo',
  lithium: 'espodumena', graphite: 'plombagina', magnesium: 'magnesita', barite: 'barita', fluorspar: 'espato fluor', zirconium: 'circon zircon',
  manganese: 'pirolusita', copper: 'calcopirita', gold: 'aurifero', silver: 'argentifero', nickel: 'laterita', diamond: 'diamantes',
};
// palabras de uso por producto (cultivos, derivados con nombre inglés en la base, fósiles, totales y cuentas del IRP)
const ALIAS_P = {
  'agr:56': 'choclo elote corn', 'agr:236': 'soya soybean', 'agr:156': 'sugarcane', 'agr:27': 'paddy', 'agr:125': 'yuca casava tapioca', 'agr:116': 'papa',
  'agr:122': 'batata camote', 'agr:242': 'mani cacahuate', 'agr:243': 'mani cacahuate', 'agr:486': 'platano', 'agr:254': 'palma aceitera', 'agr:328': 'algodon',
  'agr:767': 'algodon', 'agr:836': 'hule goma', 'agr:560': 'vid vino', 'agr:260': 'oliva olivo', 'agr:176': 'frijol alubia poroto', 'agr:789': 'henequen',
  'agr:809': 'canamo de manila', 'agr:671': 'mate', 'agr:574': 'ananas', 'agr:572': 'palta', 'agr:270': 'canola', 'agr:157': 'betabel', 'agr:777': 'hemp',
  'agr:257': 'aceite de palma', 'agr:261': 'aceite de oliva', 'agr:237': 'aceite de soja', 'agr:238': 'torta de soja harina de soja', 'agr:268': 'aceite de girasol',
  'agr:271': 'aceite de colza', 'agr:244': 'aceite de cacahuete', 'agr:252': 'aceite de coco', 'agr:331': 'aceite de algodon', 'agr:162': 'azucar crudo',
  'agr:164': 'azucar refinado', 'agr:165': 'melaza', 'agr:163': 'panela chancaca piloncillo', 'agr:564': 'vino', 'agr:51': 'cerveza', 'agr:634': 'aguardiente licores',
  'agr:16': 'harina de trigo', 'agr:31': 'arroz blanco elaborado', 'agr:20': 'pan', 'agr:2071': 'carne de vacuno', 'agr:2073': 'carne de cerdo porcino',
  'agr:1807': 'carne de ovino caprino', 'agr:1058': 'carne de pollo', 'agr:1745': 'queso', 'agr:886': 'mantequilla', 'agr:1782': 'huevos', 'agr:1062': 'huevos',
  'agr:1182': 'miel', 'agr:882': 'leche', 'agr:1881': 'lacteos leche', 'agr:897': 'leche en polvo', 'agr:987': 'lana', 'agr:988': 'lana', 'agr:1186': 'seda',
  'agr:1185': 'capullos seda', 'agr:1900': 'caucho', 'agr:1629': 'lena madera', 'agr:1875': 'pasta de papel celulosa', 'agr:1860': 'papel carton',
  'agr:1898': 'cueros pieles', 'agr:6513': 'hilado de algodon', 'agr:6521': 'tejidos de algodon', 'agr:1225': 'sebo', 'agr:1037': 'manteca', 'agr:391': 'tomate concentrado',
  'agr:665': 'cacao en polvo', 'agr:664': 'manteca de cacao', 'agr:657': 'cafe tostado', 'agr:829': 'puros cigarros', 'agr:2765': 'crustaceos marisco',
  'agr:2764': 'pescado', 'agr:2775': 'algas',
  'fos:coal': 'hulla lignito antracita carbon mineral', 'fos:oil': 'crudo', 'fam:fosiles': 'energia fosil', 'fam:biomasa': 'cultivos',
};
// nombres en inglés de los fósiles, los totales y las cuentas del IRP (los de cultivos y minerales salen de sus bases)
const INGLES_P = { 'fos:coal': 'coal', 'fos:oil': 'oil petroleum crude oil', 'fos:gas': 'natural gas', 'fam:fosiles': 'fossil fuels', 'fam:biomasa': 'biomass crops',
  'irp:biomasa': 'biomass', 'irp:metales': 'metal ores', 'irp:minerales': 'non metallic minerals', 'irp:fosiles': 'fossil fuels' };
// palabras de uso por etapa de la base de minerales (para «cobre mina», «hierro mena», «acero»)
const ALIAS_ETAPA = { mine_content: 'mina contenido', ore: 'mena mineral concentrado', recoverable_content: 'mina recuperable', crude: 'bruto en bruto', refined: 'refinado',
  smelter: 'fundicion', crude_steel: 'acero steel', semis: 'acero steel', pig_iron: 'arrabio', dri: 'hierro esponja' };
const palabras = (s) => norm(s).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
// tema de cada producto: su familia, o «mfa» para las cuentas del IRP
const temaDe = (pid) => (pid.startsWith('irp:') ? 'mfa' : I.prod.get(pid)?.familia);
// categoría de una suma: la de sus miembros (los grupos FAOSTAT y las categorías EW-MFA encabezan su propia categoría)
const CAT_AGG = new Map();
I.productos.filter((p) => p.agregado_visor).forEach((p) => {
  if (p.id.startsWith('fam:')) { CAT_AGG.set(p.id, 'Totales de familia'); return; }
  const n = new Map();
  (p.miembros || []).forEach((m) => { const c = I.prod.get(m)?.categoria; if (c) n.set(c, (n.get(c) || 0) + 1); });
  CAT_AGG.set(p.id, [...n].sort((a, b) => b[1] - a[1])[0]?.[0] || p.categoria);
});
const catDe = (p) => CAT_AGG.get(p.id) || p.categoria;
// años de un producto: del primero al último con cobertura suficiente de cualquiera de sus flujos
const aniosP = (p) => { const b = Object.values(p.a1_bueno || {}); return `${p.a0}–${b.length ? Math.max(...b) : p.a1}`; };
function flujosP(p) {
  const pr = p.flujos.includes('produccion'), co = p.flujos.includes('exportaciones') || p.flujos.includes('importaciones');
  const nom = nombreProduccion([p.id]);
  return pr && co ? `${nom} y comercio` : pr ? `solo ${nom}` : 'solo comercio';
}
// ficha de búsqueda: campos con su peso
const DOCS = [...I.productos, ...IRP.values()].map((p) => {
  const etapa = p.nodo ? p.nodo.split('__')[1] || '' : '';
  // inglés: nombre FAOSTAT, id de material y etapa de la base de minerales, nombres de fósiles y totales
  const en = [p.item != null ? NOMBRE_EN[p.item] || '' : '', INGLES_P[p.id] || '', p.material || '', etapa].join(' ');
  const sin = [ALIAS_P[p.id] || '', ALIAS_MAT[p.material] || '', ALIAS_ETAPA[etapa] || ''].join(' ');
  const cods = [p.id, p.item != null ? `fao ${p.item}` : '', p.id.startsWith('agg:mf:') ? `ew mfa ${p.id.slice(7)}` : '', p.id.startsWith('agg:fao:') ? 'faostat grupo suma' : '',
    p.agregado_visor ? 'suma total' : '', p.base === 'irp' ? 'irp onu mfa cuentas materiales' : ''].join(' ');
  const T = TEMA(temaDe(p.id));
  return {
    p, nom: norm(p.nombre).replace(/[^a-z0-9]+/g, ' ').trim(), en: palabras(en).join(' '),
    campos: [[palabras(p.nombre), 10], [palabras(en), 9], [palabras(sin), 7], [palabras(p.detalle), 4], [palabras(cods), 3], [palabras(`${catDe(p)} ${T?.t || ''}`), 2]],
  };
});
// busca: cada palabra de la consulta tiene que empezar alguna palabra de la ficha (o, si nada casa, estar dentro de alguna);
// las de una o dos letras («te», «15») tienen que ser una palabra entera
function buscarProductos(q) {
  const toks = palabras(q);
  if (!toks.length) return [];
  const casa = (w, t, dentro) => (t.length <= 2 ? w === t : dentro ? w.includes(t) : w.startsWith(t));
  const puntuar = (dentro) => {
    const out = [];
    for (const d of DOCS) {
      let s = 0, ok = true;
      const por = [];   // palabras que casan por el nombre en inglés o una palabra de uso, no por el nombre
      for (const t of toks) {
        let m = 0, k = -1;
        d.campos.forEach(([ws, peso], i) => { if (peso > m && ws.some((w) => casa(w, t, dentro))) { m = peso + (ws.includes(t) ? 1 : 0); k = i; } });
        if (!m) { ok = false; break; }
        if (k === 1 || k === 2) por.push(t);
        s += m;
      }
      if (!ok) continue;
      const qn = toks.join(' ');
      if (d.nom === qn) s += 15; else if (d.nom.startsWith(qn)) s += 8; else if (d.en.startsWith(qn)) s += 7;
      const p = d.p;
      // delante, lo que se extrae o se cultiva y las series con más territorios; detrás, lo que solo se comercia
      s += (p.agregado_visor ? 1.5 : 0) + (p.extraccion === true ? 1.5 : 0) + (p.flujos.includes('produccion') ? 1 : -2) + Math.log10(1 + (p.n_paises || 0)) * 0.6;
      out.push({ p, s, por });
    }
    return out;
  };
  let r = puntuar(false);
  if (!r.length && toks.every((t) => t.length >= 3)) r = puntuar(true);
  return r.sort((a, b) => b.s - a.s);
}
// orden de categorías en el árbol (las que no estén, por orden alfabético detrás)
const CAT_ORDEN = {
  biomasa: ['Totales de familia', 'Cereales', 'Raíces y tubérculos', 'Cultivos azucareros', 'Legumbres', 'Oleaginosas', 'Aceites vegetales', 'Hortalizas', 'Frutas',
    'Frutos de cáscara', 'Bebidas estimulantes (café, cacao, té…)', 'Especias', 'Fibras', 'Otros cultivos', 'Carne', 'Materias primas no comestibles', 'Derivados y productos animales'],
  metales: ['Hierro', 'Bauxita y aluminio', 'Cobre', 'Plomo', 'Zinc', 'Estaño', 'Níquel', 'Metales preciosos', 'Uranio y torio', 'Otros metales no férreos'],
  minerales: ['Arena y grava', 'Caliza y yeso', 'Creta y dolomía', 'Arcillas y caolín', 'Sal', 'Minerales químicos y para fertilizantes', 'Piedra ornamental y de construcción', 'Otros no metálicos'],
  fosiles: ['Totales de familia', 'Combustibles fósiles'],
};
const rangoCat = (fam, c) => { const i = (CAT_ORDEN[fam] || []).indexOf(c); return i < 0 ? 100 : i; };
const ordenCat = (fam) => (a, b) => rangoCat(fam, a) - rangoCat(fam, b) || a.localeCompare(b, 'es');
// dentro de una categoría: primero lo que se extrae o se cultiva, luego lo procesado y lo que solo se comercia
const ordenHojas = (a, b) => (b.extraccion === true) - (a.extraccion === true) || b.flujos.includes('produccion') - a.flujos.includes('produccion')
  || (a.base === 'minerales' ? (b.n_paises || 0) - (a.n_paises || 0) : 0) || a.nombre.localeCompare(b.nombre, 'es');
// árbol de una familia: categorías (con su suma delante) y, en minerales, materiales con sus etapas
function arbolFamilia(fk) {
  const ps = fk === 'mfa' ? [...IRP.values()] : I.productos.filter((p) => p.familia === fk);
  const cats = new Map();
  ps.forEach((p) => { const c = catDe(p); if (!cats.has(c)) cats.set(c, []); cats.get(c).push(p); });
  return [...cats.keys()].sort(ordenCat(fk)).map((c) => {
    const xs = cats.get(c);
    const cabeza = xs.filter((p) => p.agregado_visor);
    const resto = xs.filter((p) => !p.agregado_visor).sort(ordenHojas);
    let mats = null;
    if (resto.some((p) => p.material)) {
      const m = new Map();
      resto.forEach((p) => { const k = p.material || p.id; if (!m.has(k)) m.set(k, []); m.get(k).push(p); });
      // el nombre del material: el de sus series (alguna base deja el id sin traducir: se prefiere el traducido)
      const nombreMat = (l) => (l.find((p) => p.nombre !== p.material) || l[0]).nombre;
      if (m.size > 1) mats = [...m.values()].map((l) => ({ k: l[0].material || l[0].id, nombre: nombreMat(l), items: l })).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    }
    const soloCom = xs.every((p) => !p.flujos.includes('produccion'));
    return { c, nombre: (CAT_NOMBRE[c] || c).replace(/ \(solo comercio\)$/, ''), cabeza, items: mats ? null : resto, mats, n: xs.length, soloCom };
  });
}
const ARBOL = ['biomasa', 'metales', 'minerales', 'fosiles', 'mfa'].map((k) => ({ k, cats: arbolFamilia(k) }));

// ───────── estado (URL) y valores por defecto de cada tema ─────────
const FAO = I.productos.filter((p) => p.id.startsWith('agg:fao:')).map((p) => p.id);
const MUNDO_P = await fetch('data/mundo_produccion.json').then((r) => r.json()).catch(() => ({}));
const sumaMundo = (pid) => (MUNDO_P[pid]?.v || []).reduce((s, x) => s + (x || 0), 0);
const porTamano = (ids) => [...ids].sort((a, b) => sumaMundo(b) - sumaMundo(a));
const METALES_PRINC = ['min:iron__ore', 'min:aluminium__ore', 'min:copper__mine_content', 'min:zinc__mine_content', 'min:lead__mine_content',
  'min:nickel__mine_content', 'min:tin__mine_content', 'agg:mf:MF.2.2.6', 'agg:mf:MF.2.2.9'].filter((p) => I.prod.has(p));
const NO_MET_CAT = porTamano(I.productos.filter((p) => p.id.startsWith('agg:mf:MF.3')).map((p) => p.id));
const DEF = {
  biomasa: { prod: porTamano(FAO), flujo: 'produccion', ter: ['MUNDO'], modo: 'apilado', medida: 'abs' },
  metales: { prod: ['min:copper__mine_content'], flujo: 'produccion', ter: ['@historia'], modo: 'lineas', medida: 'abs' },
  minerales: { prod: ['min:phosphate__crude'], flujo: 'produccion', ter: ['@historia'], modo: 'lineas', medida: 'abs' },
  fosiles: { prod: ['fos:coal'], flujo: 'produccion', ter: ['@historia'], modo: 'lineas', medida: 'abs' },
  mfa: { prod: [...IRP.keys()], flujo: 'produccion', ter: ['MUNDO'], modo: 'apilado', medida: 'abs' },
  comparar: { prod: ['fos:coal', 'fos:oil', 'min:copper__mine_content', 'min:iron__ore', 'agg:fao:cereales'], flujo: 'produccion', ter: ['MUNDO'], modo: 'lineas', medida: 'indice', base: 1950 },
};
// atajos del paso ①: [rótulo, productos, presentación]
const ATAJOS = {
  biomasa: [['toda la biomasa', ['fam:biomasa']], ['grandes grupos, apilados', porTamano(FAO), 'apilado'], ['cereales', ['agg:fao:cereales']], ['trigo', ['agr:15']], ['soja', ['agr:236']], ['caña de azúcar', ['agr:156']]],
  metales: [['principales metales y sumas', METALES_PRINC, 'lineas'], ['hierro (mena)', ['min:iron__ore']], ['cobre (mina)', ['min:copper__mine_content']], ['bauxita', ['min:aluminium__ore']], ['oro (mina)', ['min:gold__mine_content']], ['litio (mina)', ['min:lithium__mine_content']]],
  minerales: [['grandes categorías', NO_MET_CAT, 'lineas'], ['fosfato', ['min:phosphate__crude']], ['sal', ['min:salt__crude']], ['yeso', ['min:gypsum__crude']], ['potasa', ['min:potash__crude']], ['nitrato sódico', ['min:sodium_nitrate__crude']]],
  fosiles: [['carbón', ['fos:coal']], ['petróleo', ['fos:oil']], ['gas natural', ['fos:gas']], ['los tres, apilados', ['fos:coal', 'fos:oil', 'fos:gas'], 'apilado'], ['total fósil', ['fam:fosiles']]],
  comparar: [['la gran aceleración (índice)', DEF.comparar.prod, 'lineas', 'indice'], ['cobre: mina, fundición y refinado', ['min:copper__mine_content', 'min:copper__smelter', 'min:copper__refined'], 'lineas', 'abs']],
};
Object.values(ATAJOS).forEach((l) => l.forEach((a) => { a[1] = a[1].filter((p) => PROD(p)); }));

const Q = new URLSearchParams(location.search);
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento: no pasa nada */ } },
};
const S = Object.fromEntries(TEMAS.map(({ k }) => [k, structuredClone(DEF[k])]));
const deTema = (tm, pid) => tm === 'comparar' ? I.prod.has(pid) : tm === 'mfa' ? IRP.has(pid) : I.prod.get(pid)?.familia === tm;
// Enlaces desde otras páginas (ficha de país, estudio de producto): ?p=<producto>&f=<flujo>&t=<territorio>, sin tema.
// El tema sale de la familia del producto y «t» vale como «ter».
if (!Q.has('tema') && Q.has('p')) {
  const p0 = Q.get('p').split(',')[0];
  const fam = I.prod.get(p0)?.familia;
  if (fam && TEMAS.some((t) => t.k === fam)) Q.set('tema', fam);
  else if (I.prod.has(p0)) Q.set('tema', 'comparar');
}
if (!Q.has('ter') && Q.has('t')) Q.set('ter', Q.get('t'));
const E = {
  tema: TEMAS.some((t) => t.k === Q.get('tema')) ? Q.get('tema') : 'fosiles',
  vista: ['evolucion', 'mapa', 'ranking', 'tabla'].includes(Q.get('vista')) ? Q.get('vista') : 'evolucion',
  mapa: Q.get('mapa') === 'burbujas' ? 'burbujas' : 'colores',
  ejes: Q.get('ejes') === 'comun' ? 'comun' : 'libre',
  // escala logarítmica salvo log=0 en la URL (Juan, 6-dic-2026: «pon log siempre»)
  log: Q.get('log') !== '0', marcar: Q.get('est') === '1', rkReg: Q.get('rk') === 'reg',
  desde: +Q.get('desde') || null, hasta: +Q.get('hasta') || null, a: +Q.get('a') || null,
  pm: Q.get('pm') || null,
};
Object.assign(E, structuredClone(S[E.tema]));
if (Q.has('p')) {
  const ps = Q.get('p').split(',').filter((p) => deTema(E.tema, p));
  if (ps.length) E.prod = [...new Set(ps)];
}
if (FLUJOS.includes(Q.get('f'))) E.flujo = Q.get('f');
if (Q.has('ter')) E.ter = [...new Set(Q.get('ter').split(',').filter((t) => t === 'MUNDO' || t === RESTO || t === '@historia' || t === '@hoy' || (t.startsWith('R:') && REG[t.slice(2)]) || I.terr.has(t) || NOMBRE_EXTRA[t]))];
if (MODOS.includes(Q.get('modo'))) E.modo = Q.get('modo');
// un enlace de otra página (un producto, sin presentación) se abre en líneas, no apilado
else if (Q.has('p')) E.modo = 'lineas';
if (['abs', 'pc', 'indice', 'cuota'].includes(Q.get('med'))) E.medida = Q.get('med');
E.base = +Q.get('base') || E.base || 1950;

// ───────── datos: fichas de producto, series, mundo, regiones, saldos y población ─────────
const FICHAS = new Map(), LISTAS = new Map();
let IRPF = null;
function fichaIrp() {
  if (!IRPF) {
    IRPF = mfaIrp().then((d) => {
      const fl = { produccion: 'extraccion', importaciones: 'importaciones', exportaciones: 'exportaciones', consumo: 'consumo' };
      const a0 = d.anios[0], out = {};
      for (const [k] of IRP_DEF) {
        const F = { flujos: {}, mundo: {} };
        for (const [f, g] of Object.entries(fl)) {
          F.flujos[f] = {};
          for (const [iso, c] of Object.entries(d.paises)) {
            const v = c[k]?.[g];
            // el año 2019 del IRP es una proyección, no un dato (metodo.html): se marca como estimado
            if (v && v.some((x) => x != null)) F.flujos[f][iso] = { a0, v, e: v.map((x, i) => (x == null ? '.' : d.anios[i] === 2019 ? 'e' : 'o')).join('') };
          }
          const w = d.mundo[k]?.[g];
          if (w) F.mundo[f] = { a0, v: w, n: w.map((_, i) => Object.values(F.flujos[f]).filter((s) => s.v[i] != null).length), parcial: [], nota: 'total mundial del IRP' };
        }
        out[`irp:${k}`] = F;
      }
      return out;
    });
  }
  return IRPF;
}
function ficha(pid) {
  if (!FICHAS.has(pid)) FICHAS.set(pid, pid.startsWith('irp:') ? fichaIrp().then((x) => x[pid]) : producto(pid));
  return FICHAS.get(pid);
}
async function asegurar(pids) {
  await Promise.all(pids.filter((p) => PROD(p) && !LISTAS.has(p)).map(async (p) => {
    try { LISTAS.set(p, await ficha(p)); } catch (e) { console.warn('sin ficha', p, e.message); LISTAS.set(p, null); }
  }));
}
const esEst = (c) => c === 'e' || c === 'z';
const SER = new Map();
function serie(pid, terr, flujo) {
  // el resto depende de lo elegido: va en la clave
  const k = terr === RESTO ? `${pid}|${RESTO}:${E.ter.join(',')}|${flujo}` : `${pid}|${terr}|${flujo}`;
  if (SER.has(k)) return SER.get(k);
  const F = LISTAS.get(pid);
  if (!F) return null;
  let s = null;
  if (terr === 'MUNDO') s = flujo === 'saldo' ? null : serieMundo(F, pid, flujo);
  else if (terr === RESTO) s = serieResto(pid, flujo);
  else if (terr.startsWith('R:')) s = serieRegion(pid, flujo, terr);
  else if (flujo === 'saldo') s = serieSaldo(F, terr);
  else { const x = F.flujos?.[flujo]?.[terr]; s = x ? { a0: x.a0, v: x.v, e: x.e || '', a: x.a, nt: x.nt, tipo: 'terr' } : null; }
  SER.set(k, s);
  return s;
}
function serieMundo(F, pid, flujo) {
  const m = F.mundo?.[flujo];
  if (!m) return null;
  const tope = a1b(pid, flujo), par = new Set(m.parcial || []);
  const v = m.v.map((x, i) => (m.a0 + i > tope ? null : x));
  return { a0: m.a0, v, e: v.map((x, i) => (x == null ? '.' : par.has(m.a0 + i) ? 'p' : 'w')), n: m.n, nt: m.nt, tipo: 'mundo', nota: m.nota };
}
// saldo físico de un territorio: exportaciones − importaciones del mismo producto y año, solo donde están los dos
function serieSaldo(F, terr) {
  const X = F.flujos?.exportaciones?.[terr], M = F.flujos?.importaciones?.[terr];
  if (!X || !M) return null;
  const a0 = Math.max(X.a0, M.a0), a1 = Math.min(X.a0 + X.v.length, M.a0 + M.v.length) - 1;
  if (a1 < a0) return null;
  const v = [], e = [];
  for (let y = a0; y <= a1; y++) {
    const x = X.v[y - X.a0], m = M.v[y - M.a0];
    if (x == null || m == null) { v.push(null); e.push('.'); continue; }
    v.push(x - m);
    e.push(esEst(X.e?.[y - X.a0]) || esEst(M.e?.[y - M.a0]) ? 'e' : 'd');
  }
  return v.some((x) => x != null) ? { a0, v, e, tipo: 'saldo' } : null;
}
// región: suma de los territorios de la región con cifra ese año (países y entidades históricas, nunca los agregados),
// hasta el último año con cobertura suficiente del producto; estado «e» si lo estimado por la base pesa la mitad o más
const serieRegion = (pid, flujo, terr) => serieSuma(pid, flujo, MIEMBROS_REG[terr.slice(2)] || [], 'region');
// resto del mundo: la misma suma con los territorios con cifra (países y entidades históricas, nunca los agregados) que no
// están elegidos ni dentro de una región elegida
function serieResto(pid, flujo) {
  const fuera = new Set();
  E.ter.forEach((t) => { if (t.startsWith('R:')) (MIEMBROS_REG[t.slice(2)] || []).forEach((m) => fuera.add(m)); else fuera.add(t); });
  return serieSuma(pid, flujo, terrConCifra(pid, flujo).filter((t) => !fuera.has(t) && tipoT(t) !== 'agregado'), 'resto');
}
function serieSuma(pid, flujo, miembros, tipo) {
  const ss = [];
  let a0 = Infinity, a1 = -Infinity;
  for (const t of miembros) {
    const s = serie(pid, t, flujo);
    if (!s) continue;
    ss.push([t, s]);
    a0 = Math.min(a0, s.a0); a1 = Math.max(a1, s.a0 + s.v.length - 1);
  }
  if (!ss.length) return null;
  a1 = Math.min(a1, a1b(pid, flujo));
  const v = [], e = [], n = [], pe = [], mem = [];
  for (let y = a0; y <= a1; y++) {
    let sum = 0, est = 0, abs = 0, k = 0;
    const m = [];
    for (const [t, s] of ss) {
      const j = y - s.a0, x = j >= 0 ? s.v[j] : null;
      if (x == null) continue;
      sum += x; abs += Math.abs(x); k++; m.push(t);
      if (esEst(s.e?.[j])) est += Math.abs(x);
    }
    v.push(k ? sum : null); n.push(k); mem.push(m);
    pe.push(abs ? est / abs : 0);
    e.push(!k ? '.' : abs && est / abs >= 0.5 ? 'e' : 's');
  }
  return { a0, v, e, n, pe, mem, tipo };
}
function terrConCifra(pid, flujo) {
  const F = LISTAS.get(pid);
  if (!F) return [];
  if (flujo === 'saldo') { const X = F.flujos?.exportaciones || {}, M = F.flujos?.importaciones || {}; return Object.keys(X).filter((t) => M[t]); }
  return Object.keys(F.flujos?.[flujo] || {});
}
const vAt = (s, y) => { if (!s) return null; const i = y - s.a0; return i >= 0 && i < s.v.length ? s.v[i] : null; };
// Cuota del mundo solo si el total no se declara parcial y hay al menos tres territorios.
function cuotaMundo(pid, flujo, y, v) {
  if (flujo === 'saldo' || v == null) return null;
  const w = serie(pid, 'MUNDO', flujo);
  if (!w) return null;
  const i = y - w.a0, wv = w.v[i], n = w.n?.[i];
  return wv > 0 && w.e?.[i] !== 'p' && (n == null || n >= 3) ? v / wv : null;
}
// población (base curada de población, en data/paises/<id>/resumen.json)
const POB = new Map();
function pedirPob(ids) {
  return Promise.all([...new Set(ids)].filter((id) => I.terr.has(id) && !POB.has(id)).map(async (id) => {
    POB.set(id, null);
    try { POB.set(id, (await resumenPais(id))?.poblacion || null); } catch { POB.set(id, null); }
  }));
}
const pobAt = (id, y) => vAt(POB.get(id), y);
const FACTOR_PC = { t: 1000, PJ: 1e6, quilates: 1 };   // t → kg, PJ → GJ por habitante
function porHab(pid, terr, y, v, s) {
  if (v == null || terr === 'MUNDO' || terr === RESTO) return null;
  let p;
  if (terr.startsWith('R:')) {
    const mem = s?.mem?.[y - s.a0];
    if (!mem?.length) return null;
    p = 0;
    for (const t of mem) { const x = pobAt(t, y); if (!x) return null; p += x; }
  } else p = pobAt(terr, y);
  return p ? (v * (FACTOR_PC[PROD(pid)?.unidad] || 1)) / p : null;
}
// filas de una serie entre dos años, ya en la medida elegida (absoluta, por habitante, índice o % del mundo)
function filas(pid, terr, flujo, y0, y1, medida = E.medida) {
  const s = serie(pid, terr, flujo), out = [];
  if (!s) return out;
  const bv = medida === 'indice' ? vAt(s, E.base) : null;
  for (let y = y0; y <= y1; y++) {
    const i = y - s.a0, x = i >= 0 && i < s.v.length ? s.v[i] : null;
    if (x == null) { out.push({ y, v: null }); continue; }
    const f = { y, e: s.e[i] || 'o', crudo: x, n: s.n?.[i], pe: s.pe?.[i], tipo: s.tipo, nota: s.nota, av: s.a?.[i], nt: s.nt?.[y] };
    f.cuota = terr === 'MUNDO' ? null : cuotaMundo(pid, flujo, y, x);
    f.v = medida === 'pc' ? porHab(pid, terr, y, x, s) : medida === 'indice' ? (bv > 0 ? (x / bv) * 100 : null)
      : medida === 'cuota' ? (f.cuota == null ? null : f.cuota * 100) : x;
    out.push(f);
  }
  return out;
}
// cifra de un territorio en un año para el mapa, el ranking y la tabla: un producto o la suma de lo marcado
function valorDe(pids, id, flujo, y) {
  let sum = 0, k = 0, est = 0, abs = 0, e1 = null, s1 = null;
  for (const p of pids) {
    const s = serie(p, id, flujo);
    const x = vAt(s, y);
    if (x == null) continue;
    const c = s.e[y - s.a0];
    sum += x; k++; abs += Math.abs(x); if (esEst(c)) est += Math.abs(x); e1 = c; s1 = s;
  }
  if (!k) return null;
  const e = pids.length === 1 ? e1 : abs && est / abs >= 0.5 ? 'e' : 'o';
  let cuota = null;
  if (id !== 'MUNDO' && flujo !== 'saldo') {
    let w = 0, ok = true;
    for (const p of pids) { const c = cuotaMundo(p, flujo, y, 1); const wm = vAt(serie(p, 'MUNDO', flujo), y); if (c == null || !wm) { ok = false; break; } w += wm; }
    cuota = ok && w > 0 ? sum / w : null;
  }
  const v = E.medida === 'pc' ? porHab(pids[0], id, y, sum, s1) : E.medida === 'cuota' ? (cuota == null ? null : cuota * 100) : sum;
  if (v == null) return null;
  const uno = pids.length === 1;
  return { id, v, e, crudo: sum, cuota, n: uno ? s1?.n?.[y - s1.a0] : null, pe: uno ? s1?.pe?.[y - s1.a0] : null, nota: s1?.nota, tipo: uno ? s1?.tipo : id === 'MUNDO' ? 'mundo_suma' : 'suma',
    av: uno ? s1?.a?.[y - s1.a0] : sum < 0 && flujo === 'consumo' ? 'n' : null, nt: uno ? s1?.nt?.[y] : null };
}

// ───────── colores: siguen a la entidad (al quitar una, las demás no cambian) ─────────
const COL_T = new Map(), COL_P = new Map();
function asignar(mapa, ids) {
  for (const k of [...mapa.keys()]) if (!ids.includes(k)) mapa.delete(k);
  const usados = new Set(mapa.values());
  ids.forEach((id) => {
    if (mapa.has(id) || id === 'MUNDO' || id === RESTO) return;
    let s = 0;
    while (usados.has(s)) s++;
    mapa.set(id, s); usados.add(s);
  });
}
const colorDe = (s) => (s < PALETA.length ? PALETA[s] : GRISES[(s - PALETA.length) % GRISES.length]);
const colorT = (id) => (id === 'MUNDO' ? C_MUNDO : id === RESTO ? C_RESTO : colorDe(COL_T.get(id) ?? 0));
const colorP = (pid) => (E.tema === 'mfa' ? HEX.claro[PROD(pid)?.familia] || colorDe(0) : colorDe(COL_P.get(pid) ?? 0));
const sq = (c, trama) => `<i class="vs-sq${trama ? ' vs-trama' : ''}" style="background-color:${c}"></i>`;

// ───────── rango de años: del primer año con cifra al último con cobertura suficiente (a1_bueno) ─────────
const prodsFlujo = () => E.prod.filter((p) => PROD(p) && tieneFlujo(p, E.flujo));
const PRIMER = new Map();
function primerAnio(pid, flujo) {
  const k = `${pid}|${flujo}`;
  if (PRIMER.has(k)) return PRIMER.get(k);
  let y = Infinity;
  for (const t of terrConCifra(pid, flujo)) {
    const s = serie(pid, t, flujo);
    if (!s) continue;
    const i = s.v.findIndex((x) => x != null);
    if (i >= 0) y = Math.min(y, s.a0 + i);
  }
  const r = isFinite(y) ? y : PROD(pid).a0;
  PRIMER.set(k, r);
  return r;
}
function rangoV() {
  const ps = prodsFlujo();
  if (!ps.length) return [1850, 2024];
  const y1 = Math.max(...ps.map((p) => a1b(p, E.flujo)));
  const y0 = Math.min(...ps.map((p) => (LISTAS.get(p) ? primerAnio(p, E.flujo) : PROD(p).a0)));
  return [Math.min(y0, y1 - 2), y1];
}
const TRAMO_MIN = 2;
function normalizar() {
  const [y0, y1] = rangoV();
  if (!E.desde || E.desde < y0 || E.desde > y1 - TRAMO_MIN) E.desde = y0;
  if (!E.hasta || E.hasta > y1 || E.hasta < E.desde + TRAMO_MIN) E.hasta = y1;
  if (!E.a || E.a > E.hasta) E.a = E.hasta;
  if (E.a < E.desde) E.a = E.desde;
  if (!E.base || E.base < y0 || E.base > y1) E.base = Math.max(y0, Math.min(1950, y1));
}

// ───────── territorios: mayores, grupos y búsqueda ─────────
function totalT(pids, id, y) { let s = 0, k = 0; for (const p of pids) { const x = vAt(serie(p, id, E.flujo), y); if (x != null) { s += x; k++; } } return k ? s : null; }
function candidatos(pids) {
  const ids = new Set();
  pids.forEach((p) => terrConCifra(p, E.flujo).forEach((t) => ids.add(t)));
  return [...ids].filter((t) => tipoT(t) !== 'agregado');
}
function mayores(cual, n = 5) {
  const pids = prodsFlujo();
  if (!pids.length) return [];
  const [y0, y1] = rangoV();
  const ids = candidatos(pids);
  const val = (t) => {
    if (cual === 'historia') { let s = 0; for (let y = y0; y <= y1; y++) s += totalT(pids, t, y) || 0; return s; }
    return totalT(pids, t, cual === 'top10' ? E.a || y1 : y1) ?? -Infinity;
  };
  return ids.map((t) => [t, val(t)]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, n).map(([t]) => t);
}
function resolverTer() {
  if (!E.ter.some((t) => t.startsWith('@'))) return;
  const out = [];
  E.ter.forEach((t) => { if (t === '@historia') out.push(...mayores('historia')); else if (t === '@hoy') out.push(...mayores('hoy')); else out.push(t); });
  E.ter = [...new Set(out)];
  if (!E.ter.length) E.ter = ['MUNDO'];
}

// ───────── letra y medidas de texto ─────────
let FS = { eje: 12, ley: 13 };
function medirLetra() {
  const p = document.createElement('span');
  p.style.cssText = 'position:absolute;visibility:hidden;font-size:var(--fs-eje)';
  document.body.append(p);
  const eje = parseFloat(getComputedStyle(p).fontSize);
  p.style.fontSize = 'var(--fs-ley)';
  const ley = parseFloat(getComputedStyle(p).fontSize);
  p.remove();
  return { eje: eje || 12, ley: ley || 13 };
}
const CTX = document.createElement('canvas').getContext('2d');
function anchoTexto(s, px, fam = 'sans', peso = 400) {
  CTX.font = `${peso} ${px}px ${fam === 'mono' ? "'IBM Plex Mono', Consolas, monospace" : "'IBM Plex Sans', 'Segoe UI', sans-serif"}`;
  return CTX.measureText(String(s)).width;
}
function recorta(txt, w, px, peso = 600) {
  if (anchoTexto(txt, px, 'sans', peso) <= w) return txt;
  let s = txt;
  while (s.length > 2 && anchoTexto(s + '…', px, 'sans', peso) > w) s = s.slice(0, -1);
  return s + '…';
}
const decs = (x) => (Math.abs(x) >= 100 ? 0 : Math.abs(x) >= 10 ? 1 : Math.abs(x) >= 1 ? 2 : 3);

// unidad de un eje según la medida: divisor k y rótulo
function escalaPc(max, unidad) {
  if (unidad === 'PJ') return max >= 1 ? { k: 1, u: 'GJ por habitante' } : { k: 1e-3, u: 'MJ por habitante' };
  if (unidad === 'quilates') return max >= 0.01 ? { k: 1, u: 'quilates por habitante' } : { k: 1e-3, u: 'quilates por 1000 habitantes' };
  if (max >= 1000) return { k: 1000, u: 't por habitante' };
  if (max >= 1) return { k: 1, u: 'kg por habitante' };
  if (max >= 1e-3) return { k: 1e-3, u: 'g por habitante' };
  return { k: 1e-6, u: 'mg por habitante' };
}
// eje logarítmico de cifras absolutas: cada marca con su unidad; el rótulo del eje dice cuáles
const U_LOG = { t: 'toneladas (kt: miles; Mt: millones; Gt: miles de millones)', PJ: 'petajulios (EJ: 1000 PJ)', quilates: 'quilates' };
function unidadEje(pid, max, log = false) {
  if (log && E.medida === 'abs') { const u = PROD(pid)?.unidad || 't'; return { k: 1, u: U_LOG[u] || u, porMarca: u }; }
  if (E.medida === 'indice') return { k: 1, u: `índice (${E.base} = 100)` };
  if (E.medida === 'cuota') return { k: 1, u: '% del mundo' };
  if (E.medida === 'pc') return escalaPc(max, PROD(pid)?.unidad);
  const r = escalaUnidad(max, PROD(pid)?.unidad || 't');
  return { k: r.k, u: U_LARGA[r.u] || r.u };
}
const U_LARGA = { Gt: 'Gt (miles de millones de toneladas)', Mt: 'Mt (millones de toneladas)', kt: 'kt (miles de toneladas)', t: 'toneladas',
  EJ: 'EJ (exajulios: 1 EJ = 1000 PJ)', PJ: 'PJ (petajulios)', 'M quilates': 'millones de quilates' };
const U_PALABRA = { t: 'toneladas', PJ: 'petajulios', quilates: 'quilates' };
// unidad de las cifras del CSV (sin escalar)
function unidadCruda(pid) {
  const u = PROD(pid)?.unidad || 't';
  if (E.medida === 'indice') return `índice (${E.base} = 100)`;
  if (E.medida === 'cuota') return '% del mundo';
  if (E.medida === 'pc') return { t: 'kg por habitante', PJ: 'GJ por habitante', quilates: 'quilates por habitante' }[u] || `${u} por habitante`;
  return u;
}
const NF2 = new Intl.NumberFormat('es-ES', { maximumSignificantDigits: 2 });
function fmtValor(v, pid, ui, corto = false) {
  if (v == null) return '—';
  const u = PROD(pid)?.unidad || 't';
  if (E.medida === 'abs') {
    const t = cantidad(v, u);
    return v !== 0 && /^-?0 /.test(t) ? `${NF2.format(v)} ${u}` : t;    // nunca «0» para algo que no es cero
  }
  if (E.medida === 'cuota') return `${num(v, Math.abs(v) < 1 ? 2 : 1)} %`;
  if (E.medida === 'indice') return num(v, Math.abs(v) < 10 ? 1 : 0);
  const x = v / ui.k;
  return `${num(x, decs(x))} ${corto ? ui.u.replace(' por habitante', '/hab').replace(' por 1000 habitantes', '/1000 hab') : ui.u}`;
}

// ───────── procedencia en palabras ─────────
// los avisos de la base para la cifra (código por año y, en fósiles, su error conocido en llano) van detrás del estado
function estadoTxt(f, pid, html = true) {
  const t = [AVISO[f.av], f.nt].filter(Boolean);
  return t.length ? `${estadoTxt0(f, pid, html)} · ${t.map((x) => (html ? `<span class="t-est">${esc(x)}</span>` : x)).join(' · ')}`
    : estadoTxt0(f, pid, html);
}
function estadoTxt0(f, pid, html = true) {
  const est = (t) => (html ? `<span class="t-est">${t}</span>` : t);
  const P = PROD(pid);
  if (f.tipo === 'mundo_suma') return 'suma del visor de los totales mundiales de cada producto';
  if (f.tipo === 'suma') return f.e === 'e' ? est('suma del visor de lo marcado: la mitad o más estimada por la base') : 'suma del visor de lo marcado: menos de la mitad estimada por la base';
  if (f.e === 'w' || f.e === 'p') {
    const base = f.e === 'p' ? est('total mundial parcial (aviso de la base)') : (f.nota || 'total mundial');
    return `${base}${f.n != null ? ` · ${f.n} territorios con cifra` : ''}`;
  }
  if (f.tipo === 'region' || f.tipo === 'resto') return `suma del visor: ${f.n} territorios con cifra${f.tipo === 'resto' ? ' no elegidos' : ''}${f.pe > 0.005 ? ` · ${num(f.pe * 100, 0)} % estimado por la base` : ''}`;
  if (P?.base === 'irp') return f.e === 'e' ? est('proyección del IRP (2019)') : 'publicado por el IRP';
  if (f.tipo === 'saldo') return f.e === 'e' ? est('diferencia del visor con algún término estimado por la base') : 'diferencia del visor (exportaciones − importaciones)';
  if (P?.agregado_visor) return f.e === 'e' ? est('suma de la base: la mitad o más estimada') : 'suma de la base: menos de la mitad estimada';
  const t = ESTADO[f.e]?.t || 'sin dato';
  return esEst(f.e) ? est(t) : t;
}
const marcaDe = (f) => (f.e === 'p' ? 'par' : E.marcar && esEst(f.e) ? 'est' : 'obs');

// ───────── plan de lo que se dibuja en «evolución» ─────────
function ukey(pid) {
  if (['indice', 'cuota'].includes(E.medida)) return 'x';
  const p = PROD(pid);
  return `${p.unidad}|${p.base_fisica}`;
}
// Escala del eje vertical. Logarítmica por defecto (Juan, 6-dic-2026: «pon log siempre») para las magnitudes (absoluta y
// por habitante) en líneas y paneles. Van en lineal, y se dice: el área (se mide desde cero), lo apilado (en logarítmica
// el grosor de una capa no es su cifra), el 100 % (porcentajes), las cuotas y los índices (encargo de la versión 3) y el
// saldo, que cambia de signo. «forma»: lineas, area, apilado o apilado100 (los paneles llevan líneas).
function porQueLineal(forma = 'lineas') {
  if (E.medida === 'cuota') return 'las cuotas (% del mundo) van en escala lineal';
  if (E.medida === 'indice') return 'los índices van en escala lineal';
  if (E.flujo === 'saldo') return 'el saldo cambia de signo (exportador o importador neto): va en escala lineal';
  if (forma === 'area') return 'el área se mide desde cero: va en escala lineal';
  if (forma === 'apilado') return 'lo apilado va en escala lineal, porque en logarítmica el grosor de cada capa no se lee como su cifra';
  if (forma === 'apilado100') return 'la apilada al 100 % reparte cada año en porcentajes: va en escala lineal, de 0 a 100';
  return null;
}
const logEn = (forma) => E.log && !porQueLineal(forma);
const formaPanel = (pn) => (pn.apilar ? (pn.pct ? 'apilado100' : 'apilado') : pn.area ? 'area' : 'lineas');
// por qué no se puede repartir al 100 % (además de lo que impide apilar)
const noCien = () => (E.flujo === 'saldo' ? 'El saldo cambia de signo: no se reparte en porcentajes.' : null);
const UI_PCT = { k: 1, u: '% de lo apilado (cada año suma 100)' };
// tramos de años seguidos, para las notas: «1990–1995, 2001»
function tramosAnios(ys) {
  const out = [];
  ys.forEach((y) => { const u = out[out.length - 1]; if (u && y === u[1] + 1) u[1] = y; else out.push([y, y]); });
  return out.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`));
}
// por qué no se puede apilar lo marcado (o null)
function noApilar(prods, ters) {
  if (E.medida === 'indice') return 'El índice no se apila: cada serie tiene su propia base.';
  if (prods.length === 1) {
    if (E.medida === 'pc') return 'Las cifras por habitante de territorios distintos no se suman: no se apilan.';
    if (ters.filter((t) => t !== 'MUNDO').length < 2) return 'Para apilar territorios hacen falta al menos dos, además del mundo.';
    return null;
  }
  if (E.medida === 'cuota') return 'Las cuotas de productos distintos no se suman: no se apilan.';
  if (new Set(prods.map(ukey)).size > 1) return 'Unidades o bases físicas distintas: no se apilan (nunca se suman).';
  if (prods.some((p) => PROD(p).base === 'minerales')) return 'La base de minerales no suma materiales distintos: se ven en líneas o paneles.';
  if (prods.some((p) => PROD(p).base === 'agricultura' && PROD(p).base_fisica !== 'peso en fresco')) return 'Los derivados y productos animales no se apilan: podrían contar dos veces lo mismo.';
  for (const p of prods) {
    const mm = PROD(p).miembros || [];
    const dentro = prods.filter((q) => q !== p && mm.includes(q));
    if (dentro.length) return `${nomP(dentro[0])} ya está dentro de ${nomP(p)}: apilarlos contaría dos veces.`;
  }
  return null;
}
const ETQ_MODO = (m, nP, nT) => ({
  lineas: nP > 1 && nT === 1 ? 'una línea por producto' : 'una línea por territorio',
  area: nP > 1 && nT === 1 ? 'un área por producto' : 'un área por territorio',
  apilado: nP > 1 ? 'productos apilados' : 'territorios apilados',
  apilado100: nP > 1 ? 'productos apilados al 100 %' : 'territorios apilados al 100 %',
  facetas: nT > 1 ? 'un panel por territorio' : 'un panel por producto',
}[m]);
function plan() {
  const notas = [];
  const [y0, y1] = rangoV();
  let prods = E.prod.filter((p) => PROD(p) && LISTAS.get(p));
  if (!prods.length) return { vacio: ['Ningún producto marcado', 'Marca uno o varios en ① Indicador, a la derecha.'], notas };
  const sinF = prods.filter((p) => !tieneFlujo(p, E.flujo));
  if (sinF.length) notas.push(`Sin cifras de ${nombreFlujo(E.flujo)} en la base: ${sinF.map(nomP).join(', ')}.`);
  // notas de consumo que da la base del producto (VETA-48: la caña se exporta como azúcar)
  if (E.flujo === 'consumo') prods.forEach((p) => { if (PROD(p)?.nota_consumo) notas.push(`${nomP(p)}: ${PROD(p).nota_consumo}`); });
  // avisos generales de la base de fósiles (errores conocidos de su versión: año provisional, rellenos que cruzan guerras), una vez
  [...new Set(prods.flatMap((p) => PROD(p)?.avisos || []))].forEach((t) => notas.push(`Base de fósiles: ${t}`));
  prods = prods.filter((p) => tieneFlujo(p, E.flujo));
  if (!prods.length) return { vacio: ['Sin cifras de este flujo', `Lo marcado no tiene ${nombreFlujo(E.flujo)} en su base. Elige otro flujo en ②.`], notas };
  // el resto del mundo, siempre el último (arriba de la pila)
  let ters = [...E.ter.filter((t) => t !== RESTO), ...(E.ter.includes(RESTO) ? [RESTO] : [])];
  if (ters.includes(RESTO) && E.medida === 'pc') { notas.push('El resto del mundo no se divide por habitante: haría falta la población de todos sus territorios.'); ters = ters.filter((t) => t !== RESTO); }
  if (ters.includes('MUNDO')) {
    const porque = E.flujo === 'saldo' ? 'el mundo no tiene saldo (lo que unos exportan, otros lo importan)'
      : E.medida === 'cuota' ? 'el mundo es el 100 %' : E.medida === 'pc' ? 'las bases no dan una población mundial que case con estos totales' : null;
    if (porque) { notas.push(`El mundo no se dibuja: ${porque}.`); ters = ters.filter((t) => t !== 'MUNDO'); }
  }
  if (!ters.length) return { vacio: ['Ningún territorio', 'Añade países, entidades históricas o regiones en ③.'], notas, botones: true };
  const nP = prods.length, nT = ters.length;
  const mismaU = new Set(prods.map(ukey)).size === 1;
  let modo = E.modo;
  // label: nombre entero (ventana emergente, notas); corto: leyenda y rótulos de la gráfica
  const S1 = (pid, t, color, label, corto = label) => ({ id: `${pid}|${t}`, pid, terr: t, color, label, corto, filas: filas(pid, t, E.flujo, y0, y1) });
  const ST = (pid, t) => S1(pid, t, colorT(t), nomT(t), nomCorto(t));
  let paneles = [];
  const apilable = modo === 'apilado' || modo === 'apilado100';
  if (apilable) {
    const m = noApilar(prods, ters) || (modo === 'apilado100' ? noCien() : null);
    if (m) { notas.push(m); modo = nT > 1 && nP > 1 ? 'facetas' : 'lineas'; }
  }
  if (modo === 'apilado' || modo === 'apilado100') {
    const pct = modo === 'apilado100';
    if (nP === 1) {
      let tt = ters.filter((t) => t !== 'MUNDO');
      if (ters.includes('MUNDO')) notas.push('El mundo no se apila con los territorios: se contaría dos veces.');
      const fuera = tt.filter((t) => t.startsWith('R:') && tt.some((o) => !o.startsWith('R:') && REG_DE.get(o) === t.slice(2)));
      if (fuera.length) { notas.push(`No se apila ${fuera.map(nomT).join(', ')}: contiene territorios ya elegidos.`); tt = tt.filter((t) => !fuera.includes(t)); }
      paneles = [{ apilar: true, pct, series: tt.map((t) => ST(prods[0], t)) }];
    } else {
      paneles = ters.map((t) => ({ titulo: nomT(t), apilar: true, pct, series: prods.map((p) => S1(p, t, colorP(p), nomP(p))) }));
    }
  } else if (modo === 'lineas' || modo === 'area') {
    const area = modo === 'area';
    if (nP > 1 && nT > 1) {
      notas.push('Varios productos y varios territorios: un panel por producto.');
      paneles = prods.map((p) => ({ titulo: nomP(p), area, series: ters.map((t) => ST(p, t)) }));
    } else if (nP > 1) {
      const g = new Map();
      prods.forEach((p) => { const k = ukey(p); if (!g.has(k)) g.set(k, []); g.get(k).push(p); });
      if (g.size > 1) notas.push('Unidades o bases físicas distintas: un panel para cada una; nunca se suman ni comparten eje.');
      paneles = [...g.values()].map((ps) => ({ titulo: g.size > 1 ? `${PROD(ps[0]).base_fisica} (${PROD(ps[0]).unidad})` : null, area, series: ps.map((p) => S1(p, ters[0], colorP(p), nomP(p))) }));
    } else paneles = [{ area, series: ters.map((t) => ST(prods[0], t)) }];
  } else if (nT > 1 && (nP === 1 || mismaU)) {
    paneles = ters.map((t) => ({ titulo: nomT(t), color: nP === 1 ? colorT(t) : null, series: prods.map((p) => S1(p, t, nP > 1 ? colorP(p) : colorT(t), nP > 1 ? nomP(p) : nomT(t), nP > 1 ? nomP(p) : nomCorto(t))) }));
  } else {
    if (nT > 1) notas.push('Unidades distintas: un panel por producto, con los territorios dentro.');
    paneles = prods.map((p) => ({ titulo: nomP(p), series: ters.map((t) => ST(p, t)) }));
  }
  // índice sin cifra en el año base; series sin cifras en el periodo
  const fuera = { indice: [], pc: [], cuota: [], abs: [] };
  paneles.forEach((pn) => {
    pn.series = pn.series.filter((s) => {
      const hay = s.filas.some((f) => f.v != null && f.y >= E.desde && f.y <= E.hasta);
      if (!hay) fuera[s.filas.some((f) => f.crudo != null && f.y >= E.desde && f.y <= E.hasta) ? E.medida : 'abs'].push(s.label);
      return hay;
    });
    pn.ukey = pn.series.length ? ukey(pn.series[0].pid) : null;
    // dos nombres cortos iguales (Sudán y «Sudán (hasta 2010…)»): esos dos llevan el entero
    const n = new Map();
    pn.series.forEach((s) => n.set(s.corto, (n.get(s.corto) || 0) + 1));
    pn.series.forEach((s) => { if (n.get(s.corto) > 1) s.corto = s.label; });
  });
  const lista = (l) => [...new Set(l)].join(', ');
  if (fuera.indice.length) notas.push(`Sin cifra positiva en ${E.base}, no se puede indexar: ${lista(fuera.indice)}.`);
  if (fuera.pc.length) notas.push(`Sin población en la base de población (no se puede dividir): ${lista(fuera.pc)}.`);
  if (fuera.cuota.length) notas.push(`Sin total mundial con cifras de al menos tres territorios: ${lista(fuera.cuota)}.`);
  if (fuera.abs.length) notas.push(`Sin cifras en el periodo: ${lista(fuera.abs)}.`);
  paneles = paneles.filter((pn) => pn.series.length);
  if (!paneles.length) return { vacio: ['Sin cifras', 'Lo elegido no tiene cifras en este periodo. Prueba otros territorios, otro flujo u otra medida.'], notas, botones: true };
  // apilada al 100 %: cada capa ÷ suma de las capas con cifra (cero o positiva) ese año × 100, a la vista. Los negativos
  // (algún consumo aparente) no entran en el reparto y se dice; un año con menos capas reparte lo que tiene cifra.
  let negs = 0, capasDistintas = false;
  paneles.filter((pn) => pn.pct).forEach((pn) => {
    const tot = new Map(), cuantas = new Map();
    pn.series.forEach((s) => s.filas.forEach((f) => { if (f.v != null && f.v >= 0) { tot.set(f.y, (tot.get(f.y) || 0) + f.v); cuantas.set(f.y, (cuantas.get(f.y) || 0) + 1); } }));
    pn.series = pn.series.map((s) => ({ ...s, pct: true, filas: s.filas.map((f) => {
      if (f.v == null) return f;
      const t = tot.get(f.y);
      if (f.v < 0 || !(t > 0)) { if (f.v < 0 && f.y >= E.desde && f.y <= E.hasta) negs++; return { ...f, med: f.v, v: null }; }
      return { ...f, med: f.v, v: (f.v / t) * 100, tot: t, capas: cuantas.get(f.y) };
    }) }));
    const ns = [...cuantas].filter(([y]) => y >= E.desde && y <= E.hasta).map(([, n]) => n);
    if (ns.length && Math.min(...ns) < Math.max(...ns)) capasDistintas = true;
  });
  if (negs) notas.push(`Apilada al 100 %: ${negs === 1 ? 'una cifra negativa queda' : `${num(negs, 0)} cifras negativas quedan`} fuera del reparto (consumo aparente negativo: la exportación supera a la producción más la importación).`);
  if (paneles.some((pn) => pn.pct) && nP === 1) {
    notas.push(ters.includes(RESTO) ? 'Apilada al 100 %: con el resto del mundo, el 100 % es la suma de todos los territorios con cifra.'
      : `Apilada al 100 %: el 100 % es la suma de los territorios elegidos, no el mundo (para eso, ${hayPais() ? 'añade el resto del mundo o mira ' : ''}«% del mundo» en ④).`);
  }
  if (capasDistintas) notas.push('Apilada al 100 %: en los años en que falta alguna capa, el 100 % es la suma de las que tienen cifra (la ventana emergente dice cuántas).');
  // escala: logarítmica salvo que no tenga sentido; los ceros y negativos no se dibujan en logarítmica y se dice dónde
  const forma = modo === 'facetas' ? 'lineas' : modo;
  const log = logEn(forma);
  if (E.log && !log) notas.push(`Escala lineal: ${porQueLineal(forma)}.`);
  if (log) {
    const ceros = [], vistos = new Set();
    let n = 0;
    paneles.forEach((pn) => pn.series.forEach((s) => {
      if (vistos.has(s.id)) return;
      vistos.add(s.id);
      const ys = s.filas.filter((f) => f.v != null && f.v <= 0 && f.y >= E.desde && f.y <= E.hasta).map((f) => f.y);
      if (!ys.length) return;
      n += ys.length;
      const tr = tramosAnios(ys);
      const quien = paneles.length > 1 && pn.titulo && s.label !== pn.titulo ? `${s.label} (${pn.titulo})` : s.label;
      ceros.push(`${quien}: ${tr.slice(0, 3).join(', ')}${tr.length > 3 ? '…' : ''}`);
    }));
    if (n) notas.push(`Escala logarítmica: ${n === 1 ? 'una cifra en cero o negativa no se puede dibujar y queda' : `${num(n, 0)} cifras en cero o negativas no se pueden dibujar y quedan`} en blanco (${ceros.slice(0, 4).join('; ')}${ceros.length > 4 ? `; y ${ceros.length - 4} series más` : ''}).`);
  }
  return { paneles, notas, modo, forma, nP, nT, log };
}

// ───────── gráficas: ejes, líneas, pilas, paneles ─────────
const G = document.getElementById('grafico');
let CSV = [], NOTAS = [], LEY = [], DIBUJADO = null;
let trama = 0;
function defsTrama(svg, color = '#fff') {
  const id = 'vs-tr' + (++trama);
  svg.append('defs').append('pattern').attr('id', id).attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse')
    .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.7).attr('height', 5).attr('fill', color).attr('opacity', 0.9);
  return id;
}
function ticksLog(y, n) {
  const tk = y.ticks();
  if (tk.length <= n + 2) return tk;
  const pot = tk.filter((v) => Math.abs(Math.log10(v) - Math.round(Math.log10(v))) < 1e-9);
  if (pot.length >= 2) return pot.length > n + 2 ? pot.filter((v, i) => i % Math.ceil(pot.length / n) === 0) : pot;
  return tk.filter((v, i) => i % Math.ceil(tk.length / n) === 0);
}
function ejeAnios(svg, x, yb, fe) {
  const [a0, a1] = x.domain(), w = x.range()[1] - x.range()[0];
  const nMax = Math.max(2, Math.floor(w / (fe * 4.4)));
  const paso = [1, 2, 5, 10, 20, 25, 50, 100].find((p) => (a1 - a0) / p <= nMax) || 100;
  const g = svg.append('g').attr('class', 'eje');
  g.append('line').attr('x1', x(a0)).attr('x2', x(a1)).attr('y1', yb).attr('y2', yb).attr('stroke', '#9aa1a9');
  // primer y último año siempre; fuera la marca regular que los pisaría (anosEje, regla de CHE)
  anosEje(x, paso, fe * 3.4).forEach((a) => {
    g.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', yb).attr('y2', yb + 4).attr('stroke', '#9aa1a9');
    g.append('text').attr('x', x(a)).attr('y', yb + fe + 5).attr('text-anchor', 'middle').attr('font-size', fe).attr('fill', '#5f6873').text(a);
  });
}
function marco(cont, W, H, o) {
  const fe = FS.eje;
  const ny = Math.max(o.log ? 3 : 2, Math.min(8, Math.floor((H - fe * 3) / (fe * (o.compacto ? 2.9 : 4.2)))));
  let y;
  if (o.log) y = d3.scaleLog().domain(o.dom).nice();
  else if (o.fijo) y = d3.scaleLinear().domain(o.dom);   // 0–100 de la apilada al 100 %
  else {
    const [a, b] = o.dom;
    y = d3.scaleLinear().domain([a, b + (b - a || 1) * 0.04]).nice(ny);
  }
  const ty = o.log ? ticksLog(y, ny) : y.ticks(ny);
  const k = o.ui.k || 1;
  const paso = ty.length > 1 ? Math.abs(ty[1] - ty[0]) / k : 1;
  // en logarítmica con cifras absolutas, cada marca lleva su unidad (1 t, 10 kt, 1 Mt…): el eje cruza varios órdenes
  const decLog = (x) => Math.max(0, Math.min(6, -Math.floor(Math.log10(x) + 1e-9)));
  const fmtT = (v) => (o.log && o.ui.porMarca ? (v < 1 ? `${num(v, decLog(v))} ${o.ui.porMarca}` : cantidad(v, o.ui.porMarca)) : o.log ? num(v / k, decLog(v / k))
    : num(v / k, paso >= 1 ? 0 : paso >= 0.1 ? 1 : paso >= 0.01 ? 2 : 3));
  const largo = d3.max(ty, (v) => anchoTexto(fmtT(v), fe, 'mono')) || fe * 2;
  const wAnio = anchoTexto('0000', fe, 'mono');
  const conU = !o.compacto;
  const m = { t: Math.ceil(conU ? fe * 1.5 + 8 : fe * 0.7 + 4), r: Math.ceil(Math.max(o.mr || 0, wAnio / 2 + 4)), b: Math.ceil(fe * 1.3 + 10), l: Math.ceil(Math.max(largo + 10, wAnio / 2 + 2)) };
  y.range([H - m.b, m.t]);
  const x = d3.scaleLinear().domain([o.x0, o.x1]).range([m.l, W - m.r]);
  const svg = d3.select(cont).append('svg').attr('class', 'vs-svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', W).attr('height', H).attr('role', 'img');
  const gr = svg.append('g');
  ty.forEach((v) => gr.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de'));
  const gy = svg.append('g').attr('class', 'eje');
  ty.forEach((v) => gy.append('text').attr('x', m.l - 6).attr('y', y(v)).attr('dy', '0.32em').attr('text-anchor', 'end').attr('font-size', fe).attr('fill', '#5f6873').text(fmtT(v)));
  if (!o.log && y.domain()[0] < 0) svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#14181d');
  ejeAnios(svg, x, H - m.b, fe);
  if (conU) {
    // rótulo del eje: entero si cabe; si no, sin el paréntesis y, en último caso, con «log» abreviado
    const corto = o.ui.u.replace(/ \(.*\)$/, '');
    const t = [o.ui.u + (o.log ? ' · escala logarítmica' : ''), corto + (o.log ? ' · escala logarítmica' : ''), corto + (o.log ? ' · log' : '')]
      .find((s) => anchoTexto(s, fe, 'mono') <= W - 4) || corto;
    svg.append('text').attr('class', 'vs-unidad').attr('x', 0).attr('y', Math.ceil(fe)).attr('font-size', fe).attr('fill', '#5f6873').text(t);
  }
  return { svg, x, y, m };
}
function marcaAnio(svg, x, m, H, xa, x1, compacto) {
  if (xa >= x1) return;
  svg.append('line').attr('x1', x(xa)).attr('x2', x(xa)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#e8590c').attr('stroke-width', 1.2).attr('stroke-dasharray', '3 3');
  if (!compacto) svg.append('text').attr('class', 'vs-marca-anio').attr('x', x(xa) + 6).attr('y', m.t + FS.ley * 1.6).text(xa);
}
const filaDe = (s, y) => { const f = s.filas[y - (s.filas[0]?.y ?? 0)]; return f && f.y === y ? f : null; };
function tramos(fs, x0, lim, ok) {
  const out = [];
  let cur = null;
  fs.forEach((f) => {
    if (f.y < x0 || f.y > lim || f.v == null || !ok(f.v)) { cur = null; return; }
    const d = marcaDe(f);
    if (!cur || cur.d !== d) { const prev = cur && cur.pts[cur.pts.length - 1]; cur = { d, pts: prev ? [prev] : [] }; out.push(cur); }
    cur.pts.push([f.y, f.v, f]);
  });
  return out;
}
function dominio(series, x0, x1, log) {
  let lo = Infinity, hi = -Infinity;
  series.forEach((s) => s.filas.forEach((f) => { if (f.y < x0 || f.y > x1 || f.v == null || (log && f.v <= 0)) return; lo = Math.min(lo, f.v); hi = Math.max(hi, f.v); }));
  if (!isFinite(lo)) return null;
  if (log) return [lo, hi > lo ? hi : lo * 10];
  return [Math.min(0, lo), hi > 0 ? hi : lo < 0 ? 0 : 1];
}
// nombre de cada serie al final de su línea, sin pisarse
function etiquetasFin(svg, series, x, y, m, H, x0, lim, ok, wMax) {
  const lh = FS.ley * 1.34;
  const pts = series.map((s) => {
    for (let yy = lim; yy >= x0; yy--) { const f = filaDe(s, yy); if (f && f.v != null && ok(f.v)) return { s, px: x(yy), py: y(f.v), fin: yy }; }
    return null;
  }).filter(Boolean).sort((a, b) => a.py - b.py);
  if (!pts.length || pts.length * lh > H - m.t - m.b) return;
  pts.forEach((p, i) => { p.ly = Math.max(p.py, i ? pts[i - 1].ly + lh : m.t + lh / 2); });
  for (let i = pts.length - 1; i >= 0; i--) { const tope = i === pts.length - 1 ? H - m.b - lh / 2 : pts[i + 1].ly - lh; if (pts[i].ly > tope) pts[i].ly = tope; }
  const xl = x(lim) + 7;
  pts.forEach((p) => {
    // una serie que acaba antes (la URSS en 1991) lleva hasta su nombre una guía punteada y tenue
    const pronto = lim - p.fin > 3;
    if (pronto || Math.abs(p.ly - p.py) > 2) svg.append('path').attr('d', `M${p.px + 3},${p.py}L${xl - 3},${p.ly}`).attr('stroke', p.s.color).attr('stroke-width', 1)
      .attr('stroke-dasharray', pronto ? '1 3' : null).attr('opacity', pronto ? 0.7 : 1).attr('fill', 'none');
    svg.append('text').attr('class', 'vs-fin vs-txt').attr('x', xl).attr('y', p.ly).attr('dy', '0.35em').attr('fill', p.s.color === C_MUNDO ? '#14181d' : p.s.terr === RESTO ? C_RESTO_TXT : p.s.color)
      .attr('font-size', FS.ley).attr('font-weight', 600).text(recorta(p.s.corto || p.s.label, wMax - 9, FS.ley));
  });
}
function filaTip(s, f, ui, breve, sinDibujo = false) {
  const extra = [];
  if (sinDibujo) extra.push('no se dibuja en escala logarítmica');
  // apilada al 100 %: el porcentaje y, entre paréntesis, la cifra de la que sale
  if (s.pct && f.med != null) extra.push(`${E.medida === 'abs' ? 'cifra' : 'valor'}: ${fmtValor(f.med, s.pid, unidadEje(s.pid, Math.abs(f.med) || 1))}`);
  if (E.medida !== 'abs' && f.crudo != null) extra.push(`cifra: ${cantidad(f.crudo, PROD(s.pid)?.unidad || 't')}`);
  if (E.medida !== 'cuota' && f.cuota != null) extra.push(`${num(f.cuota * 100, f.cuota < 0.01 ? 2 : 1)} % del mundo`);
  const val = s.pct ? `${num(f.v, f.v < 10 ? 1 : 0)} % de lo apilado` : fmtValor(f.v, s.pid, ui);
  return `<div class="t-fila">${sq(s.color, E.marcar && esEst(f.e))}${esc(s.label)}: <b class="n">${val}</b>${extra.length ? ` <span class="t-sub">(${extra.join(' · ')})</span>` : ''}${breve ? ' · ' : '<br>'}<span class="t-sub">${estadoTxt(f, s.pid)}</span></div>`;
}
function grafLineas(cont, o) {
  const { W, H, series, x0, x1, xa, compacto } = o;
  const log = o.log ?? logEn(o.area ? 'area' : 'lineas');
  const dom = o.dom || dominio(series, x0, x1, log);
  if (!dom) { cont.insertAdjacentHTML('beforeend', '<p class="vs-sin">Sin cifras en este periodo.</p>'); return; }
  const ui = o.ui || unidadEje(series[0].pid, Math.max(Math.abs(dom[0]), Math.abs(dom[1])), log);
  const fin = !compacto && W >= 480 && series.length <= 16;
  const wFin = fin ? Math.ceil(Math.min(W * 0.22, d3.max(series, (s) => anchoTexto(s.corto || s.label, FS.ley, 'sans', 600)) + 16)) : 0;
  const { svg, x, y, m } = marco(cont, W, H, { x0, x1, dom, log, compacto, ui, mr: wFin });
  if (E.medida === 'indice' && (!log || (dom[0] <= 100 && dom[1] >= 100))) svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(100)).attr('y2', y(100)).attr('stroke', '#8a9199').attr('stroke-width', 1.2);
  const ok = log ? (v) => v > 0 : () => true;
  const lin = d3.line().x((d) => x(d[0])).y((d) => y(d[1]));
  const lim = Math.min(xa, x1);
  // área: cada serie rellena desde cero, transparente, las mayores detrás; la línea va encima
  if (o.area && !log) {
    const y0 = y(Math.max(y.domain()[0], Math.min(0, y.domain()[1])));
    const ar = d3.area().defined((d) => d != null).x((d) => x(d[0])).y0(y0).y1((d) => y(d[1]));
    const op = series.length === 1 ? 0.3 : series.length <= 3 ? 0.18 : 0.11;
    const media = (s) => d3.mean(s.filas, (f) => (f.v == null ? null : Math.abs(f.v))) || 0;
    [...series].sort((a, b) => media(b) - media(a)).forEach((s) => {
      const pts = d3.range(x0, lim + 1).map((yy) => { const f = filaDe(s, yy); return f && f.v != null ? [yy, f.v] : null; });
      svg.append('path').attr('d', ar(pts)).attr('fill', s.color).attr('fill-opacity', op).attr('stroke', 'none');
    });
  }
  series.forEach((s) => {
    const ancho = s.terr === 'MUNDO' ? 2.6 : compacto ? 1.8 : 2.2;
    tramos(s.filas, x0, lim, ok).forEach((tr) => {
      if (tr.pts.length === 1) {
        svg.append('circle').attr('cx', x(tr.pts[0][0])).attr('cy', y(tr.pts[0][1])).attr('r', 2.6).attr('fill', tr.d !== 'obs' ? '#fff' : s.color).attr('stroke', s.color).attr('stroke-width', 1.4);
        return;
      }
      svg.append('path').attr('d', lin(tr.pts)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', ancho)
        .attr('stroke-dasharray', tr.d === 'est' ? DASH_EST : tr.d === 'par' ? DASH_PAR : null).attr('stroke-linejoin', 'round');
    });
  });
  if (fin) etiquetasFin(svg, series, x, y, m, H, x0, lim, ok, wFin);
  marcaAnio(svg, x, m, H, xa, x1, compacto);
  const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#14181d').style('display', 'none').attr('pointer-events', 'none');
  const pts = svg.append('g').attr('pointer-events', 'none');
  svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', Math.max(0, W - m.l - m.r)).attr('height', Math.max(0, H - m.t - m.b)).attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const yr = Math.max(x0, Math.min(lim, Math.round(x.invert(d3.pointer(ev)[0]))));
      regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
      pts.selectAll('*').remove();
      // en logarítmica, los ceros y negativos salen en la ventana (con su cifra) aunque no se dibujen
      const hay = series.map((s) => ({ s, f: filaDe(s, yr) })).filter((d) => d.f && d.f.v != null).sort((a, b) => b.f.v - a.f.v);
      const breve = hay.length > 5;
      let h = `${breve ? '<i class="t-ancho" hidden></i>' : ''}<b>${yr}</b>${o.titulo ? ` · ${esc(o.titulo)}` : ''}`;
      hay.forEach(({ s, f }, k) => {
        if (ok(f.v)) pts.append('circle').attr('cx', x(yr)).attr('cy', y(f.v)).attr('r', 3.6).attr('fill', marcaDe(f) !== 'obs' ? '#fff' : s.color).attr('stroke', s.color).attr('stroke-width', 2);
        if (k < 12) h += filaTip(s, f, ui, breve, !ok(f.v));
      });
      if (hay.length > 12) h += `<div class="t-sub">+ ${hay.length - 12} más</div>`;
      if (!hay.length) h += '<div class="t-sub">Sin cifra ese año</div>';
      tip(h, ev);
    })
    .on('pointerleave', () => { regla.style('display', 'none'); pts.selectAll('*').remove(); tip(null); });
  return ui;
}
function calcPila(capas, x0, x1) {
  const anos = d3.range(x0, x1 + 1);
  const res = capas.map(() => []);
  const info = anos.map((y) => {
    let up = 0, dn = 0, con = 0, suma = 0;
    capas.forEach((c, i) => {
      const f = filaDe(c, y);
      if (!f || f.v == null) { res[i].push(null); return; }
      con++; suma += f.v;
      if (f.v >= 0) { res[i].push([up, up + f.v, f]); up += f.v; } else { res[i].push([dn + f.v, dn, f]); dn += f.v; }
    });
    return { y, up, dn, con, suma };
  });
  return { anos, res, info };
}
function grafPila(cont, o) {
  const { W, H, capas, x0, x1, xa, compacto } = o;
  const pila = calcPila(capas, x0, x1);
  const pct = !!o.pct;
  const dom = pct ? [0, 100] : o.dom || [Math.min(0, d3.min(pila.info, (d) => d.dn) ?? 0), d3.max(pila.info, (d) => d.up) || 1];
  const ui = pct ? UI_PCT : o.ui || unidadEje(capas[0].pid, Math.max(Math.abs(dom[0]), Math.abs(dom[1])));
  const { svg, x, y, m } = marco(cont, W, H, { x0, x1, dom, compacto, ui, fijo: pct });
  const tr = defsTrama(svg);
  const lim = Math.min(xa, x1), n = lim - x0 + 1;
  const area = d3.area().x((d, j) => x(x0 + j)).y0((d) => y(d[0])).y1((d) => y(d[1]));
  pila.res.forEach((r, i) => {
    const vis = r.slice(0, n);
    svg.append('path').attr('fill', capas[i].color).attr('stroke', '#fff').attr('stroke-width', 0.5).attr('d', area.defined((d) => d != null)(vis));
    if (vis.some((d) => d && marcaDe(d[2]) !== 'obs')) svg.append('path').attr('fill', `url(#${tr})`).attr('d', area.defined((d) => d != null && marcaDe(d[2]) !== 'obs')(vis));
  });
  // rótulo dentro de cada capa, donde es más gruesa, si cabe
  // (se prueban los años donde la capa es más gruesa; el rótulo tiene que caber en la capa y no pisar a otro)
  if (!compacto) {
    const fs = FS.ley * 0.95, puestos = [];
    const choca = (b) => puestos.some((q) => b.x0 < q.x1 + 4 && b.x1 > q.x0 - 4 && b.y0 < q.y1 + 1 && b.y1 > q.y0 - 1);
    pila.res.forEach((r, i) => {
      const txt = capas[i].corto || capas[i].label, w = anchoTexto(txt, fs, 'sans', 600);
      if (x(lim) - m.l < w + 10) return;
      const cand = r.slice(0, n).map((d, j) => (d ? { j, d, g: Math.abs(y(d[0]) - y(d[1])) } : null)).filter((c) => c && c.g >= fs * 1.35).sort((a, b) => b.g - a.g);
      for (const c of cand.slice(0, 60)) {
        const xx = Math.min(Math.max(x(x0 + c.j), m.l + w / 2 + 4), x(lim) - w / 2 - 4);
        // el centro del rótulo tiene que quedar dentro de la capa en todo su ancho, no solo en el medio
        const jc = Math.max(0, Math.min(n - 1, Math.round(x.invert(xx)) - x0)), dc = r[jc];
        if (!dc || Math.abs(y(dc[0]) - y(dc[1])) < fs * 1.3) continue;
        const yy = (y(dc[0]) + y(dc[1])) / 2;
        const ja = Math.max(0, Math.round(x.invert(xx - w / 2)) - x0), jb = Math.min(n - 1, Math.round(x.invert(xx + w / 2)) - x0);
        let dentro = true;
        for (let j = ja; j <= jb && dentro; j++) { const d = r[j]; if (!d || yy < Math.min(y(d[0]), y(d[1])) + fs * 0.35 || yy > Math.max(y(d[0]), y(d[1])) - fs * 0.35) dentro = false; }
        if (!dentro) continue;
        const caja = { x0: xx - w / 2, x1: xx + w / 2, y0: yy - fs * 0.6, y1: yy + fs * 0.6 };
        if (choca(caja)) continue;
        puestos.push(caja);
        svg.append('text').attr('class', 'vs-capa-rot vs-txt').attr('x', xx).attr('y', yy).attr('dy', '0.35em').attr('text-anchor', 'middle')
          .attr('font-size', fs).attr('font-weight', 600).attr('fill', capas[i].terr === RESTO ? C_RESTO_TXT : '#fff').text(txt);
        break;
      }
    });
  }
  marcaAnio(svg, x, m, H, xa, x1, compacto);
  const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#14181d').style('display', 'none').attr('pointer-events', 'none');
  svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', Math.max(0, W - m.l - m.r)).attr('height', Math.max(0, H - m.t - m.b)).attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const yr = Math.max(x0, Math.min(lim, Math.round(x.invert(d3.pointer(ev)[0]))));
      regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
      const j = yr - x0, inf = pila.info[j];
      const breve = capas.length > 6;
      let h = `${breve ? '<i class="t-ancho" hidden></i>' : ''}<b>${yr}</b>${o.titulo ? ` · ${esc(o.titulo)}` : ''}`;
      if (inf.con && pct) {
        const tot = capas.map((c) => filaDe(c, yr)?.tot).find((t) => t != null);
        if (tot != null) h += `<br><span class="t-sub">100 % = suma del visor de ${inf.con} ${inf.con === 1 ? 'capa' : 'capas'} con cifra:</span> <b class="n">${fmtValor(tot, capas[0].pid, unidadEje(capas[0].pid, tot))}</b>`;
      } else if (inf.con) h += `<br><span class="t-sub">altura de la pila (suma del visor de ${inf.con} ${inf.con === 1 ? 'capa' : 'capas'} con cifra):</span> <b class="n">${fmtValor(inf.suma, capas[0].pid, ui)}</b>`;
      capas.map((c, i) => ({ c, d: pila.res[i][j] })).reverse().forEach(({ c, d }) => {
        if (!d) { if (!breve) h += `<div class="t-fila t-sub">${sq(c.color)}${esc(c.label)}: sin cifra</div>`; return; }
        const f = d[2];
        const parte = !pct && inf.up > 0 && f.v > 0 && inf.dn === 0 ? ` <span class="t-sub">${num((f.v / inf.up) * 100, 1)} % de la pila</span>` : '';
        h += filaTip(c, f, ui, breve).replace('</b>', `</b>${parte}`);
      });
      tip(h, ev);
    })
    .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  return ui;
}
function rejillaFacetas(n, W, H, GAP, hMin, wMin) {
  let best = null;
  for (let c = 1; c <= n; c++) {
    const r = Math.ceil(n / c), w = (W - (c - 1) * GAP) / c, h = (H - (r - 1) * GAP) / r;
    if (w < wMin && c > 1) break;
    const score = Math.abs(Math.log(w / h / 1.7)) + (h < hMin ? 6 + (hMin - h) / 20 : 0) + (r * c - n) * 0.12;
    if (!best || score < best.score) best = { c, r, w, h, score };
  }
  return best;
}
function dibujarPanel(cont, pn, W, H, o) {
  const args = { W, H, x0: E.desde, x1: E.hasta, xa: Math.max(E.a, E.desde + 1), compacto: o.compacto, dom: o.dom, ui: o.ui, titulo: pn.titulo, log: logEn(formaPanel(pn)) };
  return pn.apilar ? grafPila(cont, { ...args, capas: pn.series, pct: pn.pct }) : grafLineas(cont, { ...args, series: pn.series, area: pn.area });
}
function leyenda(items, notas, extra = '') {
  const div = document.createElement('div');
  div.className = 'vs-ley';
  div.innerHTML = items.map((it) => (it.tipo === 'linea'
    ? `<span class="vs-li" data-c="${it.color}" data-dash="${it.dash || ''}" data-t="linea"><svg class="vs-li-lin" viewBox="0 0 24 8" preserveAspectRatio="none" aria-hidden="true"><line x1="1" y1="4" x2="23" y2="4" stroke="${it.color}" stroke-width="2.4" stroke-dasharray="${it.dash || ''}"/></svg>${esc(it.label)}</span>`
    : it.terr === RESTO
      ? `<button type="button" class="vs-li vs-li-resto" data-resto="0" data-c="${it.color}" data-t="cuad" title="Quitar el resto del mundo">${sq(it.color)}${esc(it.label)}<b aria-hidden="true">×</b></button>`
      : `<span class="vs-li" data-c="${it.color}" data-t="${it.trama ? 'trama' : 'cuad'}"${it.nombre && it.nombre !== it.label ? ` title="${esc(it.nombre)}"` : ''}>${sq(it.color, it.trama)}${esc(it.label)}</span>`)).join('')
    + extra
    // las notas, plegadas tras un botón que abre la ventana flotante (Juan, 7-dic-2026: «mete mucha información de texto sobre
    // el 100 % y demás, que impide ver la gráfica»)
    + (notas.length ? `<button type="button" class="vs-notas-bt" data-ayuda="notas" aria-expanded="false" aria-label="Notas de la gráfica"><i aria-hidden="true">i</i>${notas.length === 1 ? '1 nota' : `${notas.length} notas`}</button>` : '');
  G.append(div);
  return div;
}
// botón para añadir el resto del mundo, en gris: con un solo producto y algún territorio elegido que no sea el mundo
// (solo con algún país o entidad: con regiones, el resto serían los pocos territorios sin región)
const hayPais = () => E.ter.some((t) => t !== 'MUNDO' && t !== RESTO && !t.startsWith('R:') && !t.startsWith('@'));
const puedeResto = (pl) => pl.nP === 1 && E.medida !== 'pc' && !E.ter.includes(RESTO) && hayPais();
function leyEstado(pl) {
  const items = [];
  const todas = pl.paneles.flatMap((p) => p.series);
  const visto = (pred) => todas.some((s) => s.filas.some((f) => f.v != null && f.y >= E.desde && f.y <= E.a && pred(f)));
  const apil = pl.paneles.some((p) => p.apilar);
  if (E.marcar && visto((f) => esEst(f.e))) {
    if (apil) items.push({ tipo: 'cuad', trama: true, color: '#5f6873', label: 'rayado: estimada por la base' });
    if (pl.paneles.some((p) => !p.apilar)) items.push({ tipo: 'linea', color: '#5f6873', dash: DASH_EST, label: 'estimada por la base' });
  }
  if (visto((f) => f.e === 'p')) items.push({ tipo: 'linea', color: C_MUNDO, dash: DASH_PAR, label: 'total mundial parcial (aviso de la base)' });
  return items;
}
function vistaEvolucion(W, H, pl) {
  NOTAS = pl.notas || [];
  if (pl.vacio) return vacio(pl.vacio[0], pl.vacio[1], pl.botones);
  // CSV: lo que se ve, con el estado de cada cifra
  const lim = Math.min(Math.max(E.a, E.desde + 1), E.hasta);
  const vistos = new Set();
  pl.paneles.forEach((pn) => pn.series.forEach((s) => {
    if (vistos.has(s.id)) return;
    vistos.add(s.id);
    s.filas.forEach((f) => {
      if (f.v == null || f.y < E.desde || f.y > lim) return;
      CSV.push({ territorio_id: s.terr, producto_id: s.pid, territorio: nomT(s.terr), producto: nomP(s.pid), flujo: nombreFlujo(E.flujo, [s.pid]), anio: f.y, valor: f.v, unidad: s.pct ? '% de lo apilado' : unidadCruda(s.pid),
        ...(s.pct ? { valor_apilado: f.med, unidad_apilado: unidadCruda(s.pid) } : {}),
        ...(E.medida !== 'abs' ? { cifra: f.crudo, unidad_cifra: PROD(s.pid).unidad } : {}),
        ...(f.cuota != null && E.medida !== 'cuota' ? { cuota_mundo_pct: f.cuota * 100 } : {}), estado: estadoTxt(f, s.pid, false) });
    });
  }));
  const uno = pl.paneles.length === 1;
  const items = [];
  if (uno) pl.paneles[0].series.forEach((s) => items.push({ color: s.color, label: s.corto || s.label, nombre: s.label, terr: s.terr }));
  else {
    // en paneles, la leyenda lleva lo que cambia dentro de cada panel (si es más de una serie)
    const m = new Map();
    pl.paneles.forEach((pn) => { if (pn.series.length > 1 || pn.apilar) pn.series.forEach((s) => m.set(s.corto || s.label, s.color)); });
    m.forEach((color, label) => items.push({ color, label }));
  }
  items.push(...leyEstado(pl));
  const comun = !uno && E.ejes === 'comun' && new Set(pl.paneles.map((p) => p.ukey)).size === 1;
  let extra = uno ? '' : `<span class="vs-ley-u">${comun ? 'misma escala en todos los paneles' : 'cada panel con su escala'}</span>`;
  if (puedeResto(pl)) extra += `<button type="button" class="vs-li vs-li-resto off" data-resto="1" title="Añadir el resto del mundo (suma de los territorios no elegidos), en gris">${sq(C_RESTO)}+ resto del mundo</button>`;
  if (E.flujo === 'saldo' && !NOTAS.some((n) => n.startsWith('Saldo ='))) NOTAS.unshift('Saldo = exportaciones − importaciones (lo calcula el visor): por encima de cero, exportador neto; por debajo, importador neto.');
  LEY = items;
  const ley = leyenda(items, NOTAS, extra);
  const Hd = Math.max(160, H - ley.offsetHeight - 4);
  if (uno) { dibujarPanel(G, pl.paneles[0], W, Hd, {}); return; }
  let dom = null, ui = null;
  if (comun) {
    const doms = pl.paneles.map((pn) => (pn.pct ? [0, 100] : pn.apilar ? (() => { const p = calcPila(pn.series, E.desde, E.hasta); return [Math.min(0, d3.min(p.info, (d) => d.dn)), d3.max(p.info, (d) => d.up)]; })() : dominio(pn.series, E.desde, E.hasta, pl.log))).filter(Boolean);
    if (doms.length) { dom = [d3.min(doms, (d) => d[0]), d3.max(doms, (d) => d[1])]; ui = pl.forma === 'apilado100' ? UI_PCT : unidadEje(pl.paneles[0].series[0].pid, Math.max(Math.abs(dom[0]), Math.abs(dom[1])), pl.log); }
  }
  facetas(pl.paneles, W, Hd, (pn, cel, w, h) => dibujarPanel(cel, pn, w, h, { compacto: true, dom, ui }));
}
function facetas(paneles, W, Hd, pintar) {
  const n = paneles.length;
  const GAP = Math.round(Math.max(8, FS.eje * 0.7));
  const g = rejillaFacetas(n, W, Hd, GAP, Math.round(FS.eje * 6 + 50), Math.round(FS.eje * 12 + 60));
  const caja = document.createElement('div');
  caja.className = 'vs-facetas';
  caja.style.gridTemplateColumns = `repeat(${g.c}, minmax(0, 1fr))`;
  caja.style.gap = GAP + 'px';
  G.append(caja);
  const h = Math.floor((Hd - (g.r - 1) * GAP) / g.r);
  paneles.forEach((pn) => {
    const cel = document.createElement('div');
    cel.className = 'vs-faceta';
    cel.style.height = h + 'px';
    cel.innerHTML = `<h4 title="${esc(pn.titulo || '')}">${pn.color ? sq(pn.color) : ''}<span>${esc(pn.titulo || '')}</span></h4><div class="vs-fac-g"></div>`;
    caja.append(cel);
    const cab = cel.querySelector('h4').offsetHeight;
    const ui = pintar(pn, cel.querySelector('.vs-fac-g'), Math.floor(cel.clientWidth - 8), Math.floor(h - cab - 6));
    if (ui?.u) cel.querySelector('h4').insertAdjacentHTML('beforeend', `<small>${esc(ui.u.replace(/ \(.*\)$/, ''))}</small>`);
  });
}
function vacio(a, b, botones) {
  const bt = botones ? `<div class="vs-vacio-bt"><button type="button" class="boton" data-grupo="historia">mayores de la historia</button><button type="button" class="boton" data-grupo="hoy">mayores hoy</button><button type="button" class="boton" data-grupo="mundo">el mundo</button></div>` : '';
  G.innerHTML = `<div class="vs-vacio"><b>${esc(a)}</b><span>${esc(b)}</span>${bt}${NOTAS.length ? `<span class="vs-nota" style="margin-top:8px">${NOTAS.map(esc).join(' ')}</span>` : ''}</div>`;
}
G.addEventListener('click', (e) => {
  const r = e.target.closest('[data-resto]');
  if (r) { E.ter = r.dataset.resto === '1' ? [...new Set([...E.ter, RESTO])] : E.ter.filter((t) => t !== RESTO); todo(); return; }
  const b = e.target.closest('.vs-vacio [data-grupo]');
  if (!b) return;
  if (b.dataset.grupo === 'mundo') E.ter = ['MUNDO'];
  else E.ter = mayores(b.dataset.grupo);
  todo();
});

// ───────── mapa, ranking y tabla: un producto (o la suma de lo marcado) en el año de la barra ─────────
// la suma de lo marcado solo si se puede apilar (misma unidad y base, sin solapes, nunca minerales distintos)
function sumablesMapa() {
  const ps = prodsFlujo().filter((p) => LISTAS.get(p));
  if (ps.length < 2) return false;
  const med = E.medida;
  E.medida = 'abs';
  const ok = !noApilar(ps, ['X']);
  E.medida = med;
  return ok;
}
function pidsMapa() {
  const ps = prodsFlujo().filter((p) => LISTAS.get(p));
  if (ps.length <= 1) return ps;
  if (E.pm && ps.includes(E.pm)) return [E.pm];
  return sumablesMapa() ? ps : [ps[0]];
}
const esSuma = () => pidsMapa().length > 1;
function nombreMapa() { const ps = pidsMapa(); return ps.length > 1 ? (ps.length <= 4 ? ps.map(nomP).join(' + ') : `suma de ${ps.length} productos`) : nomP(ps[0]); }
function valoresAnio(pids, y, conRegiones = false) {
  const ids = new Set();
  pids.forEach((p) => terrConCifra(p, E.flujo).forEach((t) => ids.add(t)));
  const out = [];
  for (const id of ids) { const d = valorDe(pids, id, E.flujo, y); if (d) out.push(d); }
  if (conRegiones) Object.keys(REG).forEach((k) => { const d = valorDe(pids, `R:${k}`, E.flujo, y); if (d) out.push(d); });
  return out;
}
let GEO = null;
const C_SIN = '#dcd8ce', C_CERO = '#f7f5f0';
// tono del mapa y del ranking: el de la familia; si lo marcado mezcla familias (las cuentas del IRP), el pardo de ese tema
function hueDe(pids) {
  const fams = new Set(pids.map((p) => PROD(p)?.familia));
  return fams.size === 1 ? HEX.claro[[...fams][0]] || HEX.claro.fosiles : TEMA('mfa').c;
}
function interpFamilia(pids) {
  const h = hueDe(pids);
  const c = d3.hcl(h);
  return d3.piecewise(d3.interpolateLab, [d3.interpolateLab('#ffffff', h)(0.12), h, c.darker(1.4).formatHex()]);
}
function vistaMapa(W, H) {
  const pids = pidsMapa();
  if (!pids.length) return vacio('Nada que dibujar', 'Marca un producto con cifras de este flujo en ①.');
  const datos = valoresAnio(pids, E.a);
  const porI = new Map(datos.map((d) => [d.id, d]));
  const P0 = pids[0], u = unidadCruda(P0);
  const hist = datos.filter((d) => (tipoT(d.id) !== 'pais' || !GEO.porIso.has(d.id)) && d.v !== 0).sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const enMapa = datos.filter((d) => tipoT(d.id) === 'pais' && GEO.porIso.has(d.id));
  CSV = datos.map((d) => ({ territorio_id: d.id, producto_id: pids.join('|'), territorio: nomT(d.id), producto: nombreMapa(), flujo: nombreFlujo(E.flujo, pids), anio: E.a, valor: d.v, unidad: u,
    ...(d.cuota != null && E.medida !== 'cuota' ? { cuota_mundo_pct: d.cuota * 100 } : {}), estado: estadoTxt(d, P0, false) }));
  if (!datos.length) return vacio(`Sin cifras en ${E.a}`, 'Mueve el año en la barra de abajo.');
  const max = d3.max(datos, (d) => Math.abs(d.v)) || 1;
  const ui = unidadEje(P0, max);
  // miembros de hoy de una entidad histórica con cifra ese año (solo para decirlo; la cifra no se reparte)
  const parteDe = new Map();
  datos.forEach((d) => { const t = I.terr.get(d.id); if (t && t.tipo !== 'pais') (t.miembros || []).forEach((m) => { if (!porI.has(m)) parteDe.set(m, d); }); });
  // móvil: la caja mide lo que el mapa (2:1), su leyenda y la lista de lo que no tiene mapa, sin hueco encima ni leyenda
  // que pise la lista (Juan, 6-dic-2026: «hay solapamiento abajo … hay que priorizar que el mapa se vea bien»)
  let altoLienzo = 0;
  if (ESTRECHA.matches) {
    altoLienzo = Math.round((W - 4) / 2.05) + Math.round(FS.ley * 6.2);
    const alto = altoLienzo + (hist.length ? 150 : 0);
    if (Math.abs(alto - H) > 2) { G.parentElement.style.height = (alto + 14) + 'px'; H = alto; } // #grafico va dentro, a 8 + 6 px
  }
  // la lista de lo que no tiene mapa va al lado si la caja es apaisada; si no, debajo, en columnas (el mapa gana alto)
  const sobra = H - Math.round(W / 2.05) - FS.ley * 4;
  const abajo = hist.length && !ESTRECHA.matches && sobra >= FS.ley * 5;
  G.innerHTML = `<div class="vs-mapa-caja${hist.length ? (abajo ? ' hist-abajo' : ' con-hist') : ''}"><div class="vs-mapa-lienzo"></div>${hist.length ? '<div class="vs-hist"></div>' : ''}</div>`;
  const lienzo = G.querySelector('.vs-mapa-lienzo');
  if (altoLienzo) { lienzo.style.flex = 'none'; lienzo.style.height = altoLienzo + 'px'; }
  if (hist.length) {
    const hc = G.querySelector('.vs-hist');
    if (abajo) hc.style.maxHeight = Math.round(sobra) + 'px';
    hc.innerHTML = `<h5>Sin mapa · ${E.a}</h5><ol>${hist.map((d) => `<li data-id="${esc(d.id)}" class="${esEst(d.e) ? 'est' : ''}" title="${esc(nomT(d.id))}"><b>${esc(nomT(d.id).replace(/\s*\(.*\)$/, ''))}</b><span>${fmtValor(d.v, P0, ui, true)}</span></li>`).join('')}</ol>
      <p>Entidades históricas, agregados y territorios pequeños: no tienen forma en el mapa y no se reparten entre los países de hoy.</p>`;
    hc.addEventListener('click', (e) => { const li = e.target.closest('li[data-id]'); if (li) anadir(li.dataset.id); });
    hc.querySelectorAll('li').forEach((li) => {
      li.addEventListener('pointermove', (ev) => { const d = porI.get(li.dataset.id); tip(tipMapa(d, null, P0, ui), ev); });
      li.addEventListener('pointerleave', () => tip(null));
    });
  }
  const Wm = Math.max(200, lienzo.clientWidth), Hm0 = Math.max(160, lienzo.clientHeight || H);
  const fl = FS.ley, fe = FS.eje;
  const svg = d3.select(lienzo).append('svg').attr('class', 'vs-svg').attr('viewBox', `0 0 ${Wm} ${Hm0}`).attr('width', Wm).attr('height', Hm0);
  const tr = defsTrama(svg), trH = defsTrama(svg, '#9aa1a9');
  const saldo = E.flujo === 'saldo', bolas = E.mapa === 'burbujas';
  const pos = enMapa.map((d) => Math.abs(d.v)).filter((v) => v > 0).sort(d3.ascending);
  const interp = interpFamilia(pids), hue = hueDe(pids);
  let color;
  if (saldo) {
    const M = d3.quantile(pos, 0.97) || 1;
    color = d3.scaleDivergingSymlog([-M, 0, M], d3.piecewise(d3.interpolateLab, ['#2c5aa8', '#e9e6df', '#c4561c'])).constant(M / 50).clamp(true);
  } else {
    color = d3.scaleSequentialLog([Math.max(d3.quantile(pos, 0.03) || pos[0] || 1e-9, 1e-12), d3.max(pos) || 1], interp).clamp(true);
  }
  // leyenda: primero se reparte en filas (cabe siempre entera) y luego el mapa ocupa el resto del alto
  const cs = Math.round(fl * 1.1), ch = Math.round(fl * 0.85), wg = Math.round(fl * 8), sep = fl * 1.2;
  const ley = [];
  const dom = color.domain();
  if (!bolas) ley.push({ tipo: 'grad', w: wg, txt: saldo ? `importador neto ← → exportador neto (±${fmtValor(dom[2], P0, ui, true)})` : `${fmtValor(dom[0], P0, ui, true)} – ${fmtValor(dom[dom.length - 1], P0, ui, true)} · color en escala logarítmica` });
  else ley.push({ tipo: 'txt', txt: `área del círculo proporcional a la cifra${saldo ? ' · naranja: exportador neto · azul: importador neto' : ''}` });
  if (!bolas && !saldo && enMapa.some((d) => d.v <= 0)) ley.push({ tipo: 'caja', fill: C_CERO, txt: 'cero' });
  if (!bolas) ley.push({ tipo: 'caja', fill: C_SIN, txt: 'sin cifra' });
  if (parteDe.size) ley.push({ tipo: 'caja', fill: '#f3efe7', pat: trH, txt: 'dentro de una entidad histórica con cifra (no se reparte)' });
  if (E.marcar && !bolas) ley.push({ tipo: 'caja', fill: interp(0.7), pat: tr, txt: 'rayado: estimada por la base' });
  if (E.marcar && bolas) ley.push({ tipo: 'caja', fill: '#fff', txt: 'círculo blanco: estimada por la base' });
  let fx = 0, fila = 0;
  ley.forEach((it) => {
    // en pantalla estrecha, lo que va tras « · » (cómo se colorea) se quita si no cabe en una línea
    const ancho = () => (it.tipo === 'grad' ? it.w + 6 : it.tipo === 'caja' ? cs + 5 : 0) + anchoTexto(it.txt, fe, 'mono', 500);
    if (ancho() > Wm - 8 && it.txt.includes(' · ')) it.txt = it.txt.slice(0, it.txt.indexOf(' · '));
    const w = ancho();
    if (fx > 0 && fx + w > Wm - 8) { fila++; fx = 0; }
    it.x = fx; it.fila = fila; fx += w + sep;
  });
  const filaH = Math.round(fl * 1.45), hLey = (fila + 1) * filaH + Math.round(fl * 0.5);
  const Hm = Hm0 - hLey;
  const proj = d3.geoEqualEarth().fitExtent([[2, 2], [Wm - 2, Hm - 2]], { type: 'Sphere' });
  const path = d3.geoPath(proj);
  svg.append('path').attr('d', path({ type: 'Sphere' })).attr('fill', '#eef2f4').attr('stroke', '#9aa1a9').attr('stroke-width', 1);
  svg.append('g').selectAll('path').data(GEO.fc.features).join('path').attr('class', 'vs-mapa-pais').attr('d', path)
    .attr('fill', (f) => { if (bolas) return '#f3efe7'; const d = porI.get(f.iso3); if (!d) return C_SIN; return saldo ? color(d.v) : d.v > 0 ? color(d.v) : C_CERO; })
    .on('pointermove', (ev, f) => tip(tipMapa(porI.get(f.iso3), f, P0, ui), ev)).on('pointerleave', () => tip(null))
    .on('click', (ev, f) => { if (f.iso3 && (porI.has(f.iso3) || I.terr.has(f.iso3))) anadir(f.iso3); });
  // países de hoy que ese año van dentro de una entidad histórica con cifra
  svg.append('g').attr('pointer-events', 'none').selectAll('path').data(GEO.fc.features.filter((f) => parteDe.has(f.iso3))).join('path').attr('d', path).attr('fill', `url(#${trH})`);
  if (!bolas && E.marcar) svg.append('g').attr('pointer-events', 'none').selectAll('path').data(GEO.fc.features.filter((f) => esEst(porI.get(f.iso3)?.e))).join('path').attr('d', path).attr('fill', `url(#${tr})`);
  if (bolas) {
    const r = d3.scaleSqrt().domain([0, max]).range([0, Math.min(Wm, Hm * 1.9) / 20]);
    const pts = enMapa.concat(datos.filter((d) => tipoT(d.id) === 'pais' && !GEO.porIso.has(d.id) && PUNTOS_EXTRA[d.id])).map((d) => {
      const f = GEO.porIso.get(d.id);
      const c = f ? centroidePrincipal(f) : PUNTOS_EXTRA[d.id];
      const p = c && proj(c);
      return p ? { d, x: p[0], y: p[1] } : null;
    }).filter(Boolean).sort((a, b) => Math.abs(b.d.v) - Math.abs(a.d.v));
    const tono = (d) => (d.v < 0 ? '#2c5aa8' : saldo ? '#c4561c' : hue);
    svg.append('g').selectAll('circle').data(pts).join('circle').attr('class', 'vs-bolita')
      .attr('cx', (p) => p.x).attr('cy', (p) => p.y).attr('r', (p) => Math.max(1, r(Math.abs(p.d.v))))
      .attr('fill', (p) => (E.marcar && esEst(p.d.e) ? '#fff' : tono(p.d))).attr('fill-opacity', 0.72)
      .attr('stroke', (p) => (E.ter.includes(p.d.id) ? '#14181d' : tono(p.d))).attr('stroke-width', (p) => (E.ter.includes(p.d.id) ? 2.2 : 1))
      .on('pointermove', (ev, p) => tip(tipMapa(p.d, null, P0, ui), ev)).on('pointerleave', () => tip(null)).on('click', (ev, p) => anadir(p.d.id));
  }
  svg.append('g').attr('pointer-events', 'none').selectAll('path').data(GEO.fc.features.filter((f) => E.ter.includes(f.iso3))).join('path').attr('d', path)
    .attr('fill', 'none').attr('stroke', '#14181d').attr('stroke-width', 1.5);
  svg.append('text').attr('class', 'vs-anio-agua').attr('x', Wm - 10).attr('y', Hm - 6).attr('text-anchor', 'end').attr('font-size', fl * 4.2).text(E.a);
  const lg = svg.append('g').attr('transform', `translate(4,${Hm + Math.round(fl * 0.45)})`);
  const rot = (x, y, txt) => lg.append('text').attr('class', 'vs-rot').attr('x', x).attr('y', y).attr('dy', '0.8em').attr('font-size', fe).attr('font-weight', 500).attr('fill', '#5f6873').text(txt);
  ley.forEach((it) => {
    const y = it.fila * filaH;
    if (it.tipo === 'grad') {
      const gid = 'vs-gr' + (++trama), grad = svg.append('defs').append('linearGradient').attr('id', gid);
      const fx_ = saldo ? (k) => color.interpolator()(k) : (k) => interp(k);
      d3.range(0, 1.01, 0.1).forEach((k) => grad.append('stop').attr('offset', k).attr('stop-color', fx_(k)));
      lg.append('rect').attr('x', it.x).attr('y', y).attr('width', it.w).attr('height', ch).attr('fill', `url(#${gid})`).attr('stroke', '#9aa1a9');
      rot(it.x + it.w + 6, y - fe * 0.1, it.txt);
    } else if (it.tipo === 'caja') {
      lg.append('rect').attr('x', it.x).attr('y', y).attr('width', cs).attr('height', ch).attr('fill', it.fill).attr('stroke', '#9aa1a9');
      if (it.pat) lg.append('rect').attr('x', it.x).attr('y', y).attr('width', cs).attr('height', ch).attr('fill', `url(#${it.pat})`);
      rot(it.x + cs + 5, y - fe * 0.1, it.txt);
    } else rot(it.x, y - fe * 0.1, it.txt);
  });
}
function tipMapa(d, f, pid, ui) {
  const nombre = d ? nomT(d.id) : f ? nomT(f.iso3) || f.properties?.name : '';
  if (!d) {
    const ent = f && (() => { for (const t of I.territorios) if (t.tipo !== 'pais' && (t.miembros || []).includes(f.iso3)) { const x = valorDe(pidsMapa(), t.id, E.flujo, E.a); if (x) return [t, x]; } return null; })();
    return `<b>${esc(nombre)}</b> · ${E.a}<br>${ent ? `ese año la cifra va en <b>${esc(ent[0].nombre)}</b>: ${fmtValor(ent[1].v, pid, ui)} <span class="t-sub">(no se reparte)</span>` : 'sin cifra'}`;
  }
  const extra = [];
  if (E.medida !== 'abs') extra.push(`cifra: ${cantidad(d.crudo, PROD(pid)?.unidad || 't')}`);
  if (d.cuota != null && E.medida !== 'cuota') extra.push(`${num(d.cuota * 100, d.cuota < 0.01 ? 2 : 1)} % del mundo`);
  return `<b>${esc(nombre)}</b> · ${E.a}<br><b class="n">${fmtValor(d.v, pid, ui)}</b>${extra.length ? ` <span class="t-sub">(${extra.join(' · ')})</span>` : ''}<br><span class="t-sub">${esSuma() ? `suma de ${pidsMapa().length} productos · ` : ''}${estadoTxt(d, pid)}</span>`;
}
function vistaRanking(W, H) {
  const pids = pidsMapa();
  if (!pids.length) return vacio('Nada que dibujar', 'Marca un producto con cifras de este flujo en ①.');
  const P0 = pids[0], fl = FS.ley;
  const todos = (E.rkReg ? Object.keys(REG).map((k) => valorDe(pids, `R:${k}`, E.flujo, E.a)).filter(Boolean) : valoresAnio(pids, E.a)).sort((a, b) => b.v - a.v);
  CSV = todos.map((d, k) => ({ puesto: k + 1, territorio_id: d.id, producto_id: pids.join('|'), territorio: nomT(d.id), producto: nombreMapa(), flujo: nombreFlujo(E.flujo, pids), anio: E.a, valor: d.v, unidad: unidadCruda(P0),
    ...(d.cuota != null && E.medida !== 'cuota' ? { cuota_mundo_pct: d.cuota * 100 } : {}), estado: estadoTxt(d, P0, false) }));
  if (!todos.length) return vacio(`Sin cifras en ${E.a}`, 'Mueve el año en la barra de abajo.');
  const nMax = Math.max(5, Math.min(40, Math.floor((H - fl * 3) / (fl * 1.6))));
  const datos = todos.slice(0, nMax);
  const ui = unidadEje(P0, d3.max(datos, (d) => Math.abs(d.v)));
  const etq = (d, k) => `${k + 1}. ${nomT(d.id).replace(/\s*\(.*\)$/, '')}`;
  const lab = Math.ceil(Math.min(W * 0.34, d3.max(datos, (d, k) => anchoTexto(etq(d, k), fl, 'sans', 600)) + 12));
  const txtV = (d) => `${fmtValor(d.v, P0, ui)}${d.cuota != null && E.medida !== 'cuota' ? ` · ${num(d.cuota * 100, d.cuota < 0.01 ? 2 : 1)} %` : ''}`;
  const rDer = Math.ceil(d3.max(datos, (d) => anchoTexto(txtV(d), FS.eje, 'mono')) + 14);
  const m = { t: 4, r: rDer, b: Math.ceil(FS.eje * 1.3 + 12 + fl * 1.4), l: lab };
  const svg = d3.select(G).append('svg').attr('class', 'vs-svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', W).attr('height', H);
  const tr = defsTrama(svg);
  const x = d3.scaleLinear().domain([Math.min(0, d3.min(datos, (d) => d.v)), Math.max(0, d3.max(datos, (d) => d.v))]).nice().range([m.l, W - m.r]);
  const y = d3.scaleBand().domain(datos.map((d) => d.id)).range([m.t, H - m.b]).padding(0.2);
  const nTk = Math.max(2, Math.floor((W - lab - m.r) / (FS.eje * 7)));
  const ticks = x.ticks(nTk), k = ui.k || 1, paso = ticks.length > 1 ? (ticks[1] - ticks[0]) / k : 1;
  const gx = svg.append('g').attr('class', 'eje');
  ticks.forEach((t) => {
    gx.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#ebe7de');
    gx.append('text').attr('x', x(t)).attr('y', H - m.b + FS.eje + 4).attr('text-anchor', 'middle').attr('font-size', FS.eje).attr('fill', '#5f6873').text(num(t / k, paso >= 1 ? 0 : paso >= 0.1 ? 1 : 2));
  });
  const hue = hueDe(pids);
  datos.forEach((d, i) => {
    const yy = y(d.id), h = y.bandwidth(), x0 = x(Math.min(0, d.v)), w = Math.max(1, Math.abs(x(d.v) - x(0)));
    const sel = E.ter.includes(d.id);
    svg.append('rect').attr('x', x0).attr('y', yy).attr('width', w).attr('height', h).attr('fill', sel ? '#14181d' : d.v < 0 ? '#2c5aa8' : hue);
    if (E.marcar && esEst(d.e)) svg.append('rect').attr('x', x0).attr('y', yy).attr('width', w).attr('height', h).attr('fill', `url(#${tr})`);
    svg.append('text').attr('class', 'vs-rk vs-txt').attr('x', m.l - 8).attr('y', yy + h / 2).attr('dy', '0.35em').attr('text-anchor', 'end').attr('font-size', fl)
      .attr('font-weight', sel ? 700 : 500).text(recorta(etq(d, i), lab - 12, fl, sel ? 700 : 500));
    svg.append('text').attr('class', 'vs-rot').attr('x', x(Math.max(0, d.v)) + 5).attr('y', yy + h / 2).attr('dy', '0.35em').attr('font-size', FS.eje).attr('fill', '#39414a').text(txtV(d));
    svg.append('rect').attr('x', 0).attr('y', yy).attr('width', W).attr('height', h).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => tip(tipMapa(d, null, P0, ui), ev)).on('pointerleave', () => tip(null)).on('click', () => anadir(d.id));
  });
  const pie = `${ui.u} · ${E.a} · ${E.rkReg ? 'regiones (suma del visor)' : 'territorios'} · negro: elegido${todos.length > nMax ? ` · ${nMax} de ${todos.length}` : ''}${E.marcar ? ' · rayado: estimada' : ''}`;
  svg.append('text').attr('class', 'vs-rot').attr('x', W - 4).attr('y', H - 4).attr('text-anchor', 'end').attr('font-size', FS.eje).attr('fill', '#5f6873').text(pie);
}
function columnasTabla(W) {
  const span = E.a - E.desde, fe = FS.ley;
  const maxCols = Math.max(3, Math.floor((W - fe * 14) / (fe * 5.2)));
  const paso = [5, 10, 20, 25, 50, 100].find((p) => span / p + 2 <= maxCols) || 100;
  return [...new Set([E.desde, ...d3.range(Math.ceil((E.desde + 1) / paso) * paso, E.a, paso), E.a])].filter((y) => y <= E.a);
}
function vistaTabla(W, H) {
  const pids = pidsMapa();
  if (!pids.length) return vacio('Nada que dibujar', 'Marca un producto con cifras de este flujo en ①.');
  const P0 = pids[0], anos = columnasTabla(W);
  const ids = new Set();
  pids.forEach((p) => terrConCifra(p, E.flujo).forEach((t) => ids.add(t)));
  const primero = [...(E.flujo !== 'saldo' && E.medida !== 'pc' && E.medida !== 'cuota' ? ['MUNDO'] : []), ...E.ter.filter((t) => t.startsWith('R:') || t === RESTO)];
  const elegidos = E.ter.filter((t) => t !== 'MUNDO' && t !== RESTO && !t.startsWith('R:'));
  const fila = (id) => ({ id, c: anos.map((y) => valorDe(pids, id, E.flujo, y)) });
  const resto = [...ids].filter((t) => !elegidos.includes(t)).map(fila).filter((r) => r.c.some(Boolean))
    .sort((a, b) => (b.c[b.c.length - 1]?.v ?? -Infinity) - (a.c[a.c.length - 1]?.v ?? -Infinity));
  const filasT = [...primero.map(fila).filter((r) => r.c.some(Boolean)), ...elegidos.map(fila), ...resto];
  const max = d3.max(filasT.filter((r) => r.id !== 'MUNDO'), (r) => d3.max(r.c, (c) => (c ? Math.abs(c.v) : 0))) || 1;
  const ui = unidadEje(P0, max);
  CSV = filasT.flatMap((r) => r.c.map((c, k) => (c ? { territorio_id: r.id, producto_id: pids.join('|'), territorio: nomT(r.id), producto: nombreMapa(), flujo: nombreFlujo(E.flujo, pids), anio: anos[k], valor: c.v, unidad: unidadCruda(P0), estado: estadoTxt(c, P0, false) } : null)).filter(Boolean));
  const celda = (c) => {
    if (!c) return '<td class="n">—</td>';
    const x = c.v / (ui.k || 1);
    const cls = c.e === 'p' ? 'par' : E.marcar && esEst(c.e) ? 'est' : '';
    return `<td class="n ${cls}" title="${esc(estadoTxt(c, P0, false))}">${num(x, decs(x))}</td>`;
  };
  G.innerHTML = `<div class="vs-tabla-caja"><table class="datos vs-tabla"><thead><tr><th>Territorio</th>${anos.map((y) => `<th class="n">${y}</th>`).join('')}</tr></thead><tbody>
    ${filasT.map((r) => `<tr class="${E.ter.includes(r.id) ? 'sel' : ''}${r.id === 'MUNDO' || r.id === RESTO || r.id.startsWith('R:') ? ' agr' : ''}"><td data-id="${esc(r.id)}" title="${esc(nomT(r.id))}">${esc(nomT(r.id))}</td>${r.c.map(celda).join('')}</tr>`).join('')}
    </tbody></table></div>
    <p class="vs-tabla-nota">${esc(ui.u)}${esSuma() ? ' · suma de lo marcado' : ''}. Arriba, el mundo y las regiones elegidas; luego lo elegido y el resto, de mayor a menor en ${E.a}. ${E.marcar ? 'En cursiva gris: estimada por la base. ' : ''}Raya: sin cifra (no es un cero). Pasa el ratón por una cifra para ver su estado.</p>`;
  const caja = G.querySelector('.vs-tabla-caja'), nota = G.querySelector('.vs-tabla-nota');
  caja.style.height = Math.max(120, H - nota.offsetHeight - 8) + 'px';
  caja.addEventListener('click', (e) => { const td = e.target.closest('td[data-id]'); if (td && td.dataset.id !== 'MUNDO') anadir(td.dataset.id); });
}
const anadir = (id) => { if (!E.ter.includes(id)) { E.ter = E.ter.filter((t) => !t.startsWith('@')).concat(id); todo(); } };

// ───────── temas (izquierda) ─────────
const temasEl = document.getElementById('temas');
function pintarTemas() {
  const tile = (t) => `<button type="button" class="vs-tema" data-tema="${t.k}" aria-pressed="${t.k === E.tema}" style="--tono:${t.ico}" title="${esc(t.t)}: ${esc(t.d)}">
    <span class="vs-tema-ico">${ICONO[t.k]}</span><span class="vs-tema-tit">${esc(t.t)}</span><small class="vs-tema-des">${esc(t.d)}</small></button>`;
  // las cuentas MFA, aparte: otra base con su propio método (Juan, 6-dic-2026: «que el MFA aparezca como algo más
  // diferenciado en serie … que tiene una metodología propia y que se explique»); «Comparar» pasó a Análisis
  temasEl.innerHTML = `<div class="vs-temas-grupo">las cuatro familias</div>${TEMAS.slice(0, 4).map(tile).join('')}
    <div class="vs-temas-grupo">otra base: cuentas de materiales</div>${TEMAS.filter((t) => t.k === 'mfa').map(tile).join('')}
    <p class="vs-temas-nota">Cada cifra sale de su base, sin cambios. El visor solo suma territorios, resta flujos y divide, y lo dice. <a href="metodo.html">Cómo se hizo</a>.</p>`;
  // en el teléfono, la fila de temas se desliza hasta el elegido
  if (window.matchMedia('(max-width: 860px)').matches) {
    const b = temasEl.querySelector('[aria-pressed="true"]');
    if (b) temasEl.scrollLeft = Math.max(0, b.offsetLeft - 12);
  }
}
temasEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-tema]');
  if (!b) return;
  if (b.dataset.tema === E.tema) { if (ESTRECHA.matches) abrirPanel(true); abrirPaso('ind'); return; }
  cambiarTema(b.dataset.tema);
});
function guardarTema() { S[E.tema] = { prod: [...E.prod], flujo: E.flujo, ter: [...E.ter], modo: E.modo, medida: E.medida, base: E.base }; }
function cambiarTema(tm) {
  guardarTema();
  E.tema = tm;
  Object.assign(E, structuredClone(S[tm]));
  E.desde = E.hasta = E.a = null; E.pm = null;
  if (E.medida === 'indice' && !E.base) E.base = 1950;
  todo();
}

// ───────── vistas (pestañas sobre la gráfica) ─────────
const vistasEl = document.getElementById('vistas');
function pintarVistas() {
  const ps = prodsFlujo();
  const sub = E.vista === 'mapa' ? `<span class="seg vs-subtabs" role="group" aria-label="Forma del mapa"><button type="button" data-mapa="colores" aria-pressed="${E.mapa === 'colores'}">colores</button><button type="button" data-mapa="burbujas" aria-pressed="${E.mapa === 'burbujas'}">círculos</button></span>` : '';
  const sel = E.vista !== 'evolucion' && ps.length > 1
    ? `<select class="vs-pm" id="vs-pm" aria-label="Producto del ${E.vista}">${sumablesMapa() ? `<option value="_suma" ${esSuma() ? 'selected' : ''}>suma de lo marcado</option>` : ''}${ps.map((p) => `<option value="${esc(p)}" ${!esSuma() && pidsMapa()[0] === p ? 'selected' : ''}>${esc(nomP(p))}</option>`).join('')}</select>` : '';
  const rk = E.vista === 'ranking' ? `<span class="seg vs-subtabs" role="group" aria-label="Qué se ordena"><button type="button" data-rk="ter" aria-pressed="${!E.rkReg}">territorios</button><button type="button" data-rk="reg" aria-pressed="${E.rkReg}">regiones</button></span>` : '';
  vistasEl.innerHTML = `${sel}${sub}${rk}${E.vista === 'evolucion' ? htmlEscala('seg vs-subtabs vs-esc') : ''}<span class="seg vs-tabs" role="group" aria-label="Vista">${[['evolucion', 'evolución'], ['mapa', 'mapa'], ['ranking', 'ranking'], ['tabla', 'tabla']]
    .map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${E.vista === k}">${l}</button>`).join('')}</span>`;
}
// botones de escala (sobre la gráfica y en ④): la escala que se ve; si no cabe la logarítmica, el botón dice por qué
function htmlEscala(cls) {
  const motivo = porQueLineal(E.vista === 'evolucion' ? DIBUJADO?.forma || 'lineas' : 'lineas'), log = E.log && !motivo;
  const tLog = motivo ? `${motivo[0].toUpperCase()}${motivo.slice(1)}.` : 'Escala logarítmica: cada marca del eje multiplica la anterior; se leen los ritmos de crecimiento y caben juntas cifras muy grandes y muy pequeñas. Ceros y negativos no se dibujan.';
  return `<span class="${cls}" role="group" aria-label="Escala del eje vertical"><button type="button" data-log="1" aria-pressed="${log}" ${motivo ? 'aria-disabled="true"' : ''} title="${esc(tLog)}">log</button><button type="button" data-log="0" aria-pressed="${!log}" title="Escala lineal: la altura es proporcional a la cifra">lineal</button></span>`;
}
vistasEl.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
  if (b.dataset.v) { E.vista = b.dataset.v; if (E.vista !== 'evolucion' && E.medida === 'indice') E.medida = 'abs'; }
  else if (b.dataset.log) E.log = b.dataset.log === '1';
  else if (b.dataset.mapa) E.mapa = b.dataset.mapa;
  else if (b.dataset.rk) E.rkReg = b.dataset.rk === 'reg';
  else return;
  todo();
});
vistasEl.addEventListener('change', (e) => { if (e.target.id === 'vs-pm') { E.pm = e.target.value; todo(); } });

// ───────── opciones por pasos (derecha) ─────────
const cuerpo = document.getElementById('cuerpo');
const opc = document.getElementById('opciones');
const pasosEl = document.getElementById('pasos'), pieOpc = document.getElementById('opc-pie');
const ESTRECHA = window.matchMedia('(max-width: 860px)');
const opcBoton = document.createElement('button');
opcBoton.type = 'button'; opcBoton.className = 'vs-opc-boton';
opcBoton.setAttribute('aria-controls', 'pasos'); opcBoton.setAttribute('aria-expanded', 'false');
cuerpo.insertBefore(opcBoton, opc);
// en el móvil las opciones salen en una hoja que sube desde abajo; «Ver la gráfica» (o tocar fuera) la cierra y lleva a la
// gráfica (Juan, 6-dic-2026: «cuando abra opciones en el móvil … pantalla flotante … que se priorice ver el mapa»)
const hojaOk = document.createElement('button');
hojaOk.type = 'button'; hojaOk.className = 'vs-hoja-ok'; hojaOk.textContent = 'Ver la gráfica';
cuerpo.appendChild(hojaOk);
function abrirPanel(si) {
  cuerpo.classList.toggle('opc-abierta', si); opcBoton.setAttribute('aria-expanded', String(si));
  document.body.classList.toggle('hoja-abierta', si && ESTRECHA.matches);
  if (!si && ESTRECHA.matches) document.querySelector('.vs-centro')?.scrollIntoView({ block: 'start' });
}
opcBoton.addEventListener('click', () => abrirPanel(!cuerpo.classList.contains('opc-abierta')));
hojaOk.addEventListener('click', () => abrirPanel(false));
cuerpo.addEventListener('click', (e) => { if (e.target === cuerpo && ESTRECHA.matches && cuerpo.classList.contains('opc-abierta')) abrirPanel(false); });
const PASOS_DEF = { ind: true, flujo: true, ter: true, pres: true };
// cabecera de cada paso: el botón que lo abre o lo pliega (número y título), el «?» de su ayuda flotante (Juan, 6-dic-2026:
// las explicaciones «siempre en flotante»), el resumen de lo elegido y la flecha; pulsar en cualquier parte, salvo el «?», pliega
function paso(k, n, titulo, resumen, cuerpoHtml, nombre) {
  const pl = LS.get('veta-series-pasos', PASOS_DEF);
  const ab = k in pl ? pl[k] : true;
  return `<section class="vs-paso" data-k="${k}" data-abierto="${ab ? 1 : 0}">
    <div class="vs-paso-cab"><button type="button" class="vs-paso-tog" aria-expanded="${ab}"><span class="vs-paso-n">${n}</span><b>${titulo}</b></button><button type="button" class="vs-q ayuda-btn" data-ayuda="${k}" aria-expanded="false" aria-label="Ayuda: ${esc(nombre)}">?</button><small>${resumen}</small><i aria-hidden="true"></i></div>
    <div class="vs-paso-cuerpo">${cuerpoHtml}</div></section>`;
}
function abrirPaso(k) {
  const s = pasosEl.querySelector(`.vs-paso[data-k="${k}"]`);
  if (s && s.dataset.abierto !== '1') { s.dataset.abierto = 1; s.querySelector('.vs-paso-tog').setAttribute('aria-expanded', true); }
  s?.scrollIntoView({ block: 'nearest' });
}
function htmlIndicador() {
  if (E.tema === 'mfa') {
    // el aviso de que es otra base se queda en una línea a la vista; la explicación entera, en la ayuda
    return `<div class="vs-fams">${[...IRP.values()].map((p) => `<label class="vs-fam"><input type="checkbox" data-p="${p.id}" ${E.prod.includes(p.id) ? 'checked' : ''}>${sq(HEX.claro[p.familia])}<span><b>${esc(p.nombre)}</b><small>${esc(p.detalle)}</small></span></label>`).join('')}</div>
      <p class="vs-aviso"><b>Otra base</b> (IRP de la ONU): no se compara uno a uno con las series de VETA. <button type="button" class="vs-q-txt" data-ayuda="ind">por qué</button></p>`;
  }
  const at = (ATAJOS[E.tema] || []).map((a, i) => `<button type="button" data-atajo="${i}" ${a[1].length ? '' : 'disabled'}>${esc(a[0])}</button>`).join('');
  const MAXCH = 6, resto = E.prod.length > MAXCH + 1 ? E.prod.length - MAXCH : 0;
  const chips = E.prod.length
    ? E.prod.slice(0, resto ? MAXCH : undefined).map((p) => `<span class="vs-chip${tieneFlujo(p, E.flujo) ? '' : ' off'}" title="${esc(nomP(p))}${tieneFlujo(p, E.flujo) ? '' : ' (sin cifras de este flujo)'}">${sq(colorP(p))}<span>${esc(nomP(p))}</span><button type="button" data-quitarp="${esc(p)}" aria-label="Quitar">×</button></span>`).join('')
    : '<span class="vs-ninguno">Nada marcado.</span>';
  const nTema = E.tema === 'comparar' ? I.productos.length : I.productos.filter((p) => p.familia === E.tema).length;
  const abrir = E.tema === 'comparar'
    ? `<button type="button" class="vs-bx-abrir" data-bx-abrir="biomasa">☰ Los ${nTema} productos por familia y categoría</button>`
    : `<button type="button" class="vs-bx-abrir" data-bx-abrir="${E.tema}">☰ Los ${nTema} productos de ${esc(TEMA(E.tema).t.toLowerCase())} por categorías</button>`;
  return `<div class="vs-atajos">${at}</div>
    <div class="vs-chips">${chips}${resto ? `<span class="vs-chip" title="${esc(E.prod.slice(MAXCH).map(nomP).join(', '))}"><span>+ ${resto} más</span></span>` : ''}${E.prod.length > 1 ? '<button type="button" class="vs-vaciar" data-vaciarp="1" style="padding:.2em .6em">× vaciar</button>' : ''}</div>
    ${abrir}`;
}
// qué se puede hacer con lo marcado (para la ayuda de ①)
function notaMarcado() {
  const ps = E.prod.filter((p) => PROD(p));
  if (ps.length < 2) return '';
  const u = new Set(ps.map((p) => `${PROD(p).unidad}|${PROD(p).base_fisica}`)).size;
  const motivo = noApilar(ps.filter((p) => tieneFlujo(p, E.flujo)), ['X']);
  return u > 1 ? 'Lo marcado tiene unidades o bases físicas distintas: se ve en paneles separados (o en índice o % del mundo, en un solo eje). Nunca se suma.'
    : motivo ? `Lo marcado tiene la misma unidad y base física, pero: ${motivo[0].toLowerCase()}${motivo.slice(1)}` : 'Lo marcado tiene la misma unidad y base física: se puede apilar en ④.';
}
function htmlFlujo() {
  const ps = E.prod.filter((p) => PROD(p));
  const bt = FLUJOS.map((f) => {
    const ok = ps.some((p) => tieneFlujo(p, f));
    return `<button type="button" data-flujo="${f}" aria-pressed="${E.flujo === f}" ${ok ? '' : `disabled title="Lo marcado no tiene cifras de ${nombreFlujo(f, ps)}"`}>${nombreFlujo(f, ps)}</button>`;
  }).join('');
  return `<div class="vs-past">${bt}</div>`;
}
// qué es cada flujo (para la ayuda de ②)
function notasFlujo() {
  return {
    produccion: E.tema === 'mfa' ? 'Extracción doméstica de las cuentas del IRP.' : 'Lo que se extrae o se produce en el territorio, tal como lo publica la base.',
    exportaciones: 'Lo que sale del territorio, en la misma unidad que la producción.',
    importaciones: 'Lo que entra en el territorio.',
    consumo: E.tema === 'mfa' ? 'Consumo doméstico de materiales del IRP: extracción + importaciones − exportaciones.' : 'Producción + importaciones − exportaciones. En minerales y fósiles lo calcula la base; en agricultura, el visor al construir los datos, solo donde están los tres términos.',
    saldo: '<b>Calculado por el visor</b>: exportaciones − importaciones del mismo producto y año, solo donde están las dos. Positivo: sale más de lo que entra (exportador neto); negativo: importador neto.',
  };
}
function htmlTerritorios() {
  const ps = prodsFlujo();
  const hay = new Set(ps.flatMap((p) => terrConCifra(p, E.flujo)));
  const chip = (t) => {
    const off = t !== 'MUNDO' && t !== RESTO && !t.startsWith('R:') && !hay.has(t);
    return `<span class="vs-chip${off ? ' off' : ''}" title="${esc(nomT(t))}${off ? ': sin cifras de este producto y flujo' : ''}">${sq(colorT(t))}<span>${esc(nomT(t))}</span><button type="button" data-quitart="${esc(t)}" aria-label="Quitar">×</button></span>`;
  };
  const a = E.a || rangoV()[1];
  const grupos_ = `<div class="vs-atajos"><button type="button" data-grupo="historia" title="Los cinco con más cifra acumulada en todo el periodo">mayores de la historia</button><button type="button" data-grupo="hoy" title="Los cinco mayores en ${rangoV()[1]}">mayores hoy</button><button type="button" data-grupo="top10">10 mayores en ${a}</button><button type="button" data-grupo="regiones">regiones</button>${GRUPOS_FIJOS.map(([k]) => `<button type="button" data-grupo="${k}">${k}</button>`).join('')}<button type="button" data-grupo="mundo" ${E.ter.includes('MUNDO') || E.flujo === 'saldo' ? 'disabled' : ''}>+ mundo</button><button type="button" data-grupo="resto" title="Suma de los territorios con cifra que no están elegidos, en gris" ${E.ter.includes(RESTO) || E.medida === 'pc' ? 'disabled' : ''}>+ resto del mundo</button></div>`;
  return `<div class="vs-buscar"><input id="vs-bt" type="search" placeholder="añadir país, entidad o región…" autocomplete="off" aria-label="Buscar territorio"><button type="button" class="vs-vaciar" data-vaciart="1" ${E.ter.length ? '' : 'disabled'}>× vaciar</button></div>
    <div class="vs-sug" id="vs-sug"></div>
    <div class="vs-chips">${E.ter.length ? E.ter.map(chip).join('') : '<span class="vs-ninguno">Ningún territorio. Añade alguno o elige un grupo.</span>'}</div>
    ${grupos_}`;
}
function htmlPresentacion() {
  const ps = prodsFlujo(), ters = E.ter;
  const nP = Math.max(1, ps.length), nT = Math.max(1, ters.filter((t) => !(t === 'MUNDO' && (E.flujo === 'saldo' || ['pc', 'cuota'].includes(E.medida)))).length);
  const evol = E.vista === 'evolucion';
  const modos = MODOS.map((m) => {
    const t = motivoModo(m, nP, nT);
    return `<button type="button" class="vs-forma" data-modo="${m}" aria-pressed="${E.modo === m}" ${t ? `disabled title="${esc(t)}"` : `title="${esc(mayus(ETQ_MODO(m, nP, nT)))}"`}>${ICONO_MODO[m]}<span>${MODO_CORTO[m]}</span></button>`;
  }).join('');
  const MED = [['abs', 'absoluta'], ['pc', 'por habitante'], ['indice', 'índice'], ['cuota', '% del mundo']];
  const medDis = (k) => (k === 'indice' && !evol ? 'El índice solo en la vista «evolución»' : k === 'cuota' && E.flujo === 'saldo' ? 'El saldo no tiene total mundial' : '');
  const meds = MED.map(([k, l]) => `<button type="button" data-med="${k}" aria-pressed="${E.medida === k}" ${medDis(k) ? `disabled title="${medDis(k)}"` : ''}>${l}</button>`).join('');
  const [y0, y1] = rangoV();
  const anos = [...new Set([...d3.range(y0, y1 + 1).filter((y) => y % 10 === 0), E.base])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
  const base = evol && E.medida === 'indice' ? `<label class="vs-campo">año base (= 100) <select id="vs-base">${anos.map((y) => `<option ${y === E.base ? 'selected' : ''}>${y}</option>`).join('')}</select></label>` : '';
  const pl = evol ? DIBUJADO || plan() : null;
  const conPaneles = evol && pl?.paneles?.length > 1;
  const ejes = conPaneles ? `<p class="vs-sub-paso">escala de cada panel</p><div class="vs-past"><button type="button" data-ejes="comun" aria-pressed="${E.ejes === 'comun'}" ${new Set(pl.paneles.map((p) => p.ukey)).size > 1 ? 'disabled title="Paneles con unidades distintas: cada uno con la suya"' : ''}>común</button><button type="button" data-ejes="libre" aria-pressed="${E.ejes === 'libre'}">libre</button></div>` : '';
  const escala = evol ? `<p class="vs-sub-paso">escala del eje</p>${htmlEscala('seg vs-subtabs vs-esc-paso')}` : '';
  return `${evol ? `<p class="vs-sub-paso">tipo de gráfica</p><div class="vs-formas">${modos}</div>` : ''}
    ${escala}${ejes}
    <p class="vs-sub-paso">medida</p><div class="vs-past">${meds}</div>${base}
    <div class="vs-toques"><label class="vs-toque"><input type="checkbox" id="vs-est" ${E.marcar ? 'checked' : ''}><span>señalar lo estimado</span></label></div>`;
}
// por qué no vale un tipo de gráfica con lo elegido (o '')
function motivoModo(m, nP, nT) {
  if (E.vista !== 'evolucion') return 'Solo en la vista «evolución»';
  const ps = prodsFlujo();
  if (m === 'apilado') return noApilar(ps, E.ter) || '';
  if (m === 'apilado100') return noApilar(ps, E.ter) || noCien() || '';
  if (m === 'facetas' && nP === 1 && nT === 1) return 'Hace falta más de un producto o territorio';
  return '';
}
// qué es cada medida (para la ayuda de ④)
const EXPLICA_MED = {
  abs: 'Las cifras tal como las publica la base.',
  pc: 'Cifra ÷ población del mismo año (base curada de población). Las entidades históricas no tienen población: no se dibujan. Una región, solo los años en que todos sus territorios con cifra tienen población.',
  indice: 'Cada serie ÷ su propia cifra del año base × 100. Sirve para comparar ritmos de cosas medidas en unidades distintas en un solo eje.',
  cuota: 'El porcentaje del mundo: cifra ÷ total mundial del mismo producto y año × 100, solo en años en que el total mundial tiene cifras de al menos tres territorios. Va bien en líneas o en área.',
};
function resumenInd() {
  if (!E.prod.length) return 'nada marcado';
  return E.prod.length === 1 ? nomP(E.prod[0]) : `${E.prod.length} productos`;
}
function pintarOpciones() {
  const sc = pasosEl.scrollTop;
  const T = TEMA(E.tema);
  const rT = E.ter.length ? (E.ter.length <= 2 ? E.ter.map(nomT).join(', ') : `${E.ter.length} elegidos`) : 'ninguno';
  const MEDN = { abs: 'absoluta', pc: 'por habitante', indice: `índice ${E.base}`, cuota: '% del mundo' };
  const rP = [E.vista === 'evolucion' ? ETQ_MODO(E.modo, Math.max(1, prodsFlujo().length), Math.max(1, E.ter.length)) : null, MEDN[E.medida],
    E.vista === 'evolucion' && DIBUJADO?.paneles ? (DIBUJADO.log ? 'log' : 'lineal') : null, E.marcar ? 'estimado señalado' : null].filter(Boolean).join(' · ');
  opcBoton.innerHTML = `<span>Opciones</span><small>${esc(resumenInd())} · ${esc(nombreFlujo(E.flujo))} · ${E.ter.length} territorios</small><i aria-hidden="true"></i>`;
  // (el tema ya se ve a la izquierda y en el antetítulo: la cabecera de ① lleva el «?» y el resumen, sin más)
  pasosEl.innerHTML = paso('ind', 1, 'Indicador', esc(resumenInd()), htmlIndicador(), 'indicador')
    + paso('flujo', 2, 'Flujo', esc(nombreFlujo(E.flujo)), htmlFlujo(), 'flujo')
    + paso('ter', 3, 'Territorios', esc(rT), htmlTerritorios(), 'territorios')
    + paso('pres', 4, 'Presentación', esc(rP), htmlPresentacion(), 'presentación');
  pasosEl.scrollTop = sc;
  refrescarAyuda();
}
function pintarPie() {
  const anc = E.tema === 'mfa' ? '#familias' : E.flujo === 'consumo' || E.flujo === 'saldo' ? '#consumo' : E.ter.some((t) => tipoT(t) === 'historica') ? '#fronteras' : '#estados';
  const img = E.vista !== 'tabla';
  pieOpc.innerHTML = `<button type="button" class="vs-q ayuda-btn vs-q-pie" data-ayuda="pie" aria-expanded="false" aria-label="Qué se descarga">?</button>
    <div class="vs-pie-bt"><button class="boton" type="button" data-bajar="csv" title="Lo que se ve, año a año, con el estado de cada cifra">↓ Descargar CSV</button><a class="boton" href="metodo.html${anc}">Metodología →</a>
    <button class="boton" type="button" data-bajar="png" ${img ? 'title="La gráfica con su título y su fuente"' : 'disabled title="La tabla se descarga en CSV"'}>↓ Imagen PNG</button><button class="boton" type="button" data-bajar="svg" ${img ? 'title="La gráfica con su título y su fuente, en vectores"' : 'disabled title="La tabla se descarga en CSV"'}>↓ Imagen SVG</button></div>`;
  refrescarAyuda();
}
pieOpc.addEventListener('click', (e) => {
  const b = e.target.closest('[data-bajar]');
  if (!b || b.disabled) return;
  if (b.dataset.bajar === 'csv') descargarCSV(); else descargarImagen(b.dataset.bajar);
});
// eventos de las opciones
pasosEl.addEventListener('input', (e) => {
  if (e.target.id === 'vs-bt') sugerir(e.target.value);
});
pasosEl.addEventListener('keydown', (e) => {
  if (e.target.id === 'vs-bt' && e.key === 'Enter') pasosEl.querySelector('#vs-sug button')?.click();
});
function sugerir(q) {
  const el = pasosEl.querySelector('#vs-sug');
  const qn = norm(q.trim());
  if (!qn) { el.innerHTML = ''; return; }
  const hay = new Set(prodsFlujo().flatMap((p) => terrConCifra(p, E.flujo)));
  const cand = [...(E.flujo === 'saldo' ? [] : ['MUNDO']), ...Object.keys(REG).map((k) => `R:${k}`), ...[...hay].sort((a, b) => nomT(a).localeCompare(nomT(b), 'es'))];
  const r = cand.filter((t) => !E.ter.includes(t) && (norm(nomT(t)).includes(qn) || t.toLowerCase() === qn)).slice(0, 9);
  el.innerHTML = r.length ? r.map((t) => `<button type="button" data-anadir="${esc(t)}">${esc(nomT(t))}${t.startsWith('R:') ? ' (región)' : tipoT(t) === 'historica' ? ' (histórica)' : ''}</button>`).join('') : '<span class="vs-nota-paso" style="margin:0">Ninguno con cifras de esto.</span>';
}
function elegirProd(ids, modo, medida) {
  const ant = rangoV();
  E.prod = [...new Set(ids)].filter((p) => PROD(p));
  if (modo) E.modo = modo;
  if (medida) E.medida = medida;
  cambioRango(ant);
}
// si el periodo cambia, los topes y el año que estaban en los extremos pasan a los del nuevo periodo
function cambioRango(ant) {
  if (E.desde === ant[0]) E.desde = null;
  if (E.hasta === ant[1]) E.hasta = null;
  if (E.a === ant[1] || E.a === E.hasta) E.a = null;
  E.pm = null;
}
pasosEl.addEventListener('click', async (e) => {
  if (e.target.closest('[data-ayuda]')) return;   // el «?» abre su ayuda (más abajo), no pliega el paso
  const cab = e.target.closest('.vs-paso-cab');
  if (cab) {
    const s = cab.parentElement, ab = s.dataset.abierto !== '1';
    s.dataset.abierto = ab ? 1 : 0; cab.querySelector('.vs-paso-tog').setAttribute('aria-expanded', ab);
    const pl = LS.get('veta-series-pasos', PASOS_DEF); pl[s.dataset.k] = ab; LS.set('veta-series-pasos', pl);
    return;
  }
  const d = (sel) => { const x = e.target.closest(sel); return x && !x.disabled ? x : null; };
  let b;
  if ((b = d('[data-bx-abrir]'))) { abrirBuscador({ arbol: true, familia: b.dataset.bxAbrir }); return; }
  if ((b = d('[data-atajo]'))) { const a = ATAJOS[E.tema][+b.dataset.atajo]; elegirProd(a[1], a[2], a[3]); }
  else if ((b = d('[data-quitarp]'))) elegirProd(E.prod.filter((p) => p !== b.dataset.quitarp));
  else if ((b = d('[data-vaciarp]'))) elegirProd(E.prod.slice(0, 1));
  else if ((b = d('[data-flujo]'))) { const ant = rangoV(); E.flujo = b.dataset.flujo; cambioRango(ant); }
  else if ((b = d('[data-quitart]'))) E.ter = E.ter.filter((t) => t !== b.dataset.quitart);
  else if ((b = d('[data-vaciart]'))) E.ter = [];
  else if ((b = d('[data-anadir]'))) E.ter = [...new Set([...E.ter, b.dataset.anadir])];
  else if ((b = d('[data-grupo]'))) {
    const g = b.dataset.grupo;
    if (g === 'mundo') E.ter = [...new Set([...E.ter, 'MUNDO'])];
    else if (g === 'resto') E.ter = [...new Set([...E.ter, RESTO])];
    else if (g === 'regiones') E.ter = Object.keys(REG).map((k) => `R:${k}`);
    // el resto del mundo, si estaba, se queda con los nuevos mayores
    else if (['historia', 'hoy', 'top10'].includes(g)) E.ter = [...mayores(g, g === 'top10' ? 10 : 5), ...(E.ter.includes(RESTO) ? [RESTO] : [])];
    else { const f = GRUPOS_FIJOS.find(([k]) => k === g); if (f) E.ter = f[1].split(','); }
  }
  else if ((b = d('[data-log]'))) { if (b.getAttribute('aria-disabled') === 'true') return; E.log = b.dataset.log === '1'; }
  else if ((b = d('[data-modo]'))) E.modo = b.dataset.modo;
  else if ((b = d('[data-med]'))) E.medida = b.dataset.med;
  else if ((b = d('[data-ejes]'))) E.ejes = b.dataset.ejes;
  else return;
  await todo();
  if (b?.dataset.anadir) pasosEl.querySelector('#vs-bt')?.focus();
});
pasosEl.addEventListener('change', async (e) => {
  const el = e.target;
  if (el.dataset.p) {
    const ant = rangoV();
    E.prod = el.checked ? [...new Set([...E.prod, el.dataset.p])] : E.prod.filter((p) => p !== el.dataset.p);
    cambioRango(ant);
    await asegurar(E.prod);
    // si nada de lo marcado tiene el flujo elegido, pasa a uno que sí
    if (E.prod.length && !E.prod.some((p) => tieneFlujo(p, E.flujo))) E.flujo = FLUJOS.find((f) => E.prod.some((p) => tieneFlujo(p, f))) || 'produccion';
  } else if (el.id === 'vs-base') E.base = +el.value;
  else if (el.id === 'vs-est') E.marcar = el.checked;
  else return;
  todo();
});

// ───────── buscador de productos (arriba de las opciones) ─────────
// Caja vacía: árbol de familias → categorías (con su suma delante) → materiales → etapas. Con texto: resultados agrupados
// por familia y categoría, cada uno con su unidad, su base física, sus años y sus flujos. Pulsar el nombre lleva al tema
// del producto y lo enseña solo; la casilla lo añade a lo marcado (en «Comparar», pulsar añade o quita); «⇄» lo lleva a
// «Comparar» junto con lo que se ve. Teclado: ↑ ↓, Intro (ver), Mayús + Intro (añadir), Esc (cerrar).
const bxQ = document.getElementById('bx-q'), bxCat = document.getElementById('bx-cat'), bxPanel = document.getElementById('bx-panel');
const bxCaja = document.getElementById('buscador');
const BX = { abierto: false, activo: -1, ramas: new Set(), max: 120 };
// en las familias pequeñas (fósiles, cuentas del IRP) las categorías salen abiertas
ARBOL.forEach((F) => { if (F.cats.reduce((s, c) => s + c.n, 0) <= 8) F.cats.forEach((C) => BX.ramas.add(`${F.k}|${C.c}`)); });
const EJEMPLOS = ['cobre', 'soja', 'salitre', 'wheat', 'tierras raras'];   // en la ayuda del buscador
const tonoFam = (k) => (k === 'mfa' ? TEMA('mfa').c : HEX.claro[k]);
// ¿la casilla del producto vale en el tema que se ve? (en «Comparar», todo lo de las bases; si no, lo de su familia)
const enTema = (pid) => (E.tema === 'comparar' ? temaDe(pid) !== 'mfa' : temaDe(pid) === E.tema);
// palabras de la consulta resaltadas donde empiezan una palabra del nombre (sin acentos, sobre el texto original)
function resaltar(txt, toks) {
  const s = String(txt), n = [...s].map((c) => norm(c)[0] || c).join('');
  const marca = new Array(s.length).fill(false);
  toks.forEach((t) => {
    let i = -1;
    while ((i = n.indexOf(t, i + 1)) >= 0) if (i === 0 || !/[a-z0-9]/.test(n[i - 1])) for (let j = i; j < i + t.length && j < s.length; j++) marca[j] = true;
  });
  let out = '', dentro = false;
  [...s].forEach((c, i) => {
    if (marca[i] && !dentro) { out += '<mark>'; dentro = true; } else if (!marca[i] && dentro) { out += '</mark>'; dentro = false; }
    out += esc(c);
  });
  return out + (dentro ? '</mark>' : '');
}
function hojaBx(p, rotulo, toks = [], por = []) {
  const pid = p.id, tm = temaDe(pid), mio = enTema(pid), on = mio && E.prod.includes(pid);
  // por qué sale, si no es por su nombre: su nombre FAOSTAT en inglés o la palabra de uso que se buscó
  const en = p.item != null ? NOMBRE_EN[p.item] : null;
  const visibles = palabras(rotulo);
  por = por.filter((t) => !visibles.some((w) => w.startsWith(t)));
  const porQue = por.length ? `<em class="vs-bx-por">${en && por.every((t) => palabras(en).some((w) => w.startsWith(t))) ? `FAOSTAT: ${resaltar(en, por)}` : `por «${esc(por.join(' '))}»`}</em>` : '';
  const marca = mio
    ? `<button type="button" class="vs-bx-marca" data-bx-marca="${esc(pid)}" aria-pressed="${on}" title="${on ? 'Quitar de lo marcado' : 'Añadir a lo marcado'}" aria-label="${on ? 'Quitar' : 'Añadir'}: ${esc(nomP(pid))}"></button>`
    : `<i class="vs-bx-punto" style="background:${tonoFam(tm)}" title="${esc(TEMA(tm).t)}"></i>`;
  const meta = [p.agregado_visor ? p.detalle : '', `${p.unidad} · ${p.base_fisica}`, aniosP(p), flujosP(p)].filter(Boolean).join(' · ');
  // «⇄ Comparar» se fue a Análisis (Juan, 6-dic-2026: «lo de la comparativa … lo metería en análisis»)
  const comp = '';
  const ver = E.tema === 'comparar' && mio ? (on ? 'Quitar de la comparación' : 'Añadir a la comparación') : tm === E.tema ? 'Ver solo este producto' : `Ir a ${TEMA(tm).t.toLowerCase()} y ver este producto`;
  return `<div class="vs-bx-hoja${on ? ' on' : ''}${p.agregado_visor ? ' suma' : ''}" role="option" aria-selected="false" data-pid="${esc(pid)}">${marca}<button type="button" class="vs-bx-ver" data-bx-ver="${esc(pid)}" title="${esc(ver)}"><b>${p.agregado_visor ? '<span class="vs-bx-suma" title="suma">Σ</span>' : ''}${resaltar(rotulo, toks)}</b>${porQue}<small>${esc(meta)}</small></button>${comp}</div>`;
}
// rótulo de una hoja: en el árbol, la etapa si ya la encabeza su material; en los resultados, nombre y etapa
const mayus = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const rotuloArbol = (p, conMaterial) => (p.agregado_visor ? p.nombre : p.material && conMaterial ? mayus(etapaCorta(p)) || p.nombre : nomP(p.id));
function htmlArbol() {
  const rama = (k, abierta, cab, cuerpo, cls) => `<details class="vs-bx-rama ${cls}" data-rama="${esc(k)}" ${abierta ? 'open' : ''}><summary>${cab}</summary><div class="vs-bx-hijos">${cuerpo}</div></details>`;
  const cuenta = (n, extra = '') => `<small>${n}${extra}</small>`;
  return ARBOL.map((F) => {
    const T = TEMA(F.k), n = F.cats.reduce((s, c) => s + c.n, 0);
    const cats = F.cats.map((C) => {
      const kc = `${F.k}|${C.c}`;
      const unMaterial = !C.mats && C.items?.some((p) => p.material) && new Set(C.items.map((p) => p.material)).size === 1;
      let cuerpo = C.cabeza.map((p) => hojaBx(p, p.nombre)).join('');
      if (C.mats) {
        cuerpo += C.mats.map((M) => (M.items.length === 1 ? hojaBx(M.items[0], nomP(M.items[0].id))
          : rama(`${kc}|${M.k}`, BX.ramas.has(`${kc}|${M.k}`), `<span>${esc(M.nombre)}</span>${cuenta(M.items.length, M.items.length === 1 ? ' etapa' : ' etapas')}`, M.items.map((p) => hojaBx(p, rotuloArbol(p, true))).join(''), 'mat'))).join('');
      } else cuerpo += (C.items || []).map((p) => hojaBx(p, rotuloArbol(p, unMaterial))).join('');
      return rama(kc, BX.ramas.has(kc), `<span>${esc(C.nombre)}</span>${cuenta(C.n, C.soloCom ? ' · solo comercio' : '')}`, cuerpo, 'cat');
    }).join('');
    return rama(F.k, BX.ramas.has(F.k), `<i style="background:${tonoFam(F.k)}"></i><span>${esc(T.t)}</span>${cuenta(n)}`, cats, 'fam');
  }).join('');
}
function htmlResultados(q) {
  const toks = palabras(q);
  const r = buscarProductos(q);
  if (!r.length) return { n: 0, html: `<p class="vs-bx-nada">Ningún producto con «${esc(q.trim())}». Prueba con una parte del nombre, con el nombre en inglés o recorre las <button type="button" data-bx-arbol="1">categorías</button>.</p>` };
  const vis = r.slice(0, BX.max);
  // si todos salen por la misma palabra de uso (no por su nombre), se dice una vez arriba y no en cada fila
  const p0 = vis[0].por.join(' ');
  const porComun = p0 && vis.every((x) => x.por.join(' ') === p0 && x.p.item == null) ? p0 : null;
  if (porComun) vis.forEach((x) => { x.por = []; });
  // familia → categoría, en el orden del mejor resultado de cada una
  const fams = new Map();
  vis.forEach((x) => {
    const fk = temaDe(x.p.id), c = catDe(x.p);
    if (!fams.has(fk)) fams.set(fk, new Map());
    const cs = fams.get(fk);
    if (!cs.has(c)) cs.set(c, []);
    cs.get(c).push(x);
  });
  let html = '';
  fams.forEach((cs, fk) => {
    const T = TEMA(fk), n = [...cs.values()].reduce((s, l) => s + l.length, 0);
    html += `<div class="vs-bx-gfam"><h5><i style="background:${tonoFam(fk)}"></i>${esc(T.t)}<small>${n}</small></h5>`;
    cs.forEach((ps, c) => {
      html += `<h6>${esc((CAT_NOMBRE[c] || c).replace(/ \(solo comercio\)$/, ''))}</h6>${ps.map((x) => hojaBx(x.p, nomP(x.p.id), toks, x.por)).join('')}`;
    });
    html += '</div>';
  });
  if (r.length > vis.length) html += `<p class="vs-bx-nada">Y ${r.length - vis.length} más: afina la búsqueda.</p>`;
  return { n: r.length, html, porComun };
}
function pintarBuscador() {
  const q = bxQ.value, sc = bxPanel.querySelector('.vs-bx-lista')?.scrollTop || 0, mismo = bxPanel.dataset.q === q;
  const arbol = !q.trim();
  let cab, cuerpo;
  if (arbol) {
    cab = `<b>Por categorías</b><span>${I.productos.length} productos en cuatro familias, y las cuentas del IRP</span>`;
    cuerpo = htmlArbol();
  } else {
    const r = htmlResultados(q);
    cab = r.n ? `<b>${r.n} ${r.n === 1 ? 'producto' : 'productos'}</b><span>para «${esc(q.trim())}»${r.porComun ? ' (por su nombre en inglés o un sinónimo)' : ''}, por familia y categoría</span>` : '<b>Sin resultados</b>';
    cuerpo = r.html;
  }
  const accion = E.tema === 'comparar' ? 'pulsar: añadir o quitar' : 'nombre: ver · casilla: añadir';
  bxPanel.innerHTML = `<div class="vs-bx-cab">${cab}<button type="button" class="vs-bx-x" data-bx-cerrar="1" aria-label="Cerrar el buscador">×</button></div>
    <div class="vs-bx-lista" id="bx-lista" role="listbox" aria-label="Productos">${cuerpo}</div>
    <p class="vs-bx-pie">${accion} · ↑↓ Intro · Esc</p>`;
  bxPanel.dataset.q = q;
  if (mismo) bxPanel.querySelector('.vs-bx-lista').scrollTop = sc;
  BX.activo = mismo ? BX.activo : -1;
  marcarActivo(false);
}
const repintarBuscador = () => { if (BX.abierto) pintarBuscador(); };
function abrirBuscador({ arbol = false, familia = null } = {}) {
  if (arbol) bxQ.value = '';
  if (familia) BX.ramas.add(familia);
  // con la caja vacía se abre la familia del tema que se ve
  if (!bxQ.value.trim() && !ARBOL.some((F) => BX.ramas.has(F.k)) && E.tema !== 'comparar') BX.ramas.add(E.tema);
  BX.abierto = true;
  bxPanel.hidden = false;
  cuerpo.classList.add('bx-abierto');
  bxQ.setAttribute('aria-expanded', 'true'); bxCat.setAttribute('aria-expanded', 'true');
  bxPanel.dataset.q = '\u0000';
  pintarBuscador();
  if (familia) bxPanel.querySelector(`.vs-bx-rama[data-rama="${familia}"]`)?.scrollIntoView({ block: 'start' });
}
function cerrarBuscador() {
  if (!BX.abierto) return;
  BX.abierto = false;
  bxPanel.hidden = true;
  cuerpo.classList.remove('bx-abierto');
  bxQ.setAttribute('aria-expanded', 'false'); bxCat.setAttribute('aria-expanded', 'false');
  bxQ.removeAttribute('aria-activedescendant');
}
const hojasVisibles = () => [...bxPanel.querySelectorAll('.vs-bx-hoja')].filter((h) => h.offsetParent !== null);
function marcarActivo(ver = true) {
  const hs = hojasVisibles();
  bxPanel.querySelectorAll('.vs-bx-hoja.activa').forEach((h) => { h.classList.remove('activa'); h.removeAttribute('id'); h.setAttribute('aria-selected', 'false'); });
  if (BX.activo < 0 || !hs.length) { bxQ.removeAttribute('aria-activedescendant'); return; }
  BX.activo = Math.min(BX.activo, hs.length - 1);
  const h = hs[BX.activo];
  h.id = 'bx-activa';
  h.classList.add('activa'); h.setAttribute('aria-selected', 'true');
  bxQ.setAttribute('aria-activedescendant', 'bx-activa');
  if (ver) h.scrollIntoView({ block: 'nearest' });
}
// acciones: ver (lleva al tema y enseña solo ese producto), marcar (añade o quita) y comparar
async function verProducto(pid) {
  if (E.tema === 'comparar' && enTema(pid)) return marcarProducto(pid);
  const tm = temaDe(pid);
  if (tm !== E.tema) {
    guardarTema();
    E.tema = tm;
    Object.assign(E, structuredClone(S[tm]));
    E.desde = E.hasta = E.a = null; E.pm = null;
    if (E.medida === 'indice' && !E.base) E.base = 1950;
  } else cambioRango(rangoV());
  E.prod = [pid];
  if (E.modo === 'apilado') E.modo = 'lineas';
  await asegurar([pid]);
  if (!tieneFlujo(pid, E.flujo)) E.flujo = FLUJOS.find((f) => tieneFlujo(pid, f)) || 'produccion';
  // si ninguno de los territorios que había tiene cifras de este producto, los mayores de su historia (y el mundo)
  const hay = new Set(terrConCifra(pid, E.flujo));
  if (!E.ter.some((t) => t.startsWith('@') || t.startsWith('R:') || hay.has(t))) E.ter = [...(E.flujo === 'saldo' ? [] : ['MUNDO']), '@historia'];
  cerrarBuscador();
  bxQ.blur();
  await todo();
  if (ESTRECHA.matches) document.querySelector('.vs-centro')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
async function marcarProducto(pid) {
  if (!enTema(pid)) return verProducto(pid);
  const ant = rangoV();
  E.prod = E.prod.includes(pid) ? E.prod.filter((p) => p !== pid) : [...E.prod, pid];
  cambioRango(ant);
  await asegurar(E.prod);
  if (E.prod.length && !E.prod.some((p) => tieneFlujo(p, E.flujo))) E.flujo = FLUJOS.find((f) => E.prod.some((p) => tieneFlujo(p, f))) || 'produccion';
  await todo();
}
async function compararProducto(pid) {
  // lo que se ve va con él a «Comparar» (si son pocas series; si no, solo el producto nuevo)
  let antes = E.prod.filter((p) => I.prod.has(p));
  if (antes.length > 6) antes = [];
  guardarTema();
  E.tema = 'comparar';
  Object.assign(E, structuredClone(S.comparar));
  E.desde = E.hasta = E.a = null; E.pm = null;
  E.prod = [...new Set([...antes, pid])];
  if (!E.base) E.base = 1950;
  await todo();
}
bxQ.addEventListener('focus', () => { if (!BX.callado) abrirBuscador(); });
bxQ.addEventListener('click', () => { if (!BX.abierto) abrirBuscador(); });
bxQ.addEventListener('input', () => { if (!BX.abierto) abrirBuscador(); else pintarBuscador(); });
bxCat.addEventListener('click', () => { if (BX.abierto && !bxQ.value.trim()) cerrarBuscador(); else abrirBuscador({ arbol: true }); });
document.addEventListener('click', (e) => { const b = e.target.closest('[data-bx-ej]'); if (b) { cerrarAyuda(); bxQ.value = b.dataset.bxEj; bxQ.focus(); abrirBuscador(); } });
bxQ.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (BX.abierto) cerrarBuscador(); else bxQ.value = ''; e.preventDefault(); return; }
  if (!BX.abierto && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) abrirBuscador();
  const hs = hojasVisibles();
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!hs.length) return;
    BX.activo = e.key === 'ArrowDown' ? Math.min(hs.length - 1, BX.activo + 1) : Math.max(0, BX.activo - 1);
    marcarActivo();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const h = hs[BX.activo >= 0 ? BX.activo : 0];
    if (!h || (BX.activo < 0 && !bxQ.value.trim())) return;
    if (e.shiftKey && enTema(h.dataset.pid)) marcarProducto(h.dataset.pid); else verProducto(h.dataset.pid);
  }
});
// Esc con el foco en el panel, en sus botones o en ninguna parte: se cierra y se vuelve a la caja sin reabrir
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !BX.abierto || e.target === bxQ) return;
  if (!bxCaja.contains(e.target) && !bxPanel.contains(e.target) && e.target !== document.body) return;
  e.preventDefault();
  cerrarBuscador();
  BX.callado = true; bxQ.focus({ preventScroll: true }); BX.callado = false;
});
bxPanel.addEventListener('toggle', (e) => {
  const d = e.target.closest?.('.vs-bx-rama');
  if (d) { if (d.open) BX.ramas.add(d.dataset.rama); else BX.ramas.delete(d.dataset.rama); }
}, true);
bxPanel.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.bxCerrar) { cerrarBuscador(); return; }
  if (b.dataset.bxArbol) { abrirBuscador({ arbol: true }); bxQ.focus(); return; }
  const hs = hojasVisibles(), h = b.closest('.vs-bx-hoja');
  if (h) BX.activo = hs.indexOf(h);
  if (b.dataset.bxVer) verProducto(b.dataset.bxVer);
  else if (b.dataset.bxMarca) marcarProducto(b.dataset.bxMarca);
  else if (b.dataset.bxComp) compararProducto(b.dataset.bxComp);
});
// pulsar fuera del buscador lo cierra
document.addEventListener('pointerdown', (e) => {
  if (BX.abierto && !bxCaja.contains(e.target) && !bxPanel.contains(e.target)) cerrarBuscador();
});

// ───────── ayuda flotante: un «?» junto a cada paso, al buscador y a las descargas ─────────
// Juan, 6-dic-2026: los textos que explican las opciones, «siempre en flotante»; el panel queda con los mandos. La ventana se
// abre al pulsar el «?» (también con el teclado), a la izquierda del panel en escritorio y debajo del botón en el teléfono;
// se cierra con ×, Esc o pulsando fuera. Lo que se ve elegido sale marcado («ahora»).
const POP = document.createElement('div');
POP.className = 'vs-pop'; POP.hidden = true; POP.setAttribute('role', 'dialog');
document.body.append(POP);
let POP_K = null;
const dl = (filas, ahora) => `<dl>${filas.map(([k, t, d]) => `<div class="${k === ahora ? 'ahora' : ''}"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const AYUDA = {
  notas: () => `<h4>Notas de esta gráfica</h4><ul class="vs-pop-notas">${NOTAS.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`,
  bx: () => `<h4>Buscador de productos</h4>
    <p>Busca entre los ${I.productos.length} productos de las tres bases (cultivos y su comercio, minerales etapa a etapa, combustibles fósiles) y las cuatro familias de las cuentas del IRP. Sin acentos, en español o en inglés (el nombre FAOSTAT de cada cultivo, el de cada material) y con palabras de uso: salitre, caliche, coltán, hulla…</p>
    <p>Con la caja vacía, <b>categorías</b> abre el árbol: familia → categoría (con su suma delante, Σ) → material → etapa. Cada producto dice su unidad, su base física, sus años y sus flujos.</p>
    <p>El <b>nombre</b> lleva a su tema y enseña solo ese producto; la <b>casilla</b> lo añade a lo marcado. Para comparar países con burbujas en el tiempo, <a href="analisis.html?a=comparar">Análisis · Comparar países</a>. Teclado: ↑ ↓, Intro, Mayús + Intro (añadir), Esc.</p>
    <p class="vs-pop-ej">Prueba: ${EJEMPLOS.map((x) => `<button type="button" data-bx-ej="${esc(x)}">${esc(x)}</button>`).join(' ')}</p>`,
  ind: () => (E.tema === 'mfa'
    ? `<h4>① Indicador · cuentas MFA</h4>
      <p class="vs-pop-aviso"><b>Otra base.</b> Las cuentas de flujos de materiales del Panel Internacional de Recursos de la ONU (IRP, edición 2021), en toneladas, 1970-2019. No salen de las bases de VETA: los metales van en mena bruta, la biomasa incluye residuos de cosecha, pastos, madera y pesca, y los fósiles van en toneladas. No se comparan uno a uno con las otras series. El año 2019 es una proyección del IRP, no un dato.</p>
      <p>Las cuatro familias están en toneladas en las propias cuentas del IRP: se pueden apilar, y su altura es el total de materiales.</p>`
    : `<h4>① Indicador</h4>
      <p>${E.tema === 'comparar' ? 'Busca arriba o recorre las categorías: cada producto que pulses se añade a la comparación (y se quita si ya estaba).' : 'Busca arriba o recorre las categorías: el nombre enseña solo ese producto; la casilla lo añade a lo marcado.'}</p>
      <p>Marca varios para compararlos. Los de la misma unidad y base física se pueden apilar; los demás van en paneles, nunca sumados.</p>
      ${notaMarcado() ? `<p class="vs-pop-ahora">${esc(notaMarcado())}</p>` : ''}
      <p>Los atajos eligen de una vez lo más usado del tema. Las sumas (Σ) son de la base o del visor, siempre de una sola base física: los minerales distintos nunca se suman.</p>`),
  flujo: () => {
    const N = notasFlujo(), ps = E.prod.filter((p) => PROD(p));
    return `<h4>② Flujo</h4>${dl(FLUJOS.map((f) => [f, mayus(nombreFlujo(f, ps)), N[f]]), E.flujo)}
      ${E.tema === 'fosiles' ? '<p>En carbón, petróleo y gas, la exportación lleva derivados y reexportación de los centros de refino y de puerto: para ver quién exporta de verdad, mira el saldo físico. Los consumos aparentes negativos se enseñan tal cual (la base los declara).</p>' : ''}`;
  },
  ter: () => `<h4>③ Territorios</h4>
    <p>Países de hoy y entidades históricas tal como las publica cada base (la URSS o la India británica no se reparten). <b>Las regiones las suma el visor</b> con los territorios de la región que tienen cifra cada año. El mundo es el total de la base${E.tema === 'mfa' ? ' (del IRP)' : ''}. En el mapa, el ranking y la tabla salen todos: pulsa uno para añadirlo.</p>
    ${dl([['', 'mayores de la historia', 'los cinco con más cifra acumulada en todo el periodo'], ['', 'mayores hoy', `los cinco mayores en ${rangoV()[1]}, el último año con cobertura suficiente`],
      ['', '10 mayores', 'los diez mayores en el año de la barra'], ['', 'regiones', 'las ocho del Banco Mundial (las de la base de población), sumadas por el visor'],
      ['', 'G7, BRICS, América Latina, África', 'listas fijas de países, para empezar']])}`,
  pres: () => {
    const nP = Math.max(1, prodsFlujo().length), nT = Math.max(1, E.ter.length);
    const formas = [
      ['lineas', 'Líneas', 'una línea por territorio o producto. Escala logarítmica por defecto.'],
      ['area', 'Área', 'cada serie con su área desde cero, transparentes y superpuestas (no se suman). Siempre lineal: el área se mide desde cero.'],
      ['apilado', 'Apilada', 'capas una encima de otra; la altura es la suma, que hace el visor. Solo con lo que se puede sumar: misma unidad y base física, sin contar dos veces y nunca minerales distintos. Siempre lineal: en logarítmica el grosor de una capa no es su cifra.'],
      ['apilado100', '100 %', 'lo apilado repartido en porcentajes de su suma cada año (cálculo del visor). Siempre lineal, de 0 a 100. Si un año falta una capa, el 100 % es lo que tiene cifra.'],
      ['facetas', 'Paneles', 'un panel por territorio o producto, con escala común o libre. Logarítmica por defecto.'],
    ].map(([k, t, d]) => { const no = motivoModo(k, nP, nT); return [k, t, d + (no && E.vista === 'evolucion' ? ` <i>Ahora no: ${esc(no[0].toLowerCase() + no.slice(1))}</i>` : '')]; });
    const motivo = porQueLineal(DIBUJADO?.forma || 'lineas');
    return `<h4>④ Presentación</h4>
      ${E.vista === 'evolucion' ? `<h5>Tipo de gráfica</h5>${dl(formas, E.modo)}
      <h5>Escala del eje</h5><p><b>Logarítmica</b> (la de partida): cada marca del eje multiplica la anterior, así se leen los ritmos de crecimiento y caben juntas cifras muy dispares; los ceros y negativos no se pueden dibujar, quedan en blanco y la nota de la gráfica dice cuáles. <b>Lineal</b>: la altura es proporcional a la cifra. Las cuotas, los índices y el saldo van siempre en lineal.</p>
      ${motivo ? `<p class="vs-pop-ahora">Ahora va en lineal: ${esc(motivo)}.</p>` : ''}` : '<p>El tipo de gráfica y la escala son de la vista «evolución»; el mapa, el ranking y la tabla enseñan un año (o la suma de lo marcado, si se puede sumar).</p>'}
      <h5>Medida</h5>${dl([['abs', 'Absoluta', EXPLICA_MED.abs], ['pc', 'Por habitante', EXPLICA_MED.pc], ['indice', 'Índice', EXPLICA_MED.indice], ['cuota', '% del mundo', EXPLICA_MED.cuota]], E.medida)}
      <h5>Señalar lo estimado</h5><p>${E.marcar ? 'A trazos, rayado o en blanco: cifra estimada por la base (o cero por regla).' : 'Ahora todas las cifras se dibujan igual; la ventana emergente, la tabla y el CSV dicen el estado de cada una.'} Un total mundial que la base da por parcial va siempre a puntos.</p>`;
  },
  pie: () => `<h4>Descargas</h4>
    <p>El <b>CSV</b> trae lo que se ve, año a año, con el estado de cada cifra (observada, estimada por la base…) y las operaciones del visor; un año sin fila es un año sin cifra, no un cero.</p>
    <p>La <b>imagen</b> (PNG o SVG) es la gráfica con su título, su leyenda y su fuente. Cifras de trabajo, provisionales y sin sello.</p>
    <p><b>Metodología</b>: de dónde sale cada base y qué calcula el visor.</p>`,
};
function abrirAyuda(k, bt) {
  if (!AYUDA[k] || !bt) return;
  POP_K = k;
  POP.innerHTML = `<div class="vs-pop-in"><button type="button" class="vs-pop-x" aria-label="Cerrar la ayuda">×</button>${AYUDA[k]()}</div>`;
  POP.setAttribute('aria-label', bt.getAttribute('aria-label') || 'Ayuda');
  POP.hidden = false;
  document.querySelectorAll('[data-ayuda][aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  bt.setAttribute('aria-expanded', 'true');
  colocarAyuda(bt);
}
function colocarAyuda(bt) {
  const r = bt.getBoundingClientRect(), w = POP.offsetWidth, h = POP.offsetHeight;
  if (ESTRECHA.matches || G.contains(bt)) {
    // teléfono: debajo del botón (o encima si no cabe), a lo ancho; las notas de la gráfica, también en escritorio
    const abajo = r.bottom + 8 + h <= innerHeight - 8 || r.top < h + 16;
    const left = ESTRECHA.matches ? 12 : Math.round(Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - 30)));
    POP.dataset.lado = abajo ? 'abajo' : 'arriba';
    POP.style.left = `${left}px`;
    POP.style.top = `${Math.max(8, abajo ? r.bottom + 8 : r.top - h - 8)}px`;
    POP.style.setProperty('--flecha', `${Math.min(w - 20, Math.max(14, r.left + r.width / 2 - left))}px`);
    return;
  }
  // escritorio: a la izquierda del panel de opciones, a la altura del «?», con la flecha hacia él
  const a = opc.getBoundingClientRect();
  const top = Math.max(66, Math.min(innerHeight - h - 8, r.top - 16));
  POP.dataset.lado = 'izq';
  POP.style.left = `${Math.max(8, a.left - w - 12)}px`;
  POP.style.top = `${top}px`;
  POP.style.setProperty('--flecha', `${Math.min(h - 18, Math.max(10, r.top + r.height / 2 - top - 7))}px`);
}
function cerrarAyuda() {
  if (POP.hidden) return;
  POP.hidden = true; POP_K = null;
  document.querySelectorAll('[data-ayuda][aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}
// al repintar las opciones, la ayuda abierta se rehace con lo nuevo y vuelve a su «?»
function refrescarAyuda() {
  if (!POP_K) return;
  const bt = document.querySelector(`.vs-q[data-ayuda="${POP_K}"]`);
  if (bt && bt.offsetParent !== null) abrirAyuda(POP_K, bt); else cerrarAyuda();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ayuda]');
  if (b) { e.preventDefault(); if (POP_K === b.dataset.ayuda && !POP.hidden) cerrarAyuda(); else abrirAyuda(b.dataset.ayuda, b); return; }
  if (e.target.closest('.vs-pop-x')) cerrarAyuda();
});
document.addEventListener('pointerdown', (e) => { if (!POP.hidden && !POP.contains(e.target) && !e.target.closest('[data-ayuda]')) cerrarAyuda(); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || POP.hidden) return;
  const k = POP_K;
  cerrarAyuda();
  document.querySelector(`.vs-q[data-ayuda="${k}"]`)?.focus({ preventScroll: true });
});
pasosEl.addEventListener('scroll', () => { if (POP_K) { const bt = document.querySelector(`.vs-q[data-ayuda="${POP_K}"]`); if (bt) colocarAyuda(bt); } });
window.addEventListener('resize', cerrarAyuda);

// ───────── cabecera de la gráfica ─────────
function tituloProd() {
  const ps = E.vista === 'evolucion' ? E.prod.filter((p) => PROD(p)) : pidsMapa();
  if (E.vista !== 'evolucion' && ps.length > 1) {
    if (ps.every((p) => p.startsWith('irp:'))) return ps.length === 4 ? 'Todos los materiales (las cuatro familias)' : `Suma de ${unir(ps.map(nomP)).toLowerCase()}`;
    if (ps.every((p) => p.startsWith('agg:fao:')) && ps.length === FAO.length) return 'Suma de los grandes grupos de cultivos';
    return ps.length <= 3 ? `Suma de ${unir(ps.map(nomP)).toLowerCase()}` : `Suma de ${ps.length} productos`;
  }
  if (!ps.length) return 'Series';
  if (ps.length === 1) return nomP(ps[0]);
  if (ps.every((p) => p.startsWith('agg:fao:')) && ps.length === FAO.length) return 'Grandes grupos de cultivos';
  if (ps.every((p) => p.startsWith('irp:'))) return ps.length === 4 ? 'Las cuatro familias de materiales' : ps.map(nomP).join(', ');
  if (ps.length <= 3 && ps.map(nomP).join(', ').length <= 70) return unir(ps.map(nomP));
  const cortos = [...new Set(ps.map((p) => PROD(p).nombre))];
  if (ps.length <= 6 && cortos.length === ps.length && cortos.join(', ').length <= 60) return unir(cortos);
  return `${ps.length} productos`;
}
// «Carbón, petróleo y cobre»: el primero con mayúscula, los demás en minúscula (salvo siglas)
const unir = (l) => l.map((s, i) => (i && !/^.[A-ZÁÉÍÓÚ]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)).join(', ').replace(/, ([^,]*)$/, ' y $1');
function pintarCabecera() {
  const T = TEMA(E.tema);
  document.getElementById('vs-ante').textContent = E.tema === 'mfa' ? `${T.t} · Panel Internacional de Recursos (ONU)` : T.t;
  const nm = document.getElementById('vs-mfa-nota');
  if (nm) nm.hidden = E.tema !== 'mfa';
  const pcTxt = E.medida === 'pc' ? ' por habitante' : '';
  document.getElementById('vs-titulo').innerHTML = `<b>${esc(tituloProd())}</b> · ${esc(nombreFlujo(E.flujo))}${pcTxt}`;
  const ps = prodsFlujo();
  const partes = [];
  if (E.vista === 'evolucion') {
    const pl = DIBUJADO;
    const tt = pl?.paneles ? [...new Set(pl.paneles.flatMap((p) => p.series.map((s) => s.terr)))] : [];
    if (tt.length === 1) partes.push(nomT(tt[0]));
    if (pl?.modo) partes.push(pl.paneles.length > 1 && pl.modo !== 'facetas' ? `${ETQ_MODO(pl.modo, pl.nP, pl.nT)} · un panel por ${pl.modo.startsWith('apilado') ? 'territorio' : pl.nP > 1 && pl.nT > 1 ? 'producto' : 'unidad'}` : ETQ_MODO(pl.modo, pl.nP, pl.nT));
    const MEDN = { abs: ps.length ? (new Set(ps.map((p) => PROD(p).unidad)).size === 1 ? U_PALABRA[PROD(ps[0]).unidad] : 'varias unidades') : '', pc: ps.length && PROD(ps[0]).unidad === 'PJ' ? 'GJ por habitante' : 'por habitante', indice: `índice, ${E.base} = 100`, cuota: '% del mundo' };
    partes.push(MEDN[E.medida]);
    if (pl?.paneles) partes.push(pl.log ? 'escala logarítmica' : 'escala lineal');
    partes.push(`${E.desde}–${E.hasta}`);
  } else {
    partes.push({ mapa: E.mapa === 'burbujas' ? 'mapa de círculos' : 'mapa', ranking: E.rkReg ? 'ranking de regiones' : 'ranking', tabla: 'tabla' }[E.vista]);
    partes.push({ abs: U_PALABRA[PROD(pidsMapa()[0])?.unidad] || '', pc: 'por habitante', indice: '', cuota: '% del mundo' }[E.medida]);
    partes.push(E.vista === 'tabla' ? `${E.desde}–${E.a}` : String(E.a));
  }
  document.getElementById('vs-sub').textContent = partes.filter(Boolean).join(' · ');
}

// ───────── barra de años ─────────
const reglaEl = document.getElementById('regla'), play = document.getElementById('play'), anioTxt = document.getElementById('anio-txt'), rangoTxt = document.getElementById('rango-txt');
const reglaIn = reglaEl.querySelector('.vs-regla-in');
const ASA = { desde: reglaEl.querySelector('[data-asa="desde"]'), hasta: reglaEl.querySelector('[data-asa="hasta"]'), a: reglaEl.querySelector('[data-asa="a"]') };
let timer = null;
const minA = () => (E.vista === 'evolucion' ? Math.min(E.desde + 1, E.hasta) : E.desde);
function ponerRegla() {
  const [y0, y1] = rangoV();
  E.desde = Math.max(y0, Math.min(E.desde ?? y0, y1 - TRAMO_MIN));
  E.hasta = Math.min(y1, Math.max(E.hasta ?? y1, E.desde + TRAMO_MIN));
  E.a = Math.max(minA(), Math.min(E.a ?? E.hasta, E.hasta));
  const pos = (y) => `${((y - y0) / Math.max(1, y1 - y0)) * 100}%`;
  reglaEl.style.setProperty('--d', pos(E.desde));
  reglaEl.style.setProperty('--h', pos(E.hasta));
  reglaEl.style.setProperty('--a', pos(E.a));
  ASA.desde.querySelector('span').textContent = E.desde;
  ASA.hasta.querySelector('span').textContent = E.hasta;
  const aria = (el, mn, mx, v) => { el.setAttribute('aria-valuemin', mn); el.setAttribute('aria-valuemax', mx); el.setAttribute('aria-valuenow', v); };
  aria(ASA.desde, y0, E.hasta - TRAMO_MIN, E.desde); aria(ASA.hasta, E.desde + TRAMO_MIN, y1, E.hasta); aria(ASA.a, minA(), E.hasta, E.a);
  anioTxt.textContent = E.a;
  const acotado = E.desde !== y0 || E.hasta !== y1;
  reglaEl.classList.toggle('acotada', acotado);
  rangoTxt.innerHTML = `<button type="button" class="vs-todo" ${acotado ? '' : 'disabled'} title="${acotado ? `Volver a todo el periodo: ${y0}–${y1}` : `Todo el periodo a la vista. El último año es el último con cobertura suficiente de lo marcado. Arrastra los topes ▮ para acotar.`}">↺ ${y0}–${y1}</button>`;
  ASA.desde.title = 'Arrastra para elegir el primer año';
  ASA.hasta.title = 'Arrastra para elegir el último año';
}
function moverAsa(cual, y) {
  const [y0, y1] = rangoV(), antes = [E.desde, E.hasta, E.a];
  y = Math.round(y);
  if (cual === 'desde') { E.desde = Math.max(y0, Math.min(y, E.hasta - TRAMO_MIN)); E.a = Math.max(E.a, minA()); }
  else if (cual === 'hasta') { const alFinal = E.a >= E.hasta; E.hasta = Math.min(y1, Math.max(y, E.desde + TRAMO_MIN)); E.a = alFinal ? E.hasta : Math.min(E.a, E.hasta); }
  else E.a = Math.max(minA(), Math.min(y, E.hasta));
  return antes[0] !== E.desde || antes[1] !== E.hasta || antes[2] !== E.a;
}
const anioDeX = (x) => { const r = reglaIn.getBoundingClientRect(), [y0, y1] = rangoV(); return y0 + Math.max(0, Math.min(1, (x - r.left) / Math.max(1, r.width))) * (y1 - y0); };
let pend = null;
function aplicarRegla(final) {
  ponerRegla();
  if (!pend) pend = requestAnimationFrame(() => { pend = null; dibujar(); });
  if (final) { guardar(); pintarCabecera(); }
}
let arrastre = null;
reglaEl.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  parar(false);
  let cual = e.target.closest('[data-asa]')?.dataset.asa;
  if (!cual) {
    const y = anioDeX(e.clientX), r = reglaIn.getBoundingClientRect(), [y0, y1] = rangoV(), px = (yy) => r.left + ((yy - y0) / Math.max(1, y1 - y0)) * r.width;
    const cerca = e.pointerType === 'mouse' ? 7 : 22;
    cual = Math.abs(px(E.desde) - e.clientX) < cerca && y < E.a ? 'desde' : Math.abs(px(E.hasta) - e.clientX) < cerca && y > E.a ? 'hasta' : 'a';
    if (moverAsa(cual, y)) aplicarRegla(false);
  }
  arrastre = { cual, id: e.pointerId };
  reglaEl.setPointerCapture(e.pointerId);
  ASA[cual].focus({ preventScroll: true });
  reglaEl.classList.add('moviendo');
  e.preventDefault();
});
reglaEl.addEventListener('pointermove', (e) => { if (arrastre && e.pointerId === arrastre.id && moverAsa(arrastre.cual, anioDeX(e.clientX))) aplicarRegla(false); });
const soltar = (e) => { if (!arrastre || e.pointerId !== arrastre.id) return; arrastre = null; reglaEl.classList.remove('moviendo'); aplicarRegla(true); };
reglaEl.addEventListener('pointerup', soltar);
reglaEl.addEventListener('pointercancel', soltar);
reglaEl.addEventListener('keydown', (e) => {
  const cual = e.target.closest('[data-asa]')?.dataset.asa;
  if (!cual) return;
  const [y0, y1] = rangoV(), v = cual === 'a' ? E.a : E[cual];
  const dy = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }[e.key];
  const y = dy != null ? v + dy : e.key === 'Home' ? y0 : e.key === 'End' ? y1 : null;
  if (y == null) return;
  e.preventDefault(); parar(false);
  if (moverAsa(cual, y)) aplicarRegla(true);
});
rangoTxt.addEventListener('click', (e) => {
  if (!e.target.closest('.vs-todo')) return;
  const [y0, y1] = rangoV(), alFinal = E.a >= E.hasta;
  E.desde = y0; E.hasta = y1; if (alFinal) E.a = y1;
  aplicarRegla(true);
});
// reproducir: recorre del primer tope al último, que nunca pasa del último año con cobertura suficiente (a1_bueno)
function correr() {
  if (E.a >= E.hasta) E.a = minA();
  play.textContent = '❚❚'; play.setAttribute('aria-label', 'Parar');
  ponerRegla(); dibujar();
  timer = d3.interval(() => {
    E.a = Math.min(E.a + 1, E.hasta);
    ponerRegla(); dibujar();
    if (E.a >= E.hasta) parar();
  }, E.vista === 'evolucion' ? 70 : 240);
}
function parar(conGuardar = true) {
  if (timer) { timer.stop(); timer = null; if (conGuardar) { guardar(); pintarCabecera(); } }
  play.textContent = '▶'; play.setAttribute('aria-label', 'Reproducir');
}
play.addEventListener('click', () => (timer ? parar() : correr()));

// ───────── URL ─────────
function guardar() {
  const q = { tema: E.tema, p: E.prod.join(','), f: E.flujo, ter: E.ter.join(','), vista: E.vista };
  if (E.vista === 'evolucion') q.modo = E.modo;
  if (E.medida !== 'abs') q.med = E.medida;
  if (E.medida === 'indice') q.base = E.base;
  if (!E.log) q.log = 0;
  if (E.marcar) q.est = 1;
  if (E.ejes === 'comun') q.ejes = 'comun';
  if (E.vista === 'mapa' && E.mapa === 'burbujas') q.mapa = 'burbujas';
  if (E.vista === 'ranking' && E.rkReg) q.rk = 'reg';
  if (E.vista !== 'evolucion' && E.pm) q.pm = E.pm;
  const [y0, y1] = rangoV();
  if (E.desde && E.desde !== y0) q.desde = E.desde;
  if (E.hasta && E.hasta !== y1) q.hasta = E.hasta;
  if (E.a && E.a !== E.hasta) q.a = E.a;
  history.replaceState(null, '', '?' + new URLSearchParams(q));
}

// ───────── dibujo ─────────
let TURNO = 0;
function dibujar() {
  tip(null);
  FS = medirLetra();
  CSV = []; NOTAS = []; LEY = [];
  G.innerHTML = '';
  if (!(E.vista === 'mapa' && ESTRECHA.matches)) G.parentElement.style.height = '';
  const W = G.clientWidth, H = G.clientHeight;
  if (W < 50 || H < 50) return;
  if (E.vista === 'evolucion') { DIBUJADO = plan(); vistaEvolucion(W, H, DIBUJADO); }
  else if (E.vista === 'mapa') vistaMapa(W, H);
  else if (E.vista === 'ranking') vistaRanking(W, H);
  else vistaTabla(W, H);
}
async function prepararDatos() {
  await asegurar(E.prod);
  const tareas = [];
  if (E.vista === 'mapa' && !GEO) tareas.push(geoMundo().then((g) => { GEO = g; }));
  if (E.medida === 'pc') {
    const ids = new Set();
    E.ter.forEach((t) => { if (t.startsWith('R:')) MIEMBROS_REG[t.slice(2)].forEach((m) => ids.add(m)); else ids.add(t); });
    if (E.vista !== 'evolucion') prodsFlujo().forEach((p) => terrConCifra(p, E.flujo).forEach((t) => ids.add(t)));
    if (E.vista === 'ranking' && E.rkReg) Object.values(MIEMBROS_REG).flat().forEach((t) => ids.add(t));
    tareas.push(pedirPob([...ids].filter((t) => tipoT(t) === 'pais')));
  }
  await Promise.all(tareas);
}
async function todo() {
  parar(false);
  const turno = ++TURNO;
  pintarTemas();
  if (E.prod.some((p) => !LISTAS.has(p))) G.innerHTML = '<div class="vs-cargando">cargando las series…</div>';
  await asegurar(E.prod);
  if (turno !== TURNO) return;
  resolverTer();
  asignar(COL_T, E.ter);
  asignar(COL_P, E.prod);
  if (E.prod.length && !E.prod.some((p) => tieneFlujo(p, E.flujo))) E.flujo = FLUJOS.find((f) => E.prod.some((p) => tieneFlujo(p, f))) || 'produccion';
  if (E.vista !== 'evolucion' && E.medida === 'indice') E.medida = 'abs';
  if (E.flujo === 'saldo' && E.medida === 'cuota') E.medida = 'abs';
  await prepararDatos();
  if (turno !== TURNO) return;
  normalizar();
  ponerRegla();
  // la cabecera y las opciones antes del dibujo: la gráfica se mide con el título ya puesto
  if (E.vista === 'evolucion') DIBUJADO = plan();
  pintarVistas();
  pintarCabecera();
  pintarOpciones();
  pintarPie();
  dibujar();
  guardar();
  repintarBuscador();
  window.__veta.listo = true;
}

// ───────── CSV ─────────
function fuentes(pids) {
  const en = I.entradas || {}, b = new Set(pids.map((p) => PROD(p)?.base));
  const f = [];
  if (b.has('minerales')) f.push(`base de minerales históricos (${en.min_long?.version || ''}, sellada en local)`);
  if (b.has('fosiles')) f.push(`base de combustibles fósiles (${en.fos_long?.version || ''}, en fronteras de hoy)`);
  if (b.has('agricultura')) f.push('base agraria histórica (cultivos primarios y comercio directo, publicaciones ratificadas)');
  if (b.has('irp')) f.push(`Global Material Flows Database del Panel Internacional de Recursos de la ONU (${en.irp_gmfd?.version || 'edición 2021'}, licencia CC BY 4.0)`);
  if (E.medida === 'pc') f.push(`población: base curada de población (${en.poblacion?.version || 'sin sello'})`);
  return f.join('; ');
}
function operaciones() {
  const ops = [];
  if (E.flujo === 'saldo') ops.push('saldo físico = exportaciones − importaciones del mismo producto, territorio y año, solo donde están las dos');
  if (E.ter.some((t) => t.startsWith('R:')) || (E.vista === 'ranking' && E.rkReg)) ops.push('región = suma de los territorios de la región (regiones del Banco Mundial) con cifra ese año, hasta el último año con cobertura suficiente del producto');
  if (E.ter.includes(RESTO)) ops.push('resto del mundo = suma de los territorios con cifra ese año que no están elegidos (países y entidades históricas, nunca los agregados), hasta el último año con cobertura suficiente del producto');
  if (E.medida === 'pc') ops.push('por habitante = cifra ÷ población del mismo año (t → kg, PJ → GJ)');
  if (E.medida === 'indice') ops.push(`índice = cifra ÷ cifra de la propia serie en ${E.base} × 100`);
  if (E.medida === 'cuota') ops.push('cuota = cifra ÷ total mundial del mismo producto y año × 100, solo con al menos tres territorios en el total');
  if (E.vista === 'evolucion' && DIBUJADO?.paneles?.some((p) => p.apilar && !p.pct)) ops.push('lo apilado se suma a la vista (la altura de la pila); lo que no tiene cifra un año falta, no se rellena');
  if (E.vista === 'evolucion' && DIBUJADO?.paneles?.some((p) => p.pct)) ops.push('apilada al 100 %: cada capa ÷ suma de las capas con cifra (cero o positiva) ese año × 100; los negativos no entran');
  if (E.vista !== 'evolucion' && esSuma()) ops.push(`suma de lo marcado: ${pidsMapa().map(nomP).join(' + ')} (misma unidad y base física)`);
  return ops;
}
function descargarCSV() {
  if (!CSV.length) return;
  const cols = [...new Set(CSV.flatMap((r) => Object.keys(r)))];
  const ps = E.vista === 'evolucion' ? prodsFlujo() : pidsMapa();
  const ops = operaciones();
  const cab = [
    `# VETA · ${document.getElementById('vs-titulo').textContent} · ${document.getElementById('vs-sub').textContent}`,
    `# Fuente: ${fuentes(ps)}.`,
    ...ps.map((pid) => {
      const o = origenDato(I, pid, E.flujo, '', E.medida === 'pc');
      return `# ${pid} · ${o.proyecto} · ${o.entrada} · ${o.version} · SHA-256 ${o.sha256}`;
    }),
    ...(ps.some(pid => I.prod.get(pid)?.base === 'minerales') && (E.medida === 'cuota' || CSV.some(r => r.territorio_id === 'MUNDO' || r.cuota_mundo_pct != null)) ? [`# Totales de la base de minerales · min_mundo · SHA-256 ${I.entradas.min_mundo.sha256}`] : []),
    '# Cifras de trabajo, provisionales y sin sello: no publicar ni redistribuir.',
    '# estado: observado en fuente, estimado por la base, cero por regla… (lo que dice la base de cada cifra). Un año sin fila es un año sin cifra, no un cero: el visor no rellena ni estima.',
    ...(ops.length ? [`# Operaciones del visor: ${ops.join('; ')}.`] : []),
    ...(NOTAS.length ? [`# Notas: ${NOTAS.join(' ')}`] : []),
    `# ${location.href}`,
  ];
  const celda = (x) => (typeof x === 'number' ? +x.toPrecision(6) : x == null ? '' : `"${String(x).replace(/"/g, '""')}"`);
  const txt = [...cab, cols.join(','), ...CSV.map((r) => cols.map((c) => celda(r[c])).join(','))].join('\n');
  bajar(new Blob(['﻿' + txt], { type: 'text/csv;charset=utf-8' }), `veta_${nombreArchivo()}.csv`);
}
function nombreArchivo() {
  const p = E.prod.length === 1 ? E.prod[0] : `${E.prod.length}_productos`;
  return `${p}_${E.flujo}_${E.vista}`.replace(/[^a-z0-9_]+/gi, '_').toLowerCase();
}
function bajar(blob, nombre) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nombre;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}

// ───────── imagen (SVG o PNG): título, la gráfica tal como se ve, leyenda y fuente ─────────
const NS = 'http://www.w3.org/2000/svg';
const PROPS = ['display', 'visibility', 'fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-opacity', 'stroke-linejoin', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'paint-order'];
function clonarConEstilo(svg) {
  const c = svg.cloneNode(true);
  const a = [svg, ...svg.querySelectorAll('*')], b = [c, ...c.querySelectorAll('*')];
  a.forEach((el, i) => {
    const cs = getComputedStyle(el);
    b[i].setAttribute('style', PROPS.map((p) => `${p}:${cs.getPropertyValue(p)}`).join(';'));
  });
  return c;
}
function nodoTexto(txt, x, y, o = {}) {
  const t = document.createElementNS(NS, 'text');
  t.setAttribute('x', x); t.setAttribute('y', y);
  t.setAttribute('style', `font-family:${o.fam || "'IBM Plex Sans', 'Segoe UI', sans-serif"};font-size:${o.px || 13}px;font-weight:${o.peso || 400};fill:${o.color || '#14181d'}${o.ancla ? `;text-anchor:${o.ancla}` : ''}`);
  t.textContent = txt;
  return t;
}
function partirLineas(txt, w, px, fam = 'sans') {
  const pal = String(txt).split(/\s+/), out = [];
  let cur = '';
  pal.forEach((p) => { const prueba = cur ? `${cur} ${p}` : p; if (anchoTexto(prueba, px, fam) > w && cur) { out.push(cur); cur = p; } else cur = prueba; });
  if (cur) out.push(cur);
  return out;
}
async function descargarImagen(tipo) {
  if (E.vista === 'tabla') return;
  const caja = G.getBoundingClientRect();
  const M = 24, W = Math.round(caja.width) + 2 * M;
  const ante = document.getElementById('vs-ante').textContent.toUpperCase();
  const tit = document.getElementById('vs-titulo').textContent, sub = document.getElementById('vs-sub').textContent;
  const titL = partirLineas(tit, W - 2 * M, 24);
  const cabH = 18 + titL.length * 30 + 22;
  const fu = fuentes(E.vista === 'evolucion' ? prodsFlujo() : pidsMapa());
  const fuente = `Fuente: ${fu.charAt(0).toUpperCase() + fu.slice(1)}. Gráfica de VETA, atlas histórico de la extracción. Cifras de trabajo, provisionales y sin sello.`;
  const opsT = operaciones();
  // las notas de la gráfica, plegadas en la página, van al pie de la imagen
  const notasT = E.vista === 'evolucion' && G.querySelector('.vs-notas-bt') ? NOTAS : [];
  const pieL = [...(notasT.length ? partirLineas(`Notas: ${notasT.join(' ')}`, W - 2 * M, 11) : []), ...partirLineas(fuente, W - 2 * M, 11), ...(opsT.length ? partirLineas(`Cálculos del visor: ${opsT.join('; ')}.`, W - 2 * M, 11) : [])];
  const H = M + cabH + Math.round(caja.height) + 14 + pieL.length * 15 + M;
  const root = document.createElementNS(NS, 'svg');
  root.setAttribute('xmlns', NS);
  root.setAttribute('width', W); root.setAttribute('height', H); root.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const fondo = document.createElementNS(NS, 'rect');
  fondo.setAttribute('width', W); fondo.setAttribute('height', H); fondo.setAttribute('fill', '#ffffff');
  root.append(fondo);
  root.append(nodoTexto(ante, M, M + 10, { fam: "'IBM Plex Mono', Consolas, monospace", px: 11, color: '#5f6873', peso: 500 }));
  titL.forEach((l, i) => root.append(nodoTexto(l, M, M + 18 + 22 + i * 30, { fam: "Fraunces, Georgia, serif", px: 24, peso: 700 })));
  root.append(nodoTexto(sub, M, M + 18 + titL.length * 30 + 14, { fam: "'IBM Plex Mono', Consolas, monospace", px: 12, color: '#5f6873', peso: 500 }));
  const cuerpoG = document.createElementNS(NS, 'g');
  const oy = M + cabH;
  cuerpoG.setAttribute('transform', `translate(${M},${oy})`);
  root.append(cuerpoG);
  const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - caja.left, y: r.top - caja.top, w: r.width, h: r.height }; };
  // leyenda HTML → cuadros y textos en su sitio
  G.querySelectorAll('.vs-li:not(.off)').forEach((el) => {
    const r = rel(el), c = el.dataset.c, px = FS.ley, txt = el.textContent.replace(/×$/, '');
    if (el.dataset.t === 'linea') {
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', r.x); l.setAttribute('x2', r.x + px * 1.8); l.setAttribute('y1', r.y + r.h / 2); l.setAttribute('y2', r.y + r.h / 2);
      l.setAttribute('stroke', c); l.setAttribute('stroke-width', 2.4); if (el.dataset.dash) l.setAttribute('stroke-dasharray', el.dataset.dash);
      cuerpoG.append(l);
      cuerpoG.append(nodoTexto(txt, r.x + px * 2.3, r.y + r.h / 2 + px * 0.35, { px }));
    } else {
      const q = document.createElementNS(NS, 'rect');
      q.setAttribute('x', r.x); q.setAttribute('y', r.y + r.h / 2 - px * 0.42); q.setAttribute('width', px * 0.85); q.setAttribute('height', px * 0.85); q.setAttribute('fill', c);
      cuerpoG.append(q);
      cuerpoG.append(nodoTexto(txt, r.x + px * 0.85 + 5, r.y + r.h / 2 + px * 0.35, { px }));
    }
  });
  G.querySelectorAll('.vs-nota, .vs-ley-u, .vs-faceta h4, .vs-hist h5, .vs-hist li, .vs-hist p, .vs-vacio b, .vs-vacio span').forEach((el) => {
    const r = rel(el), cs = getComputedStyle(el), px = parseFloat(cs.fontSize) || 12;
    if (el.matches('.vs-faceta h4')) {
      const sp = el.querySelector('span'), sm = el.querySelector('small'), q = el.querySelector('.vs-sq');
      let x0 = r.x;
      if (q) { const rq = rel(q), k = document.createElementNS(NS, 'rect'); k.setAttribute('x', rq.x); k.setAttribute('y', rq.y); k.setAttribute('width', rq.w); k.setAttribute('height', rq.h); k.setAttribute('fill', q.style.backgroundColor); cuerpoG.append(k); x0 = rq.x + rq.w + 5; }
      cuerpoG.append(nodoTexto(sp?.textContent || '', x0, r.y + px * 1.1, { px, peso: 700 }));
      if (sm) cuerpoG.append(nodoTexto(sm.textContent, r.x + r.w, r.y + px * 1.1, { px: px * 0.8, ancla: 'end', color: '#5f6873', fam: "'IBM Plex Mono', Consolas, monospace" }));
      return;
    }
    if (el.matches('.vs-hist li')) {
      cuerpoG.append(nodoTexto(el.querySelector('b').textContent, r.x, r.y + px, { px }));
      cuerpoG.append(nodoTexto(el.querySelector('span').textContent, r.x + r.w, r.y + px, { px, ancla: 'end', fam: "'IBM Plex Mono', Consolas, monospace" }));
      return;
    }
    const lineas = partirLineas(el.textContent, r.w + 2, px);
    lineas.forEach((l, i) => cuerpoG.append(nodoTexto(l, r.x, r.y + px * (1 + i * 1.3), { px, peso: cs.fontWeight, color: cs.color })));
  });
  G.querySelectorAll('svg.vs-svg').forEach((s) => {
    const r = rel(s), c = clonarConEstilo(s);
    c.setAttribute('x', r.x); c.setAttribute('y', r.y); c.setAttribute('width', r.w); c.setAttribute('height', r.h);
    cuerpoG.append(c);
  });
  pieL.forEach((l, i) => root.append(nodoTexto(l, M, oy + Math.round(caja.height) + 14 + 11 + i * 15, { px: 11, color: '#5f6873' })));
  const xml = new XMLSerializer().serializeToString(root);
  if (tipo === 'svg') { bajar(new Blob([xml], { type: 'image/svg+xml' }), `veta_${nombreArchivo()}.svg`); return; }
  const img = new Image();
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
  await new Promise((ok, ko) => { img.onload = ok; img.onerror = ko; img.src = url; });
  const k = 2, cv = document.createElement('canvas');
  cv.width = W * k; cv.height = H * k;
  const cx = cv.getContext('2d');
  cx.scale(k, k);
  cx.drawImage(img, 0, 0);
  URL.revokeObjectURL(url);
  cv.toBlob((b) => b && bajar(b, `veta_${nombreArchivo()}.png`), 'image/png');
}

// ───────── tamaño: la gráfica ocupa justo el alto disponible ─────────
let espera = null, ultimo = [0, 0];
new ResizeObserver(() => {
  const r = [G.clientWidth, G.clientHeight];
  if (Math.abs(r[0] - ultimo[0]) < 2 && Math.abs(r[1] - ultimo[1]) < 2) return;
  ultimo = r;
  clearTimeout(espera);
  espera = setTimeout(() => { if (window.__veta.listo) dibujar(); }, 120);
}).observe(G);

pintarTemas();
// medidas de texto con la letra de verdad (las de Google Fonts se piden al usarlas)
await Promise.race([Promise.all(["500 12px 'IBM Plex Mono'", "600 13px 'IBM Plex Sans'", "400 13px 'IBM Plex Sans'", "700 20px Fraunces"]
  .map((f) => document.fonts.load(f).catch(() => null))), new Promise((ok) => setTimeout(ok, 2500))]);
await todo();

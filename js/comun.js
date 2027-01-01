
export const FAMILIA_COLOR = {
  biomasa: 'var(--biomasa)', metales: 'var(--metales)', minerales: 'var(--minerales)', fosiles: 'var(--fosiles)',
};
export const HEX = {
  claro: { biomasa: '#1f9a72', metales: '#cf3f47', minerales: '#c08f1f', fosiles: '#3a62c8' },
  oscuro: { biomasa: '#2bb187', metales: '#e8484f', minerales: '#bf962c', fosiles: '#5b86f0' },
};
export const FLUJO_NOMBRE = {
  produccion: 'Extracción / producción', importaciones: 'Importaciones', exportaciones: 'Exportaciones',
  consumo: 'Consumo aparente',
};
export const FLUJO_CORTO = { produccion: 'Producción', importaciones: 'Importación', exportaciones: 'Exportación', consumo: 'Consumo ap.' };
export const ESTADO = {
  o: { t: 'observado en fuente', c: 'var(--obs)' }, r: { t: 'observado y reescalado', c: '#3b4652' },
  d: { t: 'derivado de cifras de la base', c: '#6b7682' }, e: { t: 'estimado por la base', c: 'var(--est)' },
  z: { t: 'cero por regla', c: '#d9d4c9' }, c: { t: 'cero publicado', c: '#bfb9ad' }, '.': { t: 'sin dato', c: 'transparent' },
};

const cache = new Map();
export function cargar(ruta) {
  if (!cache.has(ruta)) {
    cache.set(ruta, fetch(ruta).then((r) => { if (!r.ok) throw new Error(`${r.status} ${ruta}`); return r.json(); })
      .catch((e) => { cache.delete(ruta); throw e; }));
  }
  return cache.get(ruta);
}
export const slug = (id) => id.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
export const indice = () => cargar('data/indice.json');
export const producto = (pid) => cargar(`data/productos/${slug(pid)}.json`);
export const resumenPais = (id) => cargar(`data/paises/${id}/resumen.json`);
export const lotePais = (id, lote) => cargar(`data/paises/${id}/${lote}.json`).catch(() => null);

let _idx;
export async function idx() {
  if (!_idx) {
    const d = await indice();
    _idx = {
      ...d,
      prod: new Map(d.productos.map((p) => [p.id, p])),
      terr: new Map(d.territorios.map((t) => [t.id, t])),
      fam: new Map(d.familias.map((f) => [f.id, f])),
    };
  }
  return _idx;
}

export function valor(s, a) {
  if (!s) return null;
  const i = a - s.a0;
  return i >= 0 && i < s.v.length ? s.v[i] : null;
}
export function estado(s, a) {
  if (!s || !s.e) return '.';
  const i = a - s.a0;
  return i >= 0 && i < s.e.length ? s.e[i] : '.';
}
export const AVISO = {
  n: 'consumo aparente negativo: la exportación supera a la producción más la importación',
  x: 'consumo aparente negativo, marcado por la base: la exportación supera a la producción más la importación (reexportaciones o existencias)',
  f: 'consumo aparente negativo, declarado por la base: producción más importación menos exportación, búnkeres y existencias da menos de cero; marcado «a revisión»',
  r: 'marcada «a revisión» por la base: pendiente de revisar a mano, sin cambiar la cifra',
  q: 'año provisional y cifra marcada «a revisión» por la base',
  p: 'año provisional según la base',
  0: 'cifra que es cero: resto de redondeo del cálculo (lo dice la base; en su versión siguiente pasa a cero exacto)',
};
export const motivo = (s, a) => (s?.nt && valor(s, a) == null && s.nt[a]) || null;
export const sinDescarga = (s, a) => (Array.isArray(s?.sd) ? s.sd.find(([x, y]) => a >= x && a <= y)?.[2] : s?.sd?.[a]) || null;
export const sinDescargaTxt = (fuente) => `sin cifra en la descarga · ${fuente}: ${fuente.startsWith('Recopilación') ? 'sin descarga hasta saber de qué libros salen sus cifras' : 'esta fuente no permite la descarga sin su permiso'}`;
export const avisoDescarga = 'La descarga lleva nuestras series. Las cifras de algunas fuentes salen vacías, con el motivo. Cite esta web y la fuente de cada cifra.';
const CONDICIONES = 'https://jinfama.github.io/r8-cerro-alto/acerca.html#licencias';
export const enRevision = (ids) => ids.some((p) => /^(fos:|fam:fosiles$|irp:(total|fos))/.test(p || ''));
export function usoCSV(bases) {
  const b = new Set(bases), l = [];
  if (['fosiles', 'minerales', 'agricultura'].some((k) => b.has(k))) {
    l.push('# Cifras de trabajo: pueden cambiar.', `# ${avisoDescarga}`,
      `# Elaboración propia: CC BY 4.0. Esa licencia no cubre los datos de otros, que conservan sus condiciones: ${CONDICIONES}. Qué fuentes usa cada serie: Metodología, en la ficha de cada país.`);
  }
  if (b.has('fosiles')) l.push('# Uso sin ánimo de lucro para los datos de energía de la ONU.');
  if (b.has('irp')) l.push('# Las cuentas de materiales del IRP de la ONU tienen licencia CC BY 4.0: se pueden usar y redistribuir citándolas.');
  return l;
}
export const listaY = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${/^(?:<[^>]*>|[«"\s])*(?:h?[ií](?![eao]))/i.test(xs.at(-1)) ? 'e' : 'y'} ${xs.at(-1)}`);
export const sinCifraTxt = (m) => (m ? `sin cifra · ${m.replace(/^Sin cifra: /, '')}` : 'sin cifra este año');
export const huecos = (s) => Object.keys(s?.nt || {}).map(Number).filter((a) => valor(s, a) == null);
export function aviso(s, a) {
  if (!s) return null;
  const i = a - s.a0, t = [];
  if (s.a && i >= 0 && i < s.a.length && AVISO[s.a[i]]) t.push(AVISO[s.a[i]]);
  if (s.nt && s.nt[a]) t.push(s.nt[a]);
  return t.length ? t.join(' · ') : null;
}
export const estadoYAviso = (s, a) => [ESTADO[estado(s, a)]?.t, aviso(s, a)].filter(Boolean).join(' · ');
export function origenDato(I, pid, flujo, territorio = '', pc = false) {
  const p = I.prod.get(pid);
  const agro = p?.base === 'agricultura';
  const claves = pid.startsWith('irp:') ? ['irp_gmfd'] : p?.base === 'fosiles' ? ['fos_long']
    : p?.base === 'minerales' ? [territorio === 'MUNDO' && !p.agregado_visor ? 'min_mundo' : 'min_long']
    : agro ? (flujo === 'consumo' ? ['agr_cultivos','agr_comercio'] : [flujo === 'produccion' ? 'agr_cultivos' : 'agr_comercio']) : [];
  if (pc) claves.push('poblacion');
  const origen = claves.map((k) => I.entradas[k]);
  return { proyecto: [...new Set(origen.map((e) => e.unidad))].join('|'), entrada: claves.join('|'),
    version: origen.map((e) => e.version).join('|'), sha256: origen.map((e) => e.sha256).join('|') };
}
export function estadoDato(p, e) {
  if (p?.agregado_visor && e === 'o') return 'suma del visor sin mayoría estimada';
  if (p?.agregado_visor && e === 'e') return 'suma del visor con al menos la mitad estimada';
  return ESTADO[e]?.t || e;
}
export function ultimoAnio(s) {
  if (!s) return null;
  for (let i = s.v.length - 1; i >= 0; i--) if (s.v[i] != null) return s.a0 + i;
  return null;
}

const nf = (d) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: d, minimumFractionDigits: 0 });
export function num(x, d = 0) { return x == null || Number.isNaN(x) ? '—' : nf(d).format(x); }
export function pct(x, d = 1) { return x == null || !isFinite(x) ? '—' : nf(d).format(x * 100) + ' %'; }

export function cantidad(x, unidad = 't', corto = false) {
  if (x == null || Number.isNaN(x)) return '—';
  if (unidad === '%') return pct(x, Math.abs(x) < 0.1 ? 1 : 0);
  const a = Math.abs(x);
  const dec = (v) => (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2);
  if (unidad === 't') {
    if (a >= 1e9) return `${num(x / 1e9, dec(x / 1e9))} ${corto ? 'Gt' : 'Gt'}`;
    if (a >= 1e6) return `${num(x / 1e6, dec(x / 1e6))} Mt`;
    if (a >= 1e3) return `${num(x / 1e3, dec(x / 1e3))} kt`;
    return `${num(x, a < 10 ? 2 : 0)} t`;
  }
  if (unidad === 'PJ') {
    if (a >= 1e3) return `${num(x / 1e3, dec(x / 1e3))} EJ`;
    return `${num(x, dec(x))} PJ`;
  }
  if (unidad === 'quilates') {
    if (a >= 1e6) return `${num(x / 1e6, dec(x / 1e6))} M quilates`;
    return `${num(x, 0)} quilates`;
  }
  return `${num(x, dec(x))} ${unidad}`;
}
export function escalaUnidad(max, unidad) {
  if (unidad === '%') return { k: 0.01, u: '%' };
  if (unidad === 't') {
    if (max >= 1e9) return { k: 1e9, u: 'Gt' };
    if (max >= 1e6) return { k: 1e6, u: 'Mt' };
    if (max >= 1e3) return { k: 1e3, u: 'kt' };
    return { k: 1, u: 't' };
  }
  if (unidad === 'PJ') return max >= 1e3 ? { k: 1e3, u: 'EJ' } : { k: 1, u: 'PJ' };
  if (unidad === 'quilates') return max >= 1e6 ? { k: 1e6, u: 'M quilates' } : { k: 1, u: 'quilates' };
  return { k: 1, u: unidad };
}

export function nombreProducto(p, largo = false) {
  if (!p) return '';
  if (!largo || !p.detalle) return p.nombre;
  return `${p.nombre} · ${p.detalle}`;
}
export function etiquetaBase(b) {
  return { agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[b] || b;
}

const PAGINAS = [
  ['index.html', 'Portada'], ['series.html', 'Series'], ['pais.html', 'Países'], ['producto.html', 'Productos'],
  ['analisis.html', 'Análisis'], ['metodo.html', 'Metodología'], ['acerca.html', 'Acerca de'],
];
export function cabecera(activa, { flotante = false } = {}) {
  const h = document.createElement('header');
  h.className = 'cab' + (flotante ? ' flotante' : '');
  h.innerHTML = `<a class="marca" href="index.html"><b>VETA</b><span>atlas histórico de la extracción</span></a>
    <nav aria-label="Atlas">${PAGINAS.map(([u, t]) => `<a href="${u}" class="${u === activa ? 'activa' : ''}" ${u === activa ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <span class="provisional" title="Cifras de trabajo de bases sin publicar: pueden cambiar.">${activa==='index.html'?'Beta':'Provisional'}</span>`;
  document.body.prepend(h);
  const a = h.querySelector('.activa');
  if (a) h.querySelector('nav').scrollLeft = Math.max(0, a.offsetLeft - h.clientWidth / 2);
}
export function pie(el) {
  (el || document.body).insertAdjacentHTML('beforeend', `<footer class="pie envoltura">
    VETA reúne tres bases históricas de Juan Infante-Amate y su equipo (minerales, combustibles fósiles y agricultura).
    Cada serie viene de su base, con su fuente o su método de estimación. La energía viene de la copia pública de la suya: donde una cifra
    no se puede publicar, va la de otra fuente o un hueco. Cifras de trabajo,
    provisionales y sin sello. <a href="metodo.html">Cómo se hizo</a>.</footer>`);
}

let tipEl;
export function tip(html, ev) {
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tip'; document.body.appendChild(tipEl); }
  if (!html) { tipEl.style.display = 'none'; return; }
  tipEl.innerHTML = html;
  tipEl.style.display = 'block';
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  let x = ev.clientX + 16, y = ev.clientY + 14;
  if (x + w > innerWidth - 8) x = ev.clientX - w - 16;
  if (y + h > innerHeight - 8) y = ev.clientY - h - 14;
  tipEl.style.left = Math.max(8, x) + 'px';
  tipEl.style.top = Math.max(8, y) + 'px';
}

export const NUM_ISO3 = {
  4: 'AFG', 8: 'ALB', 12: 'DZA', 20: 'AND', 24: 'AGO', 28: 'ATG', 32: 'ARG', 51: 'ARM', 36: 'AUS', 40: 'AUT', 31: 'AZE', 44: 'BHS', 48: 'BHR', 50: 'BGD', 52: 'BRB', 112: 'BLR', 56: 'BEL', 84: 'BLZ', 204: 'BEN', 64: 'BTN', 68: 'BOL', 70: 'BIH', 72: 'BWA', 76: 'BRA', 96: 'BRN', 100: 'BGR', 854: 'BFA', 108: 'BDI', 132: 'CPV', 116: 'KHM', 120: 'CMR', 124: 'CAN', 140: 'CAF', 148: 'TCD', 152: 'CHL', 156: 'CHN', 170: 'COL', 174: 'COM', 178: 'COG', 180: 'COD', 188: 'CRI', 384: 'CIV', 191: 'HRV', 192: 'CUB', 196: 'CYP', 203: 'CZE', 208: 'DNK', 262: 'DJI', 212: 'DMA', 214: 'DOM', 218: 'ECU', 818: 'EGY', 222: 'SLV', 226: 'GNQ', 232: 'ERI', 233: 'EST', 748: 'SWZ', 231: 'ETH', 242: 'FJI', 246: 'FIN', 250: 'FRA', 266: 'GAB', 270: 'GMB', 268: 'GEO', 276: 'DEU', 288: 'GHA', 300: 'GRC', 308: 'GRD', 320: 'GTM', 324: 'GIN', 624: 'GNB', 328: 'GUY', 332: 'HTI', 340: 'HND', 348: 'HUN', 352: 'ISL', 356: 'IND', 360: 'IDN', 364: 'IRN', 368: 'IRQ', 372: 'IRL', 376: 'ISR', 380: 'ITA', 388: 'JAM', 392: 'JPN', 400: 'JOR', 398: 'KAZ', 404: 'KEN', 296: 'KIR', 408: 'PRK', 410: 'KOR', 414: 'KWT', 417: 'KGZ', 418: 'LAO', 428: 'LVA', 422: 'LBN', 426: 'LSO', 430: 'LBR', 434: 'LBY', 438: 'LIE', 440: 'LTU', 442: 'LUX', 450: 'MDG', 454: 'MWI', 458: 'MYS', 462: 'MDV', 466: 'MLI', 470: 'MLT', 584: 'MHL', 478: 'MRT', 480: 'MUS', 484: 'MEX', 583: 'FSM', 498: 'MDA', 492: 'MCO', 496: 'MNG', 499: 'MNE', 504: 'MAR', 508: 'MOZ', 104: 'MMR', 516: 'NAM', 520: 'NRU', 524: 'NPL', 528: 'NLD', 554: 'NZL', 558: 'NIC', 562: 'NER', 566: 'NGA', 807: 'MKD', 578: 'NOR', 512: 'OMN', 586: 'PAK', 585: 'PLW', 591: 'PAN', 598: 'PNG', 600: 'PRY', 604: 'PER', 608: 'PHL', 616: 'POL', 620: 'PRT', 634: 'QAT', 642: 'ROU', 643: 'RUS', 646: 'RWA', 659: 'KNA', 662: 'LCA', 670: 'VCT', 882: 'WSM', 674: 'SMR', 678: 'STP', 682: 'SAU', 686: 'SEN', 688: 'SRB', 690: 'SYC', 694: 'SLE', 702: 'SGP', 703: 'SVK', 705: 'SVN', 90: 'SLB', 706: 'SOM', 710: 'ZAF', 724: 'ESP', 144: 'LKA', 729: 'SDN', 740: 'SUR', 752: 'SWE', 756: 'CHE', 760: 'SYR', 762: 'TJK', 834: 'TZA', 764: 'THA', 626: 'TLS', 768: 'TGO', 776: 'TON', 780: 'TTO', 788: 'TUN', 792: 'TUR', 795: 'TKM', 798: 'TUV', 800: 'UGA', 804: 'UKR', 784: 'ARE', 826: 'GBR', 840: 'USA', 858: 'URY', 860: 'UZB', 548: 'VUT', 862: 'VEN', 704: 'VNM', 887: 'YEM', 894: 'ZMB', 716: 'ZWE', 275: 'PSE', 736: 'SDN', 728: 'SSD', 158: 'TWN', 304: 'GRL', 732: 'ESH', 630: 'PRI', 540: 'NCL', 238: 'FLK', 260: 'ATF', 10: 'ATA',
};
let _geo;
export function geoMundo() {
  if (!_geo) {
    _geo = fetch('vendor/countries-110m.json').then((r) => r.json()).then((topo) => {
      const fc = topojson.feature(topo, topo.objects.countries);
      fc.features.forEach((f) => { f.iso3 = NUM_ISO3[+f.id] || (f.properties?.name === 'Kosovo' ? 'XKX' : null); });
      const borde = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
      const porIso = new Map(fc.features.filter((f) => f.iso3).map((f) => [f.iso3, f]));
      return { topo, fc, borde, porIso };
    });
  }
  return _geo;
}
export function centroidePrincipal(f) {
  const g = f?.geometry;
  if (!g) return null;
  if (g.type === 'Polygon') return d3.geoCentroid(f);
  let mejor = null, area = -1;
  for (const c of g.coordinates) {
    const p = { type: 'Feature', geometry: { type: 'Polygon', coordinates: c } };
    const a = d3.geoArea(p);
    if (a > area) { area = a; mejor = p; }
  }
  return d3.geoCentroid(mejor);
}
export const PUNTOS_EXTRA = {
  SGP: [103.8, 1.35], HKG: [114.17, 22.32], MAC: [113.55, 22.17], BHR: [50.55, 26.07], MLT: [14.4, 35.9],
  MUS: [57.55, -20.25], BRB: [-59.55, 13.17], TTO: [-61.25, 10.6], CPV: [-23.6, 15.1], COM: [43.33, -11.7],
  SYC: [55.45, -4.65], MDV: [73.5, 4.2], STP: [6.6, 0.25], ATG: [-61.8, 17.07], DMA: [-61.35, 15.42],
  GRD: [-61.68, 12.12], KNA: [-62.75, 17.33], LCA: [-60.97, 13.9], VCT: [-61.2, 13.25], TON: [-175.2, -21.2],
  WSM: [-172.1, -13.75], KIR: [173.0, 1.4], FSM: [158.2, 6.9], MHL: [171.2, 7.1], PLW: [134.5, 7.5],
  NRU: [166.93, -0.53], TUV: [179.2, -8.5], AND: [1.52, 42.5], LIE: [9.55, 47.15], MCO: [7.42, 43.74],
  SMR: [12.45, 43.94], LUX: [6.13, 49.8], GLP: [-61.55, 16.25], MTQ: [-61.02, 14.64], REU: [55.53, -21.12],
  GUF: [-53.1, 3.9], CUW: [-68.95, 12.17], ABW: [-69.97, 12.52], BES: [-68.27, 12.18], SXM: [-63.05, 18.04],
  PYF: [-149.4, -17.65], GUM: [144.78, 13.44], NCL: [165.6, -21.3], FRO: [-6.9, 62.0], BMU: [-64.75, 32.3],
  CYM: [-81.25, 19.31], VGB: [-64.6, 18.43], VIR: [-64.8, 17.73], AIA: [-63.05, 18.22], MSR: [-62.19, 16.74],
  TCA: [-71.8, 21.8], SHN: [-5.7, -15.95], GIB: [-5.35, 36.14], IMN: [-4.53, 54.23], JEY: [-2.13, 49.21],
  GGY: [-2.58, 49.46], ASM: [-170.7, -14.3], COK: [-159.78, -21.23], NIU: [-169.87, -19.05], WLF: [-176.2, -13.3],
  SPM: [-56.3, 46.9], MYT: [45.15, -12.82], XKX: [20.9, 42.6], PSE: [35.2, 31.9], BRN: [114.7, 4.5],
  SLB: [160.0, -9.6], VUT: [167.7, -16.0], FJI: [178.0, -17.8], TLS: [125.7, -8.8], CUB: [-79.5, 21.8],
};
export async function posicionDe(iso) {
  const g = await geoMundo();
  const f = g.porIso.get(iso);
  if (f) return centroidePrincipal(f);
  return PUNTOS_EXTRA[iso] || null;
}

export const param = (k, d = null) => new URLSearchParams(location.search).get(k) ?? d;
export function ponerParam(k, v) {
  const u = new URL(location.href);
  if (v == null) u.searchParams.delete(k); else u.searchParams.set(k, v);
  history.replaceState(null, '', u);
}
export const $ = (s, el = document) => el.querySelector(s);
export const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function franjaEstados(svg, s, x, y, alto, a0, a1) {
  const g = svg.append('g').attr('class', 'franja');
  if (!s?.e) return g;
  for (let a = Math.max(a0, s.a0); a <= Math.min(a1, s.a0 + s.e.length - 1); a++) {
    const e = s.e[a - s.a0];
    if (e === '.') continue;
    g.append('rect').attr('x', x(a) - 0.5).attr('y', y).attr('width', Math.max(1, x(a + 1) - x(a) + 0.5)).attr('height', alto)
      .attr('fill', ESTADO[e]?.c || '#ccc');
  }
  return g;
}

export function ranking(flujos, a, { excluir = [] } = {}) {
  const filas = [];
  for (const [tid, s] of Object.entries(flujos || {})) {
    if (excluir.includes(tid)) continue;
    const v = valor(s, a);
    if (v != null && v > 0) filas.push({ id: tid, v, e: estado(s, a) });
  }
  filas.sort((p, q) => q.v - p.v);
  return filas;
}

window.__veta = window.__veta || { listo: false };

export function ultimoBueno(prodFicha, flujo = 'produccion') {
  return prodFicha?.a1_bueno?.[flujo] ?? prodFicha?.a1 ?? null;
}
export const REGIONES = ['East Asia & Pacific', 'Europe & Central Asia', 'Latin America & Caribbean', 'Middle East & North Africa',
  'North America', 'South Asia', 'Sub-Saharan Africa', 'Western Europe'];
export const REGION_ES = {
  'East Asia & Pacific': 'Asia oriental y Pacífico', 'Europe & Central Asia': 'Europa y Asia central',
  'Latin America & Caribbean': 'América Latina y Caribe', 'Middle East & North Africa': 'Oriente Medio y Norte de África',
  'North America': 'América del Norte', 'South Asia': 'Asia meridional', 'Sub-Saharan Africa': 'África subsahariana',
  'Western Europe': 'Europa occidental',
};
export const pib = () => cargar('data/pib.json');
export const mfaIrp = () => cargar('data/mfa_irp.json');

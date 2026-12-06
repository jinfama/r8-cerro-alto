// VETA · Análisis «Fronteras de la mercancía» (módulo de analisis.html?a=fronteras).
//
// De dónde salió cada recurso: cuota de los primeros productores año a año, mapa de quién extraía cada año, el centro de
// gravedad de la extracción y cómo se movió, y diez recorridos en pequeño. Viene de la primera versión de la página de
// extractivismo (js/extractivismo.js), rehecha a pantalla completa.
//
// El visor no estima nada: suma territorios, divide (cuotas) y promedia posiciones pesadas por la extracción del año
// (centro de gravedad sobre la esfera). Cada producto en su propia unidad; nunca se suman productos.
import {
  producto, valor, estado, cantidad, num, pct, tip, esc, geoMundo, centroidePrincipal, PUNTOS_EXTRA, ESTADO, HEX, ultimoBueno,
} from '../comun.js';

export const meta = {
  id: 'fronteras', titulo: 'Fronteras de la mercancía',
  resumen: 'de dónde salió cada recurso y cómo se movió el centro de la extracción', grupo: 'Extractivismo',
};

// colores validados con el comprobador de la skill dataviz sobre blanco (6 territorios, orden fijo por cuota media)
const PAL = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17'];
const C_OTRO = '#a29b8f', C_RESTO = '#c9c3b7', C_SIN = '#e9e5dc', C_ACENTO = '#ee7a40', C_TINTA = '#14181d', C_GRIS = '#5f6873';
const FAM = HEX.claro;
const TIERRA = '#e9e4d9', BORDE = '#fbfaf7';
const ICONICOS = [
  ['min:copper__mine_content', 'Cobre'], ['min:iron__ore', 'Hierro'], ['min:tin__mine_content', 'Estaño'],
  ['min:gold__mine_content', 'Oro'], ['min:sodium_nitrate__crude', 'Nitrato'], ['fos:coal', 'Carbón'], ['fos:oil', 'Petróleo'],
  ['fos:gas', 'Gas natural'], ['agr:836', 'Caucho'], ['agr:656', 'Café'], ['agr:156', 'Caña de azúcar'], ['agr:15', 'Trigo'],
  ['agr:661', 'Cacao'], ['agr:236', 'Soja'], ['agr:328', 'Algodón'],
];
const DIEZ = ['min:copper__mine_content', 'min:iron__ore', 'min:tin__mine_content', 'min:gold__mine_content', 'fos:coal',
  'fos:oil', 'agr:836', 'agr:656', 'agr:661', 'agr:156', 'agr:328', 'agr:15'];
const ABREV = {
  USA: 'EE. UU.', COD: 'R. D. del Congo', CAF: 'R. Centroafricana', DOM: 'R. Dominicana', ARE: 'Emiratos Árabes',
  PNG: 'Papúa N. Guinea', BIH: 'Bosnia', KOR: 'Corea del Sur', PRK: 'Corea del Norte', GBR: 'Reino Unido',
  IND_BRITISH: 'India británica', DEU_PRE1949: 'Alemania (–1948)', DEU_W: 'Alemania Occ.', DDR: 'Alemania Or.',
  RHODESIA_NYASALAND: 'Rodesia y Nyasalandia', FRENCH_WEST_AFRICA: 'África Occ. Francesa', SUN: 'URSS', RUS: 'Rusia',
  AUT_CISLEITHANIA: 'Austria (Cisleitania)', HUN_TRANSLEITHANIA: 'Hungría (Transleitania)', NFL: 'Terranova', MALAYA: 'Malaya',
  STRAITS_SETTLEMENTS: 'Estrechos (Malaca)', MALAY_STATES: 'Estados malayos', COD_RWA_1951: 'Congo belga', VEN: 'Venezuela', BOL: 'Bolivia',
};
const VISTAS = [['reparto', 'Quién extraía'], ['mapa', 'Mapa del año'], ['centro', 'El centro se mueve'], ['diez', 'Doce fronteras']];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const val = (s, a) => { const v = valor(s, a); return v == null || Number.isNaN(v) ? null : v; };
const pc0 = (x) => pct(x, 0);
const halo = (s) => s.attr('paint-order', 'stroke').attr('stroke', '#fff').attr('stroke-width', 3.2).attr('stroke-linejoin', 'round');
const linea = (c) => `<i style="display:inline-block;width:12px;height:3px;background:${c};vertical-align:middle;margin-right:6px"></i>`;
const fmtLat = (v) => `${num(Math.abs(v), 0)}° ${v >= 0 ? 'N' : 'S'}`;
const fmtLon = (v) => `${num(Math.abs(v), 0)}° ${v >= 0 ? 'E' : 'O'}`;
const km = (p, q) => d3.geoDistance([p.lon, p.lat], [q.lon, q.lat]) * 6371;
function rueda(x) { if (!(x > 0)) return 0; const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; }

function ponerCss() {
  if (document.querySelector('link[data-xv-css]')) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = 'css/analisis_extractivismo.css'; l.dataset.xvCss = '1';
  document.head.appendChild(l);
}

// Colocación de rótulos sin solapes: derecha, izquierda, arriba y abajo; si no cabe, no se pone.
function colocar(g, items, W, H, { fs = 12, peso = 500, ocupadas = [] } = {}) {
  const puestas = [...ocupadas];
  for (const it of items) {
    const t = g.append('text').attr('font-size', fs).attr('font-weight', peso).attr('fill', C_TINTA).text(it.texto).call(halo);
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

export async function montar(ctx) {
  ponerCss();
  const { I } = ctx;
  const G = await geoMundo();
  const A0 = I.ventana[0], A1 = I.ventana[1], NA = A1 - A0 + 1;
  const TIERRAS = { type: 'FeatureCollection', features: G.fc.features.filter((f) => f.iso3 !== 'ATA') };
  const nomT = (id) => I.terr.get(id)?.nombre || id;
  const corto = (id) => nomT(id).replace(/\s*\(.*\)\s*$/, '');
  const etq = (id) => { const s = ABREV[id] || corto(id); return s.length > 22 ? s.slice(0, 20) + '…' : s; };
  const detalleCorto = (p) => (p.detalle || '').replace(/\s*\((no )?procesado\)\s*$/, '');
  const nomP = (p, largo = false) => (p.base !== 'minerales' ? p.nombre : largo ? `${p.nombre} · ${detalleCorto(p)}` : `${p.nombre} (${detalleCorto(p)})`);
  const ESP = { 'min:aluminium__ore': 'Bauxita', 'min:chromium__ore': 'Cromita', 'min:titanium__ore': 'Minerales de titanio',
    'min:zirconium__ore': 'Circón', 'min:phosphate__crude': 'Roca fosfórica', 'min:magnesium__crude': 'Magnesita', 'min:boron__crude': 'Boratos' };
  const ETAPA_C = { mine_content: 'contenido', ore: 'mena', oxide_p2o5: 'P2O5', oxide_k2o: 'K2O', rough_carats: 'en bruto' };
  function corteP(pid) {
    const ic = ICONICOS.find(([id]) => id === pid)?.[1];
    if (ic) return ic;
    const p = I.prod.get(pid); if (!p) return pid;
    if (ESP[pid]) return ESP[pid];
    const et = p.base === 'minerales' ? ETAPA_C[pid.split('__')[1]] : null;
    return et ? `${p.nombre} (${et})` : p.nombre;
  }

  // posición: centro del territorio principal; entidades históricas, en su país ancla de hoy
  const POS = new Map();
  function posDe(id) {
    if (POS.has(id)) return POS.get(id);
    const t = I.terr.get(id);
    let p = null;
    for (const c of [id, t?.ancla].filter(Boolean)) {
      const f = G.porIso.get(c);
      if (f) { p = centroidePrincipal(f); break; }
      if (PUNTOS_EXTRA[c]) { p = PUNTOS_EXTRA[c]; break; }
    }
    POS.set(id, p);
    return p;
  }

  // ───────── estado ─────────
  const P = ctx.param;
  const RECURSOS = I.productos.filter((p) => p.extraccion && !p.agregado_visor && !p.agregado && p.flujos?.includes('produccion') && (p.n_paises || 0) >= 2);
  const E = {
    vista: VISTAS.some(([k]) => k === P('fv')) ? P('fv') : 'reparto',
    pid: RECURSOS.some((p) => p.id === P('fr')) ? P('fr') : 'min:copper__mine_content',
    anio: +P('fa') || null, modo: P('ft') === 'cuota' ? 'cuota' : 'volumen', est: P('fe') !== '0', play: null, d: null,
  };
  function guardar() {
    const S = ctx.ponerParam;
    S('fv', E.vista === 'reparto' ? null : E.vista); S('fr', E.pid === 'min:copper__mine_content' ? null : E.pid);
    S('fa', E.d && E.anio !== E.d.y1 ? E.anio : null); S('ft', E.modo === 'cuota' ? 'cuota' : null); S('fe', E.est ? null : 0);
  }

  // ───────── esqueleto ─────────
  ctx.grafica.innerHTML = `<div class="xv-marco">
    <div class="xv-cab"><div class="xv-kpis"></div></div>
    <div class="xv-plot"></div>
    <div class="xv-anios" hidden></div></div>`;
  const $g = (s) => ctx.grafica.querySelector(s);
  const elKpi = $g('.xv-kpis'), elCab = $g('.xv-cab'), elPlot = $g('.xv-plot'), elAnios = $g('.xv-anios');
  ctx.pie.innerHTML = `Cálculo del visor: cuota = extracción del territorio ÷ total mundial del mismo producto y año (el total de la base de minerales,
    la suma de países más lo sin asignar en fósiles, la suma de países en agricultura; solo con tres o más territorios con cifra).
    Centro de gravedad: media de las posiciones pesada por la extracción. Sin estimar nada.`;

  // ───────── datos de un recurso ─────────
  function digerirMundo(f) {
    const prod = f.flujos?.produccion || {}, W = f.mundo?.produccion;
    const S = new Float64Array(NA), N = new Int16Array(NA), Es = new Float64Array(NA), Wv = new Float64Array(NA), den = new Float64Array(NA);
    let vmax = 0;
    for (const s of Object.values(prod)) {
      for (let i = 0; i < s.v.length; i++) {
        const v = s.v[i], k = s.a0 + i - A0;
        if (!(v > 0) || k < 0 || k >= NA) continue;
        S[k] += v; N[k]++; if (s.e?.[i] === 'e') Es[k] += v; if (v > vmax) vmax = v;
      }
    }
    for (let k = 0; k < NA; k++) { Wv[k] = val(W, A0 + k) || 0; den[k] = N[k] >= 3 ? Math.max(Wv[k], S[k]) : 0; }
    return { S, N, E: Es, Wv, den, vmax, parcial: new Set(W?.parcial || []), nota: W?.nota || '' };
  }
  // Centro de gravedad: media de vectores unitarios pesada por la extracción
  function frontera(prod, y0, y1, parcial) {
    const out = [], R = Math.PI / 180;
    const ent = Object.entries(prod).map(([id, s]) => [s, posDe(id)]).filter(([, p]) => p);
    for (let a = y0; a <= y1; a++) {
      if (parcial?.has(a)) continue;
      let x = 0, y = 0, z = 0, w = 0, n = 0;
      for (const [s, p] of ent) {
        const v = val(s, a); if (!(v > 0)) continue;
        const lo = p[0] * R, la = p[1] * R;
        x += v * Math.cos(la) * Math.cos(lo); y += v * Math.cos(la) * Math.sin(lo); z += v * Math.sin(la); w += v; n++;
      }
      if (w > 0 && n >= 3) out.push({ a, lon: Math.atan2(y, x) / R, lat: Math.atan2(z, Math.hypot(x, y)) / R, n });
    }
    return out;
  }
  const filasAnioPre = (prod, ids, a) => ids.map((id) => ({ id, v: val(prod[id], a) || 0 })).filter((r) => r.v > 0).sort((x, y) => y.v - x.v);
  const CACHE = new Map();
  async function preparar(pid) {
    if (CACHE.has(pid)) return CACHE.get(pid);
    const f = await producto(pid), p = I.prod.get(pid), prod = f.flujos?.produccion || {}, M = digerirMundo(f);
    let y0 = null, yU = null;
    for (let k = 0; k < NA; k++) if (M.den[k] > 0) { if (y0 == null) y0 = A0 + k; yU = A0 + k; }
    // último año: el de cobertura suficiente de la base (a1_bueno), nunca después del último con total mundial
    const y1 = y0 == null ? null : Math.min(yU, ultimoBueno(f, 'produccion') ?? yU);
    const ids = Object.keys(prod);
    // seis colores: los territorios con la cuota media de una década más alta (los primeros de cada época, no solo los
    // del promedio de todo el periodo, que dejaría sin color a los que mandan hoy)
    let top = [];
    if (y0 != null) {
      const pico = ids.map((id) => {
        let mejor = 0;
        for (let d0 = Math.floor(y0 / 10) * 10; d0 <= y1; d0 += 10) {
          let s = 0, n = 0;
          for (let a = Math.max(d0, y0); a <= Math.min(d0 + 9, y1); a++) { if (M.den[a - A0] > 0) { s += Math.max(0, val(prod[id], a) || 0) / M.den[a - A0]; n++; } }
          if (n >= 3 && s / n > mejor) mejor = s / n;
        }
        return { id, m: mejor };
      }).filter((r) => r.m > 0).sort((a, b) => b.m - a.m);
      // cuatro por su mejor década y dos por la última, para que la frontera de hoy también tenga color
      top = pico.slice(0, 4).map((r) => r.id);
      const ult = filasAnioPre(prod, ids, y1).map((r) => r.id).filter((id) => !top.includes(id));
      for (const id of [...ult, ...pico.slice(4).map((r) => r.id)]) { if (top.length >= 6) break; if (!top.includes(id)) top.push(id); }
    }
    const d = { pid, p, prod, M, y0, y1, ids, top, color: new Map(top.map((id, i) => [id, PAL[i]])), fr: y0 == null ? [] : frontera(prod, y0, y1, M.parcial) };
    CACHE.set(pid, d);
    return d;
  }

  // ───────── utilidades de dibujo ─────────
  const tam = (el = elPlot) => ({ W: Math.max(280, el.clientWidth), H: Math.max(200, el.clientHeight) });
  const vacio = (txt) => { elPlot.innerHTML = `<div class="xv-vacio">${txt}</div>`; };
  function columna(leyenda = '', pie = '') {
    elPlot.innerHTML = `<div class="xv-col">${leyenda ? `<div class="xv-ley">${leyenda}</div>` : ''}<div class="xv-caja"></div>${pie ? `<div class="xv-texto-pie">${pie}</div>` : ''}</div>`;
    const caja = elPlot.querySelector('.xv-caja');
    const { W, H } = tam(caja);
    const svg = d3.select(caja).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
    return { svg, W, H, caja };
  }
  function filasAnio(d, a) {
    const out = [];
    for (const id of d.ids) { const v = val(d.prod[id], a); if (v > 0) out.push({ id, v, e: estado(d.prod[id], a) }); }
    return out.sort((x, y) => y.v - x.v);
  }

  // ───────── cifras del año (cabecera) ─────────
  function pintarKpis() {
    const d = E.d;
    if (E.vista === 'diez' || !d || d.y0 == null) { elKpi.innerHTML = E.vista === 'diez' ? '<span class="xv-ley"><span class="it">Del tono claro (primer año con cifra) al oscuro (último con buena cobertura). Pulsa uno para verlo en grande.</span></span>' : ''; return; }
    const a = E.anio, k = a - A0, u = d.p.unidad, M = d.M;
    const f = filasAnio(d, a), den = M.N[k] >= 3 && M.den[k] > 0 ? M.den[k] : NaN;
    const tot = M.Wv[k] > 0 ? M.Wv[k] : M.S[k];
    const kpi = (t, v) => `<div class="xv-kpi"><span class="v">${v}</span><span class="t">${t}</span></div>`;
    elKpi.innerHTML = [
      kpi(`total mundial ${a}${M.parcial.has(a) ? ' (parcial)' : ''}`, cantidad(tot, u)),
      kpi(f[0] ? `primero: ${esc(etq(f[0].id))}` : 'primero', f[0] && den > 0 ? pc0(f[0].v / den) : '—'),
      kpi('los tres primeros', f.length && den > 0 ? pc0(d3.sum(f.slice(0, 3), (r) => r.v) / den) : '—'),
      kpi('territorios con cifra', num(M.N[k])),
      kpi('estimado por la base', den > 0 ? pc0(M.E[k] / den) : '—'),
    ].join('');
  }

  // ═════════════ vista 1 · quién extraía (área apilada al 100 %) ═════════════
  let PILA = null;
  const claveColor = (d, k) => (k === '_resto' ? C_RESTO : k === '_sin' ? C_SIN : d.color.get(k));
  const claveNombre = (k) => (k === '_resto' ? 'resto de territorios' : k === '_sin' ? 'sin desglose por territorio' : etq(k));
  function pintarReparto() {
    const d = E.d, u = d.p.unidad, M = d.M;
    const years = d3.range(d.y0, d.y1 + 1);
    const filas = years.map((a) => {
      const k = a - A0, den = M.N[k] >= 3 ? M.den[k] : 0, o = { a };
      let st = 0;
      for (const id of d.top) { const v = Math.max(0, val(d.prod[id], a) || 0); o[id] = den > 0 ? v / den : 0; st += v; }
      o._resto = den > 0 ? Math.max(0, M.S[k] - st) / den : 0;
      o._sin = den > 0 ? Math.max(0, M.Wv[k] - M.S[k]) / den : 0;
      o._est = den > 0 ? M.E[k] / den : null;
      return o;
    });
    const conSin = filas.some((o) => o._sin > 0.001);
    const keys = [...d.top, '_resto', ...(conSin ? ['_sin'] : [])];
    const sinCuota = filas.filter((o) => !keys.some((kk) => o[kk] > 0)).length;
    const ley = keys.map((k) => `<span class="it"><i class="sw" style="background:${claveColor(d, k)}"></i>${esc(claveNombre(k))}</span>`).join('')
      + (sinCuota ? `<span class="it">· ${sinCuota === 1 ? 'un año' : `${sinCuota} años`} con menos de tres territorios: en blanco</span>` : '');
    const { svg, W, H } = columna(ley);
    const mov = W < 520, m = { t: 18, r: 12, b: 24, l: 44 }, gap = 16, hE = E.est ? clamp(H * 0.09, 26, 40) : 0;
    const hP = H - m.t - m.b - (E.est ? gap + hE : 0);
    const x = d3.scaleLinear([d.y0, d.y1], [m.l, W - m.r]);
    const y = d3.scaleLinear([0, 1], [m.t + hP, m.t]);
    const yE = d3.scaleLinear([0, 1], [m.t + hP + gap + hE, m.t + hP + gap]);
    const series = d3.stack().keys(keys)(filas);
    const area = d3.area().x((p) => x(p.data.a)).y0((p) => y(p[0])).y1((p) => y(p[1]));
    svg.append('g').selectAll('path').data(series).join('path').attr('d', area)
      .attr('fill', (s) => claveColor(d, s.key)).attr('fill-opacity', (s) => (s.key.startsWith('_') ? 1 : 0.88))
      .attr('stroke', '#fff').attr('stroke-width', 1).attr('stroke-linejoin', 'round');
    svg.append('g').attr('class', 'eje').attr('transform', `translate(${m.l},0)`)
      .call(d3.axisLeft(y).tickValues([0, 0.25, 0.5, 0.75, 1]).tickFormat((v) => `${num(v * 100)} %`).tickSize(3)).call((g) => g.select('.domain').remove());
    svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${H - m.b})`)
      .call(d3.axisBottom(x).ticks(mov ? 4 : 10).tickFormat(d3.format('d')).tickSize(3));
    if (E.est) {
      svg.append('rect').attr('x', m.l).attr('y', yE(1)).attr('width', W - m.r - m.l).attr('height', hE).attr('fill', '#f3f1ec');
      svg.append('path').datum(filas).attr('d', d3.area().defined((o) => o._est != null).x((o) => x(o.a)).y0(yE(0)).y1((o) => yE(o._est)))
        .attr('fill', '#9aa3ad').attr('fill-opacity', 0.55);
      svg.append('path').datum(filas).attr('d', d3.line().defined((o) => o._est != null).x((o) => x(o.a)).y((o) => yE(o._est)))
        .attr('fill', 'none').attr('stroke', C_GRIS).attr('stroke-width', 1.25);
      svg.append('text').attr('x', m.l + 4).attr('y', yE(1) + 11).attr('font-size', 10.5).attr('fill', C_GRIS)
        .text('parte del total mundial estimada por la base (franja de 0 a 100 %)');
    }
    // rótulos dentro de cada banda, donde es más ancha y sin pisarse
    const gEt = svg.append('g').attr('pointer-events', 'none'), puestas = [], margen = Math.max(2, Math.round(filas.length * 0.04));
    for (const s of series) {
      if (s.key === '_sin') continue;
      const cands = s.map((p, i) => ({ g: y(p[0]) - y(p[1]), p, i })).filter((c) => c.i >= margen && c.i < s.length - margen && c.g >= 15).sort((a, b) => b.g - a.g);
      if (!cands.length) continue;
      const t = gEt.append('text').attr('font-size', mov ? 11 : 12.5).attr('font-weight', 500).attr('fill', C_TINTA).attr('text-anchor', 'middle')
        .text(s.key === '_resto' ? 'resto' : etq(s.key)).call(halo);
      const tw = t.node().getComputedTextLength();
      let ok = false;
      for (const c of cands.slice(0, 40)) {
        const cx = clamp(x(c.p.data.a), m.l + tw / 2 + 3, W - m.r - tw / 2 - 3), cy = y((c.p[0] + c.p[1]) / 2) + 4;
        const caja = [cx - tw / 2 - 2, cy - 12, cx + tw / 2 + 2, cy + 3];
        if (puestas.some((b) => !(caja[2] < b[0] || caja[0] > b[2] || caja[3] < b[1] || caja[1] > b[3]))) continue;
        t.attr('x', cx).attr('y', cy); puestas.push(caja); ok = true; break;
      }
      if (!ok) t.remove();
    }
    const gM = svg.append('g').attr('pointer-events', 'none');
    const bot = E.est ? yE(0) : m.t + hP;
    const hov = svg.append('line').attr('y1', m.t).attr('y2', bot).attr('stroke', C_TINTA).attr('stroke-opacity', 0.35).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.r - m.l).attr('height', bot - m.t).attr('fill', 'transparent').style('cursor', 'crosshair')
      .on('pointermove', (ev) => {
        const a = clamp(Math.round(x.invert(d3.pointer(ev)[0])), d.y0, d.y1), o = filas[a - d.y0], k = a - A0;
        hov.attr('x1', x(a)).attr('x2', x(a)).style('display', null);
        if (M.N[k] < 3) { tip(`<b>${a}</b><br><span class="gris">${M.N[k]} territorio${M.N[k] === 1 ? '' : 's'} con cifra: sin cuota (hacen falta al menos tres)</span>`, ev); return; }
        const ft = [...keys].reverse().filter((kk) => o[kk] > 0).map((kk) => {
          const abs = kk === '_resto' ? M.S[k] - d.top.reduce((s, id) => s + Math.max(0, val(d.prod[id], a) || 0), 0) : kk === '_sin' ? M.Wv[k] - M.S[k] : val(d.prod[kk], a);
          const est = !kk.startsWith('_') && estado(d.prod[kk], a) === 'e' ? ' · estimada' : '';
          return `${linea(claveColor(d, kk))}<span class="n">${pct(o[kk])}</span> ${esc(claveNombre(kk))} <span class="gris">${cantidad(abs, u)}${est}</span>`;
        });
        tip(`<b>${a}</b> · total ${cantidad(M.Wv[k] > 0 ? M.Wv[k] : M.S[k], u)}<br>${ft.join('<br>')}<br><span class="gris">estimado por la base: ${pct(o._est)}${M.parcial.has(a) ? ' · total parcial según la base' : ''}</span><br><span class="gris">pulsa para fijar el año</span>`, ev);
      })
      .on('pointerleave', () => { tip(null); hov.style('display', 'none'); })
      .on('click', (ev) => { pararPlay(); ponerAnio(Math.round(x.invert(d3.pointer(ev)[0]))); guardar(); });
    PILA = { x, gM, top: m.t, bot };
    marcarPila();
    const primero = d.top[0];
    resumen(primero ? `Cuota de cada territorio en la extracción mundial, ${d.y0}-${d.y1}. Colores fijos: los cuatro territorios con la cuota media de una década más alta y los dos primeros del último año.` : '');
  }
  function marcarPila() {
    if (!PILA || E.vista !== 'reparto') return;
    const x = PILA.x(E.anio), [r0, r1] = PILA.x.range();
    PILA.gM.selectAll('*').remove();
    PILA.gM.append('line').attr('x1', x).attr('x2', x).attr('y1', PILA.top - 4).attr('y2', PILA.bot).attr('stroke', C_TINTA).attr('stroke-width', 1.3);
    PILA.gM.append('text').attr('x', clamp(x, r0 + 14, r1 - 16)).attr('y', PILA.top - 6).attr('text-anchor', 'middle').attr('font-size', 11.5)
      .attr('font-weight', 600).attr('fill', C_TINTA).text(E.anio).call(halo);
  }

  // ═════════════ vista 2 · mapa del año (círculos) ═════════════
  let MAPA = null;
  function pintarMapa() {
    const d = E.d;
    const ley = d.top.map((id) => `<span class="it"><i class="sw c" style="background:${d.color.get(id)}"></i>${esc(corto(id))}</span>`).join('')
      + `<span class="it"><i class="sw c" style="background:${C_OTRO}"></i>otros</span>`
      + (E.est ? '<span class="it"><i class="sw c" style="background:#fff;border:1.5px solid #8b939c"></i>cifra estimada por la base</span>' : '')
      + `<span class="it">área ∝ ${E.modo === 'volumen' ? 'extracción (escala fija para todo el periodo)' : 'cuota mundial del año'}</span>`;
    const { svg, W, H } = columna(ley, '<span class="xv-sinpos"></span>');
    const proj = d3.geoEqualEarth().fitExtent([[6, 6], [W - 6, H - 6]], TIERRAS);
    const path = d3.geoPath(proj);
    svg.append('path').datum(d3.geoGraticule10()).attr('d', path).attr('fill', 'none').attr('stroke', '#f1eee7').attr('stroke-width', 0.7);
    svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.6);
    MAPA = { svg, proj, W, H, gC: svg.append('g'), gL: svg.append('g').attr('pointer-events', 'none'), gH: svg.append('g') };
    marcarMapa();
  }
  function marcarMapa() {
    if (!MAPA || E.vista !== 'mapa') return;
    const d = E.d, a = E.anio, k = a - A0, u = d.p.unidad, Mp = MAPA;
    const Rmax = clamp(Math.min(Mp.W, Mp.H * 2) / 22, 12, 54);
    const r = E.modo === 'volumen' ? d3.scaleSqrt().domain([0, d.M.vmax]).range([0, Rmax]) : d3.scaleSqrt().domain([0, 0.5]).range([0, Rmax]);
    const conCuota = d.M.N[k] >= 3, sinPos = [];
    const filas = filasAnio(d, a).map((f, i) => ({ ...f, rk: i + 1, s: conCuota ? f.v / d.M.den[k] : null })).filter((f) => {
      const p = posDe(f.id), xy = p && Mp.proj(p);
      if (!xy) { sinPos.push(f.id); return false; }
      f.x = xy[0]; f.y = xy[1]; f.r = Math.max(1.6, r(E.modo === 'volumen' ? f.v : f.s ?? 0));
      return true;
    });
    const col = (f) => d.color.get(f.id) || C_OTRO;
    const estim = (f) => E.est && f.e === 'e';
    Mp.gC.selectAll('circle').data(filas, (f) => f.id).join('circle')
      .attr('cx', (f) => f.x).attr('cy', (f) => f.y).attr('r', (f) => f.r)
      .attr('fill', (f) => (estim(f) ? '#fff' : col(f))).attr('fill-opacity', (f) => (estim(f) ? 0.6 : 0.82))
      .attr('stroke', (f) => (estim(f) ? col(f) : '#fff')).attr('stroke-width', (f) => (estim(f) ? 1.6 : 1)).order();
    Mp.gH.selectAll('circle').data(filas, (f) => f.id).join('circle')
      .attr('cx', (f) => f.x).attr('cy', (f) => f.y).attr('r', (f) => Math.max(f.r, 8)).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointerenter pointermove', (ev, f) => {
        const t = I.terr.get(f.id);
        const ancla = t && t.tipo !== 'pais' && t.ancla ? `<br><span class="gris">dibujado en ${esc(corto(t.ancla))}</span>` : '';
        tip(`<b>${esc(nomT(f.id))}</b> · ${a}<br><span class="n">${cantidad(f.v, u)}</span> · ${f.s != null ? `${pct(f.s)} del total mundial` : 'sin cuota (menos de tres territorios)'}<br>
          <span class="gris">${f.rk}.º · ${esc(ESTADO[f.e]?.t || '')}</span>${ancla}`, ev);
      })
      .on('pointerleave', () => tip(null)).order();
    Mp.gL.selectAll('*').remove();
    colocar(Mp.gL, filas.slice(0, Mp.W < 600 ? 3 : 8).map((f) => ({ x: f.x, y: f.y, r: f.r, texto: etq(f.id) })), Mp.W, Mp.H, { fs: Mp.W < 600 ? 11 : 12.5 });
    const sp = elPlot.querySelector('.xv-sinpos');
    if (sp) sp.textContent = `${filas.length} territorios con cifra en ${a}` + (sinPos.length ? ` · sin posición en el mapa: ${sinPos.map(corto).join(', ')}` : '')
      + ' · las entidades históricas se dibujan en su país de hoy, sin repartirlas.';
  }

  // ═════════════ vista 3 · el centro se mueve ═════════════
  let FRONT = null;
  function rampaFam(fam) {
    const c = FAM[fam] || C_GRIS;
    return d3.interpolateLab(d3.interpolateLab('#ffffff', c)(0.32), d3.color(c).darker(1.1).formatHex());
  }
  function dibujarRecorrido(g, fr, proj, ramp, { ancho = 2.4, puntos = true } = {}) {
    const t = (a) => (fr.length > 1 ? (a - fr[0].a) / (fr[fr.length - 1].a - fr[0].a) : 1);
    const pts = fr.map((p) => ({ ...p, xy: proj([p.lon, p.lat]) }));
    const gp = d3.geoPath(proj);
    for (let i = 1; i < pts.length; i++) {
      g.append('path').attr('d', gp({ type: 'LineString', coordinates: [[pts[i - 1].lon, pts[i - 1].lat], [pts[i].lon, pts[i].lat]] }))
        .attr('fill', 'none').attr('stroke', ramp(t(pts[i].a))).attr('stroke-width', ancho).attr('stroke-linecap', 'round');
    }
    if (puntos) {
      g.selectAll('circle.dec').data(pts.filter((p) => p.a % 10 === 0)).join('circle').attr('class', 'dec')
        .attr('cx', (p) => p.xy[0]).attr('cy', (p) => p.xy[1]).attr('r', 3.4).attr('fill', (p) => ramp(t(p.a))).attr('stroke', '#fff').attr('stroke-width', 1.5);
    }
    return pts;
  }
  function pintarCentro() {
    const d = E.d, fr = d.fr;
    if (fr.length < 2) { FRONT = null; vacio('Hacen falta al menos dos años con tres o más territorios con cifra para dibujar el recorrido.'); resumen(''); return; }
    const ramp = rampaFam(d.p.familia), ini = fr[0], fin = fr[fr.length - 1];
    const ley = `<span class="it">${ini.a}<i style="display:inline-block;width:70px;height:8px;background:linear-gradient(90deg,${ramp(0)},${ramp(1)})"></i>${fin.a}</span>
      <span class="it"><i class="sw c" style="background:${C_ACENTO}"></i>año elegido</span><span class="it"><i class="sw c" style="background:${ramp(0.5)}"></i>cada década</span>
      <span class="it">es un promedio, no un lugar: puede caer en el mar</span>`;
    const { svg, W, H } = columna(ley);
    let [lo0, lo1] = d3.extent(fr, (p) => p.lon), [la0, la1] = d3.extent(fr, (p) => p.lat);
    const cLo = (lo0 + lo1) / 2, cLa = (la0 + la1) / 2;
    const sLo = Math.max(80, (lo1 - lo0) * 1.4), sLa = Math.max(40, (la1 - la0) * 1.4);
    lo0 = cLo - sLo / 2; lo1 = cLo + sLo / 2; la0 = clamp(cLa - sLa / 2, -58, 80); la1 = clamp(cLa + sLa / 2, -58, 82);
    const caja = { type: 'MultiPoint', coordinates: [[lo0, la0], [lo1, la0], [lo0, la1], [lo1, la1], [cLo, la0], [cLo, la1]] };
    const proj = d3.geoEqualEarth().rotate([-cLo, 0]).fitExtent([[10, 10], [W - 10, H - 10]], caja);
    const path = d3.geoPath(proj);
    svg.append('path').datum(d3.geoGraticule10()).attr('d', path).attr('fill', 'none').attr('stroke', '#efebe3').attr('stroke-width', 0.7);
    svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.7);
    const pts = dibujarRecorrido(svg.append('g'), fr, proj, ramp, { ancho: 2.8 });
    const rotulos = pts.filter((p, i) => i === 0 || i === pts.length - 1 || p.a % 50 === 0);
    FRONT = { pts, gMark: svg.append('g').attr('pointer-events', 'none'), gL: svg.append('g').attr('pointer-events', 'none'), W, H,
      orden: [rotulos[0], rotulos[rotulos.length - 1], ...rotulos.slice(1, -1)] };
    marcarCentro();
    const del = d3.Delaunay.from(pts, (p) => p.xy[0], (p) => p.xy[1]);
    const anillo = svg.append('circle').attr('r', 5.5).attr('fill', 'none').attr('stroke', C_TINTA).attr('stroke-width', 1.5).style('display', 'none').attr('pointer-events', 'none');
    svg.on('pointermove', (ev) => {
      const [mx, my] = d3.pointer(ev), p = pts[del.find(mx, my)];
      if (Math.hypot(p.xy[0] - mx, p.xy[1] - my) > 30) { tip(null); anillo.style('display', 'none'); return; }
      anillo.attr('cx', p.xy[0]).attr('cy', p.xy[1]).style('display', null);
      tip(`<b>${p.a}</b><br>centro en <span class="n">${fmtLat(p.lat)}, ${fmtLon(p.lon)}</span><br><span class="gris">${p.n} territorios con cifra · a ${num(km(pts[0], p), 0)} km del punto de ${pts[0].a}</span><br><span class="gris">pulsa para fijar el año</span>`, ev);
    }).on('pointerleave', () => { tip(null); anillo.style('display', 'none'); })
      .on('click', (ev) => { const [mx, my] = d3.pointer(ev), p = pts[del.find(mx, my)]; if (p) { pararPlay(); ponerAnio(p.a); guardar(); } });
    const dec = pts.filter((p) => p.a % 10 === 0);
    let salto = null;
    for (let i = 1; i < dec.length; i++) { const s = km(dec[i - 1], dec[i]); if (!salto || s > salto.s) salto = { s, a: dec[i - 1].a, b: dec[i].a }; }
    resumen(`De ${ini.a} a ${fin.a} el centro de gravedad de la extracción se desplazó ${num(km(ini, fin), 0)} km en línea recta, de ${fmtLat(ini.lat)}, ${fmtLon(ini.lon)} a ${fmtLat(fin.lat)}, ${fmtLon(fin.lon)}.`
      + (salto ? ` El mayor salto entre dos décadas: ${num(salto.s, 0)} km (${salto.a}-${salto.b}).` : '') + ' Cuando un país entra en la base, el centro salta: parte del recorrido es cobertura.');
  }
  function marcarCentro() {
    if (!FRONT || E.vista !== 'centro') return;
    const { pts, gMark, gL, W, H, orden } = FRONT;
    let p = null;
    for (const q of pts) if (q.a <= E.anio) p = q;
    gMark.selectAll('*').remove(); gL.selectAll('*').remove();
    let ocupadas = [];
    if (p) {
      gMark.append('circle').attr('cx', p.xy[0]).attr('cy', p.xy[1]).attr('r', 7).attr('fill', C_ACENTO).attr('stroke', '#fff').attr('stroke-width', 2);
      ocupadas = colocar(gL, [{ x: p.xy[0], y: p.xy[1], r: 7, texto: String(p.a) }], W, H, { fs: 13, peso: 700, ocupadas: [[p.xy[0] - 8, p.xy[1] - 8, p.xy[0] + 8, p.xy[1] + 8]] });
    }
    colocar(gL, orden.filter((q) => !p || q.a !== p.a).map((q) => ({ x: q.xy[0], y: q.xy[1], r: 4, texto: String(q.a) })), W, H, { fs: 11.5, ocupadas });
  }

  // ═════════════ vista 4 · diez fronteras ═════════════
  async function pintarDiez() {
    const lista = DIEZ.filter((id) => I.prod.has(id));
    elPlot.innerHTML = `<div class="xv-sm">${lista.map((pid) => {
      const p = I.prod.get(pid);
      return `<div class="xv-sm-c" data-pid="${pid}" tabindex="0" role="button" aria-label="Ver ${esc(corteP(pid))} en grande">
        <h4><i style="background:${FAM[p.familia]}"></i>${esc(corteP(pid))}</h4><div class="svg"></div><p>…</p></div>`;
    }).join('')}</div>`;
    const grid = elPlot.querySelector('.xv-sm');
    grid.addEventListener('click', (ev) => { const c = ev.target.closest('[data-pid]'); if (c) { tip(null); E.vista = 'centro'; elegir(c.dataset.pid); } });
    grid.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') ev.target.closest('[data-pid]')?.click(); });
    resumen('El centro de gravedad de doce recursos, de su primer año con cifra al último con buena cobertura. La cifra es la distancia en línea recta entre el primer punto y el último.');
    await Promise.all(lista.map(async (pid) => {
      const d = await preparar(pid);
      if (E.vista !== 'diez') return;
      const c = grid.querySelector(`[data-pid="${CSS.escape(pid)}"]`); if (!c) return;
      const el = c.querySelector('.svg'), W = Math.max(60, el.clientWidth), H = Math.max(40, el.clientHeight);
      // mundo recortado entre 50° S y 78° N: la Antártida y el océano austral no tienen extracción
      const marco = { type: 'MultiPoint', coordinates: [[-170, -50], [180, -50], [-170, 78], [180, 78], [0, -50], [0, 78]] };
      const proj = d3.geoEqualEarth().fitExtent([[2, 2], [W - 2, H - 2]], marco), path = d3.geoPath(proj);
      el.innerHTML = '';
      const svg = d3.select(el).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', `Recorrido de ${d.p.nombre}`);
      svg.append('g').selectAll('path').data(TIERRAS.features).join('path').attr('d', path).attr('fill', TIERRA).attr('stroke', BORDE).attr('stroke-width', 0.4);
      const fr = d.fr;
      if (!fr || fr.length < 2) { c.querySelector('p').textContent = 'sin recorrido'; return; }
      const ramp = rampaFam(d.p.familia);
      const pts = dibujarRecorrido(svg.append('g'), fr, proj, ramp, { ancho: 1.9, puntos: false });
      const ini = pts[0], fin = pts[pts.length - 1];
      svg.append('circle').attr('cx', ini.xy[0]).attr('cy', ini.xy[1]).attr('r', 3).attr('fill', '#fff').attr('stroke', ramp(0)).attr('stroke-width', 1.6);
      svg.append('circle').attr('cx', fin.xy[0]).attr('cy', fin.xy[1]).attr('r', 3.8).attr('fill', ramp(1)).attr('stroke', '#fff').attr('stroke-width', 1.2);
      c.querySelector('p').textContent = `${ini.a}-${fin.a} · ${num(km(ini, fin), 0)} km`;
      const del = d3.Delaunay.from(pts, (q) => q.xy[0], (q) => q.xy[1]);
      svg.on('pointermove', (ev) => {
        const [mx, my] = d3.pointer(ev), q = pts[del.find(mx, my)];
        if (Math.hypot(q.xy[0] - mx, q.xy[1] - my) > 24) { tip(null); return; }
        tip(`<b>${esc(d.p.nombre)} · ${q.a}</b><br>centro en <span class="n">${fmtLat(q.lat)}, ${fmtLon(q.lon)}</span><br><span class="gris">${q.n} territorios con cifra</span>`, ev);
      }).on('pointerleave', () => tip(null));
    }));
  }

  // ───────── título y resumen ─────────
  const H1 = {
    reparto: () => `${corteP(E.pid)}: ¿de dónde salía?`,
    mapa: () => `${corteP(E.pid)} en ${E.anio}: quién lo extraía`,
    centro: () => `${corteP(E.pid)}: la frontera se mueve`,
    diez: () => 'Doce fronteras de la mercancía',
  };
  function titulo() {
    const p = I.prod.get(E.pid);
    const ETAPA = { mine_content: 'contenido de mina', ore: 'mena y concentrado', crude: 'en bruto', rough_carats: 'en bruto', oxide_p2o5: 'en P2O5', oxide_k2o: 'en K2O' };
    const det = !p ? '' : p.base === 'minerales' ? (ETAPA[p.id.split('__')[1]] || 'sin procesar') : p.base === 'fosiles' ? 'energía primaria' : 'cultivo primario';
    const sub = E.vista === 'diez' ? 'centro de gravedad de la extracción'
      : `${esc(det)} · ${p ? esc(p.unidad) : ''}${E.d?.y0 != null ? ` · ${E.d.y0}-${E.d.y1}` : ''}`;
    ctx.titulo.innerHTML = `<p class="antetitulo">Fronteras de la mercancía · ${sub}</p><h1>${esc(H1[E.vista]())}</h1><p class="xv-res"></p>`;
  }
  function resumen(txt) { const p = ctx.titulo.querySelector('.xv-res'); if (p) p.textContent = txt; }

  // ───────── barra de años ─────────
  function barraAnios() {
    const d = E.d, con = E.vista !== 'diez' && d && d.y0 != null;
    elAnios.hidden = !con;
    if (!con) { pararPlay(); return; }
    elAnios.innerHTML = `<button type="button" class="xv-play" aria-label="Reproducir" aria-pressed="${!!E.play}">${E.play ? '❚❚' : '▶'}</button>
      <span class="xv-anio">${E.anio}</span><input type="range" min="${d.y0}" max="${d.y1}" step="1" value="${E.anio}" aria-label="Año">
      <span class="xv-lim" title="último año con cobertura suficiente de la base">${d.y0}-${d.y1}</span>`;
    elAnios.querySelector('input').addEventListener('input', (ev) => { pararPlay(); ponerAnio(+ev.target.value); });
    elAnios.querySelector('input').addEventListener('change', guardar);
    elAnios.querySelector('.xv-play').addEventListener('click', () => (E.play ? pararPlay() : arrancarPlay()));
  }
  function ponerAnio(a) {
    const d = E.d; if (!d || d.y0 == null) return;
    E.anio = clamp(a, d.y0, d.y1);
    const r = elAnios.querySelector('input'); if (r) r.value = E.anio;
    const s = elAnios.querySelector('.xv-anio'); if (s) s.textContent = E.anio;
    ctx.titulo.querySelector('h1').textContent = H1[E.vista]();
    pintarKpis(); marcarPila(); marcarMapa(); marcarCentro();
  }
  function arrancarPlay() {
    const d = E.d; if (!d) return;
    if (E.anio >= d.y1) ponerAnio(d.y0);
    E.play = setInterval(() => { if (E.anio >= E.d.y1) { pararPlay(); return; } ponerAnio(E.anio + 1); }, E.vista === 'mapa' ? 160 : 110);
    const b = elAnios.querySelector('.xv-play'); if (b) { b.textContent = '❚❚'; b.setAttribute('aria-pressed', 'true'); }
  }
  function pararPlay() {
    if (!E.play) return;
    clearInterval(E.play); E.play = null; guardar();
    const b = elAnios.querySelector('.xv-play'); if (b) { b.textContent = '▶'; b.setAttribute('aria-pressed', 'false'); }
  }

  // ───────── opciones ─────────
  const info = (k) => `<button type="button" class="xv-info" data-info="${k}" aria-label="¿Qué es?" title="¿Qué es?">?</button>`;
  function opciones() {
    let n = 0;
    const paso = (t, i = '') => `<h4 class="xv-paso"><span class="n">${++n}</span><span>${t}</span>${i}</h4>`;
    let h = paso('Vista', info('frontera')) + `<div class="xv-pastillas">${VISTAS.map(([k, t]) => `<button type="button" data-k="vista" data-v="${k}" aria-pressed="${k === E.vista}">${t}</button>`).join('')}</div>`;
    if (E.vista !== 'diez') {
      const grupos = I.familias.map((f) => {
        const ps = RECURSOS.filter((p) => p.familia === f.id).sort((a, b) => nomP(a, true).localeCompare(nomP(b, true), 'es'));
        return ps.length ? `<optgroup label="${esc(f.nombre)}">${ps.map((p) => `<option value="${p.id}" ${p.id === E.pid ? 'selected' : ''}>${esc(nomP(p, true))}</option>`).join('')}</optgroup>` : '';
      }).join('');
      h += paso('Recurso') + `<div class="xv-chips">${ICONICOS.filter(([id]) => I.prod.has(id)).map(([id, t]) => `<button type="button" data-k="pid" data-v="${id}" aria-pressed="${id === E.pid}"><span class="familia f-${I.prod.get(id).familia}"><i></i>${esc(t)}</span></button>`).join('')}</div>
        <label class="xv-fila" style="margin-top:8px"><span>Cualquier otro</span><select data-k="pid">${grupos}</select></label>
        <p class="xv-nota">Cada recurso en su propia unidad y base física (mena, contenido de metal, toneladas de cultivo, PJ). No se suman recursos.</p>`;
    }
    if (E.vista === 'mapa') {
      h += paso('Tamaño de los círculos') + `<div class="xv-pastillas">${[['volumen', 'extracción'], ['cuota', 'cuota del año']].map(([k, t]) => `<button type="button" data-k="modo" data-v="${k}" aria-pressed="${k === E.modo}">${t}</button>`).join('')}</div>
        <p class="xv-nota">Con «extracción», la escala es fija para todo el periodo: los círculos crecen con la extracción mundial.</p>`;
    }
    h += paso('Presentación') + `<label class="xv-cas"><input type="checkbox" data-k="est" ${E.est ? 'checked' : ''}><span>señalar lo estimado por la base</span></label>`;
    h += `<div class="xv-falta"><b>Lo que esto no ve</b>El centro de gravedad es un promedio de países, no un lugar, y salta cuando un país entra en la base.
      No distingue la frontera que avanza sobre tierras nuevas de la que se intensifica en el mismo sitio, ni la frontera de recursos de la de mercancías.
      <button type="button" class="xv-txtbtn" data-info="frontera">Qué es una frontera</button></div>`;
    ctx.opciones.innerHTML = `<div class="xv-op">${h}</div>`;
  }
  ctx.opciones.addEventListener('click', (ev) => {
    const i = ev.target.closest('[data-info]'); if (i) { ventana(i.dataset.info); return; }
    const b = ev.target.closest('button[data-k]'); if (!b) return;
    if (b.dataset.k === 'vista') { E.vista = b.dataset.v; pararPlay(); refrescar(); }
    else if (b.dataset.k === 'pid') elegir(b.dataset.v);
    else if (b.dataset.k === 'modo') { E.modo = b.dataset.v; refrescar(); }
  });
  ctx.opciones.addEventListener('change', (ev) => {
    const el = ev.target.closest('[data-k]'); if (!el) return;
    if (el.dataset.k === 'pid') elegir(el.value);
    else if (el.dataset.k === 'est') { E.est = el.checked; refrescar(); }
  });

  let dlg = null;
  const AYUDA = {
    frontera: ['Fronteras de la mercancía', `<p>Jason W. Moore llama frontera de las mercancías al movimiento por el que el capitalismo busca nuevas fuentes:</p>
      <blockquote>«Su tesis central plantea la frontera de mercancías como un modelo histórico-geográfico de sobreapropiación secuencial, mediante el cual el capitalismo se adueña –y después agota rápidamente– fuentes regionales, de tal forma que termina forzando una expansión geográfica renovada.»</blockquote>
      <p class="ref">Moore (2013), «El auge de la ecología-mundo capitalista (I)», Laberinto 38.</p>
      <p>Edward Barbier la define por la abundancia relativa: «The term frontier, as employed here, refers to an area or source of unusually abundant natural resources and land relative to labor and capital», y separa las fronteras horizontales (tierra cultivable y biomasa) de las verticales (combustibles fósiles, menas y minerales).</p>
      <p class="ref">Barbier (2011), Scarcity and Frontiers, Cambridge University Press.</p>
      <p>Kröger y Nygren, según Chagnon et al. (2022), piden no confundir la frontera de recursos, destructiva, con la de mercancías: «A commodity frontier refers to starting to produce commodities for external markets, which could be achieved in a way which does not cause deforestation (Kröger and Nygren 2020) and should not be conflated in all cases with extractivism.»</p>
      <p class="ref">Chagnon et al. (2022), «From extractivism to global extractivism», Journal of Peasant Studies 49(4).</p>
      <p>Y no todas las fronteras se desplazan: para la minería mexicana, «Instead of extending a commodity frontier into untapped regions, capitalist forms of mining in Mexico (and most of Latin America) avoided the pinch of increasing metal scarcity through intensification».</p>
      <p class="ref">Studnicki-Gizbert, en McNeill y Vrtis (eds.) (2017), Mining North America, University of California Press.</p>
      <p><b>Qué hace el visor.</b> Cuota de cada territorio en la extracción mundial del mismo producto y año; el centro de gravedad es la media de las posiciones de los territorios (el centro de su territorio principal; las entidades históricas, en su país de hoy), pesada por lo que extrae cada uno, promediada sobre la esfera. Mide el desplazamiento entre países, no dentro de ellos; no ve la intensificación ni la frontera que avanza dentro de un mismo país, y salta cuando un país entra en la base.</p>`],
  };
  function ventana(k) {
    const [t, html] = AYUDA[k] || ['', ''];
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'xv-ventana';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('.xv-cerrar')) dlg.close(); });
    }
    dlg.innerHTML = `<header><h2>${t}</h2><button type="button" class="xv-cerrar" aria-label="Cerrar">×</button></header><div class="cuerpo">${html}</div>`;
    dlg.showModal();
  }

  // ───────── pintar ─────────
  let ULT = null;
  function pintarVista() {
    tip(null); PILA = null; MAPA = null; FRONT = null;
    if (E.vista === 'diez') { pintarKpis(); ULT = pintarDiez(); return; }
    const d = E.d;
    if (!d || d.y0 == null) { vacio('Este recurso no tiene años con tres o más territorios con cifra.'); return; }
    pintarKpis();
    const f = ({ reparto: pintarReparto, mapa: pintarMapa, centro: pintarCentro })[E.vista];
    const h0 = elPlot.clientHeight, w0 = elPlot.clientWidth;
    f();
    if (elPlot.clientHeight !== h0 || elPlot.clientWidth !== w0) { PILA = null; MAPA = null; FRONT = null; f(); }
  }
  function refrescar() { guardar(); titulo(); opciones(); barraAnios(); pintarVista(); }
  let pide = 0;
  async function elegir(pid) {
    pararPlay();
    const n = ++pide;
    E.pid = pid;
    if (E.vista === 'diez') E.vista = 'reparto';
    elPlot.innerHTML = '<div class="xv-vacio">Leyendo el recurso…</div>';
    const d = await preparar(pid);
    if (n !== pide) return;
    E.d = d;
    if (d.y0 != null && (!E.anio || E.anio < d.y0 || E.anio > d.y1)) E.anio = d.y1;
    refrescar();
  }

  E.d = await preparar(E.pid);
  if (E.d.y0 != null && (!E.anio || E.anio < E.d.y0 || E.anio > E.d.y1)) E.anio = E.d.y1;
  refrescar();
  if (ULT) await ULT;
  ctx.listo();

  return {
    redibujar: () => { if (E.vista === 'diez') pintarDiez(); else pintarVista(); },
    destruir: () => { pararPlay(); tip(null); dlg?.remove(); },
  };
}

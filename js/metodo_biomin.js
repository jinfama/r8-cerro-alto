// VETA · metodología de la biomasa agraria y de los minerales (metodo.html). Cuatro piezas:
//   biomasaPais(div, t, ctx)    dentro de la pestaña de biomasa de la wiki por país, tras «Cómo se hizo»: qué está observado y
//                               qué estimado, fronteras y un desplegable por cada uno de sus cinco mayores cultivos con sus
//                               fuentes (gris, recogidas; color, tomadas), sus cambios de fuente, su peso y una figura.
//   mineralesPais(div, t, ctx)  lo mismo en la pestaña de minerales, con sus tres productos principales y los empalmes.
//   biomasaMundo(cont, ctx)     la parte del mundo: observado y estimado (en volumen y en cifras), fronteras, fuentes y los
//                               cinco cultivos principales.
//   mineralesMundo(cont, ctx)   la parte del mundo de los minerales: lo mismo, en cifras (los minerales no se suman entre sí),
//                               con los tres productos principales.
// Juan, 6-dic-2026: «en biomasa no podemos hacer ni vamos a hacer una pestaña por cultivos pero tal vez sí gráficos como en
// latam y che de qué fuentes hay recogidas esas barras en gris y color de lo que se toma. los principales empalmes y ejemplo
// de top 5 cultivos datos de cuánto representa cada uno, etc. minerales ok.... como el resto pero aquí también poner ejemplos
// de fuentes empalmes gráfica para top 3 productos»; «tomad lo mismo, eh?». Por eso se toma:
//   - de la metodología de cada base, su texto (citado con su sección donde se usa): base agraria,
//     methodology/documento/agriculture_historical_general.es.html; base de minerales, methodology/minerals_global.es.html;
//   - las barras de fuentes del visor LATAM (apps/latam/js/views/wiki-view.js:_pintarCronograma: «En gris, los años en que la
//     fuente tiene cifra; en color, los años en que es la elegida») y la matriz de deduplicación de CHE
//     (apps/estelas/js/che/metodologia.js:matrizElegidas), con el aspecto del sistema común de VETA, no el suyo.
// Datos: data/metodologia/biomasa/ y …/minerales/ (build/metodologia_biomasa.py y metodologia_minerales.py, desde las
// entradas fijadas por huella). Aquí no se estima nada: se cuentan cifras y territorios, se suman toneladas de cultivos
// primarios (y de minerales solo dentro de un mismo producto) y se dividen sumas; cada cuenta se dice en la página.
import { cargar, esc, num, pct, tip, ESTADO, cantidad } from './comun.js';
import { fuenteLarga, ticksAnios } from './wiki.js';

const RUTA_B = 'data/metodologia/biomasa/';
const RUTA_M = 'data/metodologia/minerales/';

// ───────── colores (validados con la skill dataviz, scripts/validate_palette.js, sobre blanco) ─────────
// fuentes: seis tintas en orden fijo, sin azul (el azul es de CHE); la séptima y siguientes, gris oscuro y su nombre;
// lo recogido que no se toma, gris claro (como LATAM y CHE)
const PAL = ['#6a4ce2', '#d4572a', '#0f8f7e', '#c28a00', '#d0679a', '#4f7d1f'];
const OTRA = '#5f6873';
const GRIS = '#cfc9bd';
const TINTA = '#14181d';
// las fuentes que más dan tienen siempre el mismo color en toda la parte (el color sigue a la fuente, no a su puesto)
const FIJO = {
  FAOSTAT: PAL[0], MITCHELL_IHS: PAL[1], FAO_YEARBOOK_PRODUCTION: PAL[2], IIA_YEARBOOK: PAL[3],
  BGS_API_20260916: PAL[0], BGS_SS_1913_1969: PAL[1], MITCHELL_CD_V7: PAL[2], USBM_MY_WORLD_1937_1977: PAL[3],
  USGS_DS896: PAL[4], USBM_MY_WORLD_1970_1989: PAL[5],
};
// colores de una figura: las fijas, las suyas; las demás, las tintas libres en orden de aparición y después gris oscuro
function colores(ids) {
  const usados = new Set(ids.map((k) => FIJO[k]).filter(Boolean));
  const libres = PAL.filter((c) => !usados.has(c));
  const m = new Map();
  ids.forEach((k) => { m.set(k, FIJO[k] || libres.shift() || OTRA); });
  return m;
}
// clases de método (las canónicas del diccionario de cada base): observado, derivado y cero con las tintas de estado de VETA;
// las estimadas con seis tintas validadas en este orden de apilado
const COL_GB = { o: ESTADO.o.c, d: ESTADO.d.c, p: '#c28a00', r: '#6a4ce2', h: '#4f7d1f', t: '#d0679a', g: '#0f8f7e', l: '#d4572a', x: '#a3abb4', z: ESTADO.z.c };
const ORDEN_GB = ['o', 'd', 'p', 'r', 'h', 't', 'g', 'l', 'x', 'z'];
const COL_GM = { o: ESTADO.o.c, p: '#c28a00', g: '#0f8f7e', l: '#d4572a', d: ESTADO.d.c };
const ORDEN_GM = ['o', 'p', 'g', 'l', 'd'];
const ORDEN_V = ['o', 'd', 'e', 'z'];
const colV = (v) => ESTADO[v]?.c || '#ccc';
// entidades madre que nombra la base agraria en sus repartos
const MADRE = {
  SUN: 'la Unión Soviética', RUE: 'el Imperio ruso', CSK: 'Checoslovaquia', YUG: 'Yugoslavia', SDN_FORMER: 'el Sudán anterior a 2011',
  ETH_FORMER: 'la Etiopía anterior a 1993 (con Eritrea)', BLX: 'Bélgica-Luxemburgo', SCG: 'Serbia y Montenegro',
};
const madreNom = (k, I) => MADRE[k] || I?.terr?.get(k)?.nombre || 'otra entidad histórica';

// ───────── utilidades ─────────
const span = (a, b) => (a === b ? `${a}` : `${a}-${b}`);
const tramosDe = (ys) => { const out = []; [...ys].sort((a, b) => a - b).forEach((y) => { const u = out[out.length - 1]; if (u && y === u[1] + 1) u[1] = y; else out.push([y, y]); }); return out; };
const spansTxt = (sp, max = 4) => (sp.length > max ? `${sp.slice(0, max).map(([a, b]) => `<span class="bm-nw">${span(a, b)}</span>`).join(', ')} y ${sp.length - max === 1 ? 'un tramo más' : `${sp.length - max} tramos más`}` : sp.map(([a, b]) => `<span class="bm-nw">${span(a, b)}</span>`).join(', '));
const listaY = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);
const plural = (n, uno, varios) => `${num(n)} ${n === 1 ? uno : varios}`;
const corto = (t) => t.nombre.replace(/ \(.*\)$/, '');
const numL = (v, d = 3) => (v == null || !isFinite(v) ? '—' : v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }));
const pctP = (p) => (p == null ? '—' : p > 0 && p < 0.001 ? '< 0,1 %' : pct(p, p < 0.01 ? 2 : p < 0.1 ? 1 : 0));
const mayus = (s) => String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1);
const seg = (grupo, items, sel) => `<div class="seg bm-seg" role="group" data-grupo="${grupo}">${items.map(([k, l]) => `<button type="button" data-v="${k}" aria-pressed="${k === sel}">${l}</button>`).join('')}</div>`;
function recorta(s, maxC) {
  if (s.length <= maxC) return s;
  const m = s.match(/^(.*?)(\s*\([^)]*\))$/);
  if (m && m[2].length < maxC - 8) return `${m[1].slice(0, maxC - m[2].length - 1).trimEnd()}…${m[2]}`;
  return `${s.slice(0, maxC - 1)}…`;
}
let nPat = 0;
function rayado(svg, color = '#fff', op = 0.9) {
  const id = `bmp${++nPat}`;
  svg.append('defs').append('pattern').attr('id', id).attr('width', 4).attr('height', 4).attr('patternUnits', 'userSpaceOnUse')
    .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.5).attr('height', 4).attr('fill', color).attr('opacity', op);
  return `url(#${id})`;
}
// gráficas vivas: se redibujan al cambiar el ancho y desde la función que devuelve cada pieza (como CHE, «vivo»)
function vivo(reg, cont, dibujar) {
  const run = () => { if (cont.isConnected && cont.clientWidth) dibujar(); };
  run();
  reg.push({ cont, run });
  let w = cont.clientWidth;
  const ro = new ResizeObserver(() => {
    if (!cont.isConnected) { ro.disconnect(); return; }
    if (Math.abs(cont.clientWidth - w) > 24) { w = cont.clientWidth; run(); }
  });
  ro.observe(cont);
}
const redibujar = (reg) => () => { for (let i = reg.length - 1; i >= 0; i--) { if (reg[i].cont.isConnected) reg[i].run(); else reg.splice(i, 1); } };
// eje de años con el primero y el último siempre (regla de VETA; wiki.js > ticksAnios)
function ejeAnios(svg, x, y0, W, m) {
  const [a0, a1] = x.domain().map(Math.round);
  const g = svg.append('g').attr('class', 'bm-eje').attr('transform', `translate(0,${y0})`);
  g.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', 0).attr('y2', 0).attr('stroke', '#c9c4b8');
  const ts = ticksAnios(a0, a1, W - m.l - m.r).filter((a) => a === a0 || a === a1 || (x(a) - x(a0) >= 52 && x(a1) - x(a) >= 50));
  ts.forEach((a) => {
    g.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', 0).attr('y2', 4).attr('stroke', '#c9c4b8');
    g.append('text').attr('x', x(a)).attr('y', 16).attr('text-anchor', a === a1 && a1 !== a0 ? 'end' : a === a0 ? 'start' : 'middle').text(a);
  });
}
// marcas de un eje logarítmico: 1, 2 y 5 por década
function ticksLog(y) {
  const [a, b] = y.domain(), out = [];
  for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) [1, 2, 5].forEach((k) => { const v = k * 10 ** e; if (v >= a && v <= b) out.push(v); });
  return out.length > 7 ? out.filter((v) => Math.abs(Math.log10(v) % 1) < 1e-9) : out;
}
// en el móvil las tablas se apilan: cada celda lleva el título de su columna
function etiquetarTablas(root) {
  root.querySelectorAll('table.bm-t:not([data-et])').forEach((t) => {
    t.dataset.et = '1';
    const ths = [...t.querySelectorAll('thead tr:last-child th')].map((th) => th.textContent.trim());
    t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => { if (i && ths[i]) td.dataset.l = ths[i]; }));
  });
}
// ventana de lectura para los elementos HTML con data-bm-tip
let tipHtml = false;
if (!window.__bmTip) {
  window.__bmTip = true;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('[data-bm-tip]');
    if (el) { tip(el.dataset.bmTip, e); tipHtml = true; } else if (tipHtml) { tip(null); tipHtml = false; }
  });
}
// botones de un grupo .seg: marca el pulsado y llama a f(valor)
function alPulsar(root, grupo, f) {
  const g = root.querySelector(`[data-grupo="${grupo}"]`);
  g?.addEventListener('click', (e) => {
    const bt = e.target.closest('button[data-v]:not([disabled])'); if (!bt) return;
    g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === bt));
    f(bt.dataset.v);
  });
}
// desplegables: se pintan al abrirse por primera vez
function desplegables(root, abre) {
  root.querySelectorAll('details.bm-det').forEach((det) => det.addEventListener('toggle', () => {
    if (!det.open || det.dataset.hecho) return;
    det.dataset.hecho = '1';
    abre(det);
  }));
}
const leyenda = (items) => `<div class="bm-ley">${items.map(([c, l, extra = '']) => `<span><i class="bm-cuad${extra}" style="background:${c}"></i>${l}</span>`).join('')}</div>`;
const n = (x) => `<span class="bm-n">${x}</span>`;

// ═══════════════════════════════════════════════ figuras ═══════════════════════════════════════════════
// Fuentes recogidas y tomadas, en el mundo: una fila por fuente y, cada año, una barra gris con los territorios en que la
// fuente tiene cifra y, encima de su base, la parte en color de los territorios en que es la tomada (LATAM, _pintarCronograma;
// CHE, matrizElegidas). filas: [{label, color, a0, t:[…], g:[…], p:[…]?}] — t tomada, g con cifra y no tomada, p tomada y
// empalmada (minerales). Cada fila tiene su escala; a la derecha, su máximo.
function barrasFuentes(reg, cont, filas, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), estrecha = W < 560, fs = estrecha ? 10.5 : 11.5, fila = 22, encima = estrecha ? fs + 4 : 0, gap = 6;
    const paso = fila + gap + encima, lab = estrecha ? 0 : Math.min(250, W * 0.3), der = 46;
    const maxC = Math.floor((lab - 10) / (fs * 0.55));
    const x = d3.scaleLinear([o.a0, o.a1 + 1], [lab + 2, W - der]);
    const H = filas.length * paso + 26;
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Fuentes recogidas y tomadas, año a año');
    const ray = rayado(svg, '#fff', 0.85);
    const bw = Math.max(0.6, x(o.a0 + 1) - x(o.a0) - (W > 900 ? 0.6 : 0.25));
    filas.forEach((f, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
      const txt = estrecha ? f.label : recorta(f.label, maxC);
      g.append('text').attr('x', estrecha ? 2 : lab - 8).attr('y', estrecha ? -4 : fila - 5).attr('text-anchor', estrecha ? 'start' : 'end').attr('class', 'bm-rot').attr('font-size', fs).text(txt).append('title').text(f.label);
      g.append('line').attr('x1', lab + 2).attr('x2', W - der).attr('y1', fila).attr('y2', fila).attr('stroke', '#e2ded5');
      const mx = d3.max(f.t.map((v, k) => v + (f.g[k] || 0))) || 1;
      const h = d3.scaleLinear([0, mx], [0, fila - 2]);
      f.t.forEach((tv, k) => {
        const y = f.a0 + k;
        if (y < o.a0 || y > o.a1) return;
        const gv = f.g[k] || 0, pv = f.p ? f.p[k] || 0 : 0;
        if (!tv && !gv) return;
        const xx = x(y);
        if (gv) g.append('rect').attr('x', xx).attr('y', fila - h(tv + gv)).attr('width', bw).attr('height', h(gv)).attr('fill', GRIS);
        if (tv) {
          g.append('rect').attr('x', xx).attr('y', fila - h(tv)).attr('width', bw).attr('height', h(tv)).style('fill', f.color);
          if (pv) g.append('rect').attr('x', xx).attr('y', fila - h(pv)).attr('width', bw).attr('height', h(pv)).attr('fill', ray);
        }
        g.append('rect').attr('x', xx - 1).attr('y', 0).attr('width', bw + 2).attr('height', fila).attr('fill', 'transparent')
          .on('pointermove', (ev) => tip(`<b>${esc(f.label)}</b><br>${y}: ${o.tipo === 'min' ? `tomada en ${plural(tv, o.unidad[0], o.unidad[1])}${pv ? ` (${num(pv)} empalmadas)` : ''}; segunda con cifra, sin usar, en ${num(gv)}` : `cifra en ${plural(tv + gv, o.unidad[0], o.unidad[1])}; tomada en ${num(tv)}`}`, ev))
          .on('pointerleave', () => tip(null));
      });
      g.append('text').attr('x', W - der + 6).attr('y', fila - 5).attr('class', 'bm-max').attr('font-size', fs - 1).text(num(mx)).append('title').text(`máximo de la fila: ${plural(mx, o.unidad[0], o.unidad[1])} en un año`);
    });
    const xe = d3.scaleLinear([o.a0, o.a1], [x(o.a0), x(o.a1 + 1) - 1]);
    ejeAnios(svg, xe, filas.length * paso + 4, W, { l: lab + 2, r: der });
  });
}

// Fuentes de una serie de un territorio: una fila por fuente; cada año, en color si es la tomada (rayado si la base la
// empalma al nivel de la principal) y en gris si tiene cifra y no se usa (CHE, matrizElegidas; LATAM, _pintarCronograma).
// filas: [{label, color, a0, m:'..ggcc', v?:[…]}]
function matrizSerie(reg, cont, filas, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), estrecha = W < 560, fila = 14, fs = estrecha ? 10.5 : 11.5;
    const encima = estrecha ? fs + 3 : 0, gap = 6, paso = fila + gap + encima;
    const lab = estrecha ? 0 : Math.min(250, W * 0.3);
    const maxC = Math.floor((lab - 10) / (fs * 0.55));
    const x = d3.scaleLinear([o.a0, o.a1 + 1], [lab + 2, W - 6]);
    const H = filas.length * paso + 26;
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Fuentes con cifra y fuente tomada, año a año');
    const ray = rayado(svg, '#fff', 0.9);
    filas.forEach((f, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
      g.append('text').attr('x', estrecha ? 2 : lab - 8).attr('y', estrecha ? -3 : fila - 3).attr('text-anchor', estrecha ? 'start' : 'end').attr('class', 'bm-rot').attr('font-size', fs).text(estrecha ? f.label : recorta(f.label, maxC)).append('title').text(f.label);
      g.append('rect').attr('x', lab + 2).attr('y', 0).attr('width', W - 8 - lab).attr('height', fila).attr('fill', '#faf8f3');
      // rachas de años seguidos con la misma marca: un rectángulo (sin costuras); la ventana dice cada año
      const m = f.m;
      for (let k = 0; k < m.length;) {
        const c = m[k];
        let j = k;
        while (j + 1 < m.length && m[j + 1] === c) j++;
        if (c !== '.') {
          const y0 = f.a0 + k, y1 = f.a0 + j;
          const r = g.append('rect').attr('x', x(y0)).attr('y', 1).attr('width', Math.max(0.8, x(y1 + 1) - x(y0) - 0.3)).attr('height', fila - 2)
            .style('fill', c === 'g' ? GRIS : f.color);
          if (c === 'p') g.append('rect').attr('x', x(y0)).attr('y', 1).attr('width', Math.max(0.8, x(y1 + 1) - x(y0) - 0.3)).attr('height', fila - 2).attr('fill', ray).style('pointer-events', 'none');
          const que = c === 'c' ? 'fuente tomada' : c === 'p' ? 'fuente tomada, empalmada al nivel de la principal' : 'tiene cifra, no se usa';
          r.on('pointermove', (ev) => {
            const yy = Math.max(y0, Math.min(y1, Math.floor(x.invert(d3.pointer(ev, svg.node())[0]))));
            const v = f.v ? f.v[yy - f.a0] : null;
            tip(`<b>${esc(f.label)}</b><br>${yy}${v != null ? ` · ${cantidad(v, o.unidad || 't')}` : ''}<br>${que}${y0 !== y1 ? `<br><span class="gris">tramo ${y0}-${y1}</span>` : ''}`, ev);
          }).on('pointerleave', () => tip(null));
        }
        k = j + 1;
      }
    });
    const xe = d3.scaleLinear([o.a0, o.a1], [x(o.a0), x(o.a1 + 1) - 1]);
    ejeAnios(svg, xe, filas.length * paso + 4, W, { l: lab + 2, r: 6 });
  });
}

// área apilada de cuotas por año (0-100 %): capas [{k, label, color, v:[…], rayas?}] por año a0…; total: el 100 % de cada año
function areaCuotas(reg, cont, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = o.alto || (W < 520 ? 220 : 260), m = { t: 14, r: 14, b: 28, l: 44 };
    const anios = d3.range(o.a0, o.a1 + 1);
    const tot = anios.map((_, i) => (o.total ? o.total[i] : d3.sum(o.capas, (c) => c.v[i] || 0)));
    const datos = anios.map((y, i) => { const r = { y, _t: tot[i] }; o.capas.forEach((c) => { r[c.k] = tot[i] > 0 ? Math.max(0, c.v[i] || 0) / tot[i] : 0; }); return r; }).filter((r) => r._t > 0);
    if (!datos.length) { cont.innerHTML = '<p class="bm-nota">Sin cifras.</p>'; return; }
    const pila = d3.stack().keys(o.capas.map((c) => c.k))(datos);
    const ymax = o.cien ? 1 : Math.min(1, (d3.max(pila.at(-1), (d) => d[1]) || 0.01) * 1.12);
    const x = d3.scaleLinear([datos[0].y, datos[datos.length - 1].y + 1], [m.l, W - m.r]);
    const y = d3.scaleLinear([0, ymax], [H - m.b, m.t]).nice();
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Cuotas por año');
    const ray = rayado(svg, '#fff', 0.8);
    const gy = svg.append('g').attr('class', 'bm-eje');
    y.ticks(4).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(`${num(v * 100, ymax < 0.05 ? 1 : 0)} %`);
    });
    const area = d3.area().x((d) => x(d.data.y)).y0((d) => y(d[0])).y1((d) => y(d[1])).curve(d3.curveStepAfter);
    // el último año se dibuja hasta su final (escalón)
    pila.forEach((capa, i) => {
      const pts = [...capa, Object.assign([capa.at(-1)[0], capa.at(-1)[1]], { data: { ...capa.at(-1).data, y: capa.at(-1).data.y + 1 } })];
      svg.append('path').datum(pts).style('fill', o.capas[i].color).attr('d', area);
      if (o.capas[i].rayas) svg.append('path').datum(pts).attr('fill', ray).attr('d', area);
    });
    // una cuota más, como línea a trazos encima de las áreas (o.linea: {label, v:[0-1 por año]})
    if (o.linea) {
      svg.append('path').attr('d', d3.line().defined((d) => d[1] != null && d[0] >= datos[0].y && d[0] <= datos.at(-1).y).x((d) => x(d[0] + 0.5)).y((d) => y(Math.min(ymax, d[1])))(anios.map((yy, i) => [yy, o.linea.v[i]])))
        .attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.5).attr('stroke-dasharray', '4 3');
    }
    const xe = d3.scaleLinear([datos[0].y, datos[datos.length - 1].y], [x(datos[0].y), x(datos[datos.length - 1].y + 1) - 1]);
    ejeAnios(svg, xe, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.floor(x.invert(d3.pointer(ev)[0]));
        const r = datos.find((q) => q.y === yr);
        if (!r) return;
        regla.attr('x1', x(yr + 0.5)).attr('x2', x(yr + 0.5)).style('display', null);
        let h = `<b>${yr}</b>${o.tipCab ? o.tipCab(r, yr - o.a0) : ''}`;
        o.capas.slice().reverse().forEach((c) => { if (r[c.k] > 0) h += `<div><i class="bm-tc" style="background:${c.color}"></i>${esc(c.label)}: <b class="n">${pct(r[c.k], r[c.k] < 0.01 ? 2 : 1)}</b></div>`; });
        const lv = o.linea?.v[yr - o.a0];
        if (lv != null) h += `<div class="gris">${esc(o.linea.label)}: <b class="n">${pct(lv, lv < 0.01 ? 2 : 1)}</b></div>`;
        tip(h, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// líneas de cuota o de recuento por año (escala lineal desde cero): series [{label, color, v:[…], dash?, ancho?}]
function lineas(reg, cont, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = o.alto || (W < 520 ? 190 : 220), m = { t: 14, r: 14, b: 28, l: 46 };
    const anios = d3.range(o.a0, o.a1 + 1);
    o = { ...o, series: o.series.map((s) => ({ ...s, v: s.v.slice(0, anios.length) })) };
    const mx = d3.max(o.series, (s) => d3.max(s.v.filter((v) => v != null && isFinite(v)))) || 1;
    const x = d3.scaleLinear([o.a0, o.a1], [m.l, W - m.r]);
    const y = d3.scaleLinear([0, o.pct ? Math.min(1, mx * 1.12) : mx * 1.08], [H - m.b, m.t]).nice();
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Serie por año');
    const gy = svg.append('g').attr('class', 'bm-eje');
    y.ticks(4).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(o.pct ? `${num(v * 100, y.domain()[1] < 0.05 ? 1 : 0)} %` : num(v));
    });
    o.series.forEach((s) => {
      svg.append('path').attr('d', d3.line().defined((d) => d != null && isFinite(d)).x((_, i) => x(anios[i])).y((d) => y(d))(s.v))
        .attr('fill', 'none').style('stroke', s.color).attr('stroke-width', s.ancho || 2).attr('stroke-dasharray', s.dash || null);
    });
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0])), i = yr - o.a0;
        if (i < 0 || i >= anios.length) return;
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        tip(`<b>${yr}</b>${o.series.map((s) => (s.v[i] != null ? `<div><i class="bm-tc" style="background:${s.color}"></i>${esc(s.label)}: <b class="n">${o.pct ? pct(s.v[i], s.v[i] < 0.01 ? 2 : 1) : num(s.v[i])}</b></div>` : '')).join('')}`, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// Series comparadas de un cultivo en un territorio: cada fuente con su cifra tal como la publica (en su territorio de la
// época) y la serie final de la base en negro, a trazos donde está estimada (CHE, grafCand, simplificada).
// final: {a0, v, e}; fuentes: [{label, color, a0, v, m}]; log: escala logarítmica
function seriesFuentes(reg, cont, final, fuentes, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = W < 520 ? 230 : 280, m = { t: 12, r: 14, b: 28, l: 54 };
    const pts = (a0, v) => v.map((x, i) => [a0 + i, x]).filter((p) => p[1] != null && (!o.log || p[1] > 0));
    const fin = pts(final.a0, final.v);
    const capas = fuentes.map((f) => ({ ...f, p: pts(f.a0, f.v || []) })).filter((f) => f.p.length);
    const todos = [...fin, ...capas.flatMap((c) => c.p)];
    if (!todos.length) { cont.innerHTML = '<p class="bm-nota">Sin cifras que dibujar.</p>'; return; }
    const x0 = d3.min(todos, (p) => p[0]), x1 = d3.max(todos, (p) => p[0]);
    const x = d3.scaleLinear([x0, x1], [m.l, W - m.r]);
    const ys = todos.map((p) => p[1]);
    const y = o.log ? d3.scaleLog([Math.max(d3.min(ys) * 0.8, 1e-6), d3.max(ys) * 1.25], [H - m.b, m.t]) : d3.scaleLinear([0, d3.max(ys) * 1.08], [H - m.b, m.t]).nice();
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Series de cada fuente y serie final');
    const gy = svg.append('g').attr('class', 'bm-eje');
    (o.log ? ticksLog(y) : y.ticks(4)).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(cantidad(v, o.unidad || 't'));
    });
    // tramos: una línea por racha de años seguidos (los huecos no se unen)
    const rachas = (p) => { const out = []; p.forEach((q) => { const u = out[out.length - 1]; if (u && q[0] === u[u.length - 1][0] + 1) u.push(q); else out.push([q]); }); return out; };
    const linea = d3.line().x((p) => x(p[0])).y((p) => y(p[1]));
    capas.forEach((c) => rachas(c.p).forEach((r) => {
      if (r.length === 1) svg.append('circle').attr('cx', x(r[0][0])).attr('cy', y(r[0][1])).attr('r', 2).style('fill', c.color);
      else svg.append('path').attr('d', linea(r)).attr('fill', 'none').style('stroke', c.color).attr('stroke-width', 3.2).attr('opacity', 0.6).attr('stroke-linejoin', 'round');
    }));
    // serie final: sólida donde es observada o derivada, a trazos donde la base estima
    const finE = final.v.map((v, i) => [final.a0 + i, v, final.e[i]]).filter((p) => p[1] != null && (!o.log || p[1] > 0));
    rachas(finE).forEach((r) => {
      for (let k = 0; k < r.length;) {
        const est = !['o', 'd', 'r'].includes(r[k][2]);
        let j = k;
        while (j + 1 < r.length && (!['o', 'd', 'r'].includes(r[j + 1][2])) === est) j++;
        const tramo = r.slice(Math.max(0, k - 1), j + 1);
        if (tramo.length > 1) svg.append('path').attr('d', linea(tramo)).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.7).attr('stroke-dasharray', est ? '5 3' : null);
        else svg.append('circle').attr('cx', x(tramo[0][0])).attr('cy', y(tramo[0][1])).attr('r', 2.2).attr('fill', TINTA);
        k = j + 1;
      }
    });
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).attr('stroke-opacity', 0.5).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0]));
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        const fv = final.v[yr - final.a0], fe = final.e[yr - final.a0];
        let h = `<b>${yr}</b>${fv != null ? `<div><i class="bm-tc" style="background:${TINTA}"></i>Serie final: <b class="n">${cantidad(fv, o.unidad || 't')}</b> <span class="gris">${esc(ESTADO[fe]?.t || '')}</span></div>` : ''}`;
        capas.forEach((c) => { const v = (c.v || [])[yr - c.a0], mk = (c.m || '')[yr - c.a0]; if (v != null) h += `<div><i class="bm-tc" style="background:${c.color}"></i>${esc(c.label)}: <b class="n">${cantidad(v, o.unidad || 't')}</b>${mk === 'c' ? ' <span class="gris">tomada</span>' : ''}</div>`; });
        tip(h, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// Serie de un producto mineral en un territorio: cada tramo en el color de la fuente tomada; a trazos grises lo que rellena
// la base (recta o serie guía); en los años empalmados, un círculo hueco en la cifra que publica la fuente antes de llevarla
// al nivel de la principal (value_published de la base).
function serieMineral(reg, cont, s, fuenteAnio, colorF, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = W < 520 ? 230 : 280, m = { t: 12, r: 14, b: 28, l: 54 };
    const P = s.v.map((v, i) => ({ y: s.a0 + i, v, g: s.g[i], pub: s.pub ? s.pub[i] : null, fu: fuenteAnio.get(s.a0 + i) })).filter((p) => p.v != null);
    const ok = (v) => v != null && (!o.log || v > 0);
    const vis = P.filter((p) => ok(p.v));
    if (!vis.length) { cont.innerHTML = '<p class="bm-nota">Sin cifras que dibujar en esta escala (todas son cero): pase a la lineal.</p>'; return; }
    const ys = [...vis.map((p) => p.v), ...P.filter((p) => ok(p.pub)).map((p) => p.pub)];
    const x = d3.scaleLinear([d3.min(P, (p) => p.y), d3.max(P, (p) => p.y)], [m.l, W - m.r]);
    const y = o.log ? d3.scaleLog([Math.max(d3.min(ys) * 0.8, 1e-6), d3.max(ys) * 1.25], [H - m.b, m.t]) : d3.scaleLinear([0, d3.max(ys) * 1.08], [H - m.b, m.t]).nice();
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Serie final por fuente tomada');
    const gy = svg.append('g').attr('class', 'bm-eje');
    (o.log ? ticksLog(y) : y.ticks(4)).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(cantidad(v, o.unidad || 't'));
    });
    // un segmento por par de años seguidos, con el color del año de llegada
    for (let k = 1; k < P.length; k++) {
      const a = P[k - 1], b = P[k];
      if (b.y !== a.y + 1 || !ok(a.v) || !ok(b.v)) continue;
      const est = ['g', 'l'].includes(b.g);
      svg.append('line').attr('x1', x(a.y)).attr('y1', y(a.v)).attr('x2', x(b.y)).attr('y2', y(b.v))
        .style('stroke', est ? '#9aa1a9' : colorF(b.fu)).attr('stroke-width', est ? 1.8 : 2.4).attr('stroke-dasharray', est ? '4 3' : null).attr('stroke-linecap', 'round');
    }
    vis.filter((p, k) => { const pr = vis[k - 1], nx = vis[k + 1]; return (!pr || pr.y !== p.y - 1) && (!nx || nx.y !== p.y + 1); })
      .forEach((p) => svg.append('circle').attr('cx', x(p.y)).attr('cy', y(p.v)).attr('r', 2.6).style('fill', ['g', 'l'].includes(p.g) ? '#9aa1a9' : colorF(p.fu)));
    P.filter((p) => p.g === 'p' && ok(p.pub)).forEach((p) => {
      svg.append('line').attr('x1', x(p.y)).attr('x2', x(p.y)).attr('y1', y(p.pub)).attr('y2', ok(p.v) ? y(p.v) : y(p.pub)).attr('stroke', '#8d877b').attr('stroke-width', 0.8);
      svg.append('circle').attr('cx', x(p.y)).attr('cy', y(p.pub)).attr('r', 2.8).attr('fill', '#fff').style('stroke', colorF(p.fu)).attr('stroke-width', 1.3);
    });
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).attr('stroke-opacity', 0.5).style('display', 'none');
    const QUE = { o: 'observado en la fuente', p: 'empalmado al nivel de la fuente principal', g: 'hueco guiado por una serie emparentada (estimado)', l: 'recta entre dos cifras (estimado)', d: 'mena por ley (calculado por la base)' };
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0]));
        const p = P.find((q) => q.y === yr);
        if (!p) { regla.style('display', 'none'); tip(null); return; }
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        tip(`<b>${yr}</b> · <span class="n">${cantidad(p.v, o.unidad || 't')}</span><br>${QUE[p.g] || ''}${p.fu ? `<br>${esc(fuenteLarga(p.fu))}` : ''}${p.g === 'p' && p.pub != null ? `<br><span class="gris">la fuente publica ${cantidad(p.pub, o.unidad || 't')}</span>` : ''}`, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// barras horizontales de peso (HTML): filas [{label, v (0-1), color, extra}]
const barrasPeso = (filas) => `<div class="bm-peso">${filas.map((f) => `<div class="bm-peso-f"><span class="bm-peso-l">${f.label}</span><span class="bm-peso-b"><i style="width:${Math.max(0.4, 100 * (f.v || 0))}%;background:${f.color}"></i></span><b class="n">${pctP(f.v)}</b>${f.extra ? `<small>${f.extra}</small>` : ''}</div>`).join('')}</div>`;

// ═══════════════════════════════════════════════ biomasa ═══════════════════════════════════════════════
const mundoB = () => cargar(`${RUTA_B}mundo.json`);
const nomFB = (M, k) => M.fuentes[k] || 'fuente sin nombre en la base';
const GRUPO_B = (M) => Object.fromEntries(M.grupos);
// texto de los periodos (como la Tabla 11 de la metodología de la base, sección 6.1): casillas y masa observadas
function tablaPeriodos(per, conEst = true) {
  return `<div class="bm-tabla"><table class="bm-t"><thead><tr><th>Periodo</th><th class="n">Cifras</th><th class="n">Observadas, en cifras</th><th class="n">Observadas, en volumen</th>${conEst ? '<th class="n">Estimadas, en volumen</th>' : ''}</tr></thead><tbody>
    ${per.map(([a, b, nn, po, , pv, pe]) => `<tr><td>${a}-${b}</td><td class="n">${num(nn)}</td><td class="n">${pct(po, 1)}</td><td class="n">${pct(pv, 1)}</td>${conEst ? `<td class="n">${pct(pe, 1)}</td>` : ''}</tr>`).join('')}
  </tbody></table></div>`;
}
const DEF_EST_B = 'Observada: cifra tomada tal cual de una fuente. Estimada: hueco rellenado por la base con un método declarado; lo derivado (superficie por rendimiento, uva desde el vino) y los ceros por regla no cuentan en ninguno de los dos lados.';
// la Tabla 11 de la metodología de la base mide la masa igual; en celdas cuenta además los huecos de lo que existe
const NOTA_T11 = 'Son los periodos de la Tabla 11 de la metodología de la base agraria (sección 6.1, «Cobertura»), con su misma medida en volumen (la parte de la masa publicada que es cifra original); en cifras, la base cuenta además los huecos de las combinaciones de país y cultivo que existen, y aquí solo las cifras publicadas. Cuenta del visor sobre la versión que lee VETA.';

/**
 * Fuentes, cambios de fuente y peso de los cultivos principales de un territorio (pestaña de biomasa de la wiki por país).
 * @param {HTMLElement} div  caja donde se pinta (tras «Cómo se hizo», antes de la ficha escrita de la base)
 * @param {object} t         territorio de idx().territorios
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function|null>} función para redibujar o null si no hay nada que enseñar
 */
export async function biomasaPais(div, t, ctx) {
  const I = ctx?.I;
  const M = await mundoB();
  // solo los países de hoy con cosecha en la base tienen fichero (las entidades históricas no: la base trabaja en fronteras de hoy)
  const D = M.paises?.includes(t.id) ? await cargar(`${RUTA_B}paises/${encodeURIComponent(t.id)}.json`).catch(() => null) : null;
  if (!D || !D.cult?.length) { div.innerHTML = ''; return null; }
  const reg = [];
  const N = corto(t);
  const G = GRUPO_B(M);
  const pid = t.id.replace(/[^A-Za-z0-9_]/g, '');
  // qué está observado y qué estimado
  const nTot = d3.sum(Object.values(D.est.n));
  const vTot = d3.sum(Object.values(D.est.vol));
  const estG = Object.entries(D.est.vol).filter(([g]) => !['o', 'd', 'z'].includes(g) && D.est.vol[g] > 0).sort((a, b) => b[1] - a[1]);
  const p0 = D.per[0], pU = D.per[D.per.length - 1];
  const lede = `De las ${num(nTot)} cifras de producción de cultivos de ${esc(N)} (cultivo × año, ${D.a0}-${D.a1}), el ${pct((D.est.n.o || 0) / nTot, 0)} son cifras observadas en una fuente; en volumen, lo observado pesa el ${pct((D.est.vol.o || 0) / vTot, 0)} de todas sus toneladas, porque los cultivos y los años grandes son los mejor documentados. En ${p0[0]}-${p0[1]} lo observado es el ${pct(p0[5], 0)} del volumen; en ${pU[0]}-${pU[1]}, el ${pct(pU[5], 0)}.${estG.length ? ` Lo demás lo estima la base con un método declarado; los que más pesan aquí: ${listaY(estG.slice(0, 3).map(([g, v]) => `${esc(G[g])} (${pct(v / vTot, 1)} del volumen)`))}.` : ''}`;
  // fronteras
  const fr = D.fr;
  const frTxt = fr.n ? `${plural(fr.n, 'cifra', 'cifras')} de ${esc(N)} (el ${pctP(fr.parte)} de su volumen) no son de su propio territorio:${fr.n - fr.n_h ? ` ${fr.n - fr.n_h === 1 ? 'una es' : `${num(fr.n - fr.n_h)} son`} su parte de una entidad histórica disuelta, repartida por la base entre los sucesores${fr.madres.length ? ` (${listaY(fr.madres.map((m) => `${esc(madreNom(m[0], I))}, ${span(m[3], m[4])}`))})` : ''}` : ''}${fr.n_h ? `${fr.n - fr.n_h ? ';' : ''} ${fr.n_h === 1 ? 'una es una cifra' : `${num(fr.n_h)} son cifras`} de las fronteras de su época llevadas a las de hoy` : ''}.`
    : `Todas las cifras de ${esc(N)} son de su propio territorio: la base no le asigna aquí ninguna parte de una entidad histórica disuelta.`;
  const tops = D.cult;
  div.innerHTML = `<section class="bm bm-pais" aria-label="Biomasa agraria de ${esc(N)}: fuentes y cambios de fuente">
    <header class="bm-cab">
      <p class="bm-ante">Biomasa agraria · de las fuentes a la serie</p>
      <h3 class="bm-tit">Fuentes, cambios de fuente y peso de los cultivos de ${esc(N)}</h3>
      <p class="bm-lede">${lede}</p>
      ${tablaPeriodos(D.per)}
      <p class="bm-nota">${DEF_EST_B} ${NOTA_T11}</p>
      <h4 class="bm-h">Fronteras de hoy</h4>
      <p>${frTxt} La base trabaja en las fronteras de hoy; según su metodología (sección 2.1, «Entidades y fronteras»), las unidades históricas «se reparten entre sus sucesores con la cuota de cada uno en sus primeros años con dato propio, de modo que los sucesores suman el total de la madre».${fr.n ? " Esas cifras cuentan aquí como estimadas." : ""}</p>
      <h4 class="bm-h">Sus ${tops.length === 1 ? 'mayor cultivo' : `${tops.length} mayores cultivos`}</h4>
      ${barrasPeso(tops.map((c) => ({ label: esc(mayus(c.nombre)), v: c.peso, color: 'var(--biomasa)', extra: c.pm != null ? `${pctP(c.pm)} de la cosecha mundial de ${esc(c.nombre)}` : '' })))}
      <p class="bm-nota">Parte de cada cultivo en la cosecha de ${esc(N)} ${D.base === 'dec' ? `de ${M.dec[0]}-${M.dec[1]}` : 'de todos sus años'}: toneladas de peso en fresco, que se pueden sumar entre cultivos (la «biomasa agraria» del visor); ${plural(D.n_cult, 'cultivo', 'cultivos')} con cifras en total. Cuenta del visor.</p>
    </header>
    ${tops.map((c, i) => {
      const nf = c.f.length, nO = [...c.s.g].filter((x) => x === 'o').length, nV = [...c.s.g].filter((x) => x !== '.').length;
      return `<details class="bm-det" data-i="${i}" id="bm-b-${pid}-${c.item}"><summary><i style="background:var(--biomasa)"></i><b>${esc(mayus(c.nombre))}</b><span>${pctP(c.peso)} de su cosecha · ${plural(nf, 'fuente', 'fuentes')} · ${pct(nV ? nO / nV : null, 0)} de los años observados</span></summary><div class="bm-det-cuerpo"></div></details>`;
    }).join('')}
  </section>`;
  const est = { log: true };
  desplegables(div, (det) => {
    const c = tops[+det.dataset.i];
    const cuerpo = det.querySelector('.bm-det-cuerpo');
    const ids = c.f.map((f) => f.k);
    const tomadas = ids.filter((k) => c.f.find((f) => f.k === k).nc > 0);
    const col = colores(tomadas);
    const colorF = (k) => col.get(k) || GRIS;
    const a0 = Math.min(c.s.a0, ...c.f.map((f) => f.a0)), a1 = Math.max(c.s.a0 + c.s.v.length - 1, ...c.f.map((f) => f.a0 + f.m.length - 1));
    const nomC = c.nombre;
    const filasT = c.f.map((f) => {
      const ys = [...f.m].map((x, k) => (x !== '.' ? f.a0 + k : null)).filter((y) => y != null);
      return `<tr><td><i class="bm-cuad" style="background:${f.nc ? colorF(f.k) : GRIS}"></i>${esc(nomFB(M, f.k))}</td><td class="bm-anios">${spansTxt(tramosDe(ys), 2)}</td><td class="n">${num(f.nc + f.ng)}</td><td class="n">${f.nc ? num(f.nc) : '—'}</td></tr>`;
    }).join('');
    const cam = c.c;
    const camTxt = cam.length ? `<div class="bm-tabla"><table class="bm-t"><thead><tr><th>Año</th><th>De</th><th>A</th><th class="n">Razón en años comunes</th><th class="n">Salto</th></tr></thead><tbody>
      ${cam.map((q) => `<tr><td class="n">${q.p != null && q.a - q.p > 1 ? `${q.a} <small>(antes, ${q.p})</small>` : q.a}</td><td>${esc(nomFB(M, q.de))}</td><td>${esc(nomFB(M, q.a_))}</td><td class="n">${q.r != null ? `${numL(q.r, 3)} <small>(${plural(q.nr, 'año', 'años')})</small>` : '<small>sin años comunes</small>'}</td><td class="n">${q.s != null ? numL(q.s, 3) : '—'}</td></tr>`).join('')}</tbody></table></div>
      <p class="bm-nota">Razón: la suma de las cifras de la fuente nueva dividida por la de la anterior en los años, hasta cinco y los más próximos al cambio, en que las dos tienen cifra (1 = dan lo mismo). Salto: la primera cifra tomada de la fuente nueva dividida por la última de la anterior. Son cuentas del visor sobre cifras de la base, para ver dónde un cambio de fuente puede mover el nivel de la serie; la base no reescala estas cifras.${c.nc > cam.length ? ` Se ven ${cam.length} de ${c.nc} cambios.` : ''}</p>`
      : '<p class="bm-nota">La serie no cambia de fuente: todas sus cifras observadas salen de la misma.</p>';
    cuerpo.innerHTML = `
      <h5 class="bm-sec">${n(1)}Fuentes recogidas y fuente tomada</h5>
      <p>Cada fila es una fuente con cifra de ${esc(nomC)} para ${esc(N)}: en gris, los años en que la fuente tiene cifra pero no se toma; en color, los años en que es la elegida (como las barras de fuentes del visor de América Latina y la matriz de deduplicación de CHE). Según la metodología de la base agraria (sección 5, «Paso 3. Elegir una cifra por casilla con una jerarquía de fuentes»), «Cuando varias fuentes dan cifra para el mismo país, producto y año, gana una sola y las demás se guardan como alternativas visibles en la página de comparación de fuentes; nunca se promedian.»</p>
      ${leyenda([[GRIS, 'tiene cifra, no se toma'], ...tomadas.map((k) => [colorF(k), esc(nomFB(M, k))])])}
      <figure class="bm-graf"><div class="bm-lienzo bm-g-mat"></div></figure>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Fuente</th><th class="n">Años con cifra</th><th class="n">Cifras</th><th class="n">Tomadas</th></tr></thead><tbody>${filasT}</tbody></table></div>

      <h5 class="bm-sec">${n(2)}Cada fuente frente a la serie final</h5>
      <p>Cada línea de color es una fuente tal como la publica, en el territorio de su época; la línea negra es la serie final de la base en las fronteras de hoy, sólida donde la cifra es observada o derivada y a trazos donde la base la estima. En gris, las fuentes que nunca se toman.</p>
      <div class="bm-ctl">${seg('esc', [['log', 'logarítmica'], ['lineal', 'lineal']], est.log ? 'log' : 'lineal')}</div>
      <figure class="bm-graf"><div class="bm-lienzo bm-g-ser"></div><figcaption class="bm-pie">Toneladas de peso en fresco. En escala logarítmica los ceros no se dibujan. Pase el ratón para leer cada cifra.</figcaption></figure>

      <h5 class="bm-sec">${n(3)}Cambios de fuente y empalmes</h5>
      <p>La base no reescala las cifras de cultivos: en cada casilla toma una fuente. Para decidir si una serie larga anterior a 1961 vale entera, mide su empalme con FAOSTAT: según su metodología (sección 5, Paso 3), «su media de 1958-1960 debe quedar entre 0,8 y 1,25 veces la de FAOSTAT de 1961-1963 y no apartarse más de un 20 % en 1961-1970.» Estos son los cambios de fuente de la serie de ${esc(nomC)} de ${esc(N)}:</p>
      ${camTxt}

      <h5 class="bm-sec">${n(4)}Su peso</h5>
      <p>${esc(mayus(nomC))} es el ${pctP(c.peso)} de la cosecha de ${esc(N)} ${D.base === 'dec' ? `en ${M.dec[0]}-${M.dec[1]}` : 'en todos sus años'}${c.pm != null ? ` y el ${pctP(c.pm)} de la cosecha mundial de ${esc(nomC)} de esos años (suma de los países de la base)` : ''}. En su serie, ${plural([...c.s.g].filter((x) => x === 'o').length, 'año es observado', 'años son observados')} de ${plural([...c.s.g].filter((x) => x !== '.').length, 'año con cifra', 'años con cifra')}.</p>`;
    matrizSerie(reg, cuerpo.querySelector('.bm-g-mat'), c.f.map((f) => ({ label: nomFB(M, f.k), color: colorF(f.k), a0: f.a0, m: f.m, v: f.v })), { a0, a1, unidad: 't' });
    const pinta = () => seriesFuentes(reg, cuerpo.querySelector('.bm-g-ser'), c.s, c.f.map((f) => ({ label: nomFB(M, f.k), color: f.nc ? colorF(f.k) : GRIS, a0: f.a0, v: f.v, m: f.m })), { log: est.log, unidad: 't', aria: `${nomC}: cada fuente y la serie final` });
    pinta();
    alPulsar(cuerpo, 'esc', (v) => { est.log = v === 'log'; pinta(); });
    etiquetarTablas(cuerpo);
  });
  const primero = div.querySelector('details.bm-det');
  if (primero) primero.open = true;
  etiquetarTablas(div);
  return redibujar(reg);
}

/**
 * La parte del mundo de la biomasa agraria: observado y estimado, fronteras, fuentes y los cinco cultivos principales.
 * @param {HTMLElement} cont
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function>} función para redibujar
 */
export async function biomasaMundo(cont, ctx) {
  const I = ctx?.I;
  const M = await mundoB();
  const reg = [];
  const G = GRUPO_B(M);
  const A0 = M.a0, A1 = M.a1;
  const C = M.cifras;
  const est = { med: 'vol', por: 'met' };
  const per = M.per;
  const tot = (med) => d3.range(A1 - A0 + 1).map((i) => d3.sum(Object.values(M.est[med]), (v) => v[i] || 0));
  const totV = tot('vol');
  const frV = d3.range(A1 - A0 + 1).map((i) => (M.fr.vol.r?.[i] || 0) + (M.fr.vol.h?.[i] || 0));
  let mxFr = 0, yFr = null;
  frV.forEach((v, i) => { const s = totV[i] ? v / totV[i] : 0; if (s > mxFr) { mxFr = s; yFr = A0 + i; } });
  const F = M.cambios;
  cont.innerHTML = `<section class="bm bm-mundo" aria-label="Biomasa agraria: el mundo">
    <div class="bm-bloque">
      <h3 class="bm-h2">Qué datos hay y cuánto está estimado</h3>
      <p class="bm-lede">La base agraria reúne, para la producción de ${num(C.cultivos)} cultivos primarios de ${num(C.territorios)} países de hoy entre ${A0} y ${A1}, ${num(C.candidatas)} cifras de ${num(C.fuentes)} fuentes (casilla × fuente) y de ellas saca ${num(C.celdas)} cifras finales, una por país, cultivo y año: ${pct(C.celdas_o / C.celdas, 1)} observadas en una fuente y el resto derivadas, estimadas con un método declarado o ceros por regla. Lo que no se sabe queda vacío.</p>
      <div class="bm-kpis">${per.map(([a, b, , , , pv]) => `<div class="bm-kpi"><b>${pct(pv, 0)}</b><span>de las toneladas de ${a}-${b}, observadas en fuentes</span></div>`).join('')}</div>
      <figure class="bm-graf"><p class="bm-g-tit">Las cifras del mundo, año a año, según su estado o su método</p>
        <p class="bm-g-sub">Parte de cada clase en el total mundial de cada año (suma de los países). «En volumen» suma toneladas de peso en fresco; «en número de cifras» cuenta casillas (país × cultivo). Las clases de método son las canónicas del diccionario de datos de la base, con la retroproyección por población aparte por ser la mayor.</p>
        <div class="bm-ctl">${seg('med', [['vol', 'en volumen'], ['n', 'en número de cifras']], est.med)}${seg('por', [['met', 'por método'], ['est', 'por estado']], est.por)}</div>
        <div class="bm-ley-est"></div>
        <div class="bm-lienzo bm-g-est"></div>
        <figcaption class="bm-pie">Por estado, los de todo el visor: observado, derivado (superficie por rendimiento y conversiones), estimado (todo método de relleno) y cero por regla.</figcaption></figure>
      ${tablaPeriodos(per)}
      <p class="bm-nota">${DEF_EST_B} ${NOTA_T11} La propia metodología avisa (sección 6.3, «Límites y usos no recomendados») de que «lo estimado con la población lejos del primer dato no pasa la prueba ciega y no debe leerse como dato.»</p>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Fronteras: los países de hoy y sus madres</h3>
      <p>La base trabaja en fronteras de hoy: según su metodología (sección 2.1, «Entidades y fronteras»), «cada país de hoy lleva toda su serie, y las unidades históricas (el Imperio ruso, la URSS, Austria-Hungría, Yugoslavia, Checoslovaquia, la India británica, el Pakistán unido) se reparten entre sus sucesores con la cuota de cada uno en sus primeros años con dato propio, de modo que los sucesores suman el total de la madre.» En la versión que lee VETA son ${num(M.fr.n)} cifras (el ${pctP(M.fr.parte)} del volumen de ${A0}-${A1}), con un máximo del ${pctP(mxFr)} de la cosecha mundial en ${yFr}; ${num(M.fr.n_h)} de ellas son cifras de las fronteras de su época llevadas a las de hoy. Todas cuentan como estimadas.</p>
      <figure class="bm-graf"><p class="bm-g-tit">Parte de la cosecha mundial que llega a un país de hoy repartida desde otro territorio</p>
        ${leyenda([[COL_GB.r, esc(G.r)], [COL_GB.h, esc(G.h)]])}
        <div class="bm-lienzo bm-g-fr"></div></figure>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Entidad madre que nombra la base</th><th>Años</th><th class="n">Cifras</th><th>Sucesores de hoy</th></tr></thead><tbody>
        ${M.fr.madres.map((m) => `<tr><td>${esc(mayus(madreNom(m[0], I)))}</td><td class="n">${span(m[3], m[4])}</td><td class="n">${num(m[1])}</td><td><small>${esc(listaY(m[5].map((x) => I?.terr?.get(x)?.nombre?.replace(/ \(.*\)$/, '') || x)))}</small></td></tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Solo las madres que la base nombra en la traza de cada cifra; otras cifras repartidas no la nombran.</p>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Fuentes, elección y empalmes</h3>
      <p>Según la metodología de la base agraria (sección 5, Paso 3), «Desde 1961 manda FAOSTAT. Antes, el orden parte de lo internacional agregado (los anuarios del Instituto y de la FAO, con el mismo rango), sigue con las compilaciones como la de Mitchell y termina en las estadísticas nacionales, salvo que un país tenga una serie larga ya depurada por otros investigadores, que pasa delante». En cada casilla «gana una sola» fuente y las demás quedan como alternativas; la base no reescala las cifras de cultivos para empalmarlas, sino que mide el empalme para decidir: una serie larga anterior a 1961 gana todo su tramo si «su media de 1958-1960 debe quedar entre 0,8 y 1,25 veces la de FAOSTAT de 1961-1963».</p>
      <p>En las series de producción del mundo, la fuente tomada cambia ${plural(F.n, 'vez', 'veces')}; en ${num(F.n_comun)} de esos cambios las dos fuentes tienen años comunes, y en ellos la nueva da, en mediana, un ${pct(F.med_abs, 1)} más o menos que la anterior: muchas copian a otras o salen de la misma estadística. El paso a FAOSTAT en 1961 ocurre en ${plural(F.fao61.n, 'serie', 'series')}; solo ${num(F.fao61.n_r)} tienen años comunes con la fuente anterior${F.fao61.med != null ? ` y en ellas la razón mediana es ${numL(F.fao61.med, 3)} (entre ${numL(F.fao61.p10, 2)} y ${numL(F.fao61.p90, 2)} en ocho de cada diez); el ${pct(F.fao61.dentro, 0)} queda dentro del margen de 0,8 a 1,25 que usa la base` : ''}.</p>
      <p class="bm-nota">Razón: la suma de las cifras de la fuente nueva dividida por la de la anterior en los años, hasta cinco y los más próximos al cambio, en que las dos tienen cifra. Cuenta del visor sobre la capa de candidatas de la base.</p>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Los cinco cultivos principales</h3>
      <p>Los cultivos que más toneladas dan en el mundo en ${M.dec[0]}-${M.dec[1]}, con su parte de la cosecha mundial de cultivos primarios (toneladas de peso en fresco, que se suman como en la «biomasa agraria» del visor). En cada uno, las fuentes recogidas frente a las tomadas, de qué fuente sale el total mundial, los principales cambios de fuente y su peso.</p>
      ${barrasPeso([...M.pesos.slice(0, 5).map(([, nom, v]) => ({ label: esc(mayus(nom)), v, color: 'var(--biomasa)' })), { label: 'los demás', v: 1 - d3.sum(M.pesos.slice(0, 5), (p) => p[2]), color: GRIS, extra: `${num(C.cultivos - 5)} cultivos` }])}
      ${M.top.map((c, i) => `<details class="bm-det" data-i="${i}"><summary><i style="background:var(--biomasa)"></i><b>${esc(mayus(c.nombre))}</b><span>${pctP(c.peso)} de la cosecha mundial · ${plural(Object.keys(c.fu).length, 'fuente', 'fuentes')} · ${plural(c.n_terr, 'país', 'países')}</span></summary><div class="bm-det-cuerpo"></div></details>`).join('')}
    </div>
  </section>`;

  // estado o método de las cifras del mundo
  const gEst = cont.querySelector('.bm-g-est'), lEst = cont.querySelector('.bm-ley-est');
  const pintaEst = () => {
    const E = M.est[est.med];
    let capas;
    if (est.por === 'met') capas = ORDEN_GB.filter((g) => E[g] && d3.sum(E[g]) > 0).map((g) => ({ k: g, label: G[g], color: COL_GB[g], v: E[g] }));
    else {
      const sumar = (gs) => d3.range(A1 - A0 + 1).map((i) => d3.sum(gs, (g) => E[g]?.[i] || 0));
      capas = [['o', ['o']], ['d', ['d']], ['e', ['p', 'g', 't', 'r', 'h', 'l', 'x']], ['z', ['z']]].map(([v, gs]) => ({ k: v, label: ESTADO[v].t, color: colV(v), v: sumar(gs) })).filter((c) => d3.sum(c.v) > 0);
    }
    lEst.innerHTML = leyenda(capas.map((c) => [c.color, esc(c.label)]));
    areaCuotas(reg, gEst, { a0: A0, a1: A1, cien: true, capas, aria: 'Estado o método de las cifras del mundo por año', tipCab: (r) => `<span class="gris"> · ${est.med === 'n' ? `${num(r._t)} cifras` : cantidad(r._t, 't')}</span>` });
  };
  alPulsar(cont, 'med', (v) => { est.med = v; pintaEst(); });
  alPulsar(cont, 'por', (v) => { est.por = v; pintaEst(); });
  pintaEst();
  areaCuotas(reg, cont.querySelector('.bm-g-fr'), { a0: A0, a1: A1, total: totV, aria: 'Parte de la cosecha mundial repartida desde otro territorio', capas: [['r', COL_GB.r], ['h', COL_GB.h]].filter(([g]) => M.fr.vol[g]).map(([g, c]) => ({ k: g, label: G[g], color: c, v: M.fr.vol[g] })) });

  // un desplegable por cultivo
  desplegables(cont, (det) => {
    const c = M.top[+det.dataset.i];
    const cuerpo = det.querySelector('.bm-det-cuerpo');
    const fu = Object.entries(c.fu);
    const vol = (k) => c.fu[k].vol || 0;
    const tomadas = fu.filter(([, f]) => f.nt > 0).sort((a, b) => vol(b[0]) - vol(a[0])).map(([k]) => k);
    const col = colores(tomadas);
    const colorF = (k) => col.get(k) || GRIS;
    // filas de la figura de fuentes: por año de inicio; las que nunca se toman y apenas tienen cifra, juntas al final
    const orden = fu.sort((a, b) => a[1].a0 - b[1].a0 || b[1].nt - a[1].nt);
    const maxFilas = 16;
    const visibles = orden.filter(([, f]) => f.nt > 0).slice(0, maxFilas);
    const resto = orden.filter(([k]) => !visibles.some(([q]) => q === k));
    const filas = visibles.map(([k, f]) => ({ label: nomFB(M, k), color: colorF(k), a0: f.a0, t: f.t, g: f.d.map((d, j) => Math.max(0, d - f.t[j])) }));
    if (resto.length) {
      const a0r = d3.min(resto, ([, f]) => f.a0), a1r = d3.max(resto, ([, f]) => f.a0 + f.d.length - 1);
      const t = d3.range(a0r, a1r + 1).map((y) => d3.sum(resto, ([, f]) => f.t[y - f.a0] || 0));
      const g = d3.range(a0r, a1r + 1).map((y) => d3.sum(resto, ([, f]) => Math.max(0, (f.d[y - f.a0] || 0) - (f.t[y - f.a0] || 0))));
      filas.push({ label: `otras ${resto.length} fuentes`, color: OTRA, a0: a0r, t, g });
    }
    // de qué fuente sale el total mundial: las seis que más toneladas dan, el resto de lo observado y lo que no es observado
    const NY = A1 - A0 + 1;
    const serieF = (k) => d3.range(NY).map((i) => { const f = c.fu[k]; const j = A0 + i - f.a0; return j >= 0 && j < f.v.length ? f.v[j] || 0 : 0; });
    const top6 = tomadas.slice(0, 6);
    const obsT = d3.range(NY).map((i) => d3.sum(tomadas, (k) => serieF(k)[i]));
    const capas = top6.map((k) => ({ k, label: nomFB(M, k), color: colorF(k), v: serieF(k) }));
    if (tomadas.length > 6) capas.push({ k: '_otras', label: `otras ${tomadas.length - 6} fuentes tomadas`, color: OTRA, v: d3.range(NY).map((i) => obsT[i] - d3.sum(top6, (k) => serieF(k)[i])) });
    capas.push({ k: '_est', label: 'no observado: derivado o estimado por la base', color: '#e6e1d6', v: d3.range(NY).map((i) => Math.max(0, (c.tot[i] || 0) - obsT[i])), rayas: true });
    const camT = c.cambios;
    const nomT = (iso) => I?.terr?.get(iso)?.nombre?.replace(/ \(.*\)$/, '') || iso;
    const sP = d3.range(NY).map((i) => (totV[i] ? (c.tot[i] || 0) / totV[i] : null));
    const hitos = [1850, 1900, 1950, 1961, 2000, A1].filter((y) => sP[y - A0] != null);
    cuerpo.innerHTML = `
      <h5 class="bm-sec">${n(1)}Fuentes recogidas y fuentes tomadas</h5>
      <p>Cada fila es una fuente de ${esc(c.nombre)} y cada barra, un año: en gris, cuántos países tienen cifra de esa fuente; en color, en cuántos es la tomada (como las barras de fuentes del visor de América Latina y la matriz de CHE, aquí con el número de países). Cada fila tiene su escala; a la derecha, su máximo. ${resto.length ? `Al final, juntas, ${plural(resto.length, 'fuente', 'fuentes')} más.` : ''}</p>
      ${leyenda([[GRIS, 'tiene cifra, no se toma'], [TINTA, 'tomada (cada fuente en su color)']])}
      <figure class="bm-graf"><div class="bm-lienzo bm-g-bar"></div></figure>
      <figure class="bm-graf"><p class="bm-g-tit">De qué fuente sale la cosecha mundial de ${esc(c.nombre)}</p>
        <p class="bm-g-sub">Parte de cada fuente tomada en el total mundial de cada año (suma de los países, en toneladas); rayado, lo que no es cifra observada.</p>
        ${leyenda(capas.map((q) => [q.color, esc(q.label), q.rayas ? ' bm-rayado' : '']))}
        <div class="bm-lienzo bm-g-area"></div></figure>
      ${tablaPeriodos(c.per)}

      <h5 class="bm-sec">${n(2)}Los principales cambios de fuente</h5>
      <p>La fuente tomada cambia ${plural(camT.n, 'vez', 'veces')} en las series de ${esc(c.nombre)}; en ${num(camT.n_comun)} las dos fuentes tienen años comunes y en ${plural(camT.fuera, 'caso', 'casos')} la razón entre ellas sale del margen de 0,8 a 1,25 que usa la base para su prueba de empalme con FAOSTAT. Los que más pesan en la cosecha mundial del año del cambio:</p>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>País</th><th>Año</th><th>De</th><th>A</th><th class="n">Razón en años comunes</th><th class="n">Salto</th><th class="n">Peso en el mundo</th></tr></thead><tbody>
        ${camT.top.map((q) => `<tr><td>${esc(nomT(q.iso))}</td><td class="n">${q.a}</td><td>${esc(nomFB(M, q.de))}</td><td>${esc(nomFB(M, q.a_))}</td><td class="n">${q.r != null ? `${numL(q.r, 3)} <small>(${q.nr})</small>` : '<small>sin años comunes</small>'}</td><td class="n">${q.s != null ? numL(q.s, 3) : '—'}</td><td class="n">${pctP(q.pm)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Razón: suma de las cifras de la fuente nueva entre la de la anterior en los años comunes (entre paréntesis, cuántos; hasta cinco, los más próximos al cambio). Salto: primera cifra tomada de la nueva entre la última de la anterior. Peso: la cifra del país ese año entre la cosecha mundial de ${esc(c.nombre)}. Cuentas del visor; el detalle de cada país, en su wiki.</p>

      <h5 class="bm-sec">${n(3)}Su peso en la biomasa agraria</h5>
      <p>${esc(mayus(c.nombre))} da el ${pctP(c.peso)} de la cosecha mundial de cultivos primarios en ${M.dec[0]}-${M.dec[1]} (unas ${cantidad(c.t_dec, 't')} al año); ${hitos.length ? `su parte fue ${listaY(hitos.map((y) => `el ${pctP(sP[y - A0])} en ${y}`))}` : ''}. Tiene cifras en ${plural(c.n_terr, 'país', 'países')}, ${num(c.n_terr_o)} con alguna observada.</p>
      <figure class="bm-graf"><div class="bm-lienzo bm-g-peso"></div><figcaption class="bm-pie">Parte de ${esc(c.nombre)} en la suma mundial de los ${num(C.cultivos)} cultivos primarios, en toneladas de peso en fresco. Cuenta del visor.</figcaption></figure>`;
    barrasFuentes(reg, cuerpo.querySelector('.bm-g-bar'), filas, { a0: A0, a1: A1, unidad: ['país', 'países'], aria: `Fuentes recogidas y tomadas de ${c.nombre}` });
    areaCuotas(reg, cuerpo.querySelector('.bm-g-area'), { a0: A0, a1: A1, total: c.tot, cien: true, capas, aria: `De qué fuente sale la cosecha mundial de ${c.nombre}` });
    lineas(reg, cuerpo.querySelector('.bm-g-peso'), { a0: A0, a1: A1, pct: true, series: [{ label: c.nombre, color: 'var(--biomasa)', v: sP, ancho: 2.2 }], aria: `Peso de ${c.nombre} en la biomasa agraria mundial` });
    etiquetarTablas(cuerpo);
  });
  etiquetarTablas(cont);
  const pedido = new URLSearchParams(location.search).get('abreMundo');
  if (pedido != null) { const d = cont.querySelectorAll('details.bm-det')[+pedido || 0]; if (d) d.open = true; }
  return redibujar(reg);
}

// ═══════════════════════════════════════════════ minerales ═══════════════════════════════════════════════
const mundoM = () => cargar(`${RUTA_M}mundo.json`);
const GRUPO_M = (M) => Object.fromEntries(M.grupos);
const colFam = (I, pid) => `var(--${I?.prod?.get(pid)?.familia === 'minerales' ? 'minerales' : 'metales'})`;
const nomProd = (p) => `${p.nombre}${p.detalle ? ` · ${p.detalle.split(/[,(;]/)[0].trim()}` : ''}`;
const CITA_EMP = '«Cada serie (país, nodo y flujo) toma el nivel de su mejor fuente según el orden de arriba. Las demás fuentes aportan solo su variación año a año: sus cifras se multiplican por la razón media entre la serie ya fijada y ellas en los años de solape más próximos, hasta cinco. Si las dos fuentes difieren un 1 % o menos, se dejan como están. Si difieren más de un 20 %, no se empalman, porque miden cosas distintas o una de ellas está mal»';
const ST_NOM = { spliced: 'empalmadas (reescaladas)', agree: 'coinciden con la principal (1 % o menos)', no_overlap: 'sin años de solape: sin empalmar', review: 'difieren más de un 20 %: a revisión, sin empalmar', printed_zero: 'cero impreso por la otra fuente', unsupported_factor: 'factor sin apoyo: sin empalmar' };
const ORDEN_ST = ['spliced', 'agree', 'no_overlap', 'review', 'printed_zero', 'unsupported_factor'];
const CORTO_M = { o: 'observado', p: 'empalmado', g: 'serie guía', l: 'recta', d: 'mena por ley' };
// último año con cobertura suficiente: cifras de ese año ≥ 60 % del máximo de los diez anteriores (la regla «a1_bueno» de
// VETA, docs/DATOS.md), sobre un recuento por año que empieza en a0
function ultimoBuenoArr(a0, v) {
  for (let i = v.length - 1; i >= 10; i--) { const mx = d3.max(v.slice(i - 10, i)) || 0; if (v[i] > 0 && v[i] >= 0.6 * mx) return a0 + i; }
  return a0 + v.length - 1;
}

/**
 * Fuentes, empalmes y peso de los tres productos minerales principales de un territorio (pestaña de minerales de la wiki).
 * @param {HTMLElement} div
 * @param {object} t         territorio de idx().territorios (países de hoy y entidades históricas de la base)
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function|null>}
 */
export async function mineralesPais(div, t, ctx) {
  const I = ctx?.I;
  const M = await mundoM();
  // solo los territorios con producción de minerales en la base tienen fichero
  const D = M.paises?.includes(t.id) ? await cargar(`${RUTA_M}paises/${encodeURIComponent(t.id)}.json`).catch(() => null) : null;
  if (!D || !D.prod?.length) { div.innerHTML = ''; return null; }
  const G = GRUPO_M(M);
  const reg = [];
  const N = corto(t);
  const pid = t.id.replace(/[^A-Za-z0-9_]/g, '');
  const e = D.est, nT = D.n;
  const FRASE_M = { p: 'están empalmadas (cifra de otra fuente llevada al nivel de la principal)', g: 'son huecos guiados por una serie emparentada', l: 'son rectas entre dos cifras de la misma fuente', d: 'las calcula la base (mena por ley)' };
  const estTxt = ORDEN_GM.filter((g) => g !== 'o' && e[g]).map((g) => `el ${pct(e[g] / nT, 1)} ${FRASE_M[g]}`);
  const O = D.orig || {};
  const lede = `${esc(N)} tiene ${plural(D.n_series, 'serie', 'series')} de producción de minerales en la base (${num(D.n_raw)} de extracción primaria), con ${num(nT)} cifras (serie × año) entre ${D.a0} y ${D.a1}: el ${pct((e.o || 0) / nT, 1)} son cifras observadas en una fuente${estTxt.length ? `; ${listaY(estTxt)}` : ''}. Cada producto va en la base física que publica la fuente (contenido de mina, mena bruta…) y no se suma con otros.${D.ceros ? ` ${plural(D.ceros, 'cifra es un cero', 'cifras son ceros')} que imprime la fuente; la base no pone ceros de producción por falta de dato.` : ''}${O.na ? ` En la capa original de la base, la que guarda solo lo que imprimen las fuentes, ${plural(O.na, 'celda queda', 'celdas quedan')} sin cifra (las que aquí rellena la base u otras que esperan fuente)${O.original_otra_fuente_sin_reescalar ? ` y ${plural(O.original_otra_fuente_sin_reescalar, 'lleva', 'llevan')} la cifra publicada sin reescalar en lugar de la empalmada` : ''}.` : ''}`;
  // fronteras
  const hist = t.tipo === 'historica' || D.tipo === 'historical';
  const madres = !hist ? (I?.territorios || []).filter((x) => x.tipo === 'historica' && (x.miembros || []).includes(t.id)) : [];
  const frTxt = hist
    ? `${esc(t.nombre)} es una entidad histórica, con cifras entre ${D.a0} y ${D.a1}: la base la conserva como territorio propio, con su nombre, y nunca la reparte entre los países de hoy.`
    : `Las cifras de ${esc(N)} son las de su territorio tal como lo publicaron las fuentes en cada época.${madres.length ? ` Las entidades históricas que lo incluyeron llevan sus propias series y no se reparten: ${listaY(madres.map((x) => `<a href="metodo.html?pais=${encodeURIComponent(x.id)}#wiki" data-wiki-terr="${esc(x.id)}">${esc(x.nombre.replace(/ \(.*\)$/, ''))}</a>`))}.` : ''}`;
  div.innerHTML = `<section class="bm bm-pais" aria-label="Minerales de ${esc(N)}: fuentes y empalmes">
    <header class="bm-cab">
      <p class="bm-ante">Minerales · de las fuentes a la serie</p>
      <h3 class="bm-tit">Fuentes, empalmes y peso de los minerales de ${esc(N)}</h3>
      <p class="bm-lede">${lede}</p>
      <h4 class="bm-h">Fronteras</h4>
      <p>${frTxt} Según la metodología de la base de minerales (sección 3.1, «Entidades y fronteras»), «La vista principal conserva los territorios tal como los publicaron las fuentes, con nombre y código, y las entidades históricas (la Unión Soviética, Yugoslavia, Checoslovaquia, las dos Alemanias, la India británica, el Sudán anterior a 2011) son entidades propias.»</p>
      <h4 class="bm-h">Sus ${D.prod.length === 1 ? 'producto principal' : `${D.prod.length} productos principales`}</h4>
      ${barrasPeso(D.prod.map((p) => ({ label: esc(nomProd(p)), v: p.peso, color: colFam(I, p.pid), extra: `${plural(p.n, 'cifra', 'cifras')}${p.pm != null ? ` · ${pctP(p.pm)} de la producción mundial en ${span(p.pa[0], p.pa[1])}` : ''}` })))}
      <p class="bm-nota">Los productos de extracción primaria de ${esc(N)} con más cifras observadas, uno por mineral (a igualdad, el que más pesa en el mundo). La barra es su parte de las cifras de producción de minerales de ${esc(N)}: los minerales no se suman entre sí en toneladas. La parte de la producción mundial se mide dentro del mismo producto, en los diez últimos años con cifra del territorio (suma de los territorios de la base, solo años con cifra de al menos tres). Cuentas del visor.</p>
    </header>
    ${D.prod.map((p, i) => `<details class="bm-det" data-i="${i}" id="bm-m-${pid}-${esc(p.nodo)}"><summary><i style="background:${colFam(I, p.pid)}"></i><b>${esc(nomProd(p))}</b><span>${plural(p.n, 'cifra', 'cifras')} · ${plural(p.f.filter((f) => f.nc + f.np).length, 'fuente tomada', 'fuentes tomadas')} · ${pct([...p.s.g].filter((x) => x === 'p').length / Math.max(1, [...p.s.g].filter((x) => x !== '.').length), 0)} empalmado</span></summary><div class="bm-det-cuerpo"></div></details>`).join('')}
  </section>`;
  const est = { log: true };
  desplegables(div, (det) => {
    const p = D.prod[+det.dataset.i];
    const cuerpo = det.querySelector('.bm-det-cuerpo');
    const unidad = I?.prod?.get(p.pid)?.unidad || 't';
    const tomadas = p.f.filter((f) => f.nc + f.np > 0).map((f) => f.k);
    const col = colores(tomadas);
    const colorF = (k) => col.get(k) || GRIS;
    const fuenteAnio = new Map();
    p.f.forEach((f) => [...f.m].forEach((c, k) => { if (c === 'c' || c === 'p') fuenteAnio.set(f.a0 + k, f.k); }));
    const a0 = Math.min(p.s.a0, ...p.f.map((f) => f.a0)), a1 = Math.max(p.s.a0 + p.s.v.length - 1, ...p.f.map((f) => f.a0 + f.m.length - 1));
    const nomP = nomProd(p).toLowerCase();
    const st = p.st || {};
    const nSt = d3.sum(Object.values(st));
    const stTxt = nSt ? listaY(ORDEN_ST.filter((k) => st[k]).map((k) => `${num(st[k])} ${ST_NOM[k]}`)) : '';
    const filasT = p.f.map((f) => {
      const ys = [...f.m].map((x, k) => (x !== '.' ? f.a0 + k : null)).filter((y) => y != null);
      return `<tr><td><i class="bm-cuad" style="background:${f.nc + f.np ? colorF(f.k) : GRIS}"></i>${esc(fuenteLarga(f.k))}</td><td class="bm-anios">${spansTxt(tramosDe(ys), 2)}</td><td class="n">${f.nc ? num(f.nc) : '—'}</td><td class="n">${f.np ? num(f.np) : '—'}</td><td class="n">${f.ng ? num(f.ng) : '—'}</td></tr>`;
    }).join('');
    cuerpo.innerHTML = `
      <h5 class="bm-sec">${n(1)}Fuentes recogidas y fuente tomada</h5>
      <p>Cada fila es una fuente de ${esc(nomP)} de ${esc(N)}: en color, los años en que es la tomada (rayado, si la base la empalma al nivel de la fuente principal); en gris, los años en que es la segunda fuente con cifra y no se usa. La base guarda en cada cifra la fuente elegida, la segunda y cuántas tenían cifra; de la tercera en adelante solo el número. Según su metodología (sección 6, «Paso 4. Elegir una cifra por entidad, año, nodo y flujo»), «se elige una cifra según una tabla explícita de precedencias»: «Producción: BGS desde 1970; USGS y World Mining Data para sus huecos; antes de 1970, los anuarios del BGS (1913-1969) y, donde no llegan, Mitchell.»</p>
      ${leyenda([[GRIS, 'segunda fuente con cifra, no se usa'], ...tomadas.map((k) => [colorF(k), esc(fuenteLarga(k))]), ['#fff', 'empalmada (rayado)', ' bm-rayado-o']])}
      <figure class="bm-graf"><div class="bm-lienzo bm-g-mat"></div></figure>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Fuente</th><th class="n">Años</th><th class="n">Tomada</th><th class="n">Tomada y empalmada</th><th class="n">Segunda, sin usar</th></tr></thead><tbody>${filasT}</tbody></table></div>

      <h5 class="bm-sec">${n(2)}La serie, tramo a tramo</h5>
      <p>Cada tramo de la serie final, en el color de la fuente tomada; a trazos grises, lo que rellena la base (recta entre dos cifras o serie guía). En los años empalmados, el círculo hueco marca la cifra que publica la fuente antes de llevarla al nivel de la principal.</p>
      <div class="bm-ctl">${seg('esc', [['log', 'logarítmica'], ['lineal', 'lineal']], est.log ? 'log' : 'lineal')}</div>
      <figure class="bm-graf"><div class="bm-lienzo bm-g-ser"></div><figcaption class="bm-pie">${esc(mayus(p.detalle || nomP))}; ${unidad === 't' ? 'toneladas' : esc(unidad)}. En escala logarítmica los ceros no se dibujan.</figcaption></figure>

      <h5 class="bm-sec">${n(3)}Empalmes</h5>
      <p>Según la metodología de la base de minerales (sección 6, «Paso 5. Empalmar sin saltos y marcar las costuras»), ${CITA_EMP}. ${stTxt ? `En esta serie, de las cifras con otra fuente al lado: ${stTxt}.` : 'En esta serie ninguna cifra tiene otra fuente con la que empalmar.'}</p>
      ${p.seg.length ? `<div class="bm-tabla"><table class="bm-t"><thead><tr><th>Años empalmados</th><th>Fuente empalmada</th><th>Al nivel de</th><th class="n">Razón</th><th class="n">Años de solape</th><th class="n">Cifras</th></tr></thead><tbody>
        ${p.seg.map((s) => `<tr><td class="bm-anios">${spansTxt(s.tr, 3)}</td><td>${esc(fuenteLarga(s.fu))}</td><td>${esc(fuenteLarga(s.anc))}</td><td class="n">${numL(s.r, 3)}</td><td class="bm-anios">${s.sol.length ? spansTxt(tramosDe(s.sol), 3) : '—'}</td><td class="n">${num(s.n)}</td></tr>`).join('')}</tbody></table></div>
        <p class="bm-nota">Razón: el factor por el que la base multiplica la cifra publicada, medido en los años de solape que declara en cada cifra.</p>` : ''}
      ${p.cost.length ? `<p>Donde la fuente tomada cambia, la base marca la costura: según su metodología (Paso 5), «Una tasa de crecimiento calculada a través de una costura mezcla el cambio de fuente con el cambio real: hay que calcularla dentro de cada tramo.» Las de esta serie:</p>
        <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Año</th><th>De</th><th>A</th><th class="n">Salto</th></tr></thead><tbody>
        ${p.cost.slice().sort((a, b) => a.a - b.a).map((q) => `<tr><td class="n">${q.a}</td><td>${esc(fuenteLarga(q.de))}</td><td>${esc(fuenteLarga(q.a_))}</td><td class="n">${numL(q.j, 3)}</td></tr>`).join('')}</tbody></table></div>
        <p class="bm-nota">Salto: la cifra del año de la costura dividida por la del año anterior, tal como lo guarda la base.</p>` : ''}

      <h5 class="bm-sec">${n(4)}Su peso</h5>
      <p>${plural(p.n, 'cifra', 'cifras')} de producción (${num(p.no)} observadas): el ${pctP(p.peso)} de las cifras de minerales de ${esc(N)}.${p.pm != null ? ` En ${span(p.pa[0], p.pa[1])}, sus últimos años con cifra, ${esc(N)} da el ${pctP(p.pm)} de la producción mundial de ${esc(nomP)} (suma de los territorios de la base, en el mismo producto).` : ''}</p>`;
    matrizSerie(reg, cuerpo.querySelector('.bm-g-mat'), p.f.map((f) => ({ label: fuenteLarga(f.k), color: colorF(f.k), a0: f.a0, m: f.m })), { a0, a1, unidad });
    const pinta = () => serieMineral(reg, cuerpo.querySelector('.bm-g-ser'), p.s, fuenteAnio, colorF, { log: est.log, unidad });
    pinta();
    alPulsar(cuerpo, 'esc', (v) => { est.log = v === 'log'; pinta(); });
    etiquetarTablas(cuerpo);
  });
  const primero = div.querySelector('details.bm-det');
  if (primero) primero.open = true;
  return redibujar(reg);
}

/**
 * La parte del mundo de los minerales: observado y estimado (en cifras), fronteras, fuentes y empalmes, y los tres productos
 * principales.
 * @param {HTMLElement} cont
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function>}
 */
export async function mineralesMundo(cont, ctx) {
  const I = ctx?.I;
  const M = await mundoM();
  const reg = [];
  const G = GRUPO_M(M);
  const A0 = M.a0, A1 = M.a1, NY = A1 - A0 + 1;
  // las figuras del mundo acaban en el último año con cifras de suficientes territorios (regla de todo el visor)
  const A1g = ultimoBuenoArr(A0, M.hist.tot);
  const C = M.cifras, E = M.emp;
  const est = { etapa: 'todos' };
  const perTxt = (r) => pct(r[3].o || 0, 0);
  const histS = d3.range(NY).map((i) => (M.hist.tot[i] ? M.hist.n[i] / M.hist.tot[i] : null));
  let mxH = 0, yH = null;
  histS.forEach((v, i) => { if (v != null && v > mxH) { mxH = v; yH = A0 + i; } });
  const OE = M.orig.estados;
  // fuentes de toda la producción: una fila por fuente, cifras tomadas y cifras en que es la segunda sin usar
  const fuW = Object.entries(M.fu).sort((a, b) => a[1].a0 - b[1].a0 || b[1].nt - a[1].nt);
  const colW = colores(fuW.filter(([, f]) => f.nt > 0).sort((a, b) => b[1].nt - a[1].nt).map(([k]) => k));
  cont.innerHTML = `<section class="bm bm-mundo" aria-label="Minerales: el mundo">
    <div class="bm-bloque">
      <h3 class="bm-h2">Qué datos hay y cuánto está estimado</h3>
      <p class="bm-lede">La base de minerales tiene, entre ${A0} y ${A1}, ${num(C.celdas)} cifras de producción de ${num(C.nodos)} productos (${num(C.nodos_raw)} sin procesar) de ${num(C.materiales)} minerales, en ${num(C.territorios)} territorios (${num(C.historicas)} de ellos, entidades históricas), tomadas de ${num(C.fuentes)} fuentes: el ${pct(C.celdas_o / C.celdas, 1)} observadas en una fuente. Las toneladas de minerales distintos no se suman, así que aquí todo se mide en número de cifras (serie × año).</p>
      <div class="bm-kpis">${M.per.map((r) => `<div class="bm-kpi"><b>${perTxt(r)}</b><span>de las cifras de ${r[0]}-${r[1]}, observadas en una fuente</span></div>`).join('')}</div>
      <figure class="bm-graf"><p class="bm-g-tit">Las cifras de producción del mundo, año a año, según su método</p>
        <p class="bm-g-sub">Parte de cada método en las cifras de cada año (territorio × producto), hasta ${A1g}: el último año con cifras de suficientes territorios (la regla de todo el visor).</p>
        <div class="bm-ctl">${seg('etapa', [['todos', 'todos los productos'], ['raw', 'sin procesar'], ['processed', 'procesados']], est.etapa)}</div>
        ${leyenda(ORDEN_GM.map((g) => [COL_GM[g], esc(G[g])]))}
        <div class="bm-lienzo bm-g-est"></div></figure>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Periodo</th><th class="n">Cifras</th>${ORDEN_GM.map((g) => `<th class="n">${mayus(CORTO_M[g])}</th>`).join('')}</tr></thead><tbody>
        ${M.per.map((r) => `<tr><td>${r[0]}-${r[1]}</td><td class="n">${num(r[2])}</td>${ORDEN_GM.map((g) => `<td class="n">${pct(r[3][g] || 0, 1)}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Periodos: los tramos de fuentes de la metodología de la base (sección 3.2, «Periodo»): «Hasta 1912 la base se apoya sobre todo en Mitchell»; de 1913 a 1969, los anuarios del BGS; «A partir de 1970 manda la API del BGS en la producción».</p>
      <p>Los ceros: según la metodología (sección 6, «Paso 10. Escribir ceros solo con prueba»), «La producción ya no recibe ceros por no reporte»; en producción solo hay los ceros que imprime la fuente (${num(C.ceros)} cifras). La base publica además una capa original con lo que imprimen las fuentes: de sus ${num(d3.sum(Object.values(OE)))} celdas de producción, ${num(OE.original || 0)} son la cifra de la fuente, ${num(OE.cero_impreso || 0)} ceros impresos, ${num(OE.original_otra_fuente_sin_reescalar || 0)} la cifra publicada sin reescalar donde la capa estimada la empalma y ${num(OE.na || 0)} quedan sin cifra (${listaY(M.orig.na.map(([k, v]) => `${num(v)} ${{ 'relleno en la capa estimada': 'que rellena la capa estimada', no_estimable_regla: 'huecos que la base no cruza', pendiente: 'pendientes de una versión nueva de su fuente' }[k] || 'por otros motivos'}`))}).</p>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Fronteras: las entidades históricas, territorio propio</h3>
      <p>Según la metodología de la base (sección 3.1), «La vista principal conserva los territorios tal como los publicaron las fuentes, con nombre y código, y las entidades históricas (la Unión Soviética, Yugoslavia, Checoslovaquia, las dos Alemanias, la India británica, el Sudán anterior a 2011) son entidades propias.» Nada se reparte entre los países de hoy: hay ${plural(C.historicas, 'entidad histórica', 'entidades históricas')} con cifras de producción, que llegan a ser el ${pctP(mxH)} de las cifras del mundo en ${yH}.</p>
      <figure class="bm-graf"><p class="bm-g-tit">Parte de las cifras de producción del mundo que son de una entidad histórica</p><div class="bm-lienzo bm-g-hist"></div></figure>
      <div class="bm-chips">${M.hist.lista.slice(0, 18).map(([id, nom, nn, nnod, a0, a1]) => `<a href="metodo.html?pais=${encodeURIComponent(id)}#wiki" data-wiki-terr="${esc(id)}" data-bm-tip="${esc(`<b>${esc(nom)}</b><br>${num(nn)} cifras de ${num(nnod)} productos, ${a0}-${a1}`)}">${esc(nom.replace(/ \(.*\)$/, ''))}<small>${a0}-${a1}</small></a>`).join('')}${M.hist.lista.length > 18 ? `<span class="bm-nota">y ${M.hist.lista.length - 18} más</span>` : ''}</div>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Fuentes, elección y empalmes</h3>
      <p>Según la metodología de la base (sección 6, Paso 4), «se elige una cifra según una tabla explícita de precedencias»: «Producción: BGS desde 1970; USGS y World Mining Data para sus huecos; antes de 1970, los anuarios del BGS (1913-1969) y, donde no llegan, Mitchell.» En ${num(E.multi)} cifras de producción hay más de una fuente con cifra (en ${num(E.n3)}, tres o más). En la figura, cada fila es una fuente y cada barra un año: en color, las cifras en que es la tomada (rayado, las empalmadas); en gris, aquellas en que es la segunda con cifra y no se usa.</p>
      ${leyenda([[GRIS, 'segunda fuente con cifra, no se usa'], [TINTA, 'tomada (cada fuente en su color)'], ['#fff', 'tomada y empalmada (rayado)', ' bm-rayado-o']])}
      <figure class="bm-graf"><div class="bm-lienzo bm-g-fu"></div></figure>
      <p>Empalmes (Paso 5): ${CITA_EMP}. Así quedan las cifras de producción con otra fuente al lado:</p>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Qué pasa con la otra fuente</th><th class="n">Cifras</th><th class="n">Series</th></tr></thead><tbody>
        ${ORDEN_ST.filter((k) => E.estados[k]).map((k) => `<tr><td>${mayus(ST_NOM[k])}</td><td class="n">${num(E.estados[k][0])}</td><td class="n">${num(E.estados[k][1])}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Serie: territorio × producto. En los ${num(E.tramos)} tramos empalmados, la razón mediana es ${numL(E.med, 3)} (el 90 % entre ${numL(E.p05, 3)} y ${numL(E.p95, 3)}); son las razones que declara la base en cada cifra. Además, la base marca ${num(C.costuras)} costuras: años en que la fuente tomada cambia.</p>
    </div>

    <div class="bm-bloque">
      <h3 class="bm-h2">Los tres productos principales</h3>
      <p>Los productos de extracción primaria con más cifras de producción observadas, uno por mineral. Su peso va en cifras y en territorios, no en toneladas, porque los minerales no se suman entre sí.</p>
      ${barrasPeso(M.top.map((p) => ({ label: esc(nomProd(p)), v: p.peso, color: colFam(I, p.pid), extra: `${num(p.n_obs)} cifras observadas · ${plural(p.n_terr, 'territorio', 'territorios')}` })))}
      <p class="bm-nota">La barra: su parte de las ${num(C.obs_raw)} cifras observadas de producción de los productos de extracción primaria del visor.</p>
      ${M.top.map((p, i) => `<details class="bm-det" data-i="${i}"><summary><i style="background:${colFam(I, p.pid)}"></i><b>${esc(nomProd(p))}</b><span>${num(p.n_obs)} cifras observadas · ${plural(p.n_terr, 'territorio', 'territorios')} · ${plural(Object.values(p.fu).filter((f) => f.nt).length, 'fuente tomada', 'fuentes tomadas')}</span></summary><div class="bm-det-cuerpo"></div></details>`).join('')}
    </div>
  </section>`;

  const pintaEst = () => {
    const Es = M.est[est.etapa];
    areaCuotas(reg, cont.querySelector('.bm-g-est'), { a0: A0, a1: A1g, cien: true, aria: 'Método de las cifras de producción del mundo por año', capas: ORDEN_GM.filter((g) => Es[g]).map((g) => ({ k: g, label: G[g], color: COL_GM[g], v: Es[g] })), tipCab: (r) => `<span class="gris"> · ${num(r._t)} cifras</span>` });
  };
  alPulsar(cont, 'etapa', (v) => { est.etapa = v; pintaEst(); });
  pintaEst();
  lineas(reg, cont.querySelector('.bm-g-hist'), { a0: A0, a1: A1g, pct: true, series: [{ label: 'entidades históricas', color: 'var(--metales)', v: histS }], aria: 'Parte de las cifras de producción que son de entidades históricas' });
  barrasFuentes(reg, cont.querySelector('.bm-g-fu'), fuW.map(([k, f]) => ({ label: fuenteLarga(k), color: colW.get(k) || GRIS, a0: f.a0, t: f.t, g: f.g, p: f.p })), { a0: A0, a1: A1g, tipo: 'min', unidad: ['cifra', 'cifras'], aria: 'Fuentes de la producción de minerales, año a año' });

  desplegables(cont, (det) => {
    const p = M.top[+det.dataset.i];
    const cuerpo = det.querySelector('.bm-det-cuerpo');
    const unidad = I?.prod?.get(p.pid)?.unidad || 't';
    const A1p = Math.min(A1g, I?.prod?.get(p.pid)?.a1_bueno?.produccion ?? A1);
    const fu = Object.entries(p.fu).sort((a, b) => a[1].a0 - b[1].a0 || b[1].nt - a[1].nt);
    const vol = (k) => d3.sum(p.fu[k].v || []);
    const tomadas = fu.filter(([, f]) => f.nt > 0).map(([k]) => k).sort((a, b) => vol(b) - vol(a));
    const col = colores(tomadas);
    const colorF = (k) => col.get(k) || GRIS;
    const serieF = (k) => d3.range(NY).map((i) => { const f = p.fu[k]; const j = A0 + i - f.a0; return j >= 0 && j < f.v.length ? f.v[j] || 0 : 0; });
    const top6 = tomadas.slice(0, 6);
    const capas = top6.map((k) => ({ k, label: fuenteLarga(k), color: colorF(k), v: serieF(k) }));
    const resto = tomadas.slice(6);
    if (resto.length) capas.push({ k: '_otras', label: `otras ${resto.length} fuentes`, color: OTRA, v: d3.range(NY).map((i) => d3.sum(resto, (k) => serieF(k)[i])) });
    const nomT = (id) => I?.terr?.get(id)?.nombre?.replace(/ \(.*\)$/, '') || id;
    const nomP = nomProd(p).toLowerCase();
    const st = p.emp.estados;
    const volE = p.est.vol;
    const totE = d3.range(NY).map((i) => d3.sum(Object.values(volE), (v) => v[i] || 0));
    const estP = d3.range(NY).map((i) => (totE[i] ? ((volE.p?.[i] || 0) + (volE.g?.[i] || 0) + (volE.l?.[i] || 0)) / totE[i] : null));
    cuerpo.innerHTML = `
      <h5 class="bm-sec">${n(1)}Fuentes recogidas y fuentes tomadas</h5>
      <p>Cada fila es una fuente de ${esc(nomP)} y cada barra un año: en color, en cuántos territorios es la tomada (rayado, empalmada); en gris, en cuántos es la segunda fuente con cifra y no se usa. Cada fila tiene su escala; a la derecha, su máximo.</p>
      ${leyenda([[GRIS, 'segunda fuente con cifra, no se usa'], [TINTA, 'tomada (cada fuente en su color)'], ['#fff', 'empalmada (rayado)', ' bm-rayado-o']])}
      <figure class="bm-graf"><div class="bm-lienzo bm-g-bar"></div></figure>
      <figure class="bm-graf"><p class="bm-g-tit">De qué fuente sale la producción mundial de ${esc(nomP)}</p>
        <p class="bm-g-sub">Parte de cada fuente tomada en la suma de los territorios de cada año (toneladas del mismo producto); a trazos, la parte que la base empalma o rellena.</p>
        ${leyenda([...capas.map((q) => [q.color, esc(q.label)]), ['transparent', 'parte empalmada o rellenada por la base', ' bm-linea-trazos']])}
        <div class="bm-lienzo bm-g-area"></div></figure>

      <h5 class="bm-sec">${n(2)}Los principales empalmes y costuras</h5>
      <p>${listaY(ORDEN_ST.filter((k) => st[k]).map((k) => `${num(st[k][0])} cifras ${ST_NOM[k]} (${plural(st[k][1], 'serie', 'series')})`))}. En los ${num(p.emp.tramos)} tramos empalmados, la razón mediana es ${numL(p.emp.med, 3)}. Los que más toneladas mueven:</p>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Territorio</th><th>Años empalmados</th><th>Fuente empalmada</th><th>Al nivel de</th><th class="n">Razón</th><th class="n">Solape</th><th class="n">Peso en el mundo</th></tr></thead><tbody>
        ${p.seg.map((s) => `<tr><td>${esc(nomT(s.e))}</td><td class="bm-anios">${spansTxt(s.tr, 2)}</td><td>${esc(fuenteLarga(s.fu))}</td><td>${esc(fuenteLarga(s.anc))}</td><td class="n">${numL(s.r, 3)}</td><td class="bm-anios">${s.sol.length ? spansTxt(tramosDe(s.sol), 2) : '—'}</td><td class="n">${pctP(s.pm)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Peso: las toneladas empalmadas de ese tramo entre la producción mundial de esos años (suma de los territorios). Cuenta del visor; la razón y el solape, de la base.</p>
      <p>Costuras, donde cambia la fuente tomada (${num(p.n_cost)} en este producto); las de los territorios que más pesan:</p>
      <div class="bm-tabla"><table class="bm-t"><thead><tr><th>Territorio</th><th>Año</th><th>De</th><th>A</th><th class="n">Salto</th><th class="n">Peso en el mundo</th></tr></thead><tbody>
        ${p.cost.map((q) => `<tr><td>${esc(nomT(q.e))}</td><td class="n">${q.a}</td><td>${esc(fuenteLarga(q.de))}</td><td>${esc(fuenteLarga(q.a_))}</td><td class="n">${numL(q.j, 3)}</td><td class="n">${pctP(q.pm)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="bm-nota">Salto: la cifra del año de la costura entre la del año anterior, como lo guarda la base. Peso: la cifra del territorio ese año entre la producción mundial.</p>

      <h5 class="bm-sec">${n(3)}Su peso: cifras y territorios</h5>
      <p>${num(p.n)} cifras de producción (${num(p.n_obs)} observadas), el ${pctP(p.peso)} de las cifras observadas de extracción primaria, en ${plural(p.n_terr, 'territorio', 'territorios')}. La figura cuenta, año a año, cuántos territorios tienen cifra.</p>
      <figure class="bm-graf"><div class="bm-lienzo bm-g-nt"></div></figure>
      ${tablaPeriodosM(p.per, G)}`;
    barrasFuentes(reg, cuerpo.querySelector('.bm-g-bar'), fu.map(([k, f]) => ({ label: fuenteLarga(k), color: colorF(k), a0: f.a0, t: f.t, g: f.g, p: f.p })), { a0: A0, a1: A1p, tipo: 'min', unidad: ['territorio', 'territorios'], aria: `Fuentes de ${nomP}` });
    areaCuotas(reg, cuerpo.querySelector('.bm-g-area'), { a0: A0, a1: A1p, cien: true, capas, linea: { label: 'empalmado o rellenado por la base', v: estP }, aria: `De qué fuente sale la producción mundial de ${nomP}` });
    lineas(reg, cuerpo.querySelector('.bm-g-nt'), { a0: A0, a1: A1p, series: [{ label: 'territorios con cifra', color: colFam(I, p.pid), v: p.nt.map((v) => v || null) }], aria: `Territorios con cifra de ${nomP}` });
    etiquetarTablas(cuerpo);
  });
  etiquetarTablas(cont);
  const pedido = new URLSearchParams(location.search).get('abreMundo');
  if (pedido != null) { const d = cont.querySelectorAll('details.bm-det')[+pedido || 0]; if (d) d.open = true; }
  return redibujar(reg);
}
function tablaPeriodosM(per, G) {
  return `<div class="bm-tabla"><table class="bm-t"><thead><tr><th>Periodo</th><th class="n">Cifras</th>${ORDEN_GM.map((g) => `<th class="n">${mayus(CORTO_M[g])}</th>`).join('')}</tr></thead><tbody>
    ${per.map((r) => `<tr><td>${r[0]}-${r[1]}</td><td class="n">${num(r[2])}</td>${ORDEN_GM.map((g) => `<td class="n">${r[2] ? pct(r[3][g] || 0, 1) : '—'}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;
}

// Gráficas comunes de VETA (d3, SVG): líneas con cursor y tooltip, áreas apiladas, minigráficas y franja de
// procedencia. Trazo fino, un solo eje, leyenda siempre y rótulo directo cuando hay pocas series.
import { valor, estado, estadoYAviso, ESTADO, escalaUnidad, cantidad, num, tip, esc } from './comun.js';

const M = { t: 24, r: 92, b: 26, l: 52 };

function base(el, alto) {
  const cont = typeof el === 'string' ? document.querySelector(el) : el;
  cont.innerHTML = '';
  const W = Math.max(280, cont.clientWidth || 600);
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${alto}`).attr('width', '100%').style('display', 'block')
    .style('overflow', 'visible');
  return { cont, svg, W, H: alto };
}

// Años rotulados en un eje de tiempo (Juan, 6-dic-2026, regla de CHE: «ejes siempre primer y último año»): las marcas
// regulares cada `paso` años y, siempre, el primero y el último del tramo visible (el dominio de `x`). Una marca regular a
// menos de `sep` píxeles del primero (o de `sepFin` del último) se quita; los extremos no se quitan nunca.
export function anosEje(x, paso, sep, sepFin = sep) {
  const [a0, a1] = x.domain();
  if (!(a1 > a0)) return [a0];
  const out = [a0];
  for (let a = Math.ceil(a0 / paso) * paso; a < a1; a += paso) {
    if (a > a0 && Math.abs(x(a) - x(a0)) >= sep && Math.abs(x(a1) - x(a)) >= sepFin) out.push(a);
  }
  out.push(a1);
  return out;
}

function ejes(svg, x, y, W, H, k, u, { anos = true } = {}) {
  const gy = svg.append('g').attr('class', 'eje').attr('transform', `translate(${M.l},0)`);
  const ticks = y.ticks(4);
  gy.selectAll('line').data(ticks).join('line').attr('x1', 0).attr('x2', W - M.l - M.r).attr('y1', y).attr('y2', y)
    .attr('stroke', '#ebe7de');
  gy.selectAll('text').data(ticks).join('text').attr('x', -8).attr('y', (d) => y(d) + 4).attr('text-anchor', 'end')
    .text((d) => num(d / k, d / k < 10 && d !== 0 ? 1 : 0));
  gy.append('text').attr('x', -8).attr('y', 9).attr('text-anchor', 'end').attr('fill', '#5f6873').text(u);
  if (anos) {
    const gx = svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${H - M.b})`);
    gx.append('line').attr('x1', M.l).attr('x2', W - M.r).attr('stroke', '#c9c4b8');
    const [a0, a1] = x.domain();
    const paso = a1 - a0 > 120 ? 25 : a1 - a0 > 50 ? 10 : 5;
    for (const a of anosEje(x, paso, 34)) {
      gx.append('text').attr('x', x(a)).attr('y', 17).attr('text-anchor', 'middle').text(a);
    }
  }
}

// series: [{nombre, color, s:{a0,v,e}, guion?, grosor?}]
export function lineas(el, { series, a0, a1, unidad, alto = 260, titulo = '', cero = true, franja = null, rotulos = true }) {
  const { svg, W, H } = base(el, alto + (franja ? 14 : 0));
  const Hc = alto;
  const vals = [];
  series.forEach((s) => { for (let a = a0; a <= a1; a++) { const v = valor(s.s, a); if (v != null) vals.push(v); } });
  if (!vals.length) { svg.append('text').attr('x', 10).attr('y', 30).attr('fill', '#5f6873').text('Sin datos en este periodo'); return; }
  const mn = cero ? Math.min(0, d3.min(vals)) : d3.min(vals), mx = d3.max(vals) || 1;
  const { k, u } = escalaUnidad(Math.max(Math.abs(mn), mx), unidad);
  const x = d3.scaleLinear([a0, a1], [M.l, W - M.r]);
  const y = d3.scaleLinear([mn, mx], [Hc - M.b, M.t]).nice();
  ejes(svg, x, y, W, Hc, k, u);
  if (mn < 0) svg.append('line').attr('x1', M.l).attr('x2', W - M.r).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#9aa3ad');
  const etiquetas = [];
  series.forEach((s) => {
    const pts = [];
    for (let a = a0; a <= a1; a++) { const v = valor(s.s, a); pts.push([a, v]); }
    const linea = d3.line().defined((d) => d[1] != null).x((d) => x(d[0])).y((d) => y(d[1]));
    svg.append('path').attr('d', linea(pts)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.grosor || 2)
      .attr('stroke-dasharray', s.guion || null).attr('stroke-linejoin', 'round');
    // tramos estimados por la base: encima, a trazos claros
    if (s.s?.e) {
      const est = pts.map(([a, v]) => [a, 'ez'.includes(estado(s.s, a)) ? v : null]);
      svg.append('path').attr('d', linea(est)).attr('fill', 'none').attr('stroke', '#fff').attr('stroke-width', (s.grosor || 2) * 0.55)
        .attr('stroke-dasharray', '2,3').attr('opacity', 0.9);
    }
    const ult = [...pts].reverse().find((d) => d[1] != null);
    if (ult && rotulos && series.length <= 5) etiquetas.push({ y: y(ult[1]), x: x(ult[0]), t: s.nombre, c: s.color });
  });
  // rótulos directos sin solaparse
  etiquetas.sort((p, q) => p.y - q.y);
  for (let i = 1; i < etiquetas.length; i++) if (etiquetas[i].y - etiquetas[i - 1].y < 13) etiquetas[i].y = etiquetas[i - 1].y + 13;
  etiquetas.forEach((l) => {
    svg.append('circle').attr('cx', l.x).attr('cy', l.y).attr('r', 0);
    svg.append('text').attr('x', W - M.r + 6).attr('y', l.y + 4).attr('font-size', 11.5).attr('fill', '#14181d')
      .attr('font-family', 'IBM Plex Sans, sans-serif').text(l.t.length > 16 ? l.t.slice(0, 15) + '…' : l.t);
    svg.append('rect').attr('x', W - M.r - 2).attr('y', l.y - 1).attr('width', 6).attr('height', 2).attr('fill', l.c);
  });
  if (franja) {
    const g = svg.append('g');
    for (let a = a0; a <= a1; a++) {
      const e = estado(franja, a);
      if (e === '.') continue;
      g.append('rect').attr('x', x(a)).attr('y', Hc + 2).attr('width', Math.max(1, x(a + 1) - x(a))).attr('height', 8)
        .attr('fill', ESTADO[e]?.c || '#ccc');
    }
  }
  cursor(svg, x, Hc, a0, a1, (a) => `<b>${a}</b><br>` + series.map((s) => {
    const v = valor(s.s, a), e = estado(s.s, a);
    return `<span style="color:${s.color}">■</span> ${esc(s.nombre)}: <span class="n">${cantidad(v, unidad)}</span>${v != null && e !== '.' ? ` <span class="gris">${estadoYAviso(s.s, a)}</span>` : ''}`;
  }).join('<br>'));
}

// capas: [{nombre, color, s}] apiladas (valores negativos → 0)
export function apiladas(el, { capas, a0, a1, unidad, alto = 260, linea = null }) {
  const { svg, W, H } = base(el, alto);
  const anios = d3.range(a0, a1 + 1);
  const filas = anios.map((a) => { const o = { a }; capas.forEach((c, i) => { o[i] = Math.max(0, valor(c.s, a) || 0); }); return o; });
  const pila = d3.stack().keys(capas.map((_, i) => i))(filas);
  let mx = d3.max(pila[pila.length - 1] || [], (d) => d[1]) || 1;
  if (linea) for (const a of anios) mx = Math.max(mx, valor(linea.s, a) || 0);
  const { k, u } = escalaUnidad(mx, unidad);
  const x = d3.scaleLinear([a0, a1], [M.l, W - M.r]);
  const y = d3.scaleLinear([0, mx], [H - M.b, M.t]).nice();
  ejes(svg, x, y, W, H, k, u);
  const area = d3.area().x((d) => x(d.data.a)).y0((d) => y(d[0])).y1((d) => y(d[1]));
  pila.forEach((capa, i) => {
    svg.append('path').attr('d', area(capa)).attr('fill', capas[i].color).attr('opacity', 0.88)
      .attr('stroke', '#fff').attr('stroke-width', 0.6);
    // rótulo directo dentro de la capa, donde es más gruesa
    let mejor = null, g = 0;
    capa.forEach((d) => { const gr = y(d[0]) - y(d[1]); if (gr > g) { g = gr; mejor = d; } });
    if (mejor && g > 34 && capas.length <= 4) {
      const xx = Math.min(Math.max(x(mejor.data.a), M.l + 40), W - M.r - 40);
      svg.append('text').attr('x', xx).attr('y', (y(mejor[0]) + y(mejor[1])) / 2 + 4).attr('text-anchor', 'middle')
        .attr('font-size', 11.5).attr('fill', '#fff').attr('font-family', 'IBM Plex Sans, sans-serif')
        .attr('paint-order', 'stroke').attr('stroke', 'rgba(0,0,0,.25)').attr('stroke-width', 2).text(capas[i].nombre);
    }
  });
  if (linea) {
    svg.append('path').attr('d', d3.line().defined((a) => valor(linea.s, a) != null).x((a) => x(a)).y((a) => y(valor(linea.s, a)))(anios))
      .attr('fill', 'none').attr('stroke', linea.color || '#14181d').attr('stroke-width', 1.6).attr('stroke-dasharray', linea.guion || null);
  }
  // leyenda a la derecha
  const ley = svg.append('g').attr('transform', `translate(${W - M.r + 8},${M.t})`);
  [...capas, ...(linea ? [linea] : [])].slice(0, 9).forEach((c, i) => {
    ley.append('rect').attr('x', 0).attr('y', i * 15).attr('width', 9).attr('height', c === linea ? 2 : 9).attr('fill', c.color || '#14181d');
    ley.append('text').attr('x', 13).attr('y', i * 15 + 8.5).attr('font-size', 11).attr('fill', '#39414a')
      .attr('font-family', 'IBM Plex Sans, sans-serif').text(c.nombre.length > 13 ? c.nombre.slice(0, 12) + '…' : c.nombre);
  });
  cursor(svg, x, H, a0, a1, (a) => {
    let tot = 0;
    const filas_ = capas.map((c) => { const v = valor(c.s, a); tot += Math.max(0, v || 0); return [c, v]; }).filter(([, v]) => v);
    return `<b>${a}</b> · total ${cantidad(tot, unidad)}<br>` + filas_.reverse().map(([c, v]) =>
      `<span style="color:${c.color}">■</span> ${esc(c.nombre)}: <span class="n">${cantidad(v, unidad)}</span> <span class="gris">${tot ? num(100 * v / tot, 1) + ' %' : ''}</span>`).join('<br>')
      + (linea ? `<br><span class="gris">${esc(linea.nombre)}: ${cantidad(valor(linea.s, a), unidad)}</span>` : '');
  });
}

function cursor(svg, x, H, a0, a1, html) {
  const linea = svg.append('line').attr('y1', M.t).attr('y2', H - M.b).attr('stroke', '#14181d').attr('stroke-width', 1)
    .attr('opacity', 0).attr('pointer-events', 'none');
  svg.append('rect').attr('x', M.l).attr('y', M.t).attr('width', Math.max(1, x(a1) - M.l)).attr('height', H - M.t - M.b)
    .attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const [mx] = d3.pointer(ev, svg.node());
      const a = Math.round(x.invert(mx));
      if (a < a0 || a > a1) return;
      linea.attr('x1', x(a)).attr('x2', x(a)).attr('opacity', 0.35);
      tip(html(a), ev);
    })
    .on('pointerleave', () => { linea.attr('opacity', 0); tip(null); });
}

// minigráfica sin ejes (para tablas y tarjetas)
export function mini(el, s, { color = '#14181d', a0, a1, ancho = 120, alto = 26 } = {}) {
  const cont = typeof el === 'string' ? document.querySelector(el) : el;
  cont.innerHTML = '';
  if (!s) return;
  a0 = a0 ?? s.a0; a1 = a1 ?? s.a0 + s.v.length - 1;
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${ancho} ${alto}`).attr('width', ancho).attr('height', alto);
  const vals = d3.range(a0, a1 + 1).map((a) => valor(s, a));
  const mx = d3.max(vals) || 1;
  const x = d3.scaleLinear([a0, a1], [1, ancho - 1]), y = d3.scaleLinear([0, mx], [alto - 1, 2]);
  const pts = d3.range(a0, a1 + 1).map((a) => [a, valor(s, a)]);
  svg.append('path').attr('d', d3.area().defined((d) => d[1] != null).x((d) => x(d[0])).y0(alto - 1).y1((d) => y(d[1]))(pts))
    .attr('fill', color).attr('opacity', 0.16);
  svg.append('path').attr('d', d3.line().defined((d) => d[1] != null).x((d) => x(d[0])).y((d) => y(d[1]))(pts))
    .attr('fill', 'none').attr('stroke', color).attr('stroke-width', 1.4);
}

// barra de procedencia: proporción de años por estado
export function barraEstados(el, s, { a0, a1 } = {}) {
  const cont = typeof el === 'string' ? document.querySelector(el) : el;
  if (!s?.e) { cont.innerHTML = ''; return; }
  const cuenta = {};
  let n = 0;
  for (let i = 0; i < s.e.length; i++) {
    const a = s.a0 + i;
    if ((a0 && a < a0) || (a1 && a > a1)) continue;
    const e = s.e[i]; if (e === '.') continue;
    cuenta[e] = (cuenta[e] || 0) + 1; n++;
  }
  cont.innerHTML = `<span class="barra-estados">${'ordezc'.split('').filter((e) => cuenta[e]).map((e) =>
    `<i style="flex:${cuenta[e]};background:${ESTADO[e].c}" title="${ESTADO[e].t}: ${cuenta[e]} años"></i>`).join('')}</span>`;
}

export const PALETA_PAISES = ['#3a62c8', '#cf3f47', '#1f9a72', '#c08f1f', '#8a5cc2', '#d16b9e', '#4f9fb8', '#7a6a55'];

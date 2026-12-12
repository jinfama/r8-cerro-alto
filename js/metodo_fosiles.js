// VETA · metodología de los combustibles fósiles (metodo.html). Dos piezas:
//   energiaPais(div, t, ctx)  dentro de la pestaña de fósiles de la wiki por país, tras «Cómo se hizo»: fronteras y, en un
//                             desplegable por combustible, sus fuentes, series comparadas, empalmes, deduplicación, relleno de
//                             huecos y «ver en la fuente»; al final, el total fósil.
//   fosilesMundo(cont, ctx)   la parte del mundo: qué está observado y qué estimado, fronteras y un desplegable por combustible.
// Juan, 6-dic-2026: «en métodos … pon primero fósiles … se inicia con un texto de qué datos hay estimado genial, pero no pongas
// pj. aquí lo quiero todo en toneladas … luego se mete lo de las fronteras. luego en desplegables por carbón uno, petróleo otro y
// gas otro. en cada caso fuentes empalmes, etc. y mostrar alguna figura. no meter aquí la comparación con global carbon
// project»; «lo de fósiles de visor de fósiles. tomad lo mismo, eh?». Por eso casi todo es la metodología de CHE
// (apps/estelas/js/che/metodologia.js, parteEnergia y sus ayudantes; se cita cada pieza donde se usa), sin el CO2 ni las
// comparaciones con el Global Carbon Project y el Energy History Project. La serie en toneladas no existe todavía: llega con
// la versión 2.4 de la base de fósiles (pedida); hasta entonces las cifras van en petajulios y, en la parte del mundo, en
// cuotas sin unidad.
// Datos: data/metodologia/fosiles/ (build/metodologia_fosiles.py, desde la wiki de la base fijada por huella y la v2.3.0).
// Aquí no se estima nada: se cuentan cifras y años, se suman territorios y se dividen sumas (cada cuenta se dice en la página).
import { cargar, esc, num, pct, tip, ESTADO, HEX } from './comun.js';
import { FUENTE, ticksAnios } from './wiki.js';

const RUTA = 'data/metodologia/fosiles/';
const comun = () => cargar(`${RUTA}comun.json`);
const mundo = () => cargar(`${RUTA}mundo.json`);

// ───────── constantes ─────────
const COMB = [['coal', 'Carbón', 'el carbón'], ['oil', 'Petróleo', 'el petróleo'], ['gas', 'Gas natural', 'el gas natural']];
const FLUJO = [['production', 'producción'], ['imports', 'importaciones'], ['exports', 'exportaciones'], ['apparent_consumption', 'consumo aparente']];
const nomC = (c) => COMB.find((x) => x[0] === c)?.[1] || c;
const nomF = (f) => FLUJO.find((x) => x[0] === f)?.[1] || f;
// los colores de los tres combustibles de la ficha de país (js/pais.js > COMB), validados con la skill dataviz
const COL_COMB = { coal: '#5b4a8a', oil: '#ee5a24', gas: '#4b92dc' };
// fuentes elegidas: paleta categórica propia, validada con la skill dataviz sobre blanco (orden fijo, nunca cíclica: a partir
// de la octava, gris oscuro y la leyenda); las que nunca se eligen, en gris claro (como CHE: «En gris, las que nunca se eligen»)
const PAL_F = ['#2f6fd0', '#e8672a', '#0f9a83', '#b58300', '#d75f93', '#3f8b1f', '#6a4ce2'];
const OTRA_F = '#5f6873';
// matriz del mundo: fuentes tomadas en una rampa de la tinta de la familia de los fósiles (dato, no interfaz), de clara a la tinta
const RAMPA_FOS = [d3.interpolateRgb('#ffffff', HEX.claro.fosiles)(0.22), HEX.claro.fosiles];
const GRIS_F = '#cfc9bd';
const TINTA = '#14181d';
// fronteras: identidad en neutro; suma de partes, reparto y sin asignar con tres colores de la paleta validada
const COL_FR = { identidad: '#e6e0d3', suma_de_partes: '#2f6fd0', reparto: '#e8672a', sin_asignar: '#b58300' };
const NOM_FR = { identidad: 'el mismo territorio (identidad)', suma_de_partes: 'suma de partes', reparto: 'reparto con una cuota', sin_asignar: 'sin asignar a ningún país de hoy' };
// familias de la unidad impresa (masa, volumen, energía): colores de la paleta validada
const COL_U = { masa: '#2f6fd0', volumen: '#0f9a83', energia: '#e8672a', mixta: '#b58300', sin_unidad: GRIS_F };
const NOM_U = { masa: 'masa (toneladas, quintales, kilos…)', volumen: 'volumen (barriles, galones, metros o pies cúbicos)', energia: 'energía o equivalente (julios, BTU, kWh, toneladas equivalentes)', mixta: 'mezcla de unidades', sin_unidad: 'sin unidad en la fila' };
// estados de la wiki (un carácter en los ficheros) → estado común de VETA (la misma correspondencia que build_veta.py)
const A_VETA = { o: 'o', r: 'r', s: 'o', m: 'd', k: 'd', d: 'd', p: 'd', a: 'e', e: 'e', c: 'c', z: 'z', '.': '.' };
const ORDEN_V = ['o', 'r', 'd', 'e', 'z', 'c'];
const colV = (v) => ESTADO[v]?.c || '#ccc';
// dibujo de la serie final por clase (como CHE: CLASE_DIB, DASH)
const CLASE = (ch) => ({ o: 'obs', r: 'obs', s: 'obs', d: 'der', m: 'der', k: 'der', p: 'der', a: 'est', e: 'est', c: 'obs', z: 'obs' }[ch] || 'obs');
const DASH = { obs: null, der: null, est: '6 3.5' };
const LIC = { redistribuible_citando: ['publicable citando', 'si'], citar_sin_redistribuir: ['citar sin redistribuir', 'medio'], solo_interno: ['solo uso interno', 'no'], sin_decidir: ['licencia sin decidir', 'pend'] };
const NOTA_T = 'la serie en toneladas llega con la versión 2.4 de la base de fósiles (pedida)';

// ───────── utilidades (como en estelas/js/che/metodologia.js) ─────────
const fPJ = (v) => (v == null || !isFinite(v) ? '—' : num(v, Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : Math.abs(v) >= 1 ? 2 : 3));
// cómo se cita una fuente cuya línea es elaboración de la base (FOS-BGS-VISOR-DERECHOS-0912 A, 9-dic-2026: Juan, «no es bgs,
// es estimación a partir de bgs»; el coordinador: citado «elaborado a partir de BGS», sin descarga ni cifra impresa)
const NOTA_LEY = { bgs_serie: 'elaborado a partir de BGS', bgs_fossil: 'elaborado a partir de BGS' };
// la cifra impresa, con todos los decimales que guarda la base (sin redondear: es la de la fuente)
const fImp = (v) => (typeof v === 'number' ? v.toLocaleString('es-ES', { maximumFractionDigits: 6 }) : '—');
// factor implícito: PJ por unidad impresa, dicho en la unidad de energía que lo deja legible (PJ, TJ, GJ, MJ o kJ)
const fFac = (pj) => {
  const gj = pj * 1e6, a = Math.abs(gj);
  const [k, u] = a >= 1e9 ? [1e-9, 'EJ'] : a >= 1e6 ? [1e-6, 'PJ'] : a >= 1e3 ? [1e-3, 'TJ'] : a >= 1 ? [1, 'GJ'] : a >= 1e-3 ? [1e3, 'MJ'] : [1e6, 'kJ'];
  return `${(gj * k).toLocaleString('es-ES', { maximumSignificantDigits: 3 })} ${u}`;
};
const span = (a, b) => (a === b ? `${a}` : `${a}-${b}`);
const tramosDe = (ys) => { const out = []; [...ys].sort((a, b) => a - b).forEach((y) => { const u = out[out.length - 1]; if (u && y === u[1] + 1) u[1] = y; else out.push([y, y]); }); return out; };
const spansTxt = (sp, max = 6) => (sp.length > max ? `${sp.slice(0, max).map(([a, b]) => `<span class="fe-nw">${span(a, b)}</span>`).join(', ')} y ${sp.length - max === 1 ? '1 tramo más' : `${sp.length - max} tramos más`}` : sp.map(([a, b]) => `<span class="fe-nw">${span(a, b)}</span>`).join(', '));
const listaY = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);
const mayus = (s) => String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1);
const numL = (v, d = 3) => (v == null || !isFinite(v) ? '—' : v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }));
const sinFechas = (n) => String(n || '').replace(/\s*\([^)]*\)\s*$/, '');
let nPat = 0;
function patron(svg, color = '#fff', op = 0.85) {
  const id = `fep${++nPat}`;
  svg.append('defs').append('pattern').attr('id', id).attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse')
    .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 5).attr('fill', color).attr('opacity', op);
  return `url(#${id})`;
}
// marcas de un eje logarítmico: 1, 2 y 5 por década (CHE, ticksLog)
function ticksLog(y) {
  const [a, b] = y.domain(), out = [];
  for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) [1, 2, 5].forEach((k) => { const v = k * 10 ** e; if (v >= a && v <= b) out.push(v); });
  return out.length > 7 ? out.filter((v) => Math.abs(Math.log10(v) % 1) < 1e-9) : out;
}
// cita de una referencia de la base, sin enlaces ni notas de trabajo (CHE, limpiaCita)
const limpiaCita = (s) => String(s || '').replace(/\s*https?:\/\/\S+(\s*\([^)]*\))?/g, '').replace(/:\s*captura de API anterior a la limpieza local/gi, '')
  .replace(/\s*API repaquetada[^.]*\./gi, '.').replace(/\s*\(por completar\)/gi, '').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ').trim();
// gráficas vivas: se redibujan al cambiar el ancho y desde la función que devuelve cada pieza (CHE, vivo)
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
// ventana de lectura para los elementos HTML con data-tip
let tipHtml = false;
if (!window.__feTip) {
  window.__feTip = true;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('[data-fe-tip]');
    if (el) { tip(el.dataset.feTip, e); tipHtml = true; } else if (tipHtml) { tip(null); tipHtml = false; }
  });
}
// en el móvil las tablas se apilan (una ficha por fila): cada celda lleva el título de su columna
function etiquetarTablas(root) {
  root.querySelectorAll('table.fe-t:not([data-et])').forEach((t) => {
    t.dataset.et = '1';
    if (t.classList.contains('fe-t-per')) return;
    const ths = [...t.querySelectorAll('thead tr:last-child th')].map((th) => th.textContent.trim());
    t.classList.add('fe-apila');
    t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => { if (i && !td.hasAttribute('colspan') && ths[i]) td.dataset.l = ths[i]; }));
  });
}
// grupos de botones del sistema común de VETA (css/veta.css > .seg): cuadrados, borde negro, el elegido con la línea naranja
const pastillas = (grupo, items, sel) => `<div class="seg fe-seg" role="group" data-grupo="${grupo}">${items.map(([k, l, off]) => `<button type="button" data-v="${k}" aria-pressed="${k === sel}"${off ? ' disabled' : ''}>${l}</button>`).join('')}</div>`;
// eje de años con el primero y el último siempre (regla de VETA; wiki.js > ticksAnios)
function ejeAnios(svg, x, y0, W, m) {
  const [a0, a1] = x.domain().map(Math.round);
  const g = svg.append('g').attr('class', 'fe-eje').attr('transform', `translate(0,${y0})`);
  g.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', 0).attr('y2', 0).attr('stroke', '#c9c4b8');
  // el primero centrado y el último alineado a la derecha; fuera las marcas intermedias que choquen con ellos
  const ts = ticksAnios(a0, a1, W - m.l - m.r).filter((a) => a === a0 || a === a1 || (x(a) - x(a0) >= 38 && x(a1) - x(a) >= 48));
  ts.forEach((a) => {
    g.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', 0).attr('y2', 4).attr('stroke', '#c9c4b8');
    g.append('text').attr('x', x(a)).attr('y', 16).attr('text-anchor', a === a1 && a1 !== a0 ? 'end' : 'middle').text(a);
  });
}
// recorta un rótulo largo conservando el paréntesis final, para que «(lectura anterior)» no se pierda
function recorta(s, maxC) {
  if (s.length <= maxC) return s;
  const m = s.match(/^(.*?)(\s*\([^)]*\))$/);
  if (m && m[2].length < maxC - 6) return `${m[1].slice(0, maxC - m[2].length - 1).trimEnd()}…${m[2]}`;
  return `${s.slice(0, maxC - 1)}…`;
}

// ───────── nombres públicos ─────────
const sinFicha = new Map();
function nombres(K) {
  // dos fichas de la base con el mismo nombre (la ONU de 1929-1950, producción y comercio): se distinguen con el nombre largo
  // de wiki.js > FUENTE si lo tiene (CHE hace lo mismo con su lista de fuentes, «repetidas»)
  const cuenta = d3.rollup(Object.values(K.fuentes), (v) => v.length, (f) => f.n);
  const etiquetaFuente = (id) => {
    if (!id) return '';
    const n = K.fuentes[id]?.n;
    if (n) return cuenta.get(n) > 1 && FUENTE[id] && FUENTE[id][1] !== n ? FUENTE[id][1] : n;
    if (FUENTE[id]) return FUENTE[id][1];
    // fuente sin ficha pública en la wiki de la base: no se enseña su código interno; una letra las distingue entre sí
    if (!sinFicha.has(id)) sinFicha.set(id, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[sinFicha.size % 26]);
    return `fuente sin ficha en la wiki de la base (${sinFicha.get(id)})`;
  };
  const etiquetaMetodo = (m) => K.metodos[m] || 'método por documentar';
  const KEY = Object.fromEntries(Object.entries(K.cod_estado).map(([k, v]) => [v, k]));
  const etiquetaEstado = (ch) => K.estados[KEY[ch]]?.t || ESTADO[A_VETA[ch]]?.t || ch;
  const badgeLic = (id) => { const f = K.fuentes[id]; const b = LIC[f?.lic]; return b ? `<span class="fe-lic ${b[1]}" title="${esc(f.lic_t || b[0])}">${b[0]}</span>` : '<span class="fe-lic pend">sin ficha</span>'; };
  return { etiquetaFuente, etiquetaMetodo, etiquetaEstado, KEY, badgeLic };
}
const filasSerie = (s) => (s ? s.v.map((v, i) => ({ y: s.a0 + i, v, e: s.e[i] || '.' })) : []);

// barra de años por estado (CHE, barra100), con los estados comunes de VETA y, dentro, las clases de la base
function barraEstados(cnt, nm, titulo) {
  const porV = {};
  for (const [k, n] of Object.entries(cnt || {})) {
    if (k === 'sin_dato' || !n) continue;
    const v = A_VETA[(nm.K.cod_estado || {})[k]] || '.';
    if (v === '.') continue;
    (porV[v] = porV[v] || { n: 0, det: [] }).n += n;
    porV[v].det.push([k, n]);
  }
  const tot = d3.sum(Object.values(porV), (x) => x.n);
  if (!tot) return '';
  const ks = ORDEN_V.filter((v) => porV[v]);
  const det = (v) => porV[v].det.length > 1 || nm.K.estados[porV[v].det[0][0]]?.t.toLowerCase() !== ESTADO[v].t ? porV[v].det.map(([k, n]) => `${esc(nm.K.estados[k]?.t || k)}: ${num(n)}`).join(' · ') : '';
  return `<div class="fe-b100">${titulo ? `<p class="fe-b100-t">${titulo}</p>` : ''}<div class="fe-b100-barra">${ks.map((v) => `<i style="flex:${porV[v].n} 0 0;background:${colV(v)}" data-fe-tip="${esc(`<b>${ESTADO[v].t}</b><br>${num(porV[v].n)} años · ${pct(porV[v].n / tot)}${det(v) ? `<br><span class="gris">${det(v)}</span>` : ''}`)}"></i>`).join('')}</div>
    <ul class="fe-b100-ley">${ks.map((v) => `<li><i style="background:${colV(v)}"></i><span>${ESTADO[v].t} <b>${pct(porV[v].n / tot)}</b> <em>${num(porV[v].n)} años</em>${det(v) ? `<small>${det(v)}</small>` : ''}</span></li>`).join('')}</ul></div>`;
}

// series comparadas: cada fuente candidata en su color y la serie final en negro (CHE, grafCand)
// o: { soloUsadas, parcial (años), reparto (años), cuota ({anios: Set, de(y), terr(y)}), pais, verFinal, log, nm }
function grafCand(reg, cont, fuentes, final, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = W < 520 ? 250 : 320, m = { t: 24, r: 12, b: 28, l: 56 };
    const verF = o.verFinal !== false;
    const vale = (v) => v != null && (!o.log || v > 0);   // en escala logarítmica, los ceros y negativos no se pueden dibujar
    const fin = final.filter((f) => vale(f.v) && f.e !== '.');
    const todos = [...fuentes.flatMap((s) => s.pts.filter((p) => vale(p[1])).map((p) => [p[0], p[1]])), ...fin.map((f) => [f.y, f.v])];
    if (!todos.length) { cont.innerHTML = '<p class="fe-nota">Sin cifras que dibujar en esta escala.</p>'; return; }
    const x = d3.scaleLinear().domain(d3.extent([...todos, ...final.filter((f) => f.v != null && f.e !== '.').map((f) => [f.y])], (p) => p[0])).range([m.l, W - m.r]);
    if (x.domain()[0] === x.domain()[1]) x.domain([x.domain()[0] - 1, x.domain()[1] + 1]);
    const yMax = d3.max(todos, (p) => p[1]);
    const y = o.log
      ? d3.scaleLog().domain([d3.min(todos, (p) => p[1]) * 0.8, yMax * 1.25]).range([H - m.b, m.t])
      : d3.scaleLinear().domain([Math.min(0, d3.min(todos, (p) => p[1])), yMax * 1.05 || 1]).nice().range([H - m.b, m.t]);
    const tv = o.log ? ticksLog(y) : y.ticks(5);
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img')
      .attr('aria-label', `Series comparadas: ${fuentes.length} fuentes y la serie final`);
    const rayas = patron(svg, '#cfc6b3', 1);
    const gy = svg.append('g').attr('class', 'fe-eje');
    tv.forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(fPJ(v));
    });
    svg.append('text').attr('class', 'fe-rotulo').attr('x', m.l).attr('y', 12).text(o.log ? 'PJ (escala logarítmica)' : 'PJ');
    const franja = (ys, fill, op) => tramosDe(ys || []).forEach(([a, b]) => {
      const xa = x(Math.max(a - 0.5, x.domain()[0])), xb = x(Math.min(b + 0.5, x.domain()[1]));
      svg.append('rect').attr('x', xa).attr('width', Math.max(1, xb - xa)).attr('y', m.t).attr('height', H - m.t - m.b).attr('fill', fill).attr('opacity', op);
    });
    franja(o.parcial, '#efe9dc', 0.75);
    franja(o.reparto, rayas, 0.55);
    if (o.cuota) franja([...o.cuota.anios], '#dbe8f6', 0.8);
    const linea = d3.line().x((d) => x(d[0])).y((d) => y(d[1]));
    if (!o.soloUsadas) {
      fuentes.slice().sort((a, z) => a.elegida - z.elegida).forEach((s) => {
        const segs = [];
        const ok = s.pts.filter((p) => !s.aviso?.has(p[0]) && vale(p[1]));
        ok.forEach((p, i) => {
          const c = !!o.cuota?.anios.has(p[0]), q = ok[i - 1], sg = segs[segs.length - 1];
          if (i && p[0] === q[0] + 1 && sg.c === c) sg.pts.push(p);
          else {
            if (i && p[0] === q[0] + 1) segs.push({ c: true, pts: [q, p], union: true });
            segs.push({ c, pts: [p] });
          }
        });
        segs.forEach((sg, k) => {
          if (sg.pts.length > 1) svg.append('path').attr('d', linea(sg.pts)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.elegida ? 1.8 : 1.3).attr('stroke-opacity', s.elegida ? 0.95 : 0.85).attr('stroke-dasharray', sg.c ? '4 2.5' : null);
          else if (!segs[k - 1]?.union) svg.append('circle').attr('cx', x(sg.pts[0][0])).attr('cy', y(sg.pts[0][1])).attr('r', 2.2).attr('fill', 'none').attr('stroke', s.color);
        });
        s.pts.filter((p) => s.aviso?.has(p[0]) && vale(p[1])).forEach((p) => svg.append('circle').attr('cx', x(p[0])).attr('cy', y(p[1])).attr('r', 2).attr('fill', '#fff').attr('stroke', s.color).attr('stroke-dasharray', '1.5 1.2'));
      });
    }
    if (verF) {
      let cur = null;
      const trs = [];
      final.forEach((f) => {
        if (!vale(f.v) || f.e === '.') { cur = null; return; }
        const d = CLASE(f.e);
        if (!cur || cur.d !== d) { const prev = cur && cur.pts[cur.pts.length - 1]; cur = { d, pts: prev ? [prev] : [] }; trs.push(cur); }
        cur.pts.push([f.y, f.v]);
      });
      trs.forEach((tr) => {
        if (tr.pts.length > 1) svg.append('path').attr('d', linea(tr.pts)).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.5).attr('stroke-dasharray', DASH[tr.d]).attr('stroke-linejoin', 'round');
        else svg.append('circle').attr('cx', x(tr.pts[0][0])).attr('cy', y(tr.pts[0][1])).attr('r', 1.8).attr('fill', TINTA);
      });
    }
    fuentes.forEach((s) => s.pts.filter((p) => p[2] && vale(p[1])).forEach((p) => svg.append('circle').attr('cx', x(p[0])).attr('cy', y(p[1])).attr('r', 3.8).attr('fill', s.color).attr('stroke', '#fff').attr('stroke-width', 0.9)));
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0]));
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        const f = final.find((q) => q.y === yr);
        let h = `<b>${yr}</b>`;
        if (verF && f && f.v != null && f.e !== '.') h += `<div>Serie final: <b class="n">${fPJ(f.v)}</b> PJ<br><span class="gris">${esc(o.nm.etiquetaEstado(f.e))}</span></div>`;
        if (o.reparto?.includes(yr)) h += '<div class="gris">Serie final repartida desde un territorio mayor, sin cifras de fuente de ese territorio que dibujar con la cuota</div>';
        if (o.cuota?.anios.has(yr)) h += `<div class="gris">Fuentes de ${esc(o.cuota.terr(yr) || 'el territorio mayor')} × ${numL(100 * o.cuota.de(yr), 1)} % (cuota de ${esc(o.pais)} que declara la base)</div>`;
        fuentes.map((s) => [s, s.pts.find((p) => p[0] === yr)]).filter(([, p]) => p).sort((a, z) => z[1][2] - a[1][2])
          .forEach(([s, p]) => {
            h += `<div><i class="fe-tc" style="background:${s.color}"></i>${esc(s.label)}: <b class="n">${fPJ(p[1])}</b> PJ${p[2] ? ' · <b>elegida</b>' : ''}`;
            // la cifra tal como la imprime la fuente, con su unidad (Juan, 9-dic-2026); con cuota, es la de todo el territorio mayor
            if (p[4] != null) {
              // sin licencia redistribuible, la unidad sí y la cifra impresa no (LICENCIAS-FOSILES-D-0212 C)
              h += p[3] != null
                ? `<br><span class="gris fe-imp">impresa: ${fImp(p[3])} ${esc(o.u?.[p[4]] || 'sin unidad')}${o.cuota?.anios.has(yr) ? ` (de ${esc(o.cuota.terr(yr) || 'todo el territorio mayor')})` : ''}`
                : `<br><span class="gris fe-imp">impresa en ${esc(o.u?.[p[4]] || 'sin unidad')} (su licencia no deja reproducir la cifra)`;
              // factor implícito (PJ de la fuente ÷ cifra impresa, cuenta de VETA) y paso de poder calorífico superior a inferior
              const fx = [p[5] != null ? `factor implícito ${fFac(p[5])} por unidad impresa` : '', p[6] ? `× ${numL(p[6], 2)} de poder calorífico superior a inferior` : ''].filter(Boolean);
              if (fx.length) h += `<br>${fx.join(' · ')}`;
              h += '</span>';
            }
            h += '</div>';
          });
        tip(h, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// deduplicación: cada fila una fuente; color, los años en que es la elegida; gris, los años con cifra que no se usa (CHE, matrizElegidas)
function matrizElegidas(reg, cont, fuentes, o = {}) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), estrecha = W < 520, fila = 14, fs = estrecha ? 10.5 : 11.5;
    const encima = estrecha ? fs + 3 : 0, gap = 5, paso = fila + gap + encima;
    const lab = estrecha ? 0 : Math.min(270, W * 0.36);
    const maxC = Math.floor((lab - 10) / (fs * 0.56));
    const anios = fuentes.flatMap((s) => s.pts.map((p) => p[0]));
    const x0 = d3.min(anios), x1 = d3.max(anios);
    const H = fuentes.length * paso + 26;
    const x = d3.scaleLinear().domain([x0, x1 + 1]).range([lab + 2, W - 6]);
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Fuentes elegidas y no elegidas, año a año');
    fuentes.forEach((s, i) => {
      const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
      const txt = estrecha ? s.label : recorta(s.label, maxC);
      g.append('text').attr('x', estrecha ? 2 : lab - 8).attr('y', estrecha ? -3 : fila - 3).attr('text-anchor', estrecha ? 'start' : 'end').attr('class', 'fe-rot').attr('font-size', fs).text(txt).append('title').text(s.label);
      g.append('rect').attr('x', lab + 2).attr('y', 0).attr('width', W - 8 - lab).attr('height', fila).attr('fill', '#faf8f3');
      s.pts.forEach((p) => {
        g.append('rect').attr('x', x(p[0])).attr('y', 1).attr('width', Math.max(0.8, x(p[0] + 1) - x(p[0]) - 0.3)).attr('height', fila - 2)
          .attr('fill', p[2] ? (o.colorDe ? o.colorDe(s, p) : s.color) : GRIS_F)
          .on('pointermove', (ev) => tip(o.tipDe ? o.tipDe(s, p) : `<b>${esc(s.label)}</b><br>${p[0]}${p[1] != null ? ` · ${fPJ(p[1])} PJ` : ''}<br>${p[2] ? 'cifra elegida' : 'tiene cifra, no se usa'}`, ev))
          .on('pointerleave', () => tip(null));
      });
    });
    const xe = d3.scaleLinear().domain([x0, x1]).range([x(x0), x(x1 + 1) - 1]);
    ejeAnios(svg, xe, fuentes.length * paso + 4, W, { l: lab + 2, r: 6 });
  });
}

// tira de la serie final, año a año, coloreada por estado (CHE, tiras), con el método de relleno de cada tramo
function tiraFinal(reg, cont, final, rell, nm) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const fs0 = final.filter((f) => f.e !== '.');
    if (!fs0.length) { cont.innerHTML = '<p class="fe-nota">Sin cifras.</p>'; return; }
    const W = Math.max(280, cont.clientWidth), fila = 16, H = fila + 30, m = { l: 2, r: 6 };
    const x0 = fs0[0].y, x1 = fs0[fs0.length - 1].y;
    const x = d3.scaleLinear().domain([x0, x1 + 1]).range([m.l, W - m.r]);
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Estado de la serie final año a año');
    svg.append('rect').attr('x', m.l).attr('y', 0).attr('width', W - m.l - m.r).attr('height', fila).attr('fill', '#fff').attr('stroke', '#dcd7cc').attr('stroke-width', 0.6);
    const metodoDe = (y) => rell.find((r) => y >= r.a0 && y <= r.a1);
    const fs = final.filter((f) => f.y >= x0 && f.y <= x1);
    let ini = null;
    fs.forEach((f, k) => {
      const sig = fs[k + 1];
      if (ini == null) ini = f;
      const mf = metodoDe(f.y), ms = sig && metodoDe(sig.y);
      if (!sig || sig.e !== f.e || mf !== ms) {
        if (f.e !== '.') {
          const v = A_VETA[f.e];
          const h = `<b>${ini.y === f.y ? f.y : `${ini.y}-${f.y}`}</b><br>${esc(nm.etiquetaEstado(f.e))}<br><span class="gris">en VETA: ${ESTADO[v].t}</span>${mf ? `<br>Relleno: ${esc(mf.exp || nm.etiquetaMetodo(mf.met))}` : ''}`;
          svg.append('rect').attr('x', x(ini.y)).attr('y', 0.5).attr('width', Math.max(0.8, x(f.y + 1) - x(ini.y))).attr('height', fila - 1).style('fill', colV(v)).attr('shape-rendering', 'crispEdges')
            .on('pointermove', (ev) => tip(h, ev)).on('pointerleave', () => tip(null));
        }
        ini = null;
      }
    });
    const xe = d3.scaleLinear().domain([x0, x1]).range([x(x0), x(x1 + 1) - 1]);
    ejeAnios(svg, xe, fila + 4, W, m);
  });
}

// tarjeta de un ejemplo «ver en la fuente» (CHE, tarjetaEj)
function tarjetaEj(e, nm, grande = false) {
  const fuente = nm.etiquetaFuente(e.fu);
  const serie = `${nomC(e.c)} · ${nomF(e.f)}`;
  const lugar = e.pag ? `p. ${e.pag} del PDF` : '';
  const cifra = e.cifra == null ? '—' : Math.abs(e.cifra) >= 1000 ? num(e.cifra, 0) : e.cifra.toLocaleString('es-ES', { maximumSignificantDigits: 6 });
  const pie = `${esc(fuente)}${lugar ? ' · ' + lugar : ''} · ${serie} · ${e.anio}: cifra impresa ${cifra} ${esc(e.unidad)}${e.via ? ` (${esc(e.via)})` : ''}`;
  const cuerpo = `<span class="fe-ej-v">${cifra}</span><span class="fe-ej-u">«${esc(e.unidad || 'sin unidad en la fila')}»</span>
    <span class="fe-ej-p">${serie} · ${e.anio}</span><span class="fe-ej-f">${esc(fuente)}${lugar ? ` · ${lugar}` : ''}</span>${e.via ? `<span class="fe-ej-r">${esc(e.via)}</span>` : ''}`;
  if (e.img) return `<button type="button" class="fe-ej con-img${grande ? ' grande' : ''}" data-pagina="${RUTA}${esc(e.img)}" data-pie="${esc(pie)}"><img src="${RUTA}${esc(e.img)}" alt="${esc(pie)}" loading="lazy">${cuerpo}<span class="fe-ej-ver">ver la página</span></button>`;
  return `<div class="fe-ej">${cuerpo}</div>`;
}
function abrirPagina(src, pie) {
  const m = document.createElement('div');
  m.className = 'fe-visor';
  m.setAttribute('role', 'dialog');
  m.innerHTML = `<div class="fe-visor-caja"><button type="button" class="btn fe-visor-x" aria-label="Cerrar">×</button><img src="${esc(src)}" alt="${esc(pie)}"><p>${pie}</p></div>`;
  const cerrar = () => { m.remove(); document.removeEventListener('keydown', teclas); };
  const teclas = (e) => { if (e.key === 'Escape') cerrar(); };
  m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('.fe-visor-x')) cerrar(); });
  document.addEventListener('keydown', teclas);
  document.body.append(m);
}

// ═══════════════════════════════════════════════ por país ═══════════════════════════════════════════════
// Una serie (combustible × flujo): las secciones 1-6 de parteEnergia de CHE (sin «Del petajulio al CO2», la ficha escrita y
// las comparaciones), más los empalmes que declara la base para esa serie.
function pintaSerie(caja, D, nm, t, c, fl, reg, est) {
  const k = `${c}|${fl}`;
  const del = (arr) => (arr || []).filter((r) => r.c === c && r.f === fl);
  const b = D.bloques.find((x) => x.c === c && x.f === fl);
  const nomSerie = `${nomC(c)} · ${nomF(fl)}`;
  const fuentes = del(D.fuentes).sort((a, z) => a.a0 - z.a0);
  const totPJ = d3.sum(fuentes, (r) => r.pj);
  const cands = del(D.candidatas).sort((a, z) => a.a0 - z.a0);
  const rell = del(D.relleno).sort((a, z) => a.a0 - z.a0);
  const front = del(D.fronteras).sort((a, z) => a.a0 - z.a0);
  const emp = del(D.empalmes);
  const candS = D.cand[k] || {};
  const parcialY = (D.cand._parcial || {})[k] || [];
  const cuotaS = (D.cand._cuota || {})[k] || null;
  const avisoS = (D.cand._aviso || {})[k] || {};
  const rest = new Set((D.cand._rest || {})[k] || []);
  const N = t.nombre.replace(/ \(.*\)$/, '');
  const enTramo = (lista, y) => (lista || []).find(([a, z]) => y >= a && y <= z)?.[2] ?? null;
  const cuotaO = cuotaS?.anios?.length ? { anios: new Set(cuotaS.anios), de: (y) => enTramo(cuotaS.cuota, y), terr: (y) => enTramo(cuotaS.territorio, y) } : null;
  const terrs = cuotaS ? [...new Set(cuotaS.territorio.map((r) => r[2]))] : [];
  const terrCorto = terrs.length ? `${sinFechas(terrs[0])}${new Set(terrs.map(sinFechas)).size > 1 ? '…' : ''}` : '';
  const LEY_CUOTA = cuotaO ? `a trazos, sobre azul: fuente de ${terrCorto} × cuota de ${N}` : '';
  const final = filasSerie(D.series[k]);
  const ejemplos = D.ejemplos || [];
  const ejB = ejemplos.filter((e) => e.c === c && e.f === fl);
  const ejImg = ejemplos.filter((e) => e.img && e.c === c);
  const idsC = Object.keys(candS).sort((a, z) => (candS[a][0]?.[0] ?? 9999) - (candS[z][0]?.[0] ?? 9999));
  const conCifra = new Set(fuentes.map((r) => r.id));
  const elegidas = [...new Set([...idsC.filter((id) => candS[id].some((p) => p[2]) || conCifra.has(id)), ...fuentes.map((r) => r.id)])];
  const sinCand = fuentes.filter((r) => !candS[r.id]).map((r) => nm.etiquetaFuente(r.id) || r.lab);
  const colorF = (id) => (elegidas.includes(id) ? (elegidas.indexOf(id) < PAL_F.length ? PAL_F[elegidas.indexOf(id)] : OTRA_F) : GRIS_F);
  const finalY = new Map(final.filter((f) => f.v != null && f.e !== '.').map((f) => [f.y, f.v]));
  const finalE = new Map(final.filter((f) => f.v != null && f.e !== '.').map((f) => [f.y, f.e]));
  const repY = [...new Set(front.filter((r) => /^reparto/.test(r.met || '')).flatMap((r) => d3.range(r.a0, r.a1 + 1)))].filter((y) => finalY.has(y) && !cuotaO?.anios.has(y));
  const igualF = (a, z) => z != null && a != null && (z === 0 ? a === 0 : Math.abs(a / z - 1) <= 0.005);
  const conAviso = (id, y) => avisoS[id]?.anios.includes(y);
  // qué se ve: recuentos sobre las cifras dibujadas (CHE, parteEnergia > lectura)
  const lectura = (() => {
    let nPts = 0, nEl = 0, nReesc = 0, nNoIg = 0;
    const razObs = [];
    idsC.forEach((id) => candS[id].forEach(([y, v, el]) => {
      nPts++;
      const fv = finalY.get(y), fe = finalE.get(y);
      if (el) {
        nEl++;
        if (fe === 'r') nReesc++;
        else if ((fe === 'o' || fe === 's') && fv > 0 && !parcialY.includes(y)) razObs.push(v / fv);
      } else if (igualF(v, fv)) nNoIg++;
    }));
    const pares = [];
    idsC.forEach((a, i) => idsC.slice(i + 1).forEach((z) => {
      const B = new Map(candS[z].map((p) => [p[0], p[1]]));
      const com = candS[a].filter((p) => B.has(p[0]) && !(p[2] && candS[z].find((q) => q[0] === p[0])?.[2]));
      if (com.length < 10) return;
      const n = com.filter((p) => igualF(p[1], B.get(p[0]))).length;
      if (n / com.length >= 0.9) pares.push({ a, z, n, m: com.length });
    }));
    pares.sort((p, q) => q.n - p.n);
    const distintas = razObs.filter((r) => Math.abs(r - 1) > 0.005);
    const otroFactor = razObs.length >= 10 && distintas.length > razObs.length / 2;
    let s = `<b>Qué se ve.</b> ${num(nPts)} cifras de ${idsC.length} fuentes, cada una tal como la publica su fuente, pasada a petajulios y sin reescalar.`;
    if (cuotaO) s += ` En los años sobre azul, la cifra es la del territorio mayor multiplicada por la cuota de ${esc(N)} que declara la base: es lo que entra en la serie final.`;
    if (nEl && otroFactor) s += ` En ${num(nEl)} de ellas la fuente es la elegida (punto grande): es la cifra que entra en la serie final.`;
    else if (nEl) s += ` En ${num(nEl)} de ellas la fuente es la elegida (punto grande): esa cifra es la de la serie final, así que coincide con la línea negra por construcción${nReesc ? `, salvo en ${nReesc === 1 ? 'un año' : `${num(nReesc)} años`} en que la serie final está reescalada para empalmar fuentes y se separa un poco` : ''}.`;
    if (nNoIg) s += ` Otras ${num(nNoIg)} cifras de fuentes no elegidas coinciden con la serie final a menos del 0,5 %: hay fuentes que copian a otras o que salen de la misma estadística${pares.length ? ` (por ejemplo, ${esc(nm.etiquetaFuente(pares[0].a))} y ${esc(nm.etiquetaFuente(pares[0].z))} dan la misma cifra en ${pares[0].n} de ${pares[0].m} años comunes)` : ''}.`;
    if (otroFactor) s += ` En ${distintas.length} de ${razObs.length} años elegidos sin reescalar, la cifra de la fuente elegida y la serie final no coinciden (razón mediana ${numL(d3.median(razObs), 3)}): la base pasa esa cifra a petajulios con otro factor que la serie final; está por aclarar.`;
    if (rest.size) s += ` VETA es una copia local: como en la copia local de CHE, se dibujan completas también las fuentes cuya licencia no permite publicar su serie (marcadas en la leyenda).`;
    return s;
  })();
  const partes = (txt) => String(txt || '').split(/;\s*/).map((x) => x.trim()).filter(Boolean);
  const DE_ELEGIDA = { 'Había otra fuente antes en el orden de fuentes.': 'Es la primera, en el orden de fuentes firmado, de las que tienen cifra en esos años.', 'Una sola fuente con cifra.': 'Única fuente con cifra en esos años.' };
  const tablaFrente = idsC.map((id) => {
    const pts = candS[id], lab = nm.etiquetaFuente(id);
    const dif = pts.filter((q) => finalY.get(q[0]) > 0 && !conAviso(id, q[0])).map((q) => q[1] / finalY.get(q[0]) - 1);
    const med = dif.length ? d3.median(dif) : null;
    const nEl = pts.filter((q) => q[2]).length;
    const labB = nm.K.fuentes[id]?.n || lab;   // en las tablas de la wiki van los nombres de la base
    const filasEl = cands.filter((r) => partes(r.eleg).includes(labB));
    const filasCon = cands.filter((r) => partes(r.cands).includes(labB));
    let porque;
    if (filasEl.length) porque = [...new Set(filasEl.map((r) => DE_ELEGIDA[r.motivo] || r.motivo).filter(Boolean))].slice(0, 3).map(esc).join(' · ');
    else if (filasCon.length) {
      const manda = [...new Set(filasCon.flatMap((r) => partes(r.eleg)))].filter((x) => x !== labB);
      porque = manda.length ? `No se elige: en sus años manda ${esc(manda.slice(0, 3).join('; '))}, por el orden de fuentes firmado.` : 'No se elige.';
    } else porque = nEl ? 'Única fuente con cifra en esos años.' : 'No se elige: sus años los cubre otra fuente o quedan fuera de la serie.';
    const ys = pts.map((p) => p[0]);
    const av = avisoS[id] ? `<br><small class="fe-nota">Aviso de la base (${spansTxt(tramosDe(avisoS[id].anios), 3)}): ${esc(avisoS[id].texto)}. Esos años se dibujan huecos y quedan fuera de la diferencia.</small>` : '';
    const rs = rest.has(id) ? '<br><small class="fe-nota">licencia restringida: su serie completa no se publicaría</small>'
      : NOTA_LEY[id] ? `<br><small class="fe-nota">${esc(NOTA_LEY[id])}</small>` : '';
    return `<tr><td><i class="fe-cuad" style="background:${colorF(id)}"></i>${esc(lab)}${rs}${av}</td><td class="n">${span(ys[0], ys[ys.length - 1])} · ${ys.length}</td><td class="n">${nEl || '—'}</td><td class="n">${med == null ? '—' : `${med >= 0 ? '+' : '−'}${num(Math.abs(100 * med), 1)} %`}</td><td>${porque}</td></tr>`;
  }).join('');
  const parcialTxt = parcialY.length ? ` En ${spansTxt(tramosDe(parcialY), 6)} la serie final suma varios territorios del país de hoy; las fuentes se dibujan para el territorio principal (franja clara).` : '';
  const repartoTxt = repY.length ? ` En ${spansTxt(tramosDe(repY), 4)} la serie final es la parte de este país en un territorio histórico mayor, repartida con una cuota (véase «Fronteras de hoy»), y no hay cifras de fuente de ese territorio que dibujar con la cuota (franja rayada).` : '';
  const cuotaTxt = cuotaO ? (() => {
    const cs = cuotaS.cuota.map((r) => r[2]), lo = d3.min(cs), hi = d3.max(cs);
    const rango = lo === hi ? `${numL(100 * lo, 1)} %` : `${numL(100 * lo, 1)}–${numL(100 * hi, 1)} %`;
    return ` <b>${esc(LEY_CUOTA)}.</b> En ${spansTxt(tramosDe(cuotaS.anios), 4)} la serie final de ${esc(N)} es su parte de un territorio histórico mayor (${esc(terrs.join('; '))}): cada fuente de ese territorio se dibuja a trazos, multiplicada por la cuota de ${esc(N)} que declara la base para ese año (${rango}). Así se ve de dónde sale la cifra.`;
  })() : '';
  const n = (x) => `<span class="fe-n">${x}</span>`;
  const esCons = fl === 'apparent_consumption';
  const empTxt = emp.length ? emp.map((e) => {
    const anc = e.ancla ? e.ancla.split('+').map((a) => esc(nm.etiquetaFuente(a))).join(' y ') : '';
    const sol = e.solape?.length ? spansTxt(tramosDe(e.solape), 4) : '';
    const que = e.tipo === 'bruta' ? `Cifra bruta de ${esc(nm.etiquetaFuente(e.fu))} pasada a gas comercializado con la razón de ${sol} entre la serie y ${anc}`
      : `${esc(nm.etiquetaFuente(e.fu))} reescalada al nivel de ${anc || 'la fuente que manda después'}`;
    return `<tr><td class="fe-anios">${spansTxt(e.tramos, 4)}</td><td>${que}</td><td class="n">${numL(e.razon, 3)}</td><td class="n">${sol || '—'}</td><td class="n">${e.n}</td></tr>`;
  }).join('') : '';

  caja.innerHTML = `
    <div class="fe-serie-cab"><h4>${nomSerie}</h4>${b ? `<span class="fe-nota">${b.a0}-${b.a1} · ${num(b.n)} años en la serie</span>` : ''}</div>
    ${b ? barraEstados(b.cnt, nm, 'Años de la serie según el estado de la cifra') : ''}

    <h5 class="fe-sec">${n(1)}Las fuentes, una a una</h5>
    ${b?.frase ? `<p>${esc(b.frase)}</p>` : ''}
    ${fuentes.length ? `<div class="fe-tabla"><table class="fe-t"><thead><tr><th>Fuente</th><th class="n">Años</th><th class="n">Años con cifra elegida</th><th class="n">PJ</th><th class="n">Parte de los PJ</th><th>Licencia</th></tr></thead><tbody>
      ${fuentes.map((r) => { const F = nm.K.fuentes[r.id] || {}; const det = [F.cita ? `<b>Referencia:</b> ${esc(limpiaCita(F.cita))}` : '', F.via ? `<b>Cómo se leyó:</b> ${esc(F.via)}` : '', F.err ? `<b>Error de lectura:</b> ${esc(F.err)}` : ''].filter(Boolean).join('<br>'); return `<tr class="fe-f"><td><i class="fe-cuad" style="background:${colorF(r.id)}"></i>${esc(nm.etiquetaFuente(r.id) || r.lab)}</td><td class="n">${span(r.a0, r.a1)}</td><td class="n">${r.n}</td><td class="n">${fPJ(r.pj)}</td><td class="n">${totPJ ? pct(r.pj / totPJ) : '—'}</td><td>${nm.badgeLic(r.id)}</td></tr>${det ? `<tr class="fe-fdet"><td colspan="6">${det}</td></tr>` : ''}`; }).join('')}
      </tbody></table></div>` : `<p class="fe-nota">${esCons ? 'El consumo aparente no se lee en ninguna fuente: la base lo calcula con la producción, el comercio, los búnkeres y las existencias de las demás series.' : 'Ninguna fuente aporta cifras a esta serie.'}</p>`}

    <h5 class="fe-sec">${n(2)}Series comparadas: todas las fuentes y la serie final</h5>
    ${idsC.length ? `<p>Cada línea de color es la serie de una fuente: su cifra impresa (sale al pasar el ratón, con la unidad en que la imprime la fuente; de las fuentes cuya licencia no deja reproducir sus cifras, solo la unidad) pasada por la base a petajulios de poder calorífico inferior. Las toneladas pasan con el poder calorífico de ese combustible en ese país y ese año; las cifras en energía, cambiando de unidad y, si la fuente da poder calorífico superior, pasándolo a inferior (× 0,95 en carbón y petróleo, × 0,9 en gas). Ninguna línea de fuente está reescalada: si varias coinciden, es que sus cifras impresas coinciden. El factor implícito del recuadro (petajulios de la fuente ÷ cifra impresa) es una cuenta de VETA hasta que la base dé el factor de cada cifra con su origen. Los puntos marcan los años en que esa fuente es la elegida. La línea negra es la serie final de la base, con empalmes, relleno de huecos y fronteras de hoy (a trazos donde está estimada). Pulse una fuente en la leyenda, o la serie final, para ocultarla o volver a verla.</p>
      <div class="fe-ctl">${pastillas('vs', [['completas', 'series completas'], ['usadas', 'solo los años en que se usan']], est.vs)}${pastillas('esc', [['log', 'logarítmica'], ['lineal', 'lineal']], est.log ? 'log' : 'lineal')}<p class="fe-nota fe-modo-nota" hidden></p></div>
      <figure class="fe-graf"><div class="fe-ley-f"></div><div class="fe-lienzo fe-g-cand"></div>
      <figcaption class="fe-pie">${idsC.length} fuentes con cifra en estas fronteras; ${idsC.filter((id) => elegidas.includes(id)).length} aportan cifras a la serie. En gris, las que nunca se eligen.${sinCand.length ? ` Aportan cifras pero no tienen aquí una serie propia que comparar: ${esc(sinCand.join('; '))}. Véase «Fronteras de hoy».` : ''}${parcialTxt}${cuotaTxt}${repartoTxt} En escala logarítmica los ceros y los negativos no se dibujan. Unidad: petajulios (PJ) de poder calorífico inferior; ${NOTA_T}.</figcaption>
      <p class="fe-pie fe-lectura">${lectura}</p></figure>
      <p class="fe-st">Cada fuente frente a la serie final, y por qué se elige o no</p>
      <div class="fe-tabla"><table class="fe-t"><thead><tr><th>Fuente</th><th class="n">Años con cifra</th><th class="n">Años elegida</th><th class="n">Diferencia con la serie final</th><th>Por qué</th></tr></thead><tbody>${tablaFrente}</tbody></table></div>
      <p class="fe-nota">Diferencia: la mediana, en los años en que la fuente y la serie final tienen cifra, de (fuente ÷ serie final − 1), en %. Es una cuenta del visor sobre cifras de la base, como los recuentos de «Qué se ve». El porqué sale de la tabla de deduplicación de la base (sección 4).</p>`
    : `<p class="fe-nota">Esta serie no tiene series por fuente que comparar: ${esCons ? 'el consumo aparente se calcula. Abajo, la serie final.' : 'abajo, la serie final.'}</p>
      <div class="fe-ctl">${pastillas('esc', [['log', 'logarítmica'], ['lineal', 'lineal']], est.log ? 'log' : 'lineal')}</div>
      <figure class="fe-graf"><div class="fe-lienzo fe-g-cand"></div><figcaption class="fe-pie">Serie final de la base (a trazos donde está estimada). En escala logarítmica los ceros y los negativos no se dibujan. Petajulios (PJ); ${NOTA_T}.</figcaption></figure>`}

    <h5 class="fe-sec">${n(3)}Empalmes: dónde se reescala una fuente</h5>
    ${emp.length ? `<p>Donde la serie pasa de una fuente a otra, la base mide la diferencia en los años en que las dos se solapan y, si hace falta, reescala la fuente anterior al nivel de la que manda. La razón y los años de solape son los que declara la base en cada cifra; esas cifras van como «observado y reescalado».</p>
      <div class="fe-tabla"><table class="fe-t"><thead><tr><th>Años reescalados</th><th>Qué se empalma</th><th class="n">Razón</th><th class="n">Años de solape</th><th class="n">Cifras</th></tr></thead><tbody>${empTxt}</tbody></table></div>
      <p class="fe-nota">Razón: el factor por el que la base multiplica la cifra publicada. Con razón media del solape, la base no nombra la fuente que manda.</p>`
    : `<p class="fe-nota">${esCons ? 'El consumo aparente no se empalma: se calcula con sus términos.' : 'En esta serie la base no reescala ninguna fuente: cada cifra elegida entra tal como la publica su fuente.'}</p>`}

    <h5 class="fe-sec">${n(4)}Deduplicación: qué fuente se elige en cada tramo y por qué</h5>
    <p>Cuando varias fuentes dan cifra para el mismo año, manda la primera de un orden de fuentes firmado; las demás quedan como contraste. En la matriz, cada fila es una fuente: el color marca los años en que es la elegida y el gris, los años en que tiene cifra pero no se usa.</p>
    ${idsC.length ? '<figure class="fe-graf"><div class="fe-lienzo fe-g-matriz"></div></figure>' : ''}
    ${cands.length ? `<details class="fe-mas"><summary>Tramos de la base: fuentes con cifra, elegida y motivo (${cands.length})</summary><div class="fe-tabla alto"><table class="fe-t"><thead><tr><th>Años</th><th>Fuentes con cifra</th><th>Elegida</th><th>Motivo</th></tr></thead><tbody>
      ${cands.map((r) => `<tr><td class="fe-anios">${span(r.a0, r.a1)}</td><td>${esc(r.cands).replace(/;\s*/g, '<br>')}</td><td><b>${esc(r.eleg || '—')}</b></td><td>${esc(r.motivo)}</td></tr>`).join('')}
      </tbody></table></div></details>` : '<p class="fe-nota">Sin tramos con varias fuentes.</p>'}

    <h5 class="fe-sec">${n(5)}Relleno de huecos</h5>
    <p>Un hueco solo se rellena con un método declarado, y cada estimación lleva una banda de incertidumbre entre los percentiles 10 y 90, calibrada con una prueba hacia atrás. La franja muestra, año a año, el estado de cada cifra de la serie final, con los colores de VETA; al pasar el ratón, la clase de la base y el método.</p>
    ${final.length ? '<figure class="fe-graf"><div class="fe-lienzo fe-g-tira"></div></figure>' : ''}
    ${rell.length ? `<div class="fe-tabla"><table class="fe-t"><thead><tr><th>Años</th><th>Estado</th><th>Cómo se rellena</th><th>PJ</th></tr></thead><tbody>
      ${rell.map((r) => `<tr><td class="fe-anios">${span(r.a0, r.a1)}</td><td>${esc(r.est_t)}<br><small class="fe-nota">${esc(nm.etiquetaMetodo(r.met))}</small></td><td>${esc(r.exp)}</td><td class="n">${fPJ(r.pj)}</td></tr>`).join('')}
      </tbody></table></div>` : '<p class="fe-nota">Esta serie no tiene años rellenados.</p>'}

    <h5 class="fe-sec">${n(6)}Ver en la fuente</h5>
    ${ejImg.length ? `<p>Páginas del original de las que salen cifras de ${esc(nomC(c).toLowerCase())} de este país. Pulse para ampliar.</p><div class="fe-paginas">${ejImg.map((e) => tarjetaEj(e, nm, true)).join('')}</div>` : ''}
    ${ejB.length ? `<p>Cifras de esta serie y dónde se leen (${ejB.length}):</p><div class="fe-ejs">${ejB.map((e) => tarjetaEj(e, nm)).join('')}</div>`
    : `<p class="fe-nota">${ejemplos.length ? 'Esta serie no tiene ejemplos con página; los hay en otras series del país.' : D.n_ejemplos ? 'Los ejemplos con página de este país son de fuentes cuya licencia no permite reproducir la cifra impresa.' : 'La base todavía no tiene ejemplos con página para este país.'}</p>`}
    ${ejImg.length || ejB.some((e) => e.img === null) ? '<p class="fe-nota">Como en CHE, solo se enseña la página de los escaneos de obra del gobierno de EE. UU.; de las demás fuentes, la cifra impresa y su página.</p>' : ''}`;

  caja.querySelectorAll('[data-pagina]').forEach((el) => el.addEventListener('click', () => abrirPagina(el.dataset.pagina, el.dataset.pie)));
  // gráficas
  const ocultas = new Set();
  const gCand = caja.querySelector('.fe-g-cand');
  const ctlVs = caja.querySelector('[data-grupo="vs"]'), notaModo = caja.querySelector('.fe-modo-nota');
  const actualizaModo = () => {
    if (!ctlVs) return;
    const vis = idsC.filter((id) => !ocultas.has(id));
    const cambia = vis.some((id) => candS[id].some((p) => !p[2]));
    ctlVs.querySelectorAll('button').forEach((x) => { x.disabled = !cambia; });
    notaModo.hidden = cambia;
    notaModo.textContent = cambia ? '' : !vis.length ? 'No hay ninguna fuente visible: las dos vistas son iguales.' : 'Las fuentes que se ven solo tienen cifra en los años en que se usan: las dos vistas son iguales.';
  };
  const pintaCand = () => {
    const capas = idsC.filter((id) => !ocultas.has(id));
    grafCand(reg, gCand, capas.map((id) => ({ id, label: nm.etiquetaFuente(id), color: colorF(id), elegida: elegidas.includes(id), pts: candS[id], aviso: new Set(avisoS[id]?.anios || []) })), final,
      { soloUsadas: est.vs === 'usadas', parcial: parcialY, reparto: repY, cuota: cuotaO, pais: N, verFinal: !ocultas.has('_final'), log: est.log, nm, u: D.cand._u || [] });
    actualizaModo();
  };
  ctlVs?.addEventListener('click', (e) => {
    const bt = e.target.closest('[data-v]:not([disabled])'); if (!bt) return;
    est.vs = bt.dataset.v;
    ctlVs.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === bt));
    pintaCand();
  });
  caja.querySelector('[data-grupo="esc"]')?.addEventListener('click', (e) => {
    const bt = e.target.closest('[data-v]'); if (!bt) return;
    est.log = bt.dataset.v === 'log';
    bt.parentElement.querySelectorAll('[data-v]').forEach((x) => x.setAttribute('aria-pressed', x === bt));
    pintaCand();
  });
  const ley = caja.querySelector('.fe-ley-f');
  if (ley) {
    ley.innerHTML = `<button type="button" class="btn" data-id="_final" aria-pressed="true"><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" stroke="${TINTA}" stroke-width="2"/></svg><span>Serie final de la base</span></button>${idsC.map((id) => `<button type="button" class="btn" data-id="${esc(id)}" aria-pressed="true"><i class="fe-cuad" style="background:${colorF(id)}"></i><span>${esc(nm.etiquetaFuente(id))}${rest.has(id) ? '<small>licencia restringida</small>' : NOTA_LEY[id] ? `<small>${esc(NOTA_LEY[id])}</small>` : ''}</span></button>`).join('')}${cuotaO ? `<span class="fe-ley-cuota"><svg width="26" height="10" aria-hidden="true"><rect x="0" y="0" width="26" height="10" fill="#dbe8f6"/><line x1="0" y1="5" x2="26" y2="5" stroke="${TINTA}" stroke-width="1.8" stroke-dasharray="4 2.5"/></svg><span>${esc(LEY_CUOTA)}</span></span>` : ''}`;
    ley.addEventListener('click', (e) => {
      const bt = e.target.closest('button[data-id]'); if (!bt) return;
      if (ocultas.has(bt.dataset.id)) ocultas.delete(bt.dataset.id); else ocultas.add(bt.dataset.id);
      bt.setAttribute('aria-pressed', !ocultas.has(bt.dataset.id));
      pintaCand();
    });
  }
  if (gCand) pintaCand();
  if (idsC.length) {
    matrizElegidas(reg, caja.querySelector('.fe-g-matriz'), idsC.map((id) => ({ id, label: nm.etiquetaFuente(id), color: colorF(id), pts: candS[id] })));
  }
  if (final.length) tiraFinal(reg, caja.querySelector('.fe-g-tira'), final, rell, nm);
  etiquetarTablas(caja);
}

// total fósil: carbón + petróleo + gas de la base; si un combustible no tiene cifra, el total es una cota mínima (CHE, parteTotal)
function pintaTotal(caja, D, nm, fl, reg) {
  const F = D.total[fl];
  if (!F) { caja.innerHTML = '<p class="fe-nota">Sin total fósil en este flujo.</p>'; return; }
  const comb = COMB.map((x) => x[0]).filter((k) => F.partes[k]);
  const filasT = F.v.map((v, i) => ({ y: F.a0 + i, v, parcial: !!F.parcial[i], faltan: F.faltan[i] || [], e: F.e[i] || '.', partes: Object.fromEntries(comb.map((k) => [k, F.partes[k][i]])) }));
  const conDato = filasT.filter((f) => f.v != null);
  const nParc = conDato.filter((f) => f.parcial).length;
  const falta = (xs) => listaY(xs.map((k) => nomC(k).toLowerCase()));
  const plantilla = nm.K.total_fosil?.parcial || 'Cota mínima: falta {falta}, así que el total real es igual o mayor; no se ha rellenado con cero.';
  const tramosP = [];
  conDato.forEach((f) => {
    if (!f.parcial) return;
    const k = f.faltan.join('|');
    const u = tramosP[tramosP.length - 1];
    if (u && u.k === k && u.b === f.y - 1) u.b = f.y; else tramosP.push({ k, a: f.y, b: f.y, faltan: f.faltan });
  });
  const primerAnio = (k) => { const s = filasSerie(D.series[`${k}|${fl}`]).find((q) => q.v != null && q.e !== '.'); return s ? s.y : null; };
  const empieza = (xs, hasta) => xs.map((k) => { const y = primerAnio(k); return y == null ? `la base no tiene serie de ${nomC(k).toLowerCase()} para este país` : y > hasta ? `la serie de ${nomC(k).toLowerCase()} de la base empieza en ${y}: antes no tiene cifra, ni un cero` : ''; }).filter(Boolean).join('; ');
  const cnt = {};
  conDato.forEach((f) => { const key = Object.entries(nm.K.cod_estado).find(([, v]) => v === f.e)?.[0]; if (key) cnt[key] = (cnt[key] || 0) + 1; });
  const ret = (nm.K.retiradas || []).filter((r) => r.iso === D.iso && r.flujo === fl);
  caja.innerHTML = `<div class="fe-serie-cab"><h4>Total fósil · ${nomF(fl)}</h4><span class="fe-nota">${conDato.length ? `${conDato[0].y}-${conDato[conDato.length - 1].y} · ` : ''}${num(conDato.length)} años</span></div>
    <p>${esc(nm.K.total_fosil?.nota || '')}</p>
    ${nParc ? `<div class="fe-aviso"><b>Cota mínima: algún combustible aún no tiene cifra en la base.</b> En esta serie, ${num(nParc)} de ${num(conDato.length)} años son una cota mínima: la base no tiene cifra (ni un cero) de algún combustible, el total es la suma de los que sí la tienen y la energía de verdad es igual o mayor. Se dibujan en gris punteado y nunca se completan con ceros.</div>` : ''}
    ${ret.length ? `<div class="fe-aviso"><b>Cifra retirada a petición de la base.</b> ${ret.map((r) => `${nomC(r.comb)}, ${r.anio}: ${esc(r.motivo)}`).join(' ')}</div>` : ''}
    ${barraEstados(cnt, nm, 'Años del total según el estado de la cifra')}
    <figure class="fe-graf"><p class="fe-g-tit">El total y sus partes</p><p class="fe-g-sub">Petajulios (PJ); ${NOTA_T}. Áreas: carbón, petróleo y gas; línea: el total, continua si está completo y punteada gris si es una cota mínima. La franja rayada bajo el eje marca los años con cota mínima. Escala lineal: las áreas apiladas no se pueden leer en logarítmica.</p>
      <div class="fe-ley">${comb.map((k) => `<span><i class="fe-cuad" style="background:${COL_COMB[k]}"></i>${nomC(k)}</span>`).join('')}<span><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" stroke="${TINTA}" stroke-width="2.2"/></svg>total completo</span><span><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" stroke="#8a8f98" stroke-width="2" stroke-dasharray="2 3"/></svg>cota mínima</span></div>
      <div class="fe-lienzo fe-g-total"></div></figure>
    ${tramosP.length ? `<p class="fe-st">Años con cota mínima</p><div class="fe-tabla"><table class="fe-t"><thead><tr><th>Años</th><th>Qué falta</th></tr></thead><tbody>
      ${tramosP.map((r) => { const em = empieza(r.faltan, r.b); return `<tr><td class="fe-anios">${span(r.a, r.b)}</td><td>${esc(plantilla.replace('{falta}', falta(r.faltan)))}${em ? `<br><small class="fe-nota">${esc(mayus(em))}.</small>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="fe-nota">Ningún año de esta serie es una cota mínima: todos tienen cifra de los tres combustibles.</p>'}`;
  etiquetarTablas(caja);
  const el = caja.querySelector('.fe-g-total');
  if (!conDato.length) { el.innerHTML = '<p class="fe-nota">Sin cifras.</p>'; return; }
  vivo(reg, el, () => {
    el.innerHTML = '';
    const W = Math.max(280, el.clientWidth), H = W < 520 ? 240 : 290, m = { t: 22, r: 12, b: 44, l: 58 };
    const x = d3.scaleLinear().domain([conDato[0].y, conDato[conDato.length - 1].y]).range([m.l, W - m.r]);
    if (x.domain()[0] === x.domain()[1]) x.domain([x.domain()[0] - 1, x.domain()[1] + 1]);
    const ymin = Math.min(0, d3.min(conDato, (f) => f.v)), ymax = d3.max(conDato, (f) => Math.max(f.v, d3.sum(comb, (k) => Math.max(0, f.partes[k] || 0))));
    const y = d3.scaleLinear().domain([ymin, ymax * 1.05 || 1]).nice().range([H - m.b, m.t]);
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Total fósil y sus partes');
    const rayas = patron(svg, '#8a8f98', 1);
    const gy = svg.append('g').attr('class', 'fe-eje');
    y.ticks(5).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(fPJ(v));
    });
    const datos = conDato.map((f) => { const o = { y: f.y }; comb.forEach((k) => { o[k] = f.partes[k] > 0 ? f.partes[k] : 0; }); return o; });
    d3.stack().keys(comb)(datos).forEach((capa, i) => {
      svg.append('path').datum(capa).attr('fill', COL_COMB[comb[i]]).attr('opacity', 0.78).attr('stroke', '#fff').attr('stroke-width', 0.6)
        .attr('d', d3.area().x((d) => x(d.data.y)).y0((d) => y(d[0])).y1((d) => y(d[1])));
    });
    const tramos = [];
    conDato.forEach((f) => {
      const u = tramos[tramos.length - 1];
      const ult = u && u.pts[u.pts.length - 1];
      if (u && u.p === f.parcial && ult[0] === f.y - 1) u.pts.push([f.y, f.v]);
      else tramos.push({ p: f.parcial, pts: (ult && ult[0] === f.y - 1 ? [ult] : []).concat([[f.y, f.v]]) });
    });
    const linea = d3.line().x((d) => x(d[0])).y((d) => y(d[1]));
    tramos.forEach((tr) => {
      if (tr.pts.length > 1) svg.append('path').attr('d', linea(tr.pts)).attr('fill', 'none').attr('stroke', tr.p ? '#8a8f98' : TINTA).attr('stroke-width', tr.p ? 2 : 2.2).attr('stroke-dasharray', tr.p ? '2 3' : null);
      else svg.append('circle').attr('cx', x(tr.pts[0][0])).attr('cy', y(tr.pts[0][1])).attr('r', 2).attr('fill', tr.p ? '#8a8f98' : TINTA);
    });
    conDato.filter((f) => f.parcial).forEach((f) => svg.append('rect').attr('x', x(f.y)).attr('y', H - m.b + 24).attr('width', Math.max(1, x(f.y + 1) - x(f.y))).attr('height', 9).attr('fill', rayas));
    ejeAnios(svg, x, H - m.b, W, m);
    svg.append('text').attr('class', 'fe-rotulo').attr('x', m.l).attr('y', 12).text('PJ');
    if (nParc) svg.append('text').attr('class', 'fe-rotulo').attr('x', m.l - 6).attr('y', H - m.b + 32).attr('text-anchor', 'end').text('cota');
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0]));
        const f = conDato.find((q) => q.y === yr);
        if (!f) return;
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        let h = `<b>${yr}</b> · total <b class="n">${fPJ(f.v)}</b> PJ<br><span class="gris">${esc(nm.etiquetaEstado(f.e))}</span>`;
        if (f.parcial) h += `<br>${esc(plantilla.replace('{falta}', falta(f.faltan)))}`;
        comb.forEach((k) => { if (f.partes[k] != null) h += `<div><i class="fe-tc" style="background:${COL_COMB[k]}"></i>${nomC(k)}: <b class="n">${fPJ(f.partes[k])}</b></div>`; });
        tip(h, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

// fronteras de un país: tira por serie con el método de cada año y la lista de territorios de la base (CHE, sección 5 de
// parteEnergia, aquí primero y para todas las series del país, como pidió Juan)
function pintaFronteras(caja, D, nm, t, reg) {
  const N = t.nombre.replace(/ \(.*\)$/, '');
  const fr = D.fronteras || [];
  if (!fr.length) { caja.innerHTML = '<p class="fe-nota">La base no tiene tramos de fronteras para este país.</p>'; return; }
  const grupo = (met) => (/^reparto/.test(met) ? 'reparto' : met === 'suma_de_partes' ? 'suma_de_partes' : 'identidad');
  const R = D.fr_resumen?.metodos || {};
  const totA = d3.sum(Object.values(R), (x) => x.n_anios), totPJ = d3.sum(Object.values(R), (x) => x.pj);
  const aR = d3.sum(Object.entries(R).filter(([k]) => /^reparto/.test(k)), ([, x]) => x.n_anios), pR = d3.sum(Object.entries(R).filter(([k]) => /^reparto/.test(k)), ([, x]) => x.pj);
  const aS = R.suma_de_partes?.n_anios || 0, pS = R.suma_de_partes?.pj || 0, aI = R.identidad?.n_anios || 0;
  const cambio = fr.filter((r) => r.cambio);
  const leer = totA ? `De los ${num(totA)} años-serie de ${esc(N)} (cada combustible y flujo por año), ${num(aI)} son el mismo territorio de la base en las fronteras de hoy${aS ? `, ${num(aS)} suman varias partes (${pct(pS / totPJ)} del volumen)` : ''}${aR ? ` y ${num(aR)} son la parte de ${esc(N)} en un territorio mayor, repartida con una cuota (${pct(pR / totPJ)} del volumen de sus series)` : ''}.${cambio.length ? ` En ${cambio.length === 1 ? 'un tramo' : `${cambio.length} tramos`}, el territorio histórico cambió de fronteras y se asigna entero al país de hoy, sin repartir.` : ''}` : '';
  // filas: un territorio de la base y un método, con los años y las series en que se usa
  const G = new Map();
  fr.forEach((r) => {
    const key = `${r.terr}|${r.met}`;
    const g = G.get(key) || { terr: r.terr, met: r.met, met_t: r.met_t, a0: r.a0, a1: r.a1, series: new Set(), cmin: r.cmin, cmax: r.cmax, acuota: new Set(), fcuota: new Set(), lejana: false, cambio: false, notas: new Set(), dist: 0 };
    g.a0 = Math.min(g.a0, r.a0); g.a1 = Math.max(g.a1, r.a1);
    g.series.add(`${COMB.findIndex((x) => x[0] === r.c)}${FLUJO.findIndex((x) => x[0] === r.f)}|${nomC(r.c).toLowerCase()} · ${nomF(r.f)}`);
    if (r.cmin != null) { g.cmin = g.cmin == null ? r.cmin : Math.min(g.cmin, r.cmin); g.cmax = g.cmax == null ? r.cmax : Math.max(g.cmax, r.cmax); }
    if (r.acuota) g.acuota.add(r.acuota);
    if (r.fcuota) g.fcuota.add(r.fcuota);
    g.lejana = g.lejana || r.lejana; g.cambio = g.cambio || r.cambio; g.dist = Math.max(g.dist, r.dist || 0);
    if (r.nota) g.notas.add(r.nota);
    G.set(key, g);
  });
  const filasG = [...G.values()].sort((a, z) => a.a0 - z.a0 || a.terr.localeCompare(z.terr));
  const series = [];
  COMB.forEach(([c]) => FLUJO.forEach(([f]) => { if (fr.some((r) => r.c === c && r.f === f)) series.push([c, f]); }));
  caja.innerHTML = `<p>La base publica cada territorio tal como existía; aquí se lleva a las fronteras de hoy por identidad, suma de partes o reparto con una cuota (como en la metodología de CHE). Los nombres de los territorios son los de la base, con sus fechas.</p>
    ${leer ? `<p class="fe-leer">${leer}</p>` : ''}
    <figure class="fe-graf"><p class="fe-g-tit">Cómo pasa cada serie a las fronteras de hoy, año a año</p>
      <div class="fe-ley">${['identidad', 'suma_de_partes', 'reparto'].filter((g) => fr.some((r) => grupo(r.met) === g)).map((g) => `<span><i class="fe-cuad" style="background:${COL_FR[g]}"></i>${NOM_FR[g]}</span>`).join('')}${cambio.length ? '<span><i class="fe-cuad fe-rayado"></i>identidad con cambio de fronteras</span>' : ''}</div>
      <div class="fe-lienzo fe-g-fr"></div></figure>
    <details class="fe-mas"${filasG.length <= 8 ? ' open' : ''}><summary>Territorios de la base y cómo pasan a ${esc(N)} (${filasG.length})</summary>
    <div class="fe-tabla"><table class="fe-t"><thead><tr><th>Años</th><th>Territorio de la base</th><th>Cómo pasa al país de hoy, y en qué series</th></tr></thead><tbody>
    ${filasG.map((g) => {
      const cuota = g.cmin != null ? `${numL(100 * g.cmin, 1)}${g.cmax !== g.cmin ? `–${numL(100 * g.cmax, 1)}` : ''} %` : '';
      const det = [cuota ? `cuota ${cuota}${g.acuota.size ? ` (de ${[...g.acuota].join(', ')})` : ''}${g.fcuota.size ? `; fuente de la cuota: ${esc([...g.fcuota].join('; '))}` : ''}` : '',
        g.lejana ? `la cuota se toma de un año lejano${g.dist ? ` (hasta ${g.dist} años)` : ''}` : '', g.cambio ? 'el territorio histórico cambió de fronteras y se asigna entero al país de hoy, sin repartir' : '', ...[...g.notas].map(esc)].filter(Boolean);
      return `<tr><td class="fe-anios">${span(g.a0, g.a1)}</td><td>${esc(g.terr)}</td><td><i class="fe-cuad" style="background:${COL_FR[grupo(g.met)]}"></i>${esc(g.met_t || nm.etiquetaMetodo(g.met))}${det.length ? `<br><small class="fe-nota">${mayus(det.join('; '))}.</small>` : ''}<br><small class="fe-series">${g.series.size === series.length ? 'todas sus series' : esc(mayus([...g.series].sort().map((x) => x.split('|')[1]).join(', ')))}</small></td></tr>`;
    }).join('')}</tbody></table></div></details>`;
  etiquetarTablas(caja);
  const el = caja.querySelector('.fe-g-fr');
  vivo(reg, el, () => {
    el.innerHTML = '';
    const W = Math.max(280, el.clientWidth), estrecha = W < 520, fs = estrecha ? 10.5 : 11.5, fila = 12, encima = estrecha ? fs + 3 : 0, gap = 6, paso = fila + gap + encima;
    const lab = estrecha ? 0 : Math.min(230, W * 0.28);
    const x0 = d3.min(fr, (r) => r.a0), x1 = d3.max(fr, (r) => r.a1);
    const x = d3.scaleLinear().domain([x0, x1 + 1]).range([lab + 2, W - 6]);
    const H = series.length * paso + 26;
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', 'Método de fronteras por serie y año');
    const rayas = patron(svg, '#a9a397', 1);
    series.forEach(([c, f], i) => {
      const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
      g.append('text').attr('x', estrecha ? 2 : lab - 8).attr('y', estrecha ? -3 : fila - 2).attr('text-anchor', estrecha ? 'start' : 'end').attr('class', 'fe-rot').attr('font-size', fs).text(`${nomC(c)} · ${nomF(f)}`);
      g.append('rect').attr('x', lab + 2).attr('y', 0).attr('width', W - 8 - lab).attr('height', fila).attr('fill', '#fff').attr('stroke', '#dcd7cc').attr('stroke-width', 0.6);
      fr.filter((r) => r.c === c && r.f === f).forEach((r) => {
        g.append('rect').attr('x', x(r.a0)).attr('y', 0.5).attr('width', Math.max(0.8, x(r.a1 + 1) - x(r.a0))).attr('height', fila - 1).attr('fill', r.cambio ? rayas : COL_FR[grupo(r.met)]).attr('stroke', '#fff').attr('stroke-width', 0.5)
          .on('pointermove', (ev) => tip(`<b>${nomC(c)} · ${nomF(f)}</b><br>${span(r.a0, r.a1)}: ${esc(r.terr)}<br><span class="gris">${esc(r.frase || r.met_t)}</span>`, ev)).on('pointerleave', () => tip(null));
      });
    });
    const xe = d3.scaleLinear().domain([x0, x1]).range([x(x0), x(x1 + 1) - 1]);
    ejeAnios(svg, xe, series.length * paso + 4, W, { l: lab + 2, r: 6 });
  });
}

/**
 * Metodología de la energía fósil de un territorio de VETA (dentro de la pestaña de fósiles de la wiki por país).
 * @param {HTMLElement} div  caja donde se pinta
 * @param {object} t         territorio de idx().territorios (t.id = ISO3 en los países)
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function|null>} función para redibujar (al cambiar el tamaño) o null si no hay nada que enseñar
 */
export async function energiaPais(div, t, ctx) {
  if (!t || t.tipo !== 'pais') { div.innerHTML = ''; return null; }
  const [K, D] = await Promise.all([comun(), cargar(`${RUTA}paises/${encodeURIComponent(t.id)}.json`).catch(() => null)]);
  if (!D || !K.paises[t.id]) { div.innerHTML = ''; return null; }
  const nm = { ...nombres(K), K };
  const reg = [];
  const W0 = K.paises[t.id];
  const N = t.nombre.replace(/ \(.*\)$/, '');
  const pid = t.id.replace(/[^A-Za-z0-9_]/g, '');
  const combs = COMB.filter(([c]) => D.bloques.some((b) => b.c === c));
  const resumenC = (c) => {
    const bs = D.bloques.filter((b) => b.c === c);
    const nf = new Set(D.fuentes.filter((r) => r.c === c).map((r) => r.id)).size;
    const a0 = d3.min(bs, (b) => b.a0), a1 = d3.max(bs, (b) => b.a1);
    const obs = d3.sum(bs, (b) => (b.cnt.observado || 0) + (b.cnt.observado_reescalado || 0) + (b.cnt.observado_sin_solape || 0)), tot = d3.sum(bs, (b) => b.n - (b.cnt.sin_dato || 0));
    return `${a0}-${a1} · ${nf === 1 ? '1 fuente' : `${nf} fuentes`} · ${tot ? pct(obs / tot, 0) : '—'} de los años observados`;
  };
  div.innerHTML = `<section class="fe fe-pais" aria-label="Energía fósil de ${esc(N)}, serie a serie">
    <header class="fe-cab">
      <p class="fe-ante">Energía fósil · cómo se reconstruye cada serie</p>
      <h3 class="fe-tit">De las fuentes a las series de ${esc(N)}</h3>
      <p class="fe-lede">${esc(W0.resumen)}</p>
      <p class="fe-nota">La ficha compara cada cifra de energía con las fuentes disponibles. Versión de las tablas · ${esc(K.version)}. Las cifras van en petajulios (PJ) de poder calorífico inferior: ${NOTA_T}.</p>
      <nav class="fe-indice"><a class="btn" href="#fe-fr-${pid}">Fronteras</a>${combs.map(([c, l]) => `<a class="btn" href="#fe-${c}-${pid}">${l}</a>`).join('')}${Object.keys(D.total).length ? `<a class="btn" href="#fe-total-${pid}">Total fósil</a>` : ''}</nav>
    </header>
    <section class="fe-bloque" id="fe-fr-${pid}"><h4 class="fe-h">Fronteras de hoy</h4><div class="fe-fr"></div></section>
    ${combs.map(([c, l]) => `<details class="fe-comb" id="fe-${c}-${pid}" data-c="${c}"><summary><i style="background:${COL_COMB[c]}"></i><b>${l}</b><span>${resumenC(c)}</span></summary><div class="fe-comb-cuerpo"></div></details>`).join('')}
    ${Object.keys(D.total).length ? `<details class="fe-comb" id="fe-total-${pid}" data-c="total"><summary><i class="fe-tot"></i><b>Total fósil</b><span>carbón + petróleo + gas, de la base</span></summary><div class="fe-comb-cuerpo"></div></details>` : ''}
  </section>`;
  pintaFronteras(div.querySelector('.fe-fr'), D, nm, t, reg);
  const est = { vs: 'completas', log: true };   // escala logarítmica de partida («pon log siempre», brief de la ronda 3)
  const abre = (det) => {
    if (det.dataset.hecho) return;
    det.dataset.hecho = '1';
    const c = det.dataset.c, cuerpo = det.querySelector('.fe-comb-cuerpo');
    const flujos = FLUJO.filter(([f]) => (c === 'total' ? D.total[f] : D.bloques.some((b) => b.c === c && b.f === f)));
    let fl = (flujos.find(([f]) => f === 'production') || flujos[0])[0];
    cuerpo.innerHTML = `<div class="fe-sel">${pastillas('flujo', FLUJO.map(([f, l]) => [f, l, !flujos.some(([g]) => g === f)]), fl)}</div><div class="fe-serie"></div>`;
    const caja = cuerpo.querySelector('.fe-serie');
    const pinta = () => (c === 'total' ? pintaTotal(caja, D, nm, fl, reg) : pintaSerie(caja, D, nm, t, c, fl, reg, est));
    cuerpo.querySelector('[data-grupo="flujo"]').addEventListener('click', (e) => {
      const bt = e.target.closest('button[data-v]:not([disabled])'); if (!bt) return;
      fl = bt.dataset.v;
      bt.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === bt));
      pinta();
    });
    pinta();
  };
  div.querySelectorAll('details.fe-comb').forEach((det) => det.addEventListener('toggle', () => { if (det.open) abre(det); }));
  div.querySelector('.fe-indice').addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault();
    const el = div.querySelector(a.getAttribute('href'));
    if (el?.tagName === 'DETAILS') el.open = true;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // de partida, abierto el primer combustible (para la prueba: ?abre=oil abre ese)
  const pedido = new URLSearchParams(location.search).get('abre');
  const primero = div.querySelector(`details.fe-comb[data-c="${pedido}"]`) || div.querySelector('details.fe-comb');
  if (primero) { primero.open = true; abre(primero); }
  return redibujar(reg);
}

// ═══════════════════════════════════════════════ el mundo ═══════════════════════════════════════════════
// área apilada de cuotas (0-100 %, o hasta el máximo si no se apila todo): series {k, color, label, v:[…]} por año a0…
function areaCuotas(reg, cont, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = o.alto || (W < 520 ? 230 : 280), m = { t: 20, r: 12, b: 28, l: 44 };
    const anios = d3.range(o.a0, o.a1 + 1);
    const tot = anios.map((_, i) => o.total ? o.total[i] : d3.sum(o.capas, (c) => c.v[i] || 0));
    const datos = anios.map((y, i) => { const r = { y, _t: tot[i] }; o.capas.forEach((c) => { r[c.k] = tot[i] > 0 ? (c.v[i] || 0) / tot[i] : 0; }); return r; }).filter((r) => r._t > 0);
    if (!datos.length) { cont.innerHTML = '<p class="fe-nota">Sin cifras.</p>'; return; }
    const pila = d3.stack().keys(o.capas.map((c) => c.k))(datos);
    const ymax = o.cien ? 1 : Math.min(1, (d3.max(pila.at(-1), (d) => d[1]) || 0.01) * 1.15);
    const x = d3.scaleLinear().domain([datos[0].y, datos[datos.length - 1].y]).range([m.l, W - m.r]);
    const y = d3.scaleLinear().domain([0, ymax]).nice().range([H - m.b, m.t]);
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Cuotas por año');
    const gy = svg.append('g').attr('class', 'fe-eje');
    y.ticks(5).forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(`${num(v * 100, ymax < 0.05 ? 1 : 0)} %`);
    });
    pila.forEach((capa, i) => {
      svg.append('path').datum(capa).style('fill', o.capas[i].color).attr('stroke', '#fff').attr('stroke-width', 0.5)
        .attr('d', d3.area().x((d) => x(d.data.y)).y0((d) => y(d[0])).y1((d) => y(d[1])).curve(d3.curveStepAfter));
    });
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0]));
        const r = datos.find((q) => q.y === yr);
        if (!r) return;
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        let h = `<b>${yr}</b>${o.tipCab ? o.tipCab(r, anios.indexOf(yr)) : ''}`;
        o.capas.slice().reverse().forEach((c) => { if (r[c.k] > 0) h += `<div><i class="fe-tc" style="background:${c.color}"></i>${esc(c.label)}: <b class="n">${pct(r[c.k], r[c.k] < 0.01 ? 2 : 1)}</b></div>`; });
        tip(h, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}
// líneas de cuota (0-100 %): series {label, color, dash, v:[…]} por año a0…
function lineasCuota(reg, cont, o) {
  vivo(reg, cont, () => {
    cont.innerHTML = '';
    const W = Math.max(280, cont.clientWidth), H = W < 520 ? 210 : 240, m = { t: 20, r: 12, b: 28, l: 44 };
    const anios = d3.range(o.a0, o.a1 + 1);
    const x = d3.scaleLinear().domain([o.a0, o.a1]).range([m.l, W - m.r]);
    const y = d3.scaleLinear().domain([0, 1]).range([H - m.b, m.t]);
    const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').attr('role', 'img').attr('aria-label', o.aria || 'Cuota por año');
    const gy = svg.append('g').attr('class', 'fe-eje');
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
      gy.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v)).attr('stroke', '#ebe7de');
      gy.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(`${v * 100} %`);
    });
    o.series.forEach((s) => {
      svg.append('path').attr('d', d3.line().defined((d) => d != null && isFinite(d)).x((_, i) => x(anios[i])).y((d) => y(d))(s.v)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.ancho || 2).attr('stroke-dasharray', s.dash || null);
    });
    ejeAnios(svg, x, H - m.b, W, m);
    const regla = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).style('display', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const yr = Math.round(x.invert(d3.pointer(ev)[0])), i = yr - o.a0;
        regla.attr('x1', x(yr)).attr('x2', x(yr)).style('display', null);
        tip(`<b>${yr}</b>${o.series.map((s) => (s.v[i] != null ? `<div><i class="fe-tc" style="background:${s.color}"></i>${esc(s.label)}: <b class="n">${pct(s.v[i])}</b></div>` : '')).join('')}${o.nota ? `<div class="gris">${o.nota(i)}</div>` : ''}`, ev);
      })
      .on('pointerleave', () => { regla.style('display', 'none'); tip(null); });
  });
}

/**
 * La parte del mundo de la metodología de los fósiles: qué está observado y qué estimado, fronteras y un desplegable por
 * combustible con sus fuentes recogidas y tomadas, sus empalmes y su peso en el total fósil.
 * @param {HTMLElement} cont
 * @param {{I: object}} ctx  I = await idx()
 * @returns {Promise<Function>} función para redibujar
 */
export async function fosilesMundo(cont, ctx) {
  const [K, M] = await Promise.all([comun(), mundo()]);
  const I = ctx?.I;
  const nm = { ...nombres(K), K };
  const reg = [];
  const a1v = Math.min(M.a1, I?.prod?.get('fam:fosiles')?.a1_bueno?.produccion ?? M.a1);
  const A0 = M.a0, NY = a1v - A0 + 1;
  const corta = (v) => (v || []).slice(0, NY);
  const nomTerr = (iso) => I?.terr?.get(iso)?.nombre?.replace(/ \(.*\)$/, '') || K.paises[iso]?.n || iso;
  // cuotas de lo observado por periodo (en volumen y en cifras): cuentas del visor sobre la capa de la base
  const parteObs = (comb, fl, med, a, b) => {
    const E = M.estados[`${comb}|${fl}`][med];
    const i0 = a - A0, i1 = Math.min(b, a1v) - A0;
    let obs = 0, tot = 0, est = 0;
    for (const [k, v] of Object.entries(E)) for (let i = i0; i <= i1; i++) { const x = v[i] || 0; tot += x; if (k === 'o' || k === 'r') obs += x; if (k === 'e') est += x; }
    return { obs: tot ? obs / tot : null, est: tot ? est / tot : null };
  };
  const per = [[1850, 1899], [1900, 1949], [1950, a1v]];
  const filaPer = (comb, fl) => per.map(([a, b]) => { const v = parteObs(comb, fl, 'vol', a, b), n = parteObs(comb, fl, 'n', a, b); return `<td class="n">${pct(v.obs, 0)}<small>${pct(v.est, 0)}</small></td><td class="n">${pct(n.obs, 0)}<small>${pct(n.est, 0)}</small></td>`; }).join('');
  const Ct = M.cifras.todos;
  const est = { med: 'vol', fl: 'production', comb: 'todos', frFl: 'production', frComb: 'todos' };
  // volúmenes por familia de unidad, antes y después de 1950
  const famU = (cb, per0) => M.unidades[cb]?.familias?.[per0] || {};
  const parteMasa = (cb, per0) => { const f = famU(cb, per0); const tot = d3.sum(Object.values(f)); return tot ? (f.masa || 0) / tot : null; };
  const nRep = M.n_repartos;
  const rep = M.repartos.filter((r) => r.peso && Object.values(r.peso).some((p) => p >= 0.001)).slice(0, 12);
  const pctP = (p) => (p == null ? '—' : p < 0.001 ? '< 0,1 %' : pct(p, p < 0.01 ? 2 : 1));
  // quién pesa en lo derivado y lo estimado de la extracción mundial (cuenta del visor sobre la capa de la base)
  const CLASE_ES = { suma_de_partes: 'suma de partes', reparto_sucesor: 'reparto entre sucesores', hueco_estimado: 'hueco relleno', derivada: 'cifra calculada desde otras', espejo: 'espejo de los socios', cota_minima: 'cota mínima', sin_asignar: 'sin asignar a ningún país' };
  const quienTxt = per.map(([a, b]) => {
    const Q = M.quien[`todos|${a}`] || {};
    const xs = ['e', 'd'].flatMap((v) => (Q[v] || []).filter((r) => r[2] >= 0.05).slice(0, 2).map((r) => `${v === 'e' ? 'lo estimado' : 'lo derivado'} de ${esc(nomTerr(r[0]))} (${CLASE_ES[r[1]] || r[1]}, ${pct(r[2], 0)} del volumen mundial)`));
    return xs.length ? `en ${a}-${b}, ${listaY(xs)}` : '';
  }).filter(Boolean);
  // lo que la base no asigna a ningún país de hoy: su mayor peso en el mundo (sin la cifra en petajulios del texto de la base)
  const maxSA = (fl) => { const E = M.fronteras[`todos|${fl}`]; if (!E?.sin_asignar) return null; let mx = 0, ym = null; for (let i = 0; i < NY; i++) { const tot = d3.sum(Object.values(E), (v) => v[i] || 0); const s = tot ? (E.sin_asignar[i] || 0) / tot : 0; if (s > mx) { mx = s; ym = A0 + i; } } return ym ? [mx, ym] : null; };
  const saC = maxSA('apparent_consumption'), saP = maxSA('production');
  const saTxt = `${esc(String(K.sin_asignar || '').split(':')[0])}${saC ? `: llegan a pesar el ${pct(saC[0], 1)} del consumo aparente mundial (${saC[1]})${saP ? ` y el ${pct(saP[0], 1)} de la extracción (${saP[1]})` : ''}` : ''}.`;

  cont.innerHTML = `<section class="fe fe-mundo" aria-label="Combustibles fósiles: el mundo">
    <div class="fe-bloque">
      <h3 class="fe-h2">Qué datos hay y cuánto está estimado</h3>
      <p class="fe-lede">La base de combustibles fósiles reúne ${num(Ct.cifras)} cifras de ${Ct.fuentes} fuentes para ${num(Ct.territorios)} territorios, tal como existían en cada época, y de ellas sale una serie por país de hoy (${M.n_paises} países), combustible y flujo, de 1800 a ${M.a1}. Cada cifra lleva su estado: observada en una fuente, observada y reescalada para empalmar, derivada de otras cifras de la base, estimada para rellenar un hueco o cero (impreso o puesto por una regla). Lo que no se sabe queda en blanco, nunca como un cero inventado.</p>
      <div class="fe-kpis">
        <div class="fe-kpi"><b>${pct(parteObs('todos', 'production', 'vol', 1850, 1899).obs, 0)}</b><span>de la extracción mundial de 1850-1899, observada en fuentes (en volumen)</span></div>
        <div class="fe-kpi"><b>${pct(parteObs('todos', 'production', 'vol', 1900, 1949).obs, 0)}</b><span>de la de 1900-1949</span></div>
        <div class="fe-kpi"><b>${pct(parteObs('todos', 'production', 'vol', 1950, a1v).obs, 0)}</b><span>de la de 1950-${a1v}</span></div>
        <div class="fe-kpi"><b>${pct(parteMasa('coal', 'antes'), 0)}</b><span>de las cifras de carbón anteriores a 1950 se imprimieron en masa (toneladas y otras)</span></div>
      </div>
      <figure class="fe-graf"><p class="fe-g-tit">Estado de las cifras del mundo, año a año</p>
        <p class="fe-g-sub">Parte de cada estado en el total mundial: suma de los países de hoy más lo que la base no asigna a ningún país. «En volumen» suma el valor absoluto de cada cifra; «en número de cifras» cuenta casillas (país × año). Son cuotas, sin unidad: el volumen se mide hoy en energía, porque ${NOTA_T}.</p>
        <div class="fe-ctl">${pastillas('med', [['vol', 'en volumen'], ['n', 'en número de cifras']], est.med)}${pastillas('fl', FLUJO.map(([f, l]) => [f, l]), est.fl)}${pastillas('comb', [['todos', 'los tres'], ...COMB.map(([c, l]) => [c, l])], est.comb)}</div>
        <div class="fe-ley">${ORDEN_V.map((v) => `<span><i class="fe-cuad" style="background:${colV(v)}"></i>${ESTADO[v].t}</span>`).join('')}</div>
        <div class="fe-lienzo fe-g-est"></div>
        <figcaption class="fe-pie">Estados de VETA (los mismos de todo el visor). La correspondencia con las clases de la base: observado = cifra de fuente o de fuente sin solape; derivado = calculada, suma de partes, espejo, cota mínima y lo sin asignar; estimado = hueco relleno y reparto entre sucesores.</figcaption></figure>
      <div class="fe-tabla"><table class="fe-t fe-t-per"><thead><tr><th rowspan="2">Lo observado en fuentes <small>(y lo estimado)</small></th>${per.map(([a, b]) => `<th colspan="2">${a}-${b}</th>`).join('')}</tr><tr>${per.map(() => '<th>volumen</th><th>cifras</th>').join('')}</tr></thead><tbody>
        ${[['todos', 'Los tres combustibles'], ...COMB.map(([c, l]) => [c, l])].map(([c, l]) => `<tr><td>${l} · extracción</td>${filaPer(c, 'production')}</tr>`).join('')}
        ${[['todos', 'Los tres combustibles']].map(([c, l]) => `<tr><td>${l} · consumo aparente</td>${filaPer(c, 'apparent_consumption')}</tr>`).join('')}
      </tbody></table></div>
      <p class="fe-nota">Observado: cifra de fuente, con o sin reescalar. Debajo, en pequeño, lo estimado por la base. El consumo aparente casi nunca se observa: la base lo calcula con la producción y el comercio, y sale como derivado.</p>
      ${quienTxt.length ? `<p class="fe-leer">Lo que no sale como observado se concentra en pocos países: ${quienTxt.join('; ')}. El reparto entre sucesores cuenta como estimado aunque el territorio histórico tenga cifra de fuente, y la suma de partes, como derivada (véase «Fronteras», abajo).</p>` : ''}

      <h4 class="fe-h">De la unidad impresa a la energía</h4>
      <p>Las fuentes imprimen toneladas métricas, largas o cortas, quintales, barriles, galones, pies y metros cúbicos, toneladas equivalentes de carbón, BTU o julios: ${num(d3.sum(COMB, ([c]) => M.unidades[c]?.distintas || 0))} rótulos de unidad distintos entre los tres combustibles. La base pasa cada cifra a energía con el poder calorífico de ese combustible en ese país y ese año (como explica la metodología de CHE). Antes de 1950, el ${pct(parteMasa('coal', 'antes'), 0)} de las cifras de carbón y el ${pct(parteMasa('oil', 'antes'), 0)} de las de petróleo se imprimieron en masa: la serie en toneladas llega con la versión 2.4 de la base de fósiles (pedida).</p>
      <figure class="fe-graf"><p class="fe-g-tit">En qué se imprimieron las cifras de fuente</p>
        <p class="fe-g-sub">Cifras de fuente según la familia de su unidad impresa (lectura del rótulo que guarda la base), antes y después de 1950.</p>
        <div class="fe-ley">${Object.keys(COL_U).map((k) => `<span><i class="fe-cuad" style="background:${COL_U[k]}"></i>${NOM_U[k]}</span>`).join('')}</div>
        <div class="fe-unid">${COMB.map(([c, l]) => ['antes', 'despues'].map((p) => { const f = famU(c, p), tot = d3.sum(Object.values(f)); return `<div class="fe-unid-f"><span>${l} · ${p === 'antes' ? 'antes de 1950' : 'desde 1950'}</span><div class="fe-unid-b">${Object.keys(COL_U).filter((k) => f[k]).map((k) => `<i style="flex:${f[k]} 0 0;background:${COL_U[k]}" data-fe-tip="${esc(`<b>${l}, ${p === 'antes' ? 'antes de 1950' : 'desde 1950'}</b><br>${NOM_U[k]}: ${num(f[k])} cifras · ${pct(f[k] / tot)}`)}"></i>`).join('')}</div><em>${num(tot)}</em></div>`; }).join('')).join('')}</div></figure>
    </div>

    <div class="fe-bloque">
      <h3 class="fe-h2">Fronteras: de los territorios de cada época a los países de hoy</h3>
      <p>La base publica cada territorio tal como existía; para dar una serie por país de hoy, cada cifra pasa por identidad (el territorio es el país de hoy), suma de partes (varios territorios forman un país de hoy) o reparto con una cuota (un territorio disuelto se reparte entre sus sucesores; esas cifras cuentan como estimadas). ${saTxt} ${esc(K.nota_total_mundial || '')}</p>
      <figure class="fe-graf"><p class="fe-g-tit">Parte del total mundial que no es el mismo territorio</p>
        <p class="fe-g-sub">Cuota del volumen mundial de cada año que llega a los países de hoy por suma de partes o por reparto, y la que queda sin asignar. El resto (hasta el 100 %) es identidad.</p>
        <div class="fe-ctl">${pastillas('frFl', FLUJO.map(([f, l]) => [f, l]), est.frFl)}${pastillas('frComb', [['todos', 'los tres'], ...COMB.map(([c, l]) => [c, l])], est.frComb)}</div>
        <div class="fe-ley">${['suma_de_partes', 'reparto', 'sin_asignar'].map((g) => `<span><i class="fe-cuad" style="background:${COL_FR[g]}"></i>${NOM_FR[g]}</span>`).join('')}</div>
        <div class="fe-lienzo fe-g-fr"></div></figure>
      <p class="fe-st">Los territorios repartidos que más pesan (${rep.length} de ${nRep})</p>
      <div class="fe-tabla"><table class="fe-t"><thead><tr><th>Territorio de la base</th><th>Años</th><th>Sucesores de hoy</th><th>Peso en la extracción mundial en esos años</th></tr></thead><tbody>
        ${rep.map((r) => `<tr><td>${esc(r.nombre || 'territorio sin nombre en la wiki')}</td><td class="fe-anios">${span(r.a0, r.a1)}</td><td><small>${esc(listaY(r.suc.map(nomTerr)))}</small></td><td>${COMB.filter(([c]) => r.peso[`${c}|production`] != null).map(([c, l]) => `<span class="fe-nw">${l.toLowerCase()} <b class="n">${pctP(r.peso[`${c}|production`])}</b></span>`).join(' · ') || '—'}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="fe-nota">Peso: lo repartido de ese territorio dividido por el total mundial de los mismos años (cuenta del visor). Además, ${M.sumas.n_paises} países de hoy suman varias partes en algún año (${num(M.sumas.n_celdas)} cifras).</p>
    </div>

    <div class="fe-bloque">
      <h3 class="fe-h2">Combustible a combustible</h3>
      <p>En cada combustible, las fuentes recogidas frente a las que se toman, los principales empalmes y su peso en el total fósil. El detalle país a país (series comparadas, deduplicación, relleno de huecos y páginas del original) está en la wiki de cada país.</p>
      ${COMB.map(([c, l]) => `<details class="fe-comb" data-c="${c}"><summary><i style="background:${COL_COMB[c]}"></i><b>${l}</b><span>${M.cifras[c].fuentes} fuentes · ${num(M.cifras[c].cifras)} cifras de fuente · ${pct(parteObs(c, 'production', 'vol', 1850, a1v).obs, 0)} de la extracción de 1850-${a1v} observada</span></summary><div class="fe-comb-cuerpo"></div></details>`).join('')}
    </div>
  </section>`;

  // figura del estado de las cifras
  const gEst = cont.querySelector('.fe-g-est');
  const pintaEst = () => {
    const E = M.estados[`${est.comb}|${est.fl}`][est.med];
    areaCuotas(reg, gEst, { a0: A0, a1: a1v, cien: true, aria: 'Estado de las cifras del mundo por año', capas: ORDEN_V.filter((v) => E[v]).map((v) => ({ k: v, label: ESTADO[v].t, color: colV(v), v: corta(E[v]) })),
      tipCab: (r) => `<span class="gris"> · ${est.med === 'n' ? `${num(r._t)} cifras` : 'en volumen'}</span>` });
  };
  const gFr = cont.querySelector('.fe-g-fr');
  const pintaFr = () => {
    const E = M.fronteras[`${est.frComb}|${est.frFl}`];
    const tot = d3.range(NY).map((i) => d3.sum(Object.values(E), (v) => v[i] || 0));
    areaCuotas(reg, gFr, { a0: A0, a1: a1v, total: tot, aria: 'Parte del total mundial por método de fronteras', capas: ['suma_de_partes', 'reparto', 'sin_asignar'].filter((g) => E[g]).map((g) => ({ k: g, label: NOM_FR[g], color: COL_FR[g], v: corta(E[g]) })) });
  };
  cont.querySelectorAll('.fe-mundo > .fe-bloque [data-grupo]').forEach((g) => g.addEventListener('click', (e) => {
    const bt = e.target.closest('button[data-v]:not([disabled])'); if (!bt) return;
    est[g.dataset.grupo] = bt.dataset.v;
    g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === bt));
    if (['med', 'fl', 'comb'].includes(g.dataset.grupo)) pintaEst(); else pintaFr();
  }));
  pintaEst();
  pintaFr();
  etiquetarTablas(cont);

  // un desplegable por combustible
  const abre = (det) => {
    if (det.dataset.hecho) return;
    det.dataset.hecho = '1';
    const c = det.dataset.c, l = nomC(c), cuerpo = det.querySelector('.fe-comb-cuerpo');
    const E = M.empalmes[c], U = M.unidades[c];
    const P = M.pesos;
    const share = (fl) => { const p = P[fl]; if (!p) return []; return d3.range(NY).map((i) => { const j = A0 + i - p.a0; const tot = d3.sum(COMB, ([k]) => Math.max(0, p.partes[k]?.[j] || 0)); const v = p.partes[c]?.[j]; return tot > 0 && v != null ? Math.max(0, v) / tot : null; }); };
    const sP = share('production'), sC = share('apparent_consumption');
    const en = (s, y) => s[y - A0];
    const hitos = [1870, 1900, 1950, 1975, 2000, a1v].filter((y) => en(sP, y) != null);
    let fl = 'production';
    cuerpo.innerHTML = `
      <h5 class="fe-sec"><span class="fe-n">1</span>Fuentes recogidas y fuentes tomadas</h5>
      <p>Cada fila es una fuente de ${l.toLowerCase()} y cada columna un año. En gris, los años en que la fuente tiene cifra de algún territorio pero no se usa en ninguno; en color, los años en que se elige en al menos uno, más oscuro cuanto más pesa en lo que se lee en fuentes ese año (como la matriz de deduplicación de CHE, para el mundo entero). Los territorios son los de la base en cada época, antes de pasar a las fronteras de hoy.</p>
      <div class="fe-ctl">${pastillas('mf', [['production', 'producción'], ['imports', 'importaciones'], ['exports', 'exportaciones']], fl)}</div>
      <figure class="fe-graf"><div class="fe-ley"><span><i class="fe-cuad" style="background:${GRIS_F}"></i>recogida, no se usa</span><span><i class="fe-grad" style="background:linear-gradient(90deg, ${RAMPA_FOS[0]}, ${RAMPA_FOS[1]})"></i>tomada, en la tinta de la familia de los fósiles: más oscura cuanto más pesa en lo leído en fuentes ese año</span></div><div class="fe-lienzo fe-g-mf"></div></figure>
      <figure class="fe-graf"><p class="fe-g-tit">De qué fuente sale lo que se lee en fuentes</p><p class="fe-g-sub">Parte de cada fuente en la suma de las cifras elegidas de todos los territorios, año a año (sin lo derivado ni lo estimado por la base). Las seis que más dan; el resto, en gris.</p><div class="fe-ley fe-ley-mf"></div><div class="fe-lienzo fe-g-mfa"></div></figure>

      <h5 class="fe-sec"><span class="fe-n">2</span>Los principales empalmes</h5>
      <p>Donde una serie pasa de una fuente a otra, la base mide la diferencia en los años de solape y reescala la fuente anterior al nivel de la que manda. En ${l.toLowerCase()} hay ${num(E.n_tramos)} tramos reescalados en ${num(E.n_series)} series de ${num(E.n_paises)} países (${num(E.n_celdas)} cifras, el ${pct(E.parte, 1)} del volumen de todas sus series). La razón mediana es ${numL(E.razon_mediana, 3)} (entre ${numL(E.razon_min, 3)} y ${numL(E.razon_max, 3)}).${E.n_recientes ? ` ${num(E.n_recientes)} de esos tramos son prolongaciones de los años 2019-${M.a1}, donde la fuente principal todavía no llega.` : ''}${E.n_bruta ? ` En ${E.n_bruta === 1 ? 'un tramo' : `${E.n_bruta} tramos`}, la cifra bruta de gas se pasa a comercializada con la razón de un año de solape.` : ''} Los que más años cubren:</p>
      <div class="fe-tabla"><table class="fe-t"><thead><tr><th>País</th><th>Flujo</th><th>Fuente reescalada</th><th>Al nivel de</th><th>Razón</th><th>Solape</th><th>Años reescalados</th></tr></thead><tbody>
        ${E.top.map((e) => `<tr><td>${esc(nomTerr(e.iso))}</td><td>${nomF(e.f)}</td><td>${esc(nm.etiquetaFuente(e.fu))}</td><td>${e.ancla ? esc(e.ancla.split('+').map(nm.etiquetaFuente).join(' y ')) : '<small class="fe-nota">razón media del solape</small>'}</td><td class="n">${numL(e.razon, 3)}</td><td class="n">${spansTxt(tramosDe(e.solape), 3)}</td><td class="fe-anios">${spansTxt(e.tramos, 3)} <small>(${e.n})</small></td></tr>`).join('')}
      </tbody></table></div>
      <p class="fe-nota">Razón: el factor por el que la base multiplica la cifra publicada, tal como lo declara en cada cifra. El detalle de cada país, en su wiki.</p>

      <h5 class="fe-sec"><span class="fe-n">3</span>Su peso en el total fósil</h5>
      <p>${hitos.length ? `En la extracción mundial de energía fósil, ${l.toLowerCase()} pesa ${listaY(hitos.map((y) => `el ${pct(en(sP, y), 0)} en ${y}`))}.` : ''} La cuota es una cuenta del visor: ${l.toLowerCase()} dividido por la suma de los tres combustibles del total mundial de la base (la de su wiki).</p>
      <figure class="fe-graf"><div class="fe-ley"><span><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" stroke="${COL_COMB[c]}" stroke-width="2.2"/></svg>extracción</span><span><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" stroke="${COL_COMB[c]}" stroke-width="1.6" stroke-dasharray="5 3"/></svg>consumo aparente</span></div><div class="fe-lienzo fe-g-peso"></div></figure>

      <h5 class="fe-sec"><span class="fe-n">4</span>Las unidades que imprimen sus fuentes</h5>
      <div class="fe-tabla"><table class="fe-t"><thead><tr><th>Unidad impresa, tal cual</th><th>Familia</th><th class="n">Cifras</th><th>Fuentes que más la usan</th></tr></thead><tbody>
        ${U.top.map(([u, n, fu, fa]) => `<tr><td class="mono">${u ? `«${esc(u.length > 80 ? `${u.slice(0, 78)}…` : u)}»` : '<i>sin unidad en la fila</i>'}</td><td><i class="fe-cuad" style="background:${COL_U[fa] || GRIS_F}"></i>${esc((NOM_U[fa] || '').split(' (')[0])}</td><td class="n">${num(n)} <small>${pct(n / U.total, 1)}</small></td><td><small>${esc(fu.map(nm.etiquetaFuente).join(' · '))}</small></td></tr>`).join('')}
      </tbody></table></div>
      <p class="fe-nota">${num(U.distintas)} rótulos distintos en ${num(U.total)} cifras de fuente de ${l.toLowerCase()}. Hoy todas pasan a petajulios; ${NOTA_T}.</p>`;
    // matriz y áreas de fuentes
    const pintaMf = () => {
      const S = M.fuentes[`${c}|${fl}`] || {};
      const ids = Object.keys(S);
      const totV = d3.range(NY).map((i) => d3.sum(ids, (id) => { const s = S[id]; const j = A0 + i - s.a0; return j >= 0 && j < s.v.length ? s.v[j] || 0 : 0; }));
      const volF = (id) => d3.sum(S[id].v);
      const orden = ids.slice().sort((a, z) => (S[a].n.findIndex((x) => x > 0) + S[a].a0) - (S[z].n.findIndex((x) => x > 0) + S[z].a0));
      const ramp = d3.scaleSequential(d3.interpolateRgb(RAMPA_FOS[0], RAMPA_FOS[1])).domain([0, 1]);
      const filasM = orden.map((id) => {
        const s = S[id];
        const pts = s.n.map((n, j) => [s.a0 + j, s.v[j] || null, s.el[j] > 0 ? 1 : 0, n, s.el[j]]).filter((p) => p[3] > 0 && p[0] <= a1v);
        return { id, label: nm.etiquetaFuente(id), pts };
      }).filter((r) => r.pts.length);
      const gm = cuerpo.querySelector('.fe-g-mf');
      if (!filasM.length) { gm.innerHTML = '<p class="fe-nota">Sin fuentes en este flujo.</p>'; } else {
        matrizElegidas(reg, gm, filasM, {
          colorDe: (s, p) => { const tv = totV[p[0] - A0]; return ramp(tv > 0 ? Math.sqrt(Math.min(1, (p[1] || 0) / tv)) : 0); },
          tipDe: (s, p) => { const tv = totV[p[0] - A0]; return `<b>${esc(s.label)}</b><br>${p[0]}: cifra en ${p[3] === 1 ? '1 territorio' : `${p[3]} territorios`}${p[2] ? `, elegida en ${p[4]}` : ', no se usa en ninguno'}${p[2] && tv > 0 ? `<br>${pct((p[1] || 0) / tv, 1)} de lo leído en fuentes ese año` : ''}`; },
        });
      }
      // las seis fuentes que más dan (por volumen elegido de todo el periodo) y el resto
      const top = ids.filter((id) => volF(id) > 0).sort((a, z) => volF(z) - volF(a)).slice(0, 6);
      const capas = top.map((id, k) => ({ k: id, label: nm.etiquetaFuente(id), color: PAL_F[k], v: d3.range(NY).map((i) => { const s = S[id]; const j = A0 + i - s.a0; return j >= 0 && j < s.v.length ? s.v[j] || 0 : 0; }) }));
      const resto = ids.filter((id) => !top.includes(id));
      if (resto.length) capas.push({ k: '_resto', label: `otras ${resto.length} fuentes`, color: GRIS_F, v: d3.range(NY).map((i) => d3.sum(resto, (id) => { const s = S[id]; const j = A0 + i - s.a0; return j >= 0 && j < s.v.length ? s.v[j] || 0 : 0; })) });
      cuerpo.querySelector('.fe-ley-mf').innerHTML = capas.map((cp) => `<span><i class="fe-cuad" style="background:${cp.color}"></i>${esc(cp.label)}</span>`).join('');
      areaCuotas(reg, cuerpo.querySelector('.fe-g-mfa'), { a0: A0, a1: a1v, cien: true, capas, aria: `Parte de cada fuente en lo leído en fuentes: ${l}` });
    };
    cuerpo.querySelector('[data-grupo="mf"]').addEventListener('click', (e) => {
      const bt = e.target.closest('button[data-v]'); if (!bt) return;
      fl = bt.dataset.v;
      bt.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === bt));
      pintaMf();
    });
    pintaMf();
    etiquetarTablas(cuerpo);
    lineasCuota(reg, cuerpo.querySelector('.fe-g-peso'), { a0: A0, a1: a1v, aria: `Peso de ${l.toLowerCase()} en el total fósil`, series: [{ label: 'extracción', color: COL_COMB[c], v: sP, ancho: 2.2 }, { label: 'consumo aparente', color: COL_COMB[c], v: sC, ancho: 1.6, dash: '5 3' }],
      nota: (i) => (P.production?.parcial?.[A0 + i - P.production.a0] ? 'total mundial de la base marcado como parcial ese año' : '') });
  };
  cont.querySelectorAll('details.fe-comb').forEach((det) => det.addEventListener('toggle', () => { if (det.open) abre(det); }));
  const pedido = new URLSearchParams(location.search).get('abreMundo');
  const primero = cont.querySelector(`.fe-mundo details.fe-comb[data-c="${pedido || 'coal'}"]`);
  if (primero && pedido) { primero.open = true; abre(primero); }
  return redibujar(reg);
}

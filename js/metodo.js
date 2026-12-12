// Página de método de VETA. Todo lo que puede cambiar al rehacer los datos (cálculos del visor, familias, estados,
// entradas con versión y huella, cuentas de productos y territorios) se lee de data/indice.json en el momento.
// Los textos fijos describen cada base con lo que dicen sus propios ficheros (README, manifiesto, notas de versión,
// diccionarios); lo que no consta en ellos no se dice.
// Juan, 6-dic-2026: «en método que salgan los países no meter ese rollo de que es veta.... lo de veta meterlo mejor como
// un about». La página abre con la «Wiki por país» (bloque principal, como la metodología de CHE: se elige un país y se
// lee su método): para el territorio elegido, la misma wiki que su ficha de país (js/wiki.js) y, al principio de cada
// base, un resumen de cómo se hizo sacado de los datos del visor (ver wikiPorPais). Debajo, las reglas comunes. Qué es
// VETA, el equipo y las publicaciones están en acerca.html.
import {
  cabecera, pie, idx, cargar, ESTADO, cantidad, num, pct, esc, lotePais, resumenPais, valor, estado, ultimoAnio, tip,
  etiquetaBase, REGION_ES, geoMundo, centroidePrincipal, aviso, origenDato, estadoDato,
} from './comun.js';
import { pintarWiki, fuenteLarga, fuenteCorta, ticksAnios, sinT, listaFuentesHTML } from './wiki.js';
// piezas de cada familia, tomadas de las metodologías de sus bases y de sus visores (ver la cabecera de cada módulo):
// fósiles, de la metodología de energía de CHE y la wiki de la base de fósiles; biomasa y minerales, de las metodologías
// de la base agraria y de la de minerales, con las gráficas de fuentes recogidas y elegidas de LATAM y CHE
import { energiaPais, fosilesMundo } from './metodo_fosiles.js';
import { biomasaPais, mineralesPais, biomasaMundo, mineralesMundo } from './metodo_biomin.js';

cabecera('metodo.html');

const $ = (id) => document.getElementById(id);
const cod = (s) => `<code>${esc(s)}</code>`;
const contar = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
const fecha = (s) => { const [d, h] = String(s || '').split(' '); const [a, m, dd] = (d || '').split('-'); return a ? `${+dd}-${m}-${a}${h ? ' a las ' + h : ''}` : '—'; };

// Estado de cada entrada (build/entradas.py) en palabras.
const ESTADO_ENTRADA = {
  sellada_local: ['sellada', 'sellada en local', 'copia sellada en local'],
  sellada_interna: ['sellada', 'sellada en local', 'copia sellada en local, de uso interno'],
  ratificada_v2: ['ratificada', 'ratificada', 'publicación ratificada por Juan, sin sello'],
  prototipo: ['otra','prototipo','fichas generadas con las series de energía de la versión indicada'],
  borrador_firmado: ['otra','borrador','fichas pendientes de revisión por el autor'],
  tabla_publicacion: ['otra','tabla de trabajo','tabla del documento de trabajo'],
  documentacion: ['otra','documentación','documentación de la base'],
  config: ['otra','configuración','configuración de la base'],
  configuracion: ['otra', 'configuración', 'tabla de configuración vigente de la base'],
  clasificacion: ['otra', 'clasificación', 'clasificación auxiliar: no cambia ninguna cifra'],
  sin_sellar: ['trabajo', 'tabla de trabajo', 'tabla de trabajo sin sellar'],
  fuente_digital: ['otra', 'fuente publicada', 'fuente digital publicada, copia intacta'],
};
const pill = (estado) => {
  const e = ESTADO_ENTRADA[estado] || ['otra', estado, estado];
  return `<span class="estado-pill ${e[0]}" title="${esc(e[2])}">${esc(e[1])}</span>`;
};
// Notas de versión: solo se enseñan si la versión leída es esa (al cambiar de versión, se callan).
const NOTA_VERSION = {
  'min_long@v2.3.0': 'Aceptada por Juan y sellada en local el 9 de noviembre de 2026; sustituye a la v2.2.0. No se ha publicado.',
  'fos_long@v2.3.0': 'Datos y metodología confirmados por Juan y sellados en local el 10 de diciembre de 2026; sustituye a la v2.1.0. Uso interno, sin difusión.',
  'agr_cultivos@crops 2026-11-17_d64c88dc1d10_acf8a3c2c0': 'Ratificada por Juan el 17 de noviembre de 2026.',
  'agr_comercio@trade_direct 2026-11-16_478239d8b64e': 'Ratificada por Juan el 16 de noviembre de 2026.',
};
const version = (I, clave, rotulo = '') => {
  const e = I.entradas[clave];
  if (!e) return '';
  const nota = NOTA_VERSION[`${clave}@${e.version}`];
  return `<div>${rotulo ? `<b>${esc(rotulo)}:</b> ` : ''}${cod(e.version)} ${pill(e.estado)}${nota ? `<br><span class="nota">${esc(nota)}</span>` : ''}</div>`;
};

// ═══════════════════════════════════ wiki por país (bloque principal) ═══════════════════════════════════
// Juan, 6-dic-2026: «en método no veo la wiki por país». Como la metodología de CHE (país a país): buscador y lista de
// territorios, primero los de prueba, y para el elegido su wiki completa (js/wiki.js, la misma de su ficha de país) con,
// al principio de cada base, «cómo se hizo»: cuántas cifras de la base hay en cada estado, el estado año a año de sus
// series principales y, en minerales con prototipo, qué fuente da cada tramo de años. Nada se estima: se cuentan cifras y
// años por estado y por fuente, y la mayor parte del mundo de cada mineral (solo en años con cifras de al menos tres
// territorios y total no parcial, como en la ficha de país) para elegir los principales.
const urlS = (pid, f, tid) => `series.html?p=${encodeURIComponent(pid)}&f=${f}&t=${encodeURIComponent(tid)}`;
const urlP = (pid) => `producto.html?p=${encodeURIComponent(pid)}`;
const listaY = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);
const corto = (t) => t.nombre.replace(/ \(.*\)$/, '');
const FL_NOM = { produccion: 'producción', exportaciones: 'exportaciones', importaciones: 'importaciones', consumo: 'consumo aparente' };
const desdeHasta = (s) => { const i = s?.v ? s.v.findIndex((v) => v != null) : -1; return i < 0 ? null : [s.a0 + i, ultimoAnio(s)]; };
const plural = (n, uno, varios) => `${num(n)} ${n === 1 ? uno : varios}`;

// cifras (serie × año) de un lote por estado, sin los agregados del visor
function contarEstados(I, lote) {
  const c = {};
  let n = 0;
  for (const [pid, fl] of Object.entries(lote?.productos || {})) {
    if (I.prod.get(pid)?.agregado_visor) continue;
    for (const s of Object.values(fl)) if (s?.e) for (const e of s.e) if (e !== '.') { c[e] = (c[e] || 0) + 1; n++; }
  }
  return { c, n };
}
const barraEstados = ({ c, n }) => (n ? `<div class="cs-barra">${'ordezc'.split('').filter((e) => c[e]).map((e) => `<i style="flex:${c[e]};background:${ESTADO[e].c}" title="${esc(ESTADO[e].t)}: ${num(c[e])} (${pct(c[e] / n, 1)})"></i>`).join('')}</div>
  <div class="cs-ley">${'ordezc'.split('').filter((e) => c[e]).map((e) => `<span><i style="background:${ESTADO[e].c}"></i>${esc(ESTADO[e].t)}<b>${pct(c[e] / n, 1)}</b><small>${num(c[e])}</small></span>`).join('')}</div>` : '<p class="nota">Sin cifras.</p>');

// ancho de la columna de rótulos: el mismo en las dos gráficas de «cómo se hizo», para que sus años caigan unos sobre otros
const anchoRotulos = (W) => (W < 560 ? 0 : Math.min(290, Math.max(150, W * 0.3)));
// Tiras de estado: una fila por serie, un tramo por cada racha de años con el mismo estado de la base. filas: [{nombre, href, s}]
function dibujarTiras(cont, filas, { a0, a1 }) {
  const W = Math.floor(cont.clientWidth);
  if (!W) return;   // pestaña oculta: se dibuja al volver
  const fs = W < 480 ? 10.5 : 11.5, estrecha = W < 560, fila = 13, gap = 7, encima = estrecha ? fs + 3 : 0, paso = fila + gap + encima;
  const lab = anchoRotulos(W);
  const x = d3.scaleLinear([a0, a1 + 1], [lab, W - 18]);
  cont.innerHTML = '';
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${filas.length * paso + 20}`).attr('width', '100%').style('display', 'block');
  filas.forEach((r, i) => {
    const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
    const maxC = Math.floor((lab - 10) / (fs * 0.56));
    const txt = estrecha || r.nombre.length <= maxC ? r.nombre : `${r.nombre.slice(0, maxC - 1)}…`;
    g.append('a').attr('href', r.href).append('text').attr('x', estrecha ? 0 : lab - 8).attr('y', estrecha ? -4 : fila - 2)
      .attr('text-anchor', estrecha ? 'start' : 'end').attr('font-size', fs).attr('class', 'rot enl').text(txt)
      .append('title').text(`${r.nombre} · abrir en Series`);
    g.append('rect').attr('x', lab).attr('y', 0).attr('width', W - 18 - lab).attr('height', fila).attr('fill', '#fff').attr('stroke', '#dcd7cc').attr('stroke-width', 0.6);
    const s = r.s;
    if (!s?.e) return;
    const fin = Math.min(a1, s.a0 + s.e.length - 1);
    let ini = null;
    for (let y = Math.max(a0, s.a0); y <= fin; y++) {
      const e = estado(s, y);
      if (ini == null) ini = y;
      if (y === fin || estado(s, y + 1) !== e) {
        if (e !== '.') {
          const p = ini, q = y;
          g.append('rect').attr('x', x(p)).attr('y', 0.5).attr('width', Math.max(0.8, x(q + 1) - x(p))).attr('height', fila - 1).attr('shape-rendering', 'crispEdges').style('fill', ESTADO[e]?.c || '#ccc')
            .on('pointermove', (ev) => tip(`<b>${esc(r.nombre)}</b><br>${p === q ? p : `${p}-${q}`}: ${esc(ESTADO[e]?.t || e)}`, ev)).on('pointerleave', () => tip(null));
        }
        ini = null;
      }
    }
  });
  const gx = svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${filas.length * paso + 12})`);
  ticksAnios(a0, a1, W - lab).forEach((a) => gx.append('text').attr('x', x(a)).attr('y', 0).attr('text-anchor', 'middle').attr('font-size', fs).text(a));
}

// Fuentes por tramo de años (prototipo de minerales): una fila por fuente y, en cada año, cuántas series de producción da
// (más oscuro, más series). Cuenta del visor sobre los tramos que da la base.
function fuentesPorAnio(I, F) {
  const porF = new Map();
  for (const [pid, tr] of Object.entries(F.tramos)) {
    if (!I.prod.has(pid)) continue;
    for (const q of tr) {
      let m = porF.get(q.fuente);
      if (!m) porF.set(q.fuente, (m = { anios: new Map(), n: 0, obs: 0, series: new Set(), d: 9999, h: 0 }));
      for (let y = q.desde; y <= q.hasta; y++) m.anios.set(y, (m.anios.get(y) || 0) + 1);
      m.n += q.hasta - q.desde + 1;
      if (q.metodo === 'observed') m.obs += q.hasta - q.desde + 1;
      m.series.add(pid); m.d = Math.min(m.d, q.desde); m.h = Math.max(m.h, q.hasta);
    }
  }
  return porF;
}
const RAMPA_F = ['#e2dccf', '#14181d'];   // una sola tinta, de claro (una serie) a oscuro (la que más da)
function dibujarFuentes(cont, filas, { a0, a1 }) {
  const W = Math.floor(cont.clientWidth);
  if (!W) return;
  const fs = W < 480 ? 10.5 : 11.5, estrecha = W < 560, fila = 13, gap = 7, encima = estrecha ? fs + 3 : 0, paso = fila + gap + encima;
  const lab = anchoRotulos(W);
  const x = d3.scaleLinear([a0, a1 + 1], [lab, W - 18]);
  const mx = d3.max(filas, ([, m]) => d3.max(m.anios.values())) || 1;
  const color = (n) => d3.interpolateRgb(RAMPA_F[0], RAMPA_F[1])(mx > 1 ? Math.sqrt((n - 1) / (mx - 1)) : 1);
  cont.innerHTML = '';
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${filas.length * paso + 20}`).attr('width', '100%').style('display', 'block');
  filas.forEach(([f, m], i) => {
    const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
    const nom = fuenteLarga(f);
    const maxC = Math.floor((lab - 10) / (fs * 0.56));
    const txt = estrecha || nom.length <= maxC ? nom : `${nom.slice(0, maxC - 1)}…`;
    g.append('text').attr('x', estrecha ? 0 : lab - 8).attr('y', estrecha ? -4 : fila - 2).attr('text-anchor', estrecha ? 'start' : 'end')
      .attr('font-size', fs).attr('class', 'rot').text(txt).append('title').text(nom);
    g.append('rect').attr('x', lab).attr('y', 0).attr('width', W - 18 - lab).attr('height', fila).attr('fill', '#fff').attr('stroke', '#dcd7cc').attr('stroke-width', 0.6);
    // rachas de años seguidos con el mismo número de series: un solo rectángulo (sin costuras entre años)
    const anios = [...m.anios.keys()].filter((y) => y >= a0 && y <= a1).sort((p, q) => p - q);
    for (let i = 0; i < anios.length;) {
      const p = anios[i], n = m.anios.get(p);
      let j = i;
      while (j + 1 < anios.length && anios[j + 1] === anios[j] + 1 && m.anios.get(anios[j + 1]) === n) j++;
      const q = anios[j];
      g.append('rect').attr('x', x(p)).attr('y', 0.5).attr('width', Math.max(0.8, x(q + 1) - x(p))).attr('height', fila - 1).attr('fill', color(n)).attr('shape-rendering', 'crispEdges')
        .on('pointermove', (ev) => tip(`<b>${esc(nom)}</b><br>${p === q ? p : `${p}-${q}`}: ${plural(n, 'serie', 'series')} de producción cada año<br><span class="gris">en total da ${plural(m.n, 'año-serie', 'años-serie')} de ${plural(m.series.size, 'serie', 'series')}, ${m.d}-${m.h}; ${pct(m.obs / m.n, 0)} observados</span>`, ev))
        .on('pointerleave', () => tip(null));
      i = j + 1;
    }
  });
  const gx = svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${filas.length * paso + 12})`);
  ticksAnios(a0, a1, W - lab).forEach((a) => gx.append('text').attr('x', x(a)).attr('y', 0).attr('text-anchor', 'middle').attr('font-size', fs).text(a));
  return mx;
}

// mayor parte del mundo de cada serie de producción de minerales de un territorio (como pesoDe en pais.js)
const PESOS = new Map();
function pesosMinerales(I, id) {
  if (!PESOS.has(id)) {
    PESOS.set(id, (async () => {
      const [L, M] = await Promise.all([lotePais(id, 'minerales'), cargar('data/mundo_produccion.json').catch(() => ({}))]);
      const out = [];
      for (const [pid, fl] of Object.entries(L?.productos || {})) {
        const p = I.prod.get(pid), s = fl.produccion;
        if (!p || !p.extraccion || p.agregado_visor || !s) continue;
        const w = M[pid], parcial = new Set(w?.parcial || []);
        let max = 0, amax = null, nq = 0, nv = 0;
        for (let i = 0; i < s.v.length; i++) {
          const a = s.a0 + i, v = s.v[i];
          if (v != null) nv++;
          if (!w || v == null || !(v > 0)) continue;
          const tot = valor(w, a), nn = w.n ? w.n[a - w.a0] : null;
          if (tot > 0 && !parcial.has(a) && (nn == null || nn >= 3)) { const q = Math.min(1, v / tot); nq++; if (q > max) { max = q; amax = a; } }
        }
        out.push({ pid, p, s, max, amax, nq, nv });
      }
      return { L, pesos: out };
    })());
  }
  return PESOS.get(id);
}
// los minerales principales: los que más pesaron en el mundo (rebajando las series de cuota corta), uno por material
function minPrincipales(pesos, n) {
  const sc = (r) => r.max * Math.min(1, r.nq / 40);
  const vistos = new Set(), out = [];
  const orden = [...pesos].sort((a, b) => sc(b) - sc(a) || b.nv - a.nv);
  for (const largo of [true, false]) for (const r of orden) {
    if (out.length >= n) break;
    const m = r.p.material || r.pid;
    if (vistos.has(m) || (largo && r.nq < 15)) continue;
    vistos.add(m); out.push(r);
  }
  return out;
}

// «Cómo se hizo» de una base para un territorio: lectura, cifras por estado, tiras de las series principales y, en
// minerales con prototipo, fuentes por tramo de años. Devuelve la función que vuelve a dibujar.
async function comoSeHizo(I, k, div, t, res) {
  const id = t.id, N = t.nombre;
  const fuentes = (b) => listaFuentesHTML(res?.fuentes?.[b] || []);
  const detFuentes = (b) => { const fu = fuentes(b); return fu.length ? `<details class="cs-fu"><summary>Las ${plural(fu.length, 'fuente', 'fuentes')} de sus cifras observadas en la ${etiquetaBase(b)}</summary><ul>${fu.map((f) => `<li>${f}</li>`).join('')}</ul></details>` : ''; };
  const parteEst = (fam) => {
    const f = res?.familias?.[fam];
    if (!f?.pe) return '';
    const s = { a0: f.a0, v: f.pe };
    const xs = [1870, 1900, 1930, 1960, 1990, 2020].filter((a) => valor(s, a) != null).map((a) => `${a}, <b>${pct(valor(s, a), 0)}</b>`);
    return xs.length ? ` Parte que estimó la base, en volumen: ${xs.join('; ')}.` : '';
  };
  const enlaces = (xs) => `<p class="cs-enl">${xs.filter(Boolean).map(([h, l]) => `<a class="boton" href="${h}">${l}</a>`).join('')}</p>`;
  const marco = (color, titulo, cuerpo) => `<div class="cs" style="--c:${color}"><p class="cs-t"><span>Cómo se hizo</span>${titulo}</p>${cuerpo}</div>`;
  const bloque = (tit, html, nota = '') => `<div class="cs-bloque"><p class="cs-st">${tit}${nota ? ` <small>${nota}</small>` : ''}</p>${html}</div>`;
  let filas = [], rango = null, extra = null;

  if (k === 'agr') {
    const L = await lotePais(id, 'agricultura');
    const fl = L?.productos?.['fam:biomasa'];
    if (!fl?.produccion) {
      // sin cosecha: lo que tenga (en las entidades históricas, algo de comercio), serie a serie
      const hay = Object.entries(L?.productos || {}).filter(([pid]) => pid.startsWith('agr:') && !I.prod.get(pid)?.agregado_visor)
        .flatMap(([pid, f]) => Object.entries(f).filter(([, s]) => s?.v?.some((v) => v != null)).map(([fx, s]) => ({ nombre: `${I.prod.get(pid)?.nombre || pid} · ${FL_NOM[fx] || fx}`, href: urlS(pid, fx, id), s })));
      if (!hay.length) { div.innerHTML = marco('var(--biomasa)', `biomasa agraria de ${esc(N)}`, `<p class="cs-leer">${esc(N)} no tiene series en la base agraria.</p>`); return null; }
      filas = hay.slice(0, 8);
      const rs = filas.map((f) => desdeHasta(f.s)).filter(Boolean);
      rango = [Math.max(1850, d3.min(rs, (r) => r[0])), Math.min(2025, d3.max(rs, (r) => r[1]))];
      div.innerHTML = marco('var(--biomasa)', `biomasa agraria de ${esc(N)}`, `<p class="cs-leer">${esc(N)} no tiene cosecha de cultivos primarios en la base agraria, que trabaja en las fronteras de hoy; solo ${plural(hay.length, 'serie', 'series')} de comercio con cifras propias, entre ${rango[0]} y ${rango[1]}.</p>
        ${bloque(`Sus ${num(contarEstados(I, L).n)} cifras en la base agraria (serie × año), según su estado`, barraEstados(contarEstados(I, L)))}
        ${bloque('Estado año a año de esas series', '<div class="cs-tiras"></div>', 'pulsa un nombre para abrirla en Series')}
        ${detFuentes('agricultura')}`);
    } else {
      const cult = Object.entries(L.productos).filter(([pid, f]) => pid.startsWith('agr:') && f.produccion && !I.prod.get(pid)?.agregado_visor);
      const pun = ([, f]) => { const u = ultimoAnio(f.produccion) ?? 2023; return d3.sum(d3.range(u - 9, u + 1), (a) => valor(f.produccion, a) || 0); };
      const top = [...cult].sort((a, b) => pun(b) - pun(a)).slice(0, 4);
      const [a0, a1] = desdeHasta(fl.produccion);
      filas = [{ nombre: 'Biomasa agraria · producción', href: urlS('fam:biomasa', 'produccion', id), s: fl.produccion },
        ...top.map(([pid, f]) => ({ nombre: `${I.prod.get(pid).nombre} · producción`, href: urlS(pid, 'produccion', id), s: f.produccion })),
        ...['exportaciones', 'importaciones'].filter((f) => fl[f]).map((f) => ({ nombre: `Biomasa agraria · ${FL_NOM[f]}`, href: urlS('fam:biomasa', f, id), s: fl[f] }))];
      const nEst = fl.produccion.e ? [...fl.produccion.e].filter((e) => e === 'e' || e === 'z').length : 0, nAn = fl.produccion.v.filter((v) => v != null).length;
      const leer = `La serie principal es la cosecha de cultivos primarios de ${esc(N)}: la suma que hace el visor de sus ${plural(cult.length, 'cultivo', 'cultivos')} con serie en la base agraria, en toneladas de peso en fresco, de ${a0} a ${a1}. Un año del total cuenta como estimado cuando lo estimado pesa la mitad o más: así están ${plural(nEst, 'año', 'años')} de ${num(nAn)}.${parteEst('biomasa')} Sus mayores cultivos en la última década: ${listaY(top.map(([pid]) => `<a href="${urlP(pid)}">${esc(I.prod.get(pid).nombre.toLowerCase())}</a>`))}.`;
      div.innerHTML = marco('var(--biomasa)', `biomasa agraria de ${esc(N)}`, `<p class="cs-leer">${leer}</p>
        ${bloque(`Las ${num(contarEstados(I, L).n)} cifras de cultivos primarios de ${esc(N)} (serie × año), según su estado`, barraEstados(contarEstados(I, L)))}
        ${bloque('Estado año a año de sus series principales', '<div class="cs-tiras"></div>', 'pulsa un nombre para abrirla en Series')}
        ${detFuentes('agricultura')}
        ${enlaces([[`pais.html?id=${encodeURIComponent(id)}`, `Ficha de ${esc(corto(t))} →`], [urlS('fam:biomasa', 'produccion', id), 'Abrir la serie →'], [urlP('fam:biomasa'), 'Estudio de la biomasa agraria →']])}`);
      rango = [a0, Math.min(2025, Math.max(...filas.map((f) => desdeHasta(f.s)?.[1] ?? a1)))];
    }
  } else if (k === 'fos') {
    const L = await lotePais(id, 'fosiles');
    const P = L?.productos || {};
    const comb = [['fos:coal', 'Carbón'], ['fos:oil', 'Petróleo'], ['fos:gas', 'Gas natural']].filter(([pid]) => P[pid]?.produccion);
    const fam = P['fam:fosiles'] || {};
    filas = [...comb.map(([pid, n]) => ({ nombre: `${n} · producción`, href: urlS(pid, 'produccion', id), s: P[pid].produccion })),
      ...['consumo', 'importaciones', 'exportaciones'].filter((f) => fam[f]).map((f) => ({ nombre: `Fósiles · ${FL_NOM[f]}`, href: urlS('fam:fosiles', f, id), s: fam[f] }))];
    if (!filas.length) { div.innerHTML = marco('var(--fosiles)', `combustibles fósiles de ${esc(N)}`, `<p class="cs-leer">${esc(N)} no tiene series en la base de fósiles.</p>`); return null; }
    const rs = filas.map((f) => desdeHasta(f.s)).filter(Boolean);
    rango = [Math.max(1850, d3.min(rs, (r) => r[0])), Math.min(2025, d3.max(rs, (r) => r[1]))];
    const leer = `${comb.length ? `Las series principales son la extracción de ${listaY(comb.map(([pid, n]) => { const r = desdeHasta(P[pid].produccion); return `${n.toLowerCase()} (${r[0]}-${r[1]})`; }))} de ${esc(N)}, en sus fronteras de hoy y por ahora en petajulios (la serie en toneladas llega con la versión 2.4 de la base de fósiles)` : `${esc(N)} no extrae combustibles fósiles según la base; tiene series de comercio y consumo`}; el consumo aparente lo calcula la base.${parteEst('fosiles')} El visor enseña la base desde 1850; la base empieza en 1800.`;
    div.innerHTML = marco('var(--fosiles)', `combustibles fósiles de ${esc(N)}`, `<p class="cs-leer">${leer}</p>
      ${bloque(`Las ${num(contarEstados(I, L).n)} cifras de fósiles de ${esc(N)} (serie × año), según su estado`, barraEstados(contarEstados(I, L)))}
      ${bloque('Estado año a año de sus series principales', '<div class="cs-tiras"></div>', 'pulsa un nombre para abrirla en Series')}
      ${detFuentes('fosiles')}
      ${enlaces([[`pais.html?id=${encodeURIComponent(id)}`, `Ficha de ${esc(corto(t))} →`], [urlS('fam:fosiles', 'produccion', id), 'Abrir la serie →'], [urlP('fam:fosiles'), 'Estudio de los fósiles →']])}`);
  } else {
    const [{ L, pesos }, F] = await Promise.all([pesosMinerales(I, id), t.ficha_min ? cargar(`data/fichas/minerales/${id}.json`).catch(() => null) : null]);
    if (!pesos.length) { div.innerHTML = marco('var(--metales)', `minerales de ${esc(N)}`, `<p class="cs-leer">${esc(N)} no tiene series de producción de minerales en la base; solo comercio.</p>${enlaces([[`pais.html?id=${encodeURIComponent(id)}`, `Ficha de ${esc(corto(t))} →`]])}`); return null; }
    const top = minPrincipales(pesos, 6);
    const nomM = (r) => `${r.p.nombre}${r.p.detalle ? ` · ${r.p.detalle.split(/[,(;]/)[0].trim()}` : ''}`;
    filas = top.map((r) => ({ nombre: nomM(r), href: urlS(r.pid, 'produccion', id), s: r.s }));
    const rs = filas.map((f) => desdeHasta(f.s)).filter(Boolean);
    rango = [Math.max(1850, d3.min(rs, (r) => r[0])), Math.min(2025, d3.max(rs, (r) => r[1]))];
    const conPeso = top.filter((r) => r.max > 0);
    let leer = `${esc(N)} tiene ${plural(pesos.length, 'serie', 'series')} de extracción primaria de minerales, cada una en la base física que publica la fuente (contenido de mina, mena bruta…): no se suman entre sí.`;
    if (conPeso.length) leer += ` Las que más pesaron en el mundo, con su mayor parte del total mundial: ${listaY(conPeso.map((r) => `<a href="${urlP(r.pid)}" title="${esc(nomM(r))}">${esc(r.p.nombre.toLowerCase())}</a> (${pct(r.max, r.max < 0.1 || (r.max > 0.995 && r.max < 1) ? 1 : 0)} en ${r.amax})`))}.`;
    let fuHtml = '';
    if (F) {
      const porF = fuentesPorAnio(I, F);
      const tot = d3.sum([...porF.values()], (m) => m.n), obs = d3.sum([...porF.values()], (m) => m.obs);
      const orden = [...porF.entries()].sort((p, q) => q[1].n - p[1].n);
      const fF = orden.slice(0, 12).sort((p, q) => p[1].d - q[1].d || q[1].n - p[1].n);
      leer += ` El prototipo de ficha, que cuenta también los productos procesados (fundición, refinado…), reúne ${plural(F ? Object.keys(F.tramos).filter((q) => I.prod.has(q)).length : 0, 'serie', 'series')} de producción: el ${pct(obs / tot, 0)} de sus ${num(tot)} años-serie es observado en una fuente, y la fuente que más da es ${esc(fuenteLarga(orden[0][0]))} (${num(orden[0][1].n)} años-serie, ${orden[0][1].d}-${orden[0][1].h}).`;
      fuHtml = bloque('Qué fuente da cada tramo de años', `<div class="cs-fuentes"></div><p class="cs-pie"><span class="cs-grad" style="background:linear-gradient(90deg,${RAMPA_F.join(',')})"></span><span class="cs-grad-t"></span>${orden.length > fF.length ? `<span class="cs-mas">se ven las ${fF.length} fuentes que más años-serie dan, de las ${orden.length} del prototipo; todas, en la ficha de abajo</span>` : ''}</p>`,
        'prototipo: cada fila, una fuente; cada año, cuántas series de producción da');
      extra = { fF, a0: Math.max(1850, d3.min(fF, ([, m]) => m.d)), a1: Math.min(2025, d3.max(fF, ([, m]) => m.h)) };
      rango = [Math.min(rango[0], extra.a0), Math.max(rango[1], extra.a1)];
      extra.a0 = rango[0]; extra.a1 = rango[1];
    } else leer += ' Todavía no hay ficha escrita de minerales para este territorio: abajo, el estado año a año de sus series principales.';
    div.innerHTML = marco('var(--metales)', `minerales de ${esc(N)}`, `<p class="cs-leer">${leer}</p>
      ${bloque(`Las ${num(contarEstados(I, L).n)} cifras de minerales de ${esc(N)} (serie × año), según su estado`, barraEstados(contarEstados(I, L)))}
      ${bloque('Estado año a año de sus minerales principales', '<div class="cs-tiras"></div>', 'los que más pesaron en el mundo; pulsa un nombre para abrirlo en Series')}
      ${fuHtml}
      ${detFuentes('minerales')}
      ${enlaces([[`pais.html?id=${encodeURIComponent(id)}`, `Ficha de ${esc(corto(t))} →`], [urlS(top[0].pid, 'produccion', id), `Abrir ${esc(top[0].p.nombre.toLowerCase())} en Series →`], [urlP(top[0].pid), `Estudio de ${esc(top[0].p.nombre.toLowerCase())} →`]])}`);
  }
  const elT = div.querySelector('.cs-tiras'), elF = div.querySelector('.cs-fuentes');
  const dib = () => {
    if (elT && rango) dibujarTiras(elT, filas, { a0: rango[0], a1: rango[1] });
    if (elF && extra) {
      const mx = dibujarFuentes(elF, extra.fF, extra);
      if (mx) div.querySelector('.cs-grad-t').textContent = `más claro, 1 serie ese año; más oscuro, ${plural(mx, 'serie', 'series')}`;
    }
  };
  dib();
  // después, la pieza de cada familia (metodo_fosiles.js, metodo_biomin.js): fronteras y un desplegable por combustible,
  // cultivo o mineral con sus fuentes, empalmes y una figura
  const cajaExtra = document.createElement('div');
  cajaExtra.className = 'cs-extra';
  div.append(cajaExtra);
  const pieza = { fos: energiaPais, agr: biomasaPais, min: mineralesPais }[k];
  const r2 = pieza ? await pieza(cajaExtra, t, { I }).catch((e) => { console.error(e); cajaExtra.innerHTML = '<p class="nota">No se pudo montar esta parte.</p>'; return null; }) : null;
  return () => { dib(); r2?.(); };
}

// ═══════════════════════════════════ globo para elegir país ═══════════════════════════════════
// Simplificado de js/pais.js > globoSel (el elector de Países, a su vez como el de CHE): globo ortográfico de d3 en un lienzo,
// que gira despacio hasta que alguien lo toca, se arrastra para girarlo, resalta el país bajo el puntero y lo abre al pulsar.
// Solo d3 en 2D con Natural Earth 1:110 m (comun.js > geoMundo): cada país cae en su longitud y latitud.
// o: {color(iso) → css, nombre(iso) → texto|null, ayuda(iso) → html, alPulsar(iso)}
function globoMetodo(canvas, geo, o) {
  const caja = canvas.parentElement, ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const proj = d3.geoOrthographic().clipAngle(90).precision(0.3);
  const path = d3.geoPath(proj, ctx), gratic = d3.geoGraticule10(), feats = geo.fc.features;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, tactil = matchMedia('(pointer: coarse)').matches;
  let W = 0, H = 0, R = 0, rot = [-10, -18, 0], girando = !quieto, pausa = false, encima = null, marcado = null, grupo = null, vuelo = null, pedido = 0;
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; if (W) pintar(); }); };
  const centros = new Map();
  const centroDe = (iso) => { if (!centros.has(iso)) { const f = geo.porIso.get(iso); centros.set(iso, f ? centroidePrincipal(f) : null); } return centros.get(iso); };
  const vista = () => [-rot[0], -rot[1]];
  function medir() {
    const r = caja.getBoundingClientRect();
    W = Math.max(60, Math.round(r.width)); H = Math.max(60, Math.round(r.height));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    R = Math.max(24, Math.min(W, H) / 2 - 6);
    proj.translate([W / 2, H / 2]);
    pedir();
  }
  function contorno(iso, color, ancho) {
    const f = geo.porIso.get(iso);
    if (!f) return;
    ctx.beginPath(); path(f); ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.stroke();
  }
  function pintar() {
    proj.scale(R).rotate(rot);
    const [cx, cy] = proj.translate();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = '#1b1b1b'; ctx.fill();
    ctx.beginPath(); path(gratic); ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 0.6; ctx.stroke();
    for (const f of feats) {
      ctx.globalAlpha = grupo && f.iso3 && !grupo.has(f.iso3) ? 0.3 : 1;
      ctx.beginPath(); path(f); ctx.fillStyle = o.color(f.iso3); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath(); path(geo.borde); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.lineWidth = 0.6; ctx.stroke();
    if (grupo) { ctx.setLineDash([4, 3]); for (const iso of grupo) contorno(iso, '#fbfaf6', 1.3); ctx.setLineDash([]); }
    if (encima && encima !== marcado) contorno(encima, '#ffffff', 1.7);
    if (marcado) contorno(marcado, '#e8590c', 2.4);
    ctx.beginPath(); path({ type: 'Sphere' }); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1; ctx.stroke();
  }
  function enXY(x, y) {
    const ll = proj.invert([x, y]);
    if (!ll || !Number.isFinite(ll[0]) || d3.geoDistance(ll, vista()) > Math.PI / 2) return null;
    const f = feats.find((q) => d3.geoContains(q, ll));
    return f ? (f.iso3 || null) : null;
  }
  const enPunto = (ev) => { const b = canvas.getBoundingClientRect(); return enXY(ev.clientX - b.left, ev.clientY - b.top); };
  function volar(isos) {
    const cs = (Array.isArray(isos) ? isos : [isos]).map(centroDe).filter(Boolean);
    if (!cs.length) return;
    const ll = cs.length === 1 ? cs[0] : d3.geoCentroid({ type: 'MultiPoint', coordinates: cs });
    vuelo?.stop(); girando = false;
    const ini = rot.slice(), lam = -ll[0], fi = -Math.max(-55, Math.min(55, ll[1]));
    const fin = [ini[0] + ((((lam - ini[0]) % 360) + 540) % 360) - 180, fi, 0];
    if (quieto) { rot = fin; pedir(); return; }
    const it = d3.interpolate(ini, fin), dur = 450 + 650 * (d3.geoDistance(ll, vista()) / Math.PI);
    vuelo = d3.timer((el) => { const k = Math.min(1, el / dur); rot = it(d3.easeCubicInOut(k)).slice(); pedir(); if (k >= 1) { vuelo.stop(); vuelo = null; } });
  }
  medir();
  new ResizeObserver(() => medir()).observe(caja);
  let t0 = performance.now();
  setInterval(() => {
    const ahora = performance.now(), dt = Math.min(100, ahora - t0); t0 = ahora;
    if (girando && !pausa && !vuelo && !document.hidden && W && canvas.offsetParent) { rot[0] = (rot[0] + dt * 0.0045) % 360; pedir(); }
  }, 33);
  // arrastre con ratón; con el dedo, en horizontal gira y en vertical se desplaza la página (como en Países)
  d3.select(canvas).call(d3.drag()
    .filter((ev) => (tactil ? ev.type === 'mousedown' : !ev.ctrlKey) && !ev.button)
    .on('start', () => { vuelo?.stop(); vuelo = null; girando = false; tip(null); canvas.classList.add('arrastra'); })
    .on('drag', (ev) => { const k = 180 / Math.PI / proj.scale(); rot = [rot[0] + ev.dx * k, Math.max(-80, Math.min(80, rot[1] - ev.dy * k)), 0]; pedir(); })
    .on('end', () => canvas.classList.remove('arrastra')));
  if (tactil) {
    canvas.style.touchAction = 'pan-y';
    let p0 = null;
    canvas.addEventListener('pointerdown', (ev) => { if (ev.pointerType !== 'mouse') { p0 = { x: ev.clientX, r: rot[0] }; vuelo?.stop(); vuelo = null; girando = false; } });
    canvas.addEventListener('pointermove', (ev) => { if (!p0 || ev.pointerType === 'mouse') return; rot = [p0.r + (ev.clientX - p0.x) * (180 / Math.PI / proj.scale()), rot[1], 0]; pedir(); });
    const soltar = () => { p0 = null; };
    canvas.addEventListener('pointerup', soltar);
    canvas.addEventListener('pointercancel', soltar);
  }
  canvas.addEventListener('pointermove', (ev) => {
    if (ev.buttons || (ev.pointerType && ev.pointerType !== 'mouse')) return;
    pausa = true;
    const iso = enPunto(ev);
    if (iso !== encima) { encima = iso; pedir(); }
    const nom = iso ? o.nombre(iso) : null;
    canvas.style.cursor = nom ? 'pointer' : 'grab';
    if (nom) tip(o.ayuda(iso), ev); else tip(null);
  });
  canvas.addEventListener('pointerleave', () => { pausa = false; encima = null; pedir(); tip(null); });
  canvas.addEventListener('click', (ev) => { const iso = enPunto(ev); if (iso && o.nombre(iso)) { tip(null); o.alPulsar(iso); } });
  return {
    repintar: pedir,
    marcar(iso) { marcado = iso; pedir(); },
    grupo(isos) { grupo = isos?.length ? new Set(isos) : null; pedir(); },
    volarA: volar,
    girar(si) { girando = !!si && !quieto; if (si) { vuelo?.stop(); vuelo = null; } pedir(); },
    proyectar(iso) { const ll = centroDe(iso); if (!ll || d3.geoDistance(ll, vista()) > Math.PI / 2 - 0.02) return null; const xy = proj(ll); const b = canvas.getBoundingClientRect(); return [b.left + xy[0], b.top + xy[1]]; },
  };
}

// ═══════════════════════════════════ descargar los datos de un territorio ═══════════════════════════════════
// Todas sus series en las bases (data/paises/<id>/<lote>.json), una fila por año con cifra o estado, con su estado.
// Nada se calcula aquí: se copian cifras y estados; el consumo aparente agrario y las sumas de familia son del visor (se dice).
const LOTE_NOM = { agricultura: 'base agraria · cultivos primarios', agricultura_derivados: 'base agraria · comercio de derivados',
  fosiles: 'base de fósiles', minerales: 'base de minerales' };
const celdaCSV = (x) => { const s = String(x ?? ''); return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
async function descargarDatos(I, t, boton) {
  const txt0 = boton.textContent;
  boton.disabled = true; boton.textContent = 'Preparando…';
  try {
    const filas = [['territorio_id', 'territorio', 'base', 'producto_id', 'producto', 'detalle', 'unidad', 'flujo', 'anio', 'valor', 'estado', 'estado_texto', 'origen','aviso','proyecto','entrada','version','sha256']];
    for (const lote of t.lotes || []) {
      const L = await lotePais(t.id, lote);
      if (!L?.productos) throw new Error('No se pudo leer el lote ' + lote);
      for (const [pid, fl] of Object.entries(L?.productos || {})) {
        const p = I.prod.get(pid);
        for (const [f, s] of Object.entries(fl)) {
          if (!s?.v) continue;
          const traza = Object.values(origenDato(I, pid, f, t.id));
          const origen = p?.agregado_visor ? 'suma del visor' : (pid.startsWith('agr:') && f === 'consumo') ? 'calculado por el visor (producción + importaciones − exportaciones)' : 'serie de la base';
          for (let i = 0; i < s.v.length; i++) {
            const e = s.e?.[i] || '.', v = s.v[i];
            if (v == null && e === '.') continue;
            filas.push([t.id, t.nombre, LOTE_NOM[lote] || lote, pid, p?.nombre || pid, p?.detalle || '', p?.unidad || '', FL_NOM[f] || f, s.a0 + i, v ?? '', e, estadoDato(p, e), origen, aviso(s, s.a0+i), ...traza]);
          }
        }
      }
    }
    const csv = filas.map((r) => r.map(celdaCSV).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `veta_${t.id}_series.csv`;
    document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    boton.textContent = `↓ ${num(filas.length - 1)} cifras descargadas`;
    setTimeout(() => { boton.textContent = txt0; }, 2600);
  } catch (e) {
    console.error(e);
    boton.textContent = 'No se pudo preparar el fichero';
  } finally {
    boton.disabled = false;
  }
}

// ═══════════════════════════════════ vistas: general, familia y país ═══════════════════════════════════
// Juan, 6-dic-2026: «en metodología recuerda que en página principal arriba lo común para todas, pero que arriba también
// mapa y buscador, y que siempre deje volver a general». La vista va en la dirección (?pais= o ?familia=), con historial:
// el botón «Volver a la metodología general» y el botón Atrás del navegador vuelven a la vista general.
const FAMILIAS_M = {
  fosiles: { nombre: 'Combustibles fósiles', f: fosilesMundo, ante: 'Metodología · combustibles fósiles · el mundo' },
  biomasa: { nombre: 'Biomasa agraria', f: biomasaMundo, ante: 'Metodología · biomasa agraria · el mundo' },
  minerales: { nombre: 'Minerales', f: mineralesMundo, ante: 'Metodología · minerales · el mundo' },
};
const leerURL = () => { const p = new URLSearchParams(location.search); return { pais: p.get('pais'), familia: p.get('familia'), base: p.get('base') }; };
const urlDe = (e) => {
  const p = new URLSearchParams();
  if (e.pais) { p.set('pais', e.pais); if (e.base) p.set('base', e.base); } else if (e.familia) p.set('familia', e.familia);
  const q = p.toString();
  return `metodo.html${q ? `?${q}` : ''}`;
};

async function montarMetodologia(I) {
  const terr = I.territorios;
  const conFicha = (t) => t.bases.every((b) => t[{ agricultura:'ficha_agr', minerales:'ficha_min', fosiles:'ficha_fos' }[b]]);
  const n = (k) => terr.filter((t) => t[k]).length;
  // los de prueba: primero los que tienen las tres fichas, luego las entidades históricas (solo minerales)
  const prueba = ['ESP','CHL','GBR','IND','ZAF','BOL','USA','SUN','IND_BRITISH'].map(k => I.terr.get(k)).filter(t => t && conFicha(t));
  const paises = terr.filter((t) => t.tipo === 'pais');
  const otros = terr.filter((t) => t.tipo !== 'pais').sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  const regiones = d3.groups(paises, (t) => t.region_m || '').sort((a, b) => (a[0] ? 0 : 1) - (b[0] ? 0 : 1) || (REGION_ES[a[0]] || a[0]).localeCompare(REGION_ES[b[0]] || b[0], 'es'));
  const boton = (t) => `<button type="button" data-terr="${esc(t.id)}" class="${conFicha(t) ? 'con' : ''}">${esc(t.nombre)}</button>`;
  const listaTodos = (abrir) => `<details class="wk-todos"${abrir ? ' open' : ''}><summary>Todos los territorios <span>${num(paises.length)} países de hoy, por región, y ${num(otros.length)} entidades históricas y agregados de fuente · «prueba»: con ficha en todas sus bases</span></summary>
      <div class="wk-todos-rej">${regiones.map(([r, ps]) => `<div><h4>${esc(REGION_ES[r] || r || 'Sin región')}</h4>${ps.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')).map(boton).join('')}</div>`).join('')}
        <div class="wk-hist"><h4>Entidades históricas y agregados de fuente</h4>${otros.map(boton).join('')}</div></div></details>`;
  const fichas = [
    ['biomasa', n('ficha_agr'), 'fichas de la base agraria', 'una por país de hoy: material suplementario del documento metodológico de la base agraria, tal como lo genera su programa'],
    ['fosiles', n('ficha_fos'), 'prototipos de fósiles', 'fichas «wiki» de prueba de la unidad de fósiles; la ficha oficial de cada país, pendiente'],
    ['metales', n('ficha_min'), 'prototipos de minerales', 'hechos por el visor con la procedencia por celda de la base (tramos de años con la misma fuente y el mismo método); la ficha oficial la prepara la base'],
  ];

  // buscador (en el panel del globo y en la barra de la vista de país): sugiere territorios y abre el elegido
  const buscador = (cont) => {
    cont.innerHTML = `<div class="wk-busca"><div class="buscador"><span class="lupa">TERRITORIO</span><input type="search" autocomplete="off" placeholder="Chile, India, Unión Soviética…" aria-label="Buscar país o entidad histórica"></div><div class="wk-sug"></div></div>`;
    const inp = cont.querySelector('input'), sug = cont.querySelector('.wk-sug');
    const sugerir = () => {
      const q = sinT(inp.value.trim());
      const r = q ? terr.filter((t) => sinT(t.nombre).includes(q) || sinT(t.id) === q).sort((a, b) => sinT(a.nombre).indexOf(q) - sinT(b.nombre).indexOf(q) || b.n_productos - a.n_productos).slice(0, 8) : [];
      sug.innerHTML = r.map((t) => `<button type="button" data-terr="${esc(t.id)}">${esc(t.nombre)}${conFicha(t) ? '<em>prueba</em>' : ''}</button>`).join('') || (q ? '<span class="nota">Ningún territorio con ese nombre.</span>' : '');
      return r;
    };
    inp.addEventListener('input', sugerir);
    inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const r = sugerir(); if (r[0]) irPais(r[0].id); } });
    return inp;
  };
  $('wk-sel').innerHTML = `<div class="mg-busca"></div>
    <p class="mh-sel-t">Ejemplos con fichas en todas sus bases</p>
    <div class="wk-chips">${prueba.map((t) => `<button type="button" class="btn" data-terr="${esc(t.id)}">${esc(corto(t))}</button>`).join('')}</div>
    <a class="mh-todos" href="#wk-todos-g" data-abrir-todos>Los ${num(terr.length)} territorios, por región <span>↓</span></a>
    <ul class="mh-fichas">${fichas.map(([f, k, u, x]) => `<li style="--c:var(--${f})" title="${esc(x)}"><b>${num(k)}</b> ${u}</li>`).join('')}</ul>`;
  const inpG = buscador($('wk-sel').querySelector('.mg-busca'));
  const inpP = buscador($('wp-busca'));
  $('wk-todos').innerHTML = listaTodos(false);
  document.querySelector('.mg-rejilla').insertAdjacentHTML('afterend', `<div class="wk-todos-caja" id="wk-todos-g">${listaTodos(false)}</div>`);

  // el globo: naranja, con ficha de prueba en todas sus bases; gris, con la ficha de la base agraria; oscuro, el resto
  const geo = await geoMundo();
  const colorG = (iso) => { const t = iso && I.terr.get(iso); return !t ? '#262626' : conFicha(t) ? '#e8590c' : t.ficha_agr ? '#77736c' : '#45423e'; };
  const G = globoMetodo($('globo'), geo, {
    color: colorG,
    nombre: (iso) => I.terr.get(iso)?.nombre || null,
    ayuda: (iso) => { const t = I.terr.get(iso); return `<b>${esc(t.nombre)}</b><br><span class="gris">${conFicha(t) ? 'ficha de prueba en todas sus bases' : t.ficha_agr ? 'ficha escrita de la base agraria' : 'sin ficha escrita todavía'} · pulsa para abrir su metodología</span>`; },
    alPulsar: (iso) => irPais(iso),
  });
  document.querySelector('.mg-lienzo').insertAdjacentHTML('afterend', `<p class="mg-ley"><span><i style="background:#e8590c"></i>ficha de prueba en todas sus bases</span><span><i style="background:#77736c"></i>ficha de la base agraria</span><span><i style="background:#45423e"></i>sin ficha escrita</span></p>`);

  // ───────── vista de país ─────────
  let turno = 0, W = null, RF = null, actual = null;
  const marcar = () => document.querySelectorAll('[data-terr]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.terr === actual));
  // la comparación con el Global Carbon Project de la ficha escrita de fósiles no va aquí (Juan, 6-dic-2026: «no meter aquí
  // la comparación con global carbon project»): se quita su sección de la ficha montada por wiki.js, sin tocar la ficha
  new MutationObserver(() => {
    $('wk-ficha').querySelectorAll('details.md-sec').forEach((d) => {
      if (!/global carbon project/i.test(d.querySelector('summary')?.textContent || '')) return;
      d.closest('.md-marco')?.querySelector(`.md-indice a[data-k="${d.dataset.k}"]`)?.remove();
      d.remove();
    });
  }).observe($('wk-ficha'), { childList: true, subtree: true });
  const pintarPais = async (id, inicial = null) => {
    const mio = ++turno;
    actual = id;
    const t = I.terr.get(id);
    const el = $('wk-ficha');
    const tipo = t.tipo === 'pais' ? 'País de hoy' : t.tipo === 'historica' ? 'Entidad histórica de la base de minerales' : 'Agregado que publica una fuente';
    const bases = ['fosiles', 'agricultura', 'minerales'].filter((b) => t.bases.includes(b));
    document.title = `VETA · Metodología · ${t.nombre}`;
    el.innerHTML = `<header class="wk-cab"><div><p class="antetitulo">Metodología · ${tipo}${t.region_m ? ` · ${esc(REGION_ES[t.region_m] || t.region_m)}` : ''}</p>
        <h1 class="wk-nombre">${esc(t.nombre)}</h1><p class="wk-bases">Series en ${listaY(bases.map((b) => `la ${etiquetaBase(b)}`))} · ${plural(t.n_productos, 'producto', 'productos')}</p></div>
      <div class="wk-cab-enl"><button type="button" class="btn wk-bajar">↓ Descargar sus datos (CSV)</button><a class="btn" href="pais.html?id=${encodeURIComponent(id)}">Ficha de ${esc(corto(t))} en Países →</a></div>
      <p class="wk-bajar-x">El fichero trae todas sus series en las bases (producto, flujo, año, cifra y su estado: de fuente, derivada, estimada, cero por regla). Cifras de trabajo, sin sello: no citar.</p></header>
      <div class="wk-wiki"><p class="nota">Cargando…</p></div>`;
    el.querySelector('.wk-bajar').addEventListener('click', (ev) => descargarDatos(I, t, ev.currentTarget));
    marcar();
    G.marcar(t.tipo === 'pais' ? id : null);
    G.grupo(t.tipo === 'pais' ? null : (t.miembros?.length ? t.miembros : [t.ancla]));
    const res = await resumenPais(id).catch(() => null);
    if (mio !== turno) return;
    const nf = (b) => (res?.fuentes?.[b] || []).length;
    const rg = (fam) => { const r = desdeHasta(res?.familias?.[fam]); return r ? ` · ${r[0]}-${r[1]}` : ''; };
    const claves = {
      agr: nf('agricultura') ? `${plural(nf('agricultura'), 'fuente', 'fuentes')}${rg('biomasa')}` : '',
      fos: nf('fosiles') ? `${plural(nf('fosiles'), 'fuente', 'fuentes')}${rg('fosiles')}` : '',
      min: nf('minerales') ? plural(nf('minerales'), 'fuente', 'fuentes') : '',
    };
    const wEl = el.querySelector('.wk-wiki');
    wEl.innerHTML = '';
    // fósiles primero (Juan, 6-dic-2026: «pon primero fósiles»)
    W = await pintarWiki(wEl, id, {
      claves,
      inicial: inicial || (t.bases.includes('fosiles') ? 'fos' : null),
      enlaceTerr: (x) => `metodo.html?pais=${encodeURIComponent(x)}`,
      mientras: {
        fos: () => `Mientras tanto, arriba están el estado año a año de sus series de fósiles y su método, fuente a fuente; todas sus cifras, en su <a href="pais.html?id=${encodeURIComponent(id)}">ficha de país</a>.`,
        min: () => `Mientras tanto, arriba están el estado año a año de sus minerales principales, sus fuentes y sus empalmes; todos, en su <a href="pais.html?id=${encodeURIComponent(id)}#f-cal">ficha de país</a>.`,
      },
      orden: () => pesosMinerales(I, id).then(({ pesos }) => new Map(pesos.map((r) => [r.pid, r.max]))),
      alAbrir: (k) => { if (mio === turno) history.replaceState(history.state, '', urlDe({ pais: id, base: k })); },
      resumen: (k, div, tt) => comoSeHizo(I, k, div, tt, res),
    });
    const tabs = wEl.querySelector('.w-tabs'), bf = tabs?.querySelector('[data-k="fos"]');
    if (bf) tabs.prepend(bf);
    await W.listo;
  };
  const pintarFamilia = async (f) => {
    const F = FAMILIAS_M[f];
    document.title = `VETA · Metodología · ${F.nombre}`;
    $('mf-ante').textContent = F.ante;
    $('mf-t').innerHTML = `${esc(F.nombre)}: <b>cómo se hicieron las series del mundo</b>`;
    const c = $('mf-cuerpo');
    c.innerHTML = '';
    RF = await F.f(c, { I }).catch((e) => { console.error(e); c.innerHTML = `<p class="aviso-prov">No se pudo montar esta parte (${esc(e.message)}).</p>`; return null; });
  };
  const mostrar = (v) => {
    document.querySelectorAll('.vista').forEach((s) => { s.hidden = s.dataset.vista !== v; });
    document.querySelector('.vista-general-solo').hidden = v !== 'general';
    document.body.dataset.vista = v;
  };
  const pintarVista = async (e) => {
    if (e.pais && I.terr.has(e.pais)) { mostrar('pais'); await pintarPais(e.pais, e.base); return; }
    if (e.familia && FAMILIAS_M[e.familia]) { mostrar('familia'); await pintarFamilia(e.familia); return; }
    mostrar('general');
    document.title = 'VETA · Metodología';
    actual = null; marcar(); G.marcar(null); G.grupo(null); G.girar(true);
  };
  const ir = async (e) => {
    history.pushState(e, '', urlDe(e));
    const p = pintarVista(e);
    scrollTo(0, 0);
    await p;
  };
  const irPais = (id) => { if (!I.terr.has(id)) return; inpG.value = ''; inpP.value = ''; document.querySelectorAll('.wk-sug').forEach((s) => { s.innerHTML = ''; }); document.querySelectorAll('details.wk-todos').forEach((d) => { d.open = false; }); return ir({ pais: id }); };
  addEventListener('popstate', () => pintarVista(leerURL()));
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('#wiki a[data-wiki-terr]');
    if (a) { ev.preventDefault(); irPais(a.dataset.wikiTerr); return; }
    const v = ev.target.closest('[data-volver]');
    if (v) { ev.preventDefault(); ir({}); return; }
    const f = ev.target.closest('a[data-familia]');
    if (f) { ev.preventDefault(); ir({ familia: f.dataset.familia }); return; }
    const t = ev.target.closest('[data-abrir-todos]');
    if (t) { ev.preventDefault(); const det = document.querySelector('#wk-todos-g details.wk-todos'); det.open = true; det.scrollIntoView({ block: 'start' }); return; }
    const b = ev.target.closest('button[data-terr]');
    if (b) irPais(b.dataset.terr);
  });
  // fuera del buscador, las sugerencias se cierran
  document.addEventListener('pointerdown', (ev) => { if (!ev.target.closest('.wk-busca')) document.querySelectorAll('.wk-sug').forEach((s) => { s.innerHTML = ''; }); });
  let tR;
  addEventListener('resize', () => { clearTimeout(tR); tR = setTimeout(() => { W?.redibujar(); RF?.(); }, 160); });
  const e0 = leerURL();
  history.replaceState(e0, '', urlDe(e0) + location.hash);
  await pintarVista(e0);
}

try {
  const I = await idx();
  const terr = I.territorios;
  // productos de cada base, sin las sumas que hace el visor (familias, grupos FAOSTAT, categorías EW-MFA)
  const deBase = (b) => I.productos.filter((p) => p.base === b && !p.agregado_visor);
  const terrDe = (b) => terr.filter((t) => t.bases.includes(b));
  const rango = (arr) => [Math.min(...arr.map((p) => p.a0)), Math.max(...arr.map((p) => p.a1))];
  const nombreTerr = (id) => I.terr.get(id)?.nombre || id;

  // ───────── la wiki por país, primero: es el bloque principal (lo demás se escribe mientras carga) ─────────
  const pWiki = montarMetodologia(I).catch((e) => {
    console.error(e);
    $('wk-ficha').innerHTML = `<p class="aviso-prov">No se pudo montar la wiki por país (${esc(e.message)}).</p>`;
  });

  // ───────── 2 · cálculos del visor ─────────
  $('calculos').innerHTML = I.calculos_del_visor.map((c) => `<li>${esc(c)}</li>`).join('');
  // esquema de la regla «lo que hace el visor»: los estados de cada cifra con los colores de todo el visor
  [['o', 'de fuente'], ['d', 'derivada'], ['e', 'estimada'], ['z', 'cero por regla']].forEach(([k, txt], i) => {
    const g = d3.select('#regla-estados'), y = 3 + i * 13;
    g.append('rect').attr('x', 4).attr('y', y).attr('width', 22).attr('height', 9).style('fill', ESTADO[k].c).attr('stroke', '#111').attr('stroke-width', 0.6);
    g.append('text').attr('x', 32).attr('y', y + 8).attr('font-size', 9).style('font-family', 'IBM Plex Sans, sans-serif').text(txt);
  });

  // ───────── 1 · tarjetas de base ─────────
  const min = deBase('minerales'), fos = deBase('fosiles'), agr = deBase('agricultura');
  const tMin = terrDe('minerales'), tFos = terrDe('fosiles'), tAgr = terrDe('agricultura');
  const tipMin = contar(tMin, (t) => t.tipo);
  const fisMin = Object.entries(contar(min, (p) => p.base_fisica)).sort((a, b) => b[1] - a[1]);
  const etaMin = contar(min, (p) => p.etapa);
  const famMin = contar(min, (p) => p.familia);
  const agrPrim = agr.filter((p) => p.lote === 'agricultura');
  const agrCom = agr.filter((p) => p.lote !== 'agricultura');
  const histAgr = tAgr.filter((t) => t.tipo !== 'pais');
  const [m0, m1] = rango(min), [f0, f1] = rango(fos), [a0, a1] = rango(agr);

  const nums = (filas) => `<div class="nums">${filas.map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>`;
  const ficha = (filas) => `<dl class="ficha">${filas.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const lista = (xs) => `<ul>${xs.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const chip = (f) => `<span class="familia f-${f}"><i></i>${esc(I.fam.get(f)?.nombre || f)}</span>`;

  const tarjetas = [
    {
      color: 'var(--metales)', nombre: 'Minerales', fams: ['metales', 'minerales'], unidad: 'toneladas · quilates (diamante)',
      que: 'La base mundial de minerales: cuánto extrae, importa, exporta y consume cada país de cada mineral, por etapa física (mena, contenido de metal, fundición, refinado…). Cada cifra dice de qué fuente sale o cómo se estimó.',
      nums: [[num(min.length), 'productos (mineral × etapa)'], [num(new Set(min.map((p) => p.material)).size), 'materiales'],
        [num(tMin.length), `territorios (${num(tipMin.historica || 0)} entidades históricas)`], [`${m0}-${m1}`, 'años en el visor']],
      filas: [
        ['Qué cubre', `${num(min.length)} productos, cada uno un mineral en una etapa (por ejemplo «cobre · contenido de mina» o «cobre · refinado»): ${num(famMin.metales || 0)} de minerales metálicos y ${num(famMin.minerales || 0)} de no metálicos; ${num(etaMin['sin procesar'] || 0)} sin procesar y ${num(etaMin.procesado || 0)} procesados.`],
        ['Flujos', 'Producción o extracción, importaciones, exportaciones y consumo aparente (este, calculado por la base).'],
        ['Unidad y base física', `Toneladas; el diamante, en quilates. Cada producto tiene una sola base física: ${fisMin.map(([k, n]) => `${esc(k)} (${num(n)})`).join(', ')}. Lo procesado y lo no procesado nunca se mezclan.`],
        ['Versión', version(I, 'min_long')],
        ['Fronteras', `Entidades tal como existieron: la URSS, Yugoslavia, Checoslovaquia, la India británica o la RFA son territorios propios, con su nombre, y nunca se reparten entre los países de hoy. En el visor: ${num(tipMin.pais || 0)} países de hoy, ${num(tipMin.historica || 0)} entidades históricas y ${num(tipMin.agregado || 0)} agregados de fuente.`],
        ['Fuentes principales', 'UN Comtrade (comercio); British Geological Survey (anuarios de 1913-1969 y World Mineral Statistics, 1970-2024); USGS y US Bureau of Mines (Minerals Yearbook); Mitchell (International Historical Statistics); World Mining Data; y fuentes nacionales históricas que solo rellenan donde ninguna otra trae dato. Una cifra «de fuente» puede ser la de una compilación como estas, no necesariamente la estadística nacional original.'],
        ['Límites conocidos', lista([
          'La tabla de minerales v2.3.0 conserva fuente y método. Falta la columna de marcas del proveedor para BGS API, USGS/USBM y World Mining Data. «Observado» indica cómo clasifica la fila el proyecto. El proveedor pudo estimarla.',
          'Muchos huecos de producción no tienen todavía ninguna fuente localizada que los tape. Un hueco nunca se convierte en cero.',
          'Donde UN Comtrade se queda muy corto frente al BGS y a lo que declaran los socios, entra el BGS; los saltos que deja ese cambio están documentados celda a celda.',
          'Pendientes para la versión siguiente: la fluorita de España en 2018 y la recuperación de pesos de Comtrade (unas 3.000 cifras, sobre todo mena de hierro de China y Brasil).',
          'Algunos totales mundiales son parciales, y la base los marca como tales.',
        ])],
      ],
    },
    {
      color: 'var(--fosiles)', nombre: 'Combustibles fósiles', fams: ['fosiles'], unidad: 'petajulios (PJ)',
      que: 'Reconstruye, país a país y año a año, cuánto carbón, petróleo y gas natural se produjo, se importó, se exportó y se consumió, en petajulios. Cada cifra dice de qué fuente sale o, si es estimada, con qué método.',
      nums: [[num(fos.length), fos.map((p) => p.nombre.toLowerCase()).join(', ')], [num(tFos.length), 'países de hoy'], [`${f0}-${f1}`, 'años en el visor']],
      filas: [
        ['Qué cubre', `${fos.map((p, i) => (i ? p.nombre.toLowerCase() : p.nombre)).join(', ').replace(/, ([^,]*)$/, ' y $1')}, como energía primaria. La base empieza en 1800; el visor la enseña desde ${f0}.`],
        ['Flujos', 'Producción, importaciones, exportaciones y consumo aparente (este, calculado por la base).'],
        ['Unidad y base física', 'Petajulios (PJ) de poder calorífico inferior. La base no tiene toneladas.'],
        ['Versión', version(I, 'fos_long')],
        ['Fronteras', 'Países de hoy. La base tiene dos capas: la de las fuentes, con el territorio de cada año, y la completa, también en las fronteras de hoy, que es la que usa VETA. Para llegar a las fronteras de hoy suma las partes de cada país y reparte las entidades disueltas entre sus sucesores con cuotas (cifras estimadas); lo que no pasa a ningún país de hoy queda «sin asignar» y solo cuenta en el total mundial.'],
        ['Fuentes principales', 'Estadísticas de energía de la ONU (desde 1950), EIA de Estados Unidos, British Geological Survey, Mitchell (International Historical Statistics), Agencia Internacional de la Energía, UK Statistical Abstract, UN Comtrade y Etemad y Luciani, entre los 31 módulos de fuente de la base.'],
        ['Límites conocidos', lista([
          'El petróleo de la Zona Neutral saudí-kuwaití cuenta dos veces en 1955-1966 (unos 3.400 PJ); se corrige en la versión 2.2.',
          'El consumo aparente de gas de Estados Unidos está vacío de 1882 a 1933, así que la suma mundial de esos años no lo incluye.',
          'La base no inventa factores caloríficos, existencias ni búnkeres que falten; los conflictos entre fuentes sin resolver quedan como alternativas.',
          'Parte del comercio son cotas mínimas: lo que declaran los socios comerciales.',
        ])],
      ],
    },
    {
      color: 'var(--biomasa)', nombre: 'Agricultura', fams: ['biomasa'], unidad: 'toneladas',
      que: 'Las series con las que Juan aporta la agricultura mundial histórica al proyecto europeo WHEP (Who Has Eaten the Planet, ERC): ordena las fuentes originales de los siglos XIX a XXI y construye paneles completos de 1850 a 2023 con la procedencia de cada cifra. VETA usa dos de sus módulos: cultivos y comercio directo.',
      nums: [[num(agrPrim.length), 'cultivos primarios'], [num(agrCom.length), 'productos solo con comercio'], [num(tAgr.length), 'territorios'], [`${a0}-${a1}`, 'años en el visor']],
      filas: [
        ['Qué cubre', `${num(agrPrim.length)} cultivos primarios con producción, comercio y consumo aparente, agrupados como en FAOSTAT (cereales, raíces y tubérculos, frutas…), y ${num(agrCom.length)} productos más (derivados y productos animales) de los que solo hay comercio.`],
        ['Flujos', 'Producción de los cultivos primarios, exportaciones e importaciones. El consumo aparente lo calcula el visor (<a href="#consumo">sección 5</a>).'],
        ['Unidad y base física', 'Toneladas: los cultivos primarios, en peso en fresco; los demás productos, en el peso del producto tal como se comercia.'],
        ['Versión', `${version(I, 'agr_cultivos', 'Cultivos')}${version(I, 'agr_comercio', 'Comercio directo')}<span class="nota">La base agraria no tiene todavía una versión sellada.</span>`],
        ['Fronteras', `Países de hoy (códigos ISO3). La base reparte las entidades históricas disueltas entre sus sucesores y marca esas cifras como estimadas.${histAgr.length ? ` En los datos cargados aparece además ${histAgr.map((t) => esc(t.nombre)).join(', ')} con algunas cifras propias.` : ''}`],
        ['Fuentes principales', 'Producción: FAOSTAT (desde 1961), anuarios de producción de la FAO y del Instituto Internacional de Agricultura (IIA), Mitchell, compilaciones históricas de Europa y América Latina, la base histórica de la agricultura española y estadísticas nacionales (USDA, INEGI, IBGE…). Comercio: FAOSTAT, anuarios de comercio del IIA y de la FAO, compilaciones históricas de comercio de Europa y América Latina y los Statistical Abstract británicos.'],
        ['Límites conocidos', lista([
          'Antes de 1961 gran parte de la producción está estimada, sobre todo con retroproyecciones guiadas por la población nacional, la tendencia propia de la serie o cultivos análogos.',
          'Aviso de la base: la capa tomada de los anuarios del IIA y de la FAO tiene una tasa medida de erratas del 2,0 % de las cifras (intervalo del 95 %: 1,1-2,7 %), en corrección.',
          'La base advierte que cinco exportaciones de seda cruda de China (1892–1896) están multiplicadas por diez. El empalme de 1897–1925 también requiere revisión. La serie y el total mundial conservan el aviso y los valores ratificados.',
          'No incluye residuos de cosecha, pastos ni madera.',
        ])],
      ],
    },
  ];
  $('tarjetas').innerHTML = tarjetas.map((b) => `<article class="base" style="--c:${b.color}">
    <header><h3>${b.nombre}</h3><div class="familias">${b.fams.map(chip).join('')}</div><span class="unidad">${b.unidad}</span></header>
    <p class="que">${b.que}</p>${nums(b.nums)}${ficha(b.filas)}</article>`).join('');

  // ───────── 3 · estados ─────────
  const EXPLICA = {
    o: 'La cifra está en una fuente (un anuario, una compilación, una base estadística) y la base la toma tal cual, una vez pasada a su unidad.',
    r: 'Cifra de otra fuente multiplicada por una razón de empalme para llevarla al nivel de la serie.',
    d: 'Calculada con otras cifras: consumo aparente, identidades (producción = superficie × rendimiento), sumas de partes, comercio espejo (lo que declaran los socios) o cotas mínimas.',
    e: 'Hueco rellenado por la base con un método declarado: recta entre dos cifras, tendencia de otra serie, retroproyección, reparto de una entidad histórica entre sus sucesores…',
    z: 'Cero que la fuente no imprime pero que la base sostiene con una prueba o una regla escrita (por ejemplo, un cultivo que aún no había llegado al país).',
    c: 'Cero impreso por la fuente. La base agraria no usa este estado: todos sus ceros son ceros por regla (z).',
    '.': 'No hay cifra. Un hueco nunca se convierte en cero.',
  };
  const MAPA = {
    o: { min: ['observed'], fos: ['fuente', 'fuente_sin_solape'], agr: ['O'] },
    r: { min: [], fos: ['fuente_reescalada'], agr: [] },
    d: { min: ['derived'], fos: ['derivada', 'suma_de_partes', 'espejo', 'cota_minima', 'sin_asignar'], agr: ['P_ID', 'A_ID', 'A_SMOOTH', 'Y_REG', 'P_WINE', 'P_EXPMIN'] },
    e: { min: ['linear_interpolation', 'growth_proxy', '+ cualquier otro método'], fos: ['hueco_estimado', 'reparto_sucesor', '+ cualquier otra clase'], agr: ['P_BC_POP', 'P_BC_ENTITY', 'P_BC_TREND', 'I_LIN', 'I_BRIDGE', 'F_SPLIT', 'F_BC_PROXY', '+ todos los demás códigos'] },
    z: { min: ['imputed_zero'], fos: ['cero_por_regla'], agr: ['Z_LLEGADA', 'Z_YEARBOOK', 'Z_CONTRATO', 'Z_IMPRESOS', 'Z_FAOSTAT', '+ otros Z_'] },
    c: { min: [], fos: ['cero_publicado'], agr: [] },
    '.': { min: ['sin cifra'], fos: ['sin cifra'], agr: ['NE', 'sin cifra'] },
  };
  const codigos = (xs) => (xs.length ? xs.map((x) => (x.startsWith('+') || x === 'sin cifra' ? `<span class="no">${esc(x).replace(/ /g, ' ')}</span>` : cod(x))).join(' ') : '<span class="no">no se usa</span>');
  $('tabla-estados').innerHTML = Object.keys(I.estados).map((k) => {
    const c = ESTADO[k]?.c || 'transparent';
    return `<div class="est-fila"><div class="est-muestra"><i class="${k === '.' ? 'vacio' : ''}" style="background:${c}"></i><span>${esc(k)}</span></div>
      <div><h4>${esc(I.estados[k])}</h4><p>${EXPLICA[k] || ''}</p>
      <div class="est-bases"><div><em>Minerales</em>${codigos(MAPA[k]?.min || [])}</div><div><em>Fósiles</em>${codigos(MAPA[k]?.fos || [])}</div><div><em>Agricultura</em>${codigos(MAPA[k]?.agr || [])}</div></div></div></div>`;
  }).join('');

  const glosario = (titulo, col, filas, nota = '') => `<details class="glosario"><summary>${titulo}<span>${col}</span></summary>
    <dl class="codigos">${filas.map(([c, t, e]) => `<dt>${cod(c)}</dt><dd>${esc(t)}<span class="a">→ ${esc(e)}</span></dd>`).join('')}</dl>${nota ? `<p class="nota">${nota}</p>` : ''}</details>`;
  $('glosarios').innerHTML = [
    glosario('Qué significa cada método en la base de minerales', 'columna estimation_method', [
      ['observed', 'Cifra de una fuente. Puede ser la de una compilación (BGS, USGS, Mitchell…), no necesariamente una observación directa.', 'o'],
      ['derived', 'Calculada con otras cifras de la base: el consumo aparente y el comercio espejo (lo que declaran los socios comerciales).', 'd'],
      ['linear_interpolation', 'Recta entre dos cifras conocidas para tapar un hueco.', 'e'],
      ['growth_proxy', 'Empalme con otra fuente por la razón entre ambas en los años comunes, o hueco guiado por una serie emparentada del mismo país.', 'e'],
      ['imputed_zero', 'Cero que la fuente no imprime, puesto con prueba.', 'z'],
    ]),
    glosario('Qué significa cada clase de cifra en la base de fósiles', 'columna clase_cifra', [
      ['fuente', 'Cifra publicada por una fuente.', 'o'],
      ['fuente_sin_solape', 'Cifra de otra fuente usada tal cual, porque no hay años comunes para empalmarla o el empalme se aparta más del 20 %.', 'o'],
      ['fuente_reescalada', 'Cifra de otra fuente multiplicada por la razón de empalme.', 'r'],
      ['derivada', 'Consumo aparente y comercio neto, calculados por identidad.', 'd'],
      ['suma_de_partes', 'En fronteras de hoy, suma de los territorios históricos que forman el país.', 'd'],
      ['espejo', 'Cifra deducida de lo que declaran los socios comerciales.', 'd'],
      ['cota_minima', 'Cifra que es un mínimo: lo declarado por los socios, un total parcial o la importación subida hasta la exportación.', 'd'],
      ['sin_asignar', 'Cifras históricas que no pasan a ningún país de hoy; solo cuentan en el total mundial.', 'd'],
      ['hueco_estimado', 'Cifra calculada para un hueco: tendencia de otra serie, recta, búnkeres o existencias estimados.', 'e'],
      ['reparto_sucesor', 'Parte de una entidad disuelta (la URSS, Yugoslavia…) asignada a un país de hoy con una cuota.', 'e'],
      ['cero_por_regla', 'Cero con prueba que la fuente no imprime.', 'z'],
      ['cero_publicado', 'Cero impreso por la fuente.', 'c'],
    ]),
    glosario('Qué significan los códigos principales de la base agraria', 'columnas m_production, m_export, m_import', [
      ['O', 'Observado, tomado tal cual de una fuente.', 'o'],
      ['P_ID', 'Producción derivada por identidad: superficie × rendimiento.', 'd'],
      ['P_WINE', 'Uva calculada desde el vino: conversión de la base, nunca una cifra impresa.', 'd'],
      ['P_EXPMIN', 'Producción mínima por la exportación: no baja de lo exportado menos lo importado.', 'd'],
      ['P_BC_POP', 'Retroproyección antes de la primera observación, guiada por la población nacional.', 'e'],
      ['P_BC_ENTITY', 'Reparto desde la trayectoria de una entidad histórica disuelta entre sus sucesores.', 'e'],
      ['P_BC_TREND', 'Retroproyección con la tendencia propia corta de la serie.', 'e'],
      ['P_BC_ANALOG', 'Retroproyección con donantes del mismo cultivo (su subregión y, si no, el mundo).', 'e'],
      ['P_PROXY', 'Hueco interior largo movido con la tasa de una serie próxima, atado a sus dos extremos.', 'e'],
      ['E_REG', 'Estimación en el borde de la serie con la tendencia regional del mismo cultivo.', 'e'],
      ['I_LIN', 'Interpolación lineal de un hueco interior corto (hasta 5 años).', 'e'],
      ['I_BRIDGE', 'Puente entre dos observaciones sobre un hueco largo, sin serie donante; los años de guerra quedan sin valor.', 'e'],
      ['F_SPLIT', 'Reparto del comercio de una entidad histórica o de un agregado entre sus sucesores, con cuotas de una ventana de referencia.', 'e'],
      ['F_PROXY', 'Hueco interior largo del comercio movido con la tasa de una serie donante.', 'e'],
      ['F_BC_PROXY', 'Extrapolación hacia atrás desde un ancla anterior a la primera observación.', 'e'],
      ['F_MIRROR', 'Cota por espejo: como mínimo, la suma de lo que declaran los socios.', 'e'],
      ['Z_LLEGADA', 'Cero con prueba antes de la llegada documentada del cultivo al país.', 'z'],
      ['Z_YEARBOOK', 'Cero estructural documentado en los anuarios.', 'z'],
      ['Z_CONTRATO', 'Cero donde ese comercio no existía.', 'z'],
      ['Z_IMPRESOS', 'Cero entre dos ceros impresos de la misma serie.', 'z'],
      ['Z_FAOSTAT', 'Cero por completitud de FAOSTAT (desde 1961): FAOSTAT cubre al país y trae el producto para otros países.', 'z'],
      ['NE', 'Sin valor: no hay observación ni método defendible.', '.'],
    ], 'Hay otros códigos menores. Todo código que no sea O, una identidad de la lista o un cero cuenta como estimado (e). La base solo tiene como cifra original el código O.'),
  ].join('');

  // cuánto pesa lo estimado en los totales de familia
  const fm = I.familias_mundo || {};
  const pe = (f, a) => { const s = fm[f]; if (!s) return null; const i = a - s.a0; return i >= 0 && i < s.pe.length ? s.pe[i] : null; };
  const ultimo = (f) => { const s = fm[f]; if (!s) return null; for (let i = s.v.length - 1; i >= 0; i--) if (s.v[i] != null) return s.a0 + i; return null; };
  const famTot = I.familias.filter((f) => f.total && fm[f.id]);
  const finAnio = Math.min(...famTot.map((f) => ultimo(f.id)));
  const anios = [1850, 1900, 1925, 1950, 1961, 1980, 2000, finAnio].filter((a, i, xs) => a >= I.ventana[0] && a <= finAnio && xs.indexOf(a) === i);
  $('peso').innerHTML = `<thead><tr><th>Año</th>${famTot.map((f) => `<th class="n">${esc(f.nombre)}</th>`).join('')}</tr></thead>
    <tbody>${anios.map((a) => `<tr><td class="n" style="text-align:left">${a}</td>${famTot.map((f) => `<td class="n">${pct(pe(f.id, a), 0)}</td>`).join('')}</tr>`).join('')}</tbody>
    <caption>Parte del total mundial de cada familia (suma de los territorios) que la base estimó (estado «e»).</caption>`;
  $('peso-nota').textContent = 'En fósiles, buena parte de lo estimado entre los años veinte y 1991 es la producción de la URSS y de Yugoslavia, que la base reparte entre los países de hoy con cuotas.';

  // ───────── 4 · familias ─────────
  $('familias-lista').innerHTML = I.familias.map((f) => `<div class="fam-fila" style="--c:var(--${f.id})"><i></i>
    <div><h4>${esc(f.nombre)}<small>${esc(f.mfa)} · ${esc(f.unidad)}</small></h4><p>${esc(f.que)}</p></div>
    <div class="total ${f.total ? 'si' : 'no'}"><b>${f.total ? 'con total' : 'sin total'}</b>${f.total ? 'se suma' : 'material a material'}</div></div>`).join('');

  try {
    const irp = await cargar('data/mfa_irp_mundo.json');
    const a = 2018;
    const vIrp = (c) => { const s = irp?.[c]?.extraccion; if (!s) return null; const i = a - s.a0; return i >= 0 && i < s.v.length ? s.v[i] : null; };
    const vVeta = (f) => { const s = fm[f]; if (!s) return null; const i = a - s.a0; return i >= 0 && i < s.v.length ? s.v[i] : null; };
    const filas = I.familias.map((f) => {
      const veta = f.total && vVeta(f.id) != null ? `${cantidad(vVeta(f.id), f.unidad)}<br><span class="nota">${f.id === 'biomasa' ? 'cultivos primarios' : 'energía'}</span>` : '<span class="nota">no se suma</span>';
      const ir = vIrp(f.id) != null ? `${cantidad(vIrp(f.id), 't')}<br><span class="nota">${{ biomasa: 'con residuos, pastos, madera y pesca', metales: 'mena bruta', fosiles: 'en toneladas' }[f.id] || ''}</span>` : '—';
      return `<tr><td>${esc(f.nombre)}</td><td class="n">${veta}</td><td class="n">${ir}</td></tr>`;
    });
    $('comparar-irp').innerHTML = `<thead><tr><th>Familia</th><th class="n">VETA (bases)</th><th class="n">IRP (extracción)</th></tr></thead>
      <tbody>${filas.join('')}</tbody><caption>Mundo, ${a}: el último año del IRP que no es proyección. VETA: suma de los territorios que hace el visor.</caption>`;
  } catch (e) {
    $('comparar-irp').outerHTML = '<p class="nota">No se pudo leer el fichero del IRP.</p>';
  }

  // ───────── 6 · fronteras ─────────
  const hist = terr.filter((t) => t.tipo === 'historica').sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  const sinLista = hist.filter((t) => !t.miembros?.length);
  const sun = I.terr.get('SUN');
  $('anclas-texto').innerHTML = `En los mapas y en el globo, cada una de las ${num(hist.length)} entidades históricas se sitúa sobre un país de hoy, su «ancla»: el primero de los países que la forman según la tabla de fronteras de la base de minerales${sun ? ` (${esc(sun.nombre)}, en ${esc(nombreTerr(sun.ancla))})` : ''}. Las ${num(sinLista.length)} que no tienen lista de países llevan un ancla fijada en una tabla del visor, normalmente el país de hoy que contiene su capital. Es solo para situarlas: ninguna cifra se reparte.`;
  $('historicas').innerHTML = hist.map((t) => `<span title="${esc(t.id)}">${esc(t.nombre)}<small>en ${esc(nombreTerr(t.ancla))}</small></span>`).join('');
  const agre = terr.filter((t) => t.tipo === 'agregado');
  $('agregados-nota').textContent = agre.length
    ? `Además hay ${num(agre.length)} agregados tal como los publica alguna fuente de minerales, que se enseñan como tales: ${agre.map((t) => t.nombre).join('; ')}.`
    : '';

  // ───────── 9 · qué falta: fichas ─────────
  const nFichas = terr.filter((t) => t.ficha_agr).length, nProto = terr.filter((t) => t.ficha_fos || t.ficha_min).length;
  $('falta-fichas').querySelector('span').innerHTML = `<b>Fichas escritas oficiales de minerales y fósiles.</b> La base agraria
    tiene ${num(nFichas)} fichas, una por país de hoy; las de minerales y fósiles las preparan sus equipos. Mientras tanto hay
    prototipos en ${num(nProto)} territorios (arriba, en la <a href="#wiki">wiki por país</a>).`;

  // ───────── 9 · entradas ─────────
  $('generado').textContent = `Datos construidos el ${fecha(I.generado)} (esquema ${I.schema}).`;
  $('entradas').innerHTML = `<thead><tr><th>Entrada</th><th>Unidad de datos</th><th>Versión</th><th>Estado</th><th>Huella</th></tr></thead>
    <tbody>${Object.entries(I.entradas).map(([k, e]) => `<tr class="e1"><td data-l="Entrada">${cod(k)}<br><span class="nota">${esc(e.que)}</span></td>
      <td data-l="Unidad">${esc(e.unidad)}</td><td data-l="Versión">${esc(e.version)}</td><td data-l="Estado">${pill(e.estado)}</td>
      <td data-l="Huella" class="mono" title="${esc(e.sha256)}">${esc((e.sha256 || '').slice(0, 12))}</td></tr>
      ${e.path ? `<tr class="e2"><td colspan="5" class="ruta" data-l="Ruta">${esc(e.path)}</td></tr>` : ''}`).join('')}</tbody>`;

  // ───────── índice: sección activa ─────────
  const enlaces = new Map([...document.querySelectorAll('.m-indice ol a')].map((a) => [a.getAttribute('href').slice(1), a]));
  // la sección activa es la última cuyo comienzo ya pasó por el tercio alto de la ventana
  const secciones = [...enlaces.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  let pendiente = false;
  const marcar = () => {
    pendiente = false;
    const linea = Math.min(innerHeight * 0.33, 260);
    let activo = secciones[0]?.id;
    for (const s of secciones) if (s.getBoundingClientRect().top <= linea) activo = s.id;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) activo = secciones[secciones.length - 1]?.id;
    enlaces.forEach((a, id) => a.classList.toggle('activo', id === activo));
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); } }, { passive: true });
  addEventListener('resize', marcar);
  // la wiki va arriba y su alto cambia al cargar: los saltos a una sección esperan a que esté pintada
  await pWiki;
  // con #ancla en la dirección: el navegador saltó antes de que se escribiera la página; se vuelve a saltar ya escrita
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: 'start' });
  marcar();
} catch (err) {
  console.error(err);
  document.querySelector('.m-cuerpo')?.insertAdjacentHTML('afterbegin', `<p class="aviso-prov">No se pudieron leer los datos del visor (${esc(err.message)}).</p>`);
}

pie();
window.__veta.listo = true;

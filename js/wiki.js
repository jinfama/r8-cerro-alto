// Wiki por país de VETA: las fichas escritas de cada base para un territorio (biomasa agraria, combustibles fósiles y
// minerales), en pestañas. Componente compartido: lo usan la ficha de país (pais.js, sección «wiki») y la metodología
// (metodo.js, «Wiki por país»).
// Se enseña tal cual lo que dejan las bases: la ficha agraria que genera el programa de la base (sin rutas de archivo ni
// códigos internos de tarea), el prototipo de ficha de la capataz de fósiles y el prototipo de minerales que hace el
// visor con la procedencia por celda de la base (tramos de años con la misma fuente y el mismo método). Aquí no se estima
// nada; lo único que se cuenta son años-serie por método y por fuente en esos tramos.
// Estilos: bloque «wiki» de css/pais.css (metodo.html también lo carga).
import { idx, cargar, esc, num, pct, tip } from './comun.js';

export const sinT = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const lista = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);

// Nombres de las fuentes: las bases guardan un identificador; el nombre sale de sus registros de fuentes
// (minerales: config/v2_source_registration.csv y source_edition_registry.csv; fósiles: config/registered_sources.json y
// las carpetas de sus entradas). Los nombres limpios van aquí; el enlace de cada una sale de su FUENTES.yaml (VETA-10).
export const FUENTE = {
  BGS_API_20260916: ['BGS (API)', 'BGS, World Mineral Statistics (API)'],
  BGS_SS_1913_1969: ['BGS Stat. Summary', 'BGS, Statistical Summary of the Mineral Industry'],
  COMTRADE_NATIVE: ['UN Comtrade', 'UN Comtrade (series SITC y HS)'],
  GRADE_X_ORE: ['mena × ley', 'Cálculo de la base de minerales: mena por ley de la propia base'],
  IIA_ABONOS_1909_1938: ['IIA, abonos', 'Instituto Internacional de Agricultura: abonos'],
  LON_RAW_MATERIALS_1939: ['Soc. de Naciones', 'Sociedad de Naciones, Raw Materials and Foodstuffs (1939)'],
  MIRROR_CHN_DB1: ['espejo de China', 'Comercio espejo de China (base de comercio bilateral)'],
  MIRROR_COMTRADE_HS: ['espejo Comtrade', 'Comercio espejo de UN Comtrade'],
  MITCHELL_CD_V7: ['Mitchell', 'Mitchell, International Historical Statistics'],
  NHSSSR_VOINA_1941_1945: ['URSS en la guerra', 'La economía nacional de la URSS en la Gran Guerra Patria, 1941-1945'],
  SJDR_EINFUHR_1911_1922: ['Stat. Jahrbuch', 'Statistisches Jahrbuch für das Deutsche Reich (importaciones, 1911-1922)'],
  SJDR_ZEMENT_1934_1939: ['Stat. Jahrbuch', 'Statistisches Jahrbuch für das Deutsche Reich (cemento, 1934-1939)'],
  SSB_NOR_TRADE_1828_1975: ['Estadística Noruega', 'Statistics Norway: comercio exterior en cantidades'],
  UKSA_COLONIES_1854_1918: ['UK Stat. Abstract', 'UK Statistical Abstract for the Colonies'],
  UKSA_EXPORTS_1895_1921: ['UK Stat. Abstract', 'UK Statistical Abstract: exportaciones del Reino Unido'],
  UKSA_FOREIGN_1860_1912: ['UK Stat. Abstract', 'UK Statistical Abstract for the Foreign Countries'],
  UKSA_RECHECKED_20260916: ['UK Stat. Abstract', 'UK Statistical Abstract (cifras revisadas)'],
  USBM_MY_US_IMPORTS_1910_1970: ['USBM Yearbook', 'USBM, Minerals Yearbook: importaciones de EE. UU.'],
  USBM_MY_WORLD_1937_1977: ['USBM Yearbook', 'USBM, Minerals Yearbook: tablas mundiales'],
  USBM_MY_WORLD_1970_1989: ['USBM Yearbook', 'USBM, Minerals Yearbook (tomos de 1972 a 1989)'],
  USGS_DS140: ['USGS DS 140', 'USGS, Data Series 140'],
  USGS_DS896: ['USGS DS 896', 'USGS, Data Series 896 (2015)'],
  USGS_MCS_2026: ['USGS MCS 2026', 'USGS, Mineral Commodity Summaries 2026'],
  USGS_MYB_2017: ['USGS 2017', 'USGS, Minerals Yearbook 2017'],
  USGS_MYB_2018: ['USGS 2018', 'USGS, Minerals Yearbook 2018'],
  USGS_MYB_CEMENT_1994_2023: ['USGS cemento', 'USGS, Minerals Yearbook: cemento'],
  VNESHTORG_SSSR_1918_1940: ['Comercio URSS', 'Comercio exterior de la URSS, 1918-1940 (Vneshnyaya torgovlya SSSR)'],
  VNESHTORG_SSSR_1918_1966: ['Comercio URSS', 'Comercio exterior de la URSS, 1918-1966 (Vneshnyaya torgovlya SSSR)'],
  WMD_2025: ['WMD 2025', 'World Mining Data 2025'],
  WMD_2026: ['WMD 2026', 'World Mining Data 2026'],
  annales_mines_belgique: ['Annales des Mines', 'Annales des Mines de Belgique (comercio de hulla)'],
  bgs_fossil: ['Imperial Institute', 'The Mineral Industry of the British Empire and Foreign Countries: Statistical Summary'],
  bgs_serie: ['BGS', 'BGS, World Mineral Statistics'],
  bp_energy_institute: ['Energy Institute', 'Energy Institute, Statistical Review of World Energy'],
  cbs_netherlands_coal: ['CBS', 'CBS (Países Bajos): carbón, extracción, comercio y producción desde 1802'],
  coal_latinamerica: ['Yáñez y otros', 'Yáñez y otros, carbón en América Latina'],
  comtrade: ['UN Comtrade', 'UN Comtrade (compilación bilateral)'],
  darm_t4: ['Darmstadter', 'Darmstadter y otros, Energy in the World Economy'],
  darmstadter: ['Darmstadter', 'Darmstadter y otros, Energy in the World Economy'],
  eia_energy: ['EIA', 'EIA, International Energy Statistics'],
  etemad_luciani: ['Etemad y Luciani', 'Etemad y Luciani, World Energy Production'],
  iea_highlights: ['AIE', 'AIE, World Energy Balances Highlights'],
  mhor_energy: ['Mohr y otros', 'Mohr y colaboradores, proyección de combustibles fósiles por país'],
  mitchell: ['Mitchell', 'Mitchell, International Historical Statistics'],
  mitchell_ihs: ['Mitchell', 'Mitchell, International Historical Statistics'],
  owid_energy: ['Our World in Data', 'Our World in Data, Energy'],
  saus: ['Stat. Abstract EE. UU.', 'Statistical Abstract of the United States (petróleo)'],
  taiwan_moea: ['Taiwán', 'Ministerio de Asuntos Económicos de Taiwán: suministro de energía'],
  uksa_colonies: ['UK Stat. Abstract', 'UK Statistical Abstract for the Colonies'],
  uksa_foreign: ['UK Stat. Abstract', 'UK Statistical Abstract for the Foreign Countries'],
  un_energy_post50: ['ONU energía', 'ONU, Estadísticas de energía (desde 1950)'],
  un_energy_pre50: ['ONU 1929-1950', 'ONU, World Energy Supplies 1929-1950'],
  un_seriesj_trade: ['ONU 1929-1950', 'ONU, World Energy Supplies 1929-1950 (comercio)'],
  usbm_my: ['USBM Yearbook', 'USBM, Minerals Yearbook'],
  usgs_mr: ['USGS', 'USGS, Mineral Resources of the United States'],
  usgs_mr_trade: ['USGS', 'USGS, Mineral Resources of the United States (comercio)'],
  world_mining_data: ['WMD', 'World Mining Data'],
  mulhall_dictionary_statistics_1899: ['Mulhall', 'Mulhall, The Dictionary of Statistics (1899)'],
};
export const fuenteLarga = (f) => FUENTE[f]?.[1] || f;
export const fuenteCorta = (f) => FUENTE[f]?.[0] || f;
// enlace de cada fuente, tal como lo registra su base en FUENTES.yaml (build_veta.py > data/fuentes_citas.json, VETA-10)
const CITAS = await cargar('data/fuentes_citas.json').catch(() => ({}));
export const enlaceFuente = (f) => CITAS[f]?.u || null;
// nombre largo de la fuente, con su enlace si la base lo da
export function fuenteHTML(f) {
  const u = enlaceFuente(f), n = esc(fuenteLarga(f));
  return u ? `<a href="${esc(u)}" target="_blank" rel="noopener" title="Abre la fuente (enlace del registro de la base)">${n}</a>` : n;
}
// lista de fuentes por nombre largo, sin repetir nombre (Mitchell entra por dos identificadores), con enlace si alguno lo tiene
export function listaFuentesHTML(ids) {
  const porN = new Map();
  for (const f of ids) { const n = fuenteLarga(f); if (!porN.has(n) || (!enlaceFuente(porN.get(n)) && enlaceFuente(f))) porN.set(n, f); }
  return [...porN.entries()].sort((p, q) => p[0].localeCompare(q[0], 'es')).map(([, f]) => fuenteHTML(f));
}
// método de cada tramo en el prototipo de ficha de minerales (procedencia por celda de la base)
export const METODO = {
  observed: { t: 'observado en la fuente', c: '#14181d', tx: '#fff' },
  derived: { t: 'derivado de cifras de la base', c: '#6b7682', tx: '#fff' },
  linear_interpolation: { t: 'estimado por la base: interpolación lineal entre dos cifras', c: '#a3abb4', tx: '#14181d' },
  growth_proxy: { t: 'estimado por la base: crecimiento de otra serie (indicador)', c: '#ddd5c4', tx: '#14181d', trama: true },
};

// ───────── ayudantes de dibujo (también los usa la metodología) ─────────
export const anchoTxt = (s, fs) => String(s).length * fs * 0.62;
export function ticksAnios(a0, a1, ancho) {
  const maxT = Math.max(2, Math.floor(ancho / 54));
  const paso = [1, 2, 5, 10, 20, 25, 50, 100].find((p) => (a1 - a0) / p <= maxT) || 100;
  // regla de CHE: siempre el primer y el último año; se quita la marca intermedia que choque con ellos
  const sep = (a1 - a0) * 34 / Math.max(1, ancho);
  const out = [a0];
  for (let a = Math.ceil(a0 / paso) * paso; a < a1; a += paso) if (a - a0 >= sep && a1 - a >= sep) out.push(a);
  if (a1 > a0) out.push(a1);
  return out;
}
let nTrama = 0;
export function trama(svg, color = '#e9e2d2', linea = '#b9b09c') {
  const tid = `wtr${++nTrama}`;
  const p = svg.append('defs').append('pattern').attr('id', tid).attr('width', 6).attr('height', 6).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)');
  p.append('rect').attr('width', 6).attr('height', 6).attr('fill', color);
  p.append('rect').attr('width', 1.6).attr('height', 6).attr('fill', linea);
  return `url(#${tid})`;
}
// alto de la cabecera fija de la página (la común y, en la ficha de país, su barra de secciones)
const altoCab = () => (document.querySelector('.cab')?.offsetHeight || 58) + (document.querySelector('.f-nav')?.offsetHeight || 0);

// Prototipo de ficha de minerales: tramos de años con la misma fuente y el mismo método, por serie.
// filas: [{nombre, href, tramos:[{desde, hasta, metodo, fuente}]}]. Eje fijo arriba y cuerpo con su propio desplazamiento.
function dibujarTramos(ejeEl, cuerpoEl, filas, { a0, a1 }) {
  const W = Math.max(260, cuerpoEl.clientWidth || 600), fs = W < 480 ? 10.5 : 11.5;
  const estrecha = W < 560, fila = 17, gap = 6, encima = estrecha ? fs + 4 : 0, paso = fila + gap + encima;
  const lab = estrecha ? 6 : Math.min(260, Math.max(160, W * 0.28));
  const x = d3.scaleLinear([a0, a1 + 1], [lab, W - 10]);
  ejeEl.innerHTML = '';
  const se = d3.select(ejeEl).append('svg').attr('viewBox', `0 0 ${W} 20`).attr('width', '100%').style('display', 'block');
  ticksAnios(a0, a1, W - lab - 10).forEach((a) => {
    se.append('text').attr('x', x(a)).attr('y', 13).attr('text-anchor', 'middle').attr('font-size', fs).attr('class', 'eje-t').text(a);
    se.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', 16).attr('y2', 20).attr('stroke', '#c9c4b8');
  });
  cuerpoEl.innerHTML = '';
  const H = filas.length * paso + 4;
  const svg = d3.select(cuerpoEl).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').style('display', 'block');
  const tr = trama(svg, METODO.growth_proxy.c, '#b1a68e');
  filas.forEach((r, i) => {
    const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima + 2})`);
    const maxC = Math.floor(lab / (fs * 0.56));
    const t = estrecha ? g.append('text').attr('x', lab).attr('y', -4).attr('font-size', fs).attr('class', 'rot').text(r.nombre)
      : g.append('text').attr('x', lab - 8).attr('y', fila - 4).attr('text-anchor', 'end').attr('font-size', fs).attr('class', 'rot enl').text(r.nombre.length > maxC ? r.nombre.slice(0, maxC - 1) + '…' : r.nombre);
    t.style('cursor', 'pointer').on('click', () => { location.href = r.href; }).append('title').text(`${r.nombre} · abrir el estudio del producto`);
    g.append('rect').attr('x', lab).attr('y', 0).attr('width', W - 10 - lab).attr('height', fila).attr('fill', '#fff').attr('stroke', '#dcd7cc').attr('stroke-width', 0.6);
    for (const q of r.tramos) {
      const m = METODO[q.metodo] || { t: q.metodo, c: '#ccc', tx: '#14181d' };
      const x0 = x(Math.max(a0, q.desde)), x1 = x(Math.min(a1, q.hasta) + 1), w = Math.max(0.8, x1 - x0);
      g.append('rect').attr('x', x0).attr('y', 0.5).attr('width', w).attr('height', fila - 1).attr('fill', m.trama ? tr : m.c).attr('stroke', '#fff').attr('stroke-width', 0.6)
        .on('pointermove', (ev) => tip(`<b>${esc(r.nombre)}</b><br>${q.desde === q.hasta ? q.desde : `${q.desde}-${q.hasta}`} · ${q.hasta - q.desde + 1} año${q.hasta > q.desde ? 's' : ''}<br>Fuente: ${esc(fuenteLarga(q.fuente))}<br><span class="gris">${m.t}</span>`, ev))
        .on('pointerleave', () => tip(null));
      const corto = fuenteCorta(q.fuente);
      if (w > anchoTxt(corto, fs - 1) * 0.9 + 8) {
        g.append('text').attr('x', x0 + w / 2).attr('y', fila - 4.5).attr('text-anchor', 'middle').attr('font-size', fs - 1.5).attr('fill', m.tx).attr('pointer-events', 'none').attr('class', 'rot-tramo').text(corto);
      }
    }
  });
}

// ═══════════════════════════════════ markdown de las fichas escritas ═══════════════════════════════════
// Encabezados, párrafos, listas anidadas, tablas (con alineación), citas, negrita, cursiva y código. Devuelve bloques
// {nivel, texto, html} para montar el índice y las secciones plegables. limpiar: sin rutas de fichero ni códigos de tarea.
const ESTADO_TAREA = { OPEN: 'abierta', IN_PROGRESS: 'en curso', DONE: 'hecha', BLOCKED: 'bloqueada', CLOSED: 'cerrada' };
export function markdown(md, { limpiar = false } = {}) {
  const L = md.replace(/\r/g, '').split('\n');
  const inline = (s) => {
    let x = esc(s);
    x = x.replace(/`([^`]+)`/g, (m, c) => (limpiar && (/[/\\]/.test(c) || /^[a-z0-9_]+$/.test(c)) ? '' : `<code>${c}</code>`));
    // códigos internos de tarea (p. ej. «(CULTIVOS-MARCAS-RESTOS-RC2B-1511)»): fuera, en la ficha limpia
    if (limpiar) x = x.replace(/\s*\((?:[A-Z][A-Z0-9]*-){2,}[A-Z0-9]+\)/g, '').replace(/\b(?:[A-Z][A-Z0-9]*-){3,}[A-Z0-9]+\b\s*/g, '');
    x = x.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:]|$)/g, '$1<i>$2</i>');
    x = x.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
    return x;
  };
  const bloques = [];
  let buf = [];
  const volcar = () => { if (buf.length) { bloques.push({ html: buf.join('') }); buf = []; } };
  let i = 0;
  const esBloque = (l) => /^(#{1,6})\s/.test(l) || /^\s*\|/.test(l) || /^\s*>/.test(l) || /^\s*([-*+]|\d+\.)\s+/.test(l);
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m = l.match(/^(#{1,6})\s+(.*)$/);
    if (m) { volcar(); bloques.push({ nivel: m[1].length, texto: m[2].replace(/[*`]/g, ''), html: inline(m[2]) }); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const filas = [];
      while (i < L.length && /^\s*\|/.test(L[i])) { filas.push(L[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())); i++; }
      const sepI = filas.findIndex((r) => r.every((c) => /^:?-{2,}:?$/.test(c)));
      const alin = sepI >= 0 ? filas[sepI].map((c) => (/-:$/.test(c) ? 'right' : /^:-+:$/.test(c) ? 'center' : '')) : [];
      const cab = sepI > 0 ? filas.slice(0, sepI) : [];
      const cuerpo = sepI >= 0 ? filas.slice(sepI + 1) : filas;
      const quitar = new Set();
      if (limpiar && cab.length) cab[0].forEach((c, k) => { if (/^ruta$/i.test(c)) quitar.add(k); });
      const celdas = (r, tag) => r.map((c, k) => (quitar.has(k) ? '' : `<${tag}${alin[k] ? ` style="text-align:${alin[k]}"` : ''}>${inline(c)}</${tag}>`)).join('');
      buf.push(`<div class="md-tabla"><table>${cab.length ? `<thead>${cab.map((r) => `<tr>${celdas(r, 'th')}</tr>`).join('')}</thead>` : ''}<tbody>${cuerpo.map((r) => `<tr>${celdas(r, 'td')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^\s*>/.test(l)) {
      const q = [];
      while (i < L.length && /^\s*>/.test(L[i])) { q.push(L[i].replace(/^\s*>\s?/, '')); i++; }
      if (!limpiar) buf.push(`<blockquote>${inline(q.join(' '))}</blockquote>`);
      else bloques.push({ cita: q.join(' ') });
      continue;
    }
    if (/^\s*([-*+]|\d+\.)\s+/.test(l)) {
      const items = [];
      while (i < L.length && L[i].trim() && (/^\s*([-*+]|\d+\.)\s+/.test(L[i]) || (/^\s{2,}\S/.test(L[i]) && items.length))) {
        const mm = L[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
        if (mm) items.push({ niv: Math.floor(mm[1].length / 2), ord: /\d/.test(mm[2]), txt: mm[3] });
        else items[items.length - 1].txt += ' ' + L[i].trim();
        i++;
      }
      const tareas = (t) => {
        if (!limpiar) return t;
        const mm = t.match(/^`([^`]+)`\s*\(([A-Z_]+)\):\s*(.*)$/);
        return mm ? `${mm[3]} <span class="md-estado">(${ESTADO_TAREA[mm[2]] || mm[2].toLowerCase()})</span>` : t;
      };
      let html = '';
      const pila = [];
      items.forEach((it) => {
        while (pila.length && pila.at(-1).niv > it.niv) { html += `</li></${pila.pop().tag}>`; }
        if (!pila.length || pila.at(-1).niv < it.niv) { const tag = it.ord ? 'ol' : 'ul'; pila.push({ niv: it.niv, tag }); html += `<${tag}><li>`; }
        else html += '</li><li>';
        const t = tareas(it.txt);
        html += t.includes('<span class="md-estado">') ? inline(t.replace(/ <span class="md-estado">.*$/, '')) + t.match(/ <span class="md-estado">.*$/)[0] : inline(t);
      });
      while (pila.length) html += `</li></${pila.pop().tag}>`;
      buf.push(html);
      continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !(p.length && esBloque(L[i]))) { p.push(L[i].trim()); i++; }
    buf.push(`<p>${inline(p.join(' '))}</p>`);
  }
  volcar();
  return bloques;
}
// Monta una ficha escrita: título, índice lateral y una sección plegable por cada «##».
export function montarFicha(cont, md, { limpiar = false, abiertas = 2, aviso = '' } = {}) {
  const bl = markdown(md, { limpiar });
  let titulo = '', act = null;
  const intro = [], secs = [];
  for (const b of bl) {
    if (b.cita != null) continue;
    if (b.nivel === 1 && !titulo) { titulo = b.html; continue; }
    if (b.nivel === 2) { act = { titulo: b.html, texto: b.texto, partes: [] }; secs.push(act); continue; }
    const html = b.nivel ? `<h${Math.min(6, b.nivel + 1)} class="md-h${b.nivel}">${b.html}</h${Math.min(6, b.nivel + 1)}>` : b.html;
    (act ? act.partes : intro).push(html);
  }
  const fecha = (bl.find((b) => b.cita != null)?.cita.match(/el (\d{4})-(\d{2})-(\d{2})/) || []);
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const genTxt = fecha[1] ? `<p class="md-gen">Generada por el programa de la base el ${+fecha[3]}-${MES[+fecha[2] - 1]}-${fecha[1]} desde lo publicado. No se edita a mano: se regenera.</p>` : '';
  cont.innerHTML = `<div class="md-marco">
    <nav class="md-indice"><p>En esta ficha</p>${secs.map((s, k) => `<a href="#" data-k="${k}">${esc(s.texto)}</a>`).join('')}</nav>
    <div class="md">${aviso}${titulo ? `<h2 class="md-titulo">${titulo}</h2>` : ''}${genTxt}${intro.join('')}
    ${secs.map((s, k) => `<details class="md-sec" data-k="${k}"${k < abiertas ? ' open' : ''}><summary>${s.titulo}</summary><div class="md-cuerpo">${s.partes.join('')}</div></details>`).join('')}</div></div>`;
  cont.querySelector('.md-indice').addEventListener('click', (ev) => {
    const a = ev.target.closest('a[data-k]'); if (!a) return;
    ev.preventDefault();
    const d = cont.querySelector(`details[data-k="${a.dataset.k}"]`);
    d.open = true;
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// años-serie por método y por fuente en los tramos del prototipo de minerales (cuenta del visor)
export function resumenTramos(F, I) {
  const porM = {}, porF = new Map();
  let total = 0, a0 = 9999, a1 = 0;
  for (const [pid, tr] of Object.entries(F.tramos)) {
    if (!I.prod.has(pid)) continue;
    for (const q of tr) {
      const n = q.hasta - q.desde + 1;
      total += n; porM[q.metodo] = (porM[q.metodo] || 0) + n;
      a0 = Math.min(a0, q.desde); a1 = Math.max(a1, q.hasta);
      const u = porF.get(q.fuente) || { n: 0, d: 9999, h: 0, series: new Set(), obs: 0 };
      u.n += n; u.d = Math.min(u.d, q.desde); u.h = Math.max(u.h, q.hasta); u.series.add(pid); if (q.metodo === 'observed') u.obs += n;
      porF.set(q.fuente, u);
    }
  }
  return { porM, porF, total, a0, a1 };
}

// Prototipo de minerales: cifras de resumen, lectura, leyenda, filtro y tramos por serie. orden: Map pid → peso (la mayor
// parte del mundo que llegó a tener la serie, si se conoce) para poner primero los minerales que más pesaron.
function fichaMinerales(d, F, t, I, orden) {
  const filas = Object.entries(F.tramos).filter(([pid]) => I.prod.has(pid)).map(([pid, tr]) => {
    const p = I.prod.get(pid);
    return { pid, p, max: orden?.get(pid) || 0, nombre: `${p.nombre}${p.detalle ? ' · ' + p.detalle.split(/[,(;]/)[0].trim() : ''}`, href: `producto.html?p=${encodeURIComponent(pid)}`, tramos: tr };
  }).sort((a, b) => b.max - a.max || a.nombre.localeCompare(b.nombre, 'es'));
  const { porM, porF, total, a0, a1 } = resumenTramos(F, I);
  const fuentesOrd = [...porF.entries()].sort((a, b) => b[1].n - a[1].n);
  const N = t.nombre;
  d.innerHTML = `<p class="w-aviso proto"><b>Prototipo hecho por el visor</b> con la procedencia por celda de la base de minerales (v2.3.0): cada serie de producción partida en tramos de años con la misma fuente y el mismo método, tal como los da la base. La ficha oficial la prepara la propia base y sustituirá a esta.</p>
    <div class="w-min-res">
      <div class="kpi"><div class="k-t">Series de producción</div><div class="k-n">${filas.length}</div><div class="k-u">${a0}–${a1}</div></div>
      <div class="kpi"><div class="k-t">Años-serie observados</div><div class="k-n">${pct((porM.observed || 0) / total, 0)}</div><div class="k-u">de ${num(total)} años-serie</div></div>
      <div class="kpi"><div class="k-t">Estimados por la base</div><div class="k-n">${pct(((porM.linear_interpolation || 0) + (porM.growth_proxy || 0)) / total, 0)}</div><div class="k-u">${pct((porM.linear_interpolation || 0) / total, 0)} interpolación · ${pct((porM.growth_proxy || 0) / total, 0)} indicador</div></div>
      <div class="kpi"><div class="k-t">Fuentes</div><div class="k-n">${porF.size}</div><div class="k-u">la que más años da: ${esc(fuenteCorta(fuentesOrd[0]?.[0]))}</div></div>
    </div>
    <p class="w-leer">Los minerales de ${esc(N)} salen sobre todo de ${lista(fuentesOrd.slice(0, 3).map(([f, u]) => `${esc(fuenteLarga(f))} (${num(u.n)} años-serie, ${u.d}-${u.h})`))}.${porM.derived ? ` ${num(porM.derived)} años-serie son derivados de otras cifras de la base (por ejemplo, contenido metálico a partir de mena y ley).` : ''}</p>
    <div class="w-min-ctl"><div class="leyenda">${Object.entries(METODO).filter(([k]) => porM[k]).map(([k, m]) => `<span><i class="${m.trama ? 'trama' : ''}" style="--c:${m.c}"></i>${m.t}</span>`).join('')}</div>
      <input type="search" class="w-filtro" placeholder="filtrar mineral…" aria-label="Filtrar mineral"></div>
    <div class="grafica w-tramos"><p class="g-sub">Una fila por serie (la de producción en su base física); cada tramo lleva el nombre corto de su fuente. Pasa el ratón para ver la fuente completa y el método; pulsa el nombre para abrir el estudio del producto.</p>
      <div class="w-eje"></div><div class="w-cuerpo"></div></div>`;
  const ejeEl = d.querySelector('.w-eje'), cuerpoEl = d.querySelector('.w-cuerpo');
  let q = '';
  const dib = () => {
    if (!cuerpoEl.isConnected || !cuerpoEl.clientWidth) return;   // pestaña oculta: se dibuja al volver
    const fs = filas.filter((f) => !q || sinT(f.nombre).includes(q));
    cuerpoEl.style.maxHeight = `${Math.max(260, innerHeight - altoCab() - 150)}px`;
    if (!fs.length) { cuerpoEl.innerHTML = '<p class="vacio">Ningún mineral con ese nombre.</p>'; return; }
    dibujarTramos(ejeEl, cuerpoEl, fs, { a0: Math.max(1850, a0 - 1), a1: Math.min(2025, a1 + 1) });
  };
  d.querySelector('.w-filtro').addEventListener('input', (ev) => { q = sinT(ev.target.value.trim()); dib(); });
  dib();
  return dib;
}

const leerTexto = (ruta) => fetch(ruta).then((r) => (r.ok ? r.text() : '')).catch(() => '');

// ═══════════════════════════════════ la wiki de un territorio ═══════════════════════════════════
// Pinta en `caja` la wiki del territorio `tid`: una pestaña por base en que tiene series (biomasa agraria, combustibles
// fósiles, minerales), con la ficha escrita de esa base o, si no existe todavía, qué está pendiente y quién la prepara.
// opciones:
//   lede        false para no poner el párrafo de entrada
//   enlaceTerr  (id) => dirección de la wiki de otro territorio (por defecto, su ficha de país); el enlace lleva
//               data-wiki-terr para que la página pueda cambiar de territorio sin recargar
//   mientras    {fos, min}: (t) => html que se añade a una pestaña pendiente si el territorio tiene esa base
//   orden       Map pid → peso (o función que la devuelve, también como promesa), para ordenar las series del prototipo
//               de minerales
//   claves      {agr, fos, min}: texto corto bajo el nombre de cada pestaña (por ejemplo, «5 fuentes · 1850-2023»)
//   resumen     async (k, div, t) => redibujar|undefined: contenido propio de la página al principio de cada pestaña
//   inicial     pestaña de partida ('agr', 'fos' o 'min'); por defecto, la primera con ficha
//   alAbrir     (k) => void, al cambiar de pestaña
//   abiertas    secciones abiertas de partida en las fichas escritas: {agr: 1, fos: 2}
// Devuelve {redibujar, abrir, listo}: redibujar al cambiar el tamaño; listo, promesa de la primera pestaña pintada.
export async function pintarWiki(caja, tid, op = {}) {
  const I = await idx();
  const t = I.terr.get(tid);
  const raiz = document.createElement('div');
  raiz.className = 'w-raiz';
  caja.append(raiz);
  if (!t) { raiz.innerHTML = '<div class="w-pend">Territorio desconocido.</div>'; return { redibujar() {}, abrir() {}, listo: Promise.resolve() }; }
  const enl = op.enlaceTerr || ((id) => `pais.html?id=${encodeURIComponent(id)}#f-wiki`);
  const proto = (k) => I.territorios.filter((x) => x[k]);
  const nombres = (k) => lista(proto(k).slice(0, 5).map((x) => `<a href="${enl(x.id)}" data-wiki-terr="${esc(x.id)}">${esc(x.nombre.replace(/ \(.*\)$/, ''))}</a>`));
  const mientras = (k) => (t.bases.includes(k === 'fos' ? 'fosiles' : 'minerales') && op.mientras?.[k] ? ` ${op.mientras[k](t)}` : '');
  const claves = op.claves || {};
  const abiertas = { agr: 1, fos: 2, ...(op.abiertas || {}) };
  const tabs = [];
  if (t.bases.includes('agricultura') || t.ficha_agr) tabs.push({ k: 'agr', n: 'Biomasa agraria', est: t.ficha_agr ? 'ficha de la base' : 'pendiente', ok: !!t.ficha_agr });
  if (t.bases.includes('fosiles') || t.ficha_fos) tabs.push({ k: 'fos', n: 'Combustibles fósiles', est: t.ficha_fos ? 'prototipo de la unidad' : 'pendiente', ok: !!t.ficha_fos });
  if (t.bases.includes('minerales') || t.ficha_min) tabs.push({ k: 'min', n: 'Minerales', est: t.ficha_min ? 'prototipo del visor' : 'pendiente', ok: !!t.ficha_min });
  const hechas = tabs.filter((x) => x.ok).length;
  raiz.innerHTML = `${op.lede === false ? '' : `<p class="lede">Las fichas escritas que acompañan a ${esc(t.nombre)} en cada base: cómo se hizo cada serie, de qué fuentes sale cada tramo de años, qué se rellenó y qué falta. ${hechas === tabs.length ? 'Esta es una de las fichas de prueba: tiene las de todas sus bases.' : hechas ? `Tiene ${hechas} de ${tabs.length}; las demás están pendientes y se dice abajo.` : 'Todavía no tiene ninguna: se dice abajo cuáles están en preparación.'}</p>`}
    <div class="w-tabs" role="tablist">${tabs.map((x, i) => `<button type="button" role="tab" data-k="${x.k}" aria-selected="${i === 0}" class="${x.ok ? '' : 'pend'}"><b>${x.n}</b><span>${x.est}</span>${claves[x.k] ? `<small>${esc(claves[x.k])}</small>` : ''}</button>`).join('')}</div>
    <div class="w-panel"></div>`;
  const panel = raiz.querySelector('.w-panel');
  const hecho = {};
  const ficha = async (k, d) => {
    if (k === 'agr') {
      if (!t.ficha_agr) { d.innerHTML = `<div class="w-pend"><b>Ficha de la base agraria: pendiente.</b> La base agraria genera una ficha por país de hoy; ${esc(t.nombre)} no la tiene porque ${t.tipo === 'pais' ? 'no está entre los países de su documento metodológico' : 'es una entidad histórica y la base agraria trabaja en las fronteras de hoy'}.</div>`; return null; }
      // copia pública (build/preparar_publicacion.py): las fichas agrarias no van hasta que lo decida la base agraria
      if (I.agr_sin_publicar) { d.innerHTML = `<div class="w-pend"><b>Ficha de la base agraria: todavía no en internet.</b> Esta versión de prueba no la lleva: publicar las fichas escritas lo decide la base agraria. Las series agrarias de ${esc(t.nombre)} sí están en el visor.</div>`; return null; }
      d.innerHTML = '<p class="nota">Cargando…</p>';
      const txt = await leerTexto(`data/fichas/agricultura/${tid}.es.md`);
      if (!txt) { d.innerHTML = '<div class="w-pend">No se pudo leer la ficha.</div>'; return null; }
      // la marca de borrador de la ficha (cabecera que el lector de fichas no enseña) va arriba, tal cual: tiene que verse
      // (firma de Juan VETA-FICHAS-PAIS-0612 B; aviso de la base agraria, 6-dic-2026: «esa marca tiene que verse en la beta»)
      const marca = (txt.match(/^>\s*(\*\*Borrador sin revisar por el autor\.\*\*[^\n]*)$/m) || [])[1];
      const avisoMarca = marca ? `<p class="w-aviso borrador">${esc(marca).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</p>` : '';
      montarFicha(d, txt, { limpiar: true, abiertas: abiertas.agr, aviso: `${avisoMarca}<p class="w-aviso"><b>Ficha de la base agraria</b>, material suplementario de su documento metodológico, tal como la genera su programa (sin rutas de archivo ni códigos internos de tarea). Las clases T1-T6 van de lo impreso (T1) a lo estimado sin ancla (T6).</p>` });
      return null;
    }
    if (k === 'fos') {
      if (!t.ficha_fos) {
        d.innerHTML = `<div class="w-pend"><b>Ficha de fósiles: pendiente.</b> La unidad de combustibles fósiles prepara una ficha escrita por país con fuentes por tramo, fronteras, empalmes y relleno de huecos. Hoy hay prototipos de ${proto('ficha_fos').length} países, entre ellos ${nombres('ficha_fos')}.${mientras('fos')}</div>`;
        return null;
      }
      d.innerHTML = '<p class="nota">Cargando…</p>';
      const txt = await leerTexto(`data/fichas/fosiles/${tid}.es.md`);
      if (!txt) { d.innerHTML = '<div class="w-pend">No se pudo leer la ficha.</div>'; return null; }
      montarFicha(d, txt, { abiertas: abiertas.fos, aviso: `<p class="w-aviso proto"><b>Ficha de energía fósil</b> · ${esc(I.entradas.fos_wiki_contrato.version)}. Cifras de energía verificadas contra el contrato de la base. La reconstrucción de emisiones, cuando se menciona, tiene una versión independiente.</p>` });
      return null;
    }
    if (!t.ficha_min) {
      d.innerHTML = `<div class="w-pend"><b>Ficha de minerales: pendiente.</b> La ficha oficial por territorio la prepara la base de minerales. Hoy el visor tiene un prototipo, hecho con la procedencia por celda de la base, para ${proto('ficha_min').length} territorios, entre ellos ${nombres('ficha_min')}.${mientras('min')}</div>`;
      return null;
    }
    d.innerHTML = '<p class="nota">Cargando…</p>';
    const [F, orden] = await Promise.all([cargar(`data/fichas/minerales/${tid}.json`).catch(() => null),
      typeof op.orden === 'function' ? Promise.resolve(op.orden()).catch(() => null) : op.orden]);
    if (!F) { d.innerHTML = '<div class="w-pend">No se pudo leer la ficha.</div>'; return null; }
    return fichaMinerales(d, F, t, I, orden);
  };
  const abrir = async (k) => {
    raiz.querySelectorAll('.w-tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.k === k));
    panel.querySelectorAll(':scope > div').forEach((d) => { d.hidden = d.dataset.k !== k; });
    op.alAbrir?.(k);
    if (hecho[k]) { await hecho[k].listo; hecho[k].redibujar(); return; }
    const d = document.createElement('div'); d.dataset.k = k; panel.append(d);
    let rRes = null, rFicha = null, dF = d;
    hecho[k] = { redibujar: () => { rRes?.(); rFicha?.(); } };
    let pRes = null;
    if (op.resumen) {
      const dR = document.createElement('div'); dR.className = 'w-resumen'; d.append(dR);
      dF = document.createElement('div'); dF.className = 'w-ficha'; d.append(dF);
      pRes = Promise.resolve(op.resumen(k, dR, t)).then((f) => { rRes = typeof f === 'function' ? f : null; }).catch((e) => { console.error(e); dR.innerHTML = '<p class="nota">No se pudo preparar el resumen.</p>'; });
    }
    hecho[k].listo = Promise.all([pRes, ficha(k, dF).then((f) => { rFicha = f; })]);
    await hecho[k].listo;
  };
  raiz.querySelector('.w-tabs').addEventListener('click', (ev) => { const b = ev.target.closest('button[data-k]'); if (b) abrir(b.dataset.k); });
  const sel = () => raiz.querySelector('.w-tabs button[aria-selected="true"]')?.dataset.k;
  let listo = Promise.resolve();
  if (tabs.length) {
    const primero = tabs.find((x) => x.k === op.inicial) || tabs.find((x) => x.ok) || tabs[0];
    listo = abrir(primero.k);
  } else raiz.querySelector('.w-panel').innerHTML = '<div class="w-pend">Este territorio no tiene series en ninguna de las tres bases.</div>';
  return { redibujar: () => hecho[sel()]?.redibujar?.(), abrir, listo };
}

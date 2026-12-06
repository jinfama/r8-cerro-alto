// «Acerca de» de VETA: qué es, cómo está hecho, equipo, publicaciones y estado de los datos.
// Juan, 6-dic-2026: «en método que salgan los países no meter ese rollo de que es veta.... lo de veta meterlo mejor como
// un about.... y ahí saldrán equipo, papers, etc. puedes meter los de open veins, spain's transition to industrial
// metabolism, etc.». El texto fijo está en acerca.html (las publicaciones, copiadas de la biblioteca de investigación);
// aquí se leen de data/indice.json las cuentas y las versiones, para que cambien solas al rehacer los datos, y se dibuja
// la veta decorativa de la cabecera (no representa ninguna cifra).
import { cabecera, pie, idx, num, esc } from './comun.js';

cabecera('acerca.html');
const $ = (id) => document.getElementById(id);
const contar = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});

// ───────── la veta de la cabecera: solo decoración ─────────
// Una grieta que sube de abajo a la derecha con ramales, dibujada con un generador fijo (siempre la misma).
function veta() {
  const svg = $('ah-veta');
  if (!svg) return;
  const W = 1600, H = 440;
  let s = 20261206;
  const azar = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const trazo = (x, y, ang, paso, n, giro) => {
    const p = [[x, y]];
    for (let i = 0; i < n; i++) {
      ang += (azar() - 0.5) * giro;
      x += Math.cos(ang) * paso; y += Math.sin(ang) * paso;
      p.push([x, y]);
    }
    return p;
  };
  const d = (p) => `M${p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')}`;
  const principal = trazo(W * 0.5, H + 20, -0.6, 21, 62, 0.55);
  const ramas = [];
  principal.forEach(([x, y], i) => {
    if (i > 3 && i < principal.length - 4 && azar() < 0.2) {
      const lado = azar() < 0.5 ? -1 : 1;
      const r = trazo(x, y, -0.62 + lado * (0.6 + azar() * 0.7), 13, 5 + Math.floor(azar() * 12), 0.8);
      ramas.push(r);
      if (azar() < 0.35) ramas.push(trazo(...r[Math.floor(r.length / 2)], -0.62 + lado * 1.4, 9, 4 + Math.floor(azar() * 5), 1));
    }
  });
  // motas de mineral a lo largo de la veta
  const motas = [];
  principal.forEach(([x, y]) => { if (azar() < 0.55) motas.push([x + (azar() - 0.5) * 70, y + (azar() - 0.5) * 70, 0.8 + azar() * 2.2]); });
  // estratos: líneas onduladas muy tenues
  const estratos = d3range(9).map((k) => {
    const y0 = 40 + k * 48;
    return `M-10,${y0}` + d3range(17).map((j) => { const x = j * 100; return ` Q${x + 50},${y0 + (azar() - 0.5) * 18} ${x + 100},${y0 + (azar() - 0.5) * 10}`; }).join('');
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.innerHTML = `<defs><filter id="ah-brillo" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter></defs>
    <g class="ah-estratos">${estratos.map((e) => `<path d="${e}"/>`).join('')}</g>
    <g class="ah-halo" filter="url(#ah-brillo)"><path d="${d(principal)}"/></g>
    <g class="ah-ramas">${ramas.map((r) => `<path d="${d(r)}"/>`).join('')}</g>
    <g class="ah-vena"><path d="${d(principal)}"/></g>
    <g class="ah-motas">${motas.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`).join('')}</g>`;
}
function d3range(n) { return Array.from({ length: n }, (_, i) => i); }

// Estado de cada entrada en palabras (los mismos códigos que js/metodo.js) y notas de versión, que solo se enseñan si
// la versión leída es esa (al cambiar de versión, se callan).
const ESTADO_ENTRADA = {
  sellada_local: ['sellada', 'sellada en local'],
  sellada_interna: ['sellada', 'sellada en local, uso interno'],
  ratificada_v2: ['ratificada', 'ratificada, sin sello'],
  sin_sellar: ['trabajo', 'tabla de trabajo'],
};
const NOTA_VERSION = {
  'min_long@v2.3.0': 'Aceptada por Juan y sellada en local el 9 de noviembre de 2026.',
  'fos_long@v2.1.0': 'Datos y metodología confirmados por Juan el 7 de noviembre de 2026; sellada en local el 9 de noviembre.',
  'agr_cultivos@crops 2026-11-17_d64c88dc1d10_acf8a3c2c0': 'Ratificada el 17 de noviembre de 2026.',
  'agr_comercio@trade_direct 2026-11-16_478239d8b64e': 'Ratificada el 16 de noviembre de 2026.',
};
// la versión en palabras: «v2.3.0» tal cual; las publicaciones agrarias, por su fecha («17-11-2026»)
const versionCorta = (v) => String(v || '').replace(/^(crops|trade_direct) (\d{4})-(\d{2})-(\d{2}).*$/, '$4-$3-$2');

veta();

try {
  const I = await idx();
  const terr = I.territorios;
  // productos de las bases, sin las sumas que hace el visor (familias, grupos FAOSTAT, categorías EW-MFA)
  const prod = I.productos.filter((p) => !p.agregado_visor);
  const nAgr = I.productos.length - prod.length;
  const deBase = (b) => prod.filter((p) => p.base === b);
  const terrDe = (b) => terr.filter((t) => t.bases.includes(b));
  const rango = (arr) => [Math.min(...arr.map((p) => p.a0)), Math.max(...arr.map((p) => p.a1))];
  const tipos = contar(terr, (t) => t.tipo);

  // ───────── cifras ─────────
  $('a-cifras').innerHTML = [
    [num(prod.length), 'productos', `minerales por etapa, combustibles, cultivos y productos agrarios; y ${num(nAgr)} sumas del visor`],
    [num(terr.length), 'territorios', `${num(tipos.pais || 0)} países de hoy y ${num(tipos.historica || 0)} entidades históricas`],
    [`${I.ventana[0]}–${I.ventana[1]}`, 'años', 'lo que tenga cada serie'],
    ['3', 'bases históricas', `y ${num(Object.keys(I.entradas).length)} entradas fijadas por versión y huella`],
  ].map(([v, u, t]) => `<div class="a-cifra"><b>${v}</b><span>${u}</span><i>${esc(t)}</i></div>`).join('');

  // ───────── las tres bases ─────────
  const min = deBase('minerales'), fos = deBase('fosiles'), agr = deBase('agricultura');
  const tMin = terrDe('minerales'), tFos = terrDe('fosiles'), tAgr = terrDe('agricultura');
  const tipMin = contar(tMin, (t) => t.tipo);
  const [m0, m1] = rango(min), [f0, f1] = rango(fos), [a0, a1] = rango(agr);
  const agrPrim = agr.filter((p) => p.lote === 'agricultura');
  const pill = (clave, rotulo = '') => {
    const e = I.entradas[clave];
    if (!e) return '';
    const [cls, txt] = ESTADO_ENTRADA[e.estado] || ['otra', e.estado];
    return `<li><span class="v">${rotulo ? `${esc(rotulo)} ` : ''}${esc(versionCorta(e.version))}</span><span class="estado-pill ${cls}">${esc(txt)}</span></li>`;
  };
  const tarjeta = (color, nombre, que, cifras, versiones) => `<article class="a-base" style="--c:${color}">
    <h3>${nombre}</h3><p>${que}</p>
    <dl>${cifras.map(([v, t]) => `<div><dt>${v}</dt><dd>${t}</dd></div>`).join('')}</dl>
    <ul class="a-ver">${versiones}</ul></article>`;
  $('a-bases').innerHTML = [
    tarjeta('var(--metales)', 'Minerales', 'Metálicos y no metálicos, cada uno por etapa física (mena, contenido de mina, fundición, refinado…). Conserva las entidades históricas tal como existieron.',
      [[num(new Set(min.map((p) => p.material)).size), 'materiales'], [num(min.length), 'productos (material × etapa)'], [num(tMin.length), `territorios, ${num(tipMin.historica || 0)} históricos`], [`${m0}–${m1}`, 'años']],
      pill('min_long')),
    tarjeta('var(--fosiles)', 'Combustibles fósiles', 'Carbón, petróleo y gas natural, en petajulios de poder calorífico inferior, en los países de hoy.',
      [[num(fos.length), 'combustibles'], [num(tFos.length), 'países de hoy'], [`${f0}–${f1}`, 'años']],
      pill('fos_long')),
    tarjeta('var(--biomasa)', 'Agricultura', 'Cultivos primarios y comercio agrario, en toneladas, en los países de hoy.',
      [[num(agrPrim.length), 'cultivos primarios'], [num(agr.length - agrPrim.length), 'productos solo con comercio'], [num(tAgr.length), 'territorios'], [`${a0}–${a1}`, 'años']],
      pill('agr_cultivos', 'cultivos') + pill('agr_comercio', 'comercio')),
  ].join('');

  // ───────── versiones y estado ─────────
  const fila = (clave, base, color) => {
    const e = I.entradas[clave];
    if (!e) return '';
    const [cls, txt] = ESTADO_ENTRADA[e.estado] || ['otra', e.estado];
    const nota = NOTA_VERSION[`${clave}@${e.version}`];
    return `<tr><td><span class="a-punto" style="background:${color}"></span>${esc(base)}</td><td class="mono">${/^\d/.test(versionCorta(e.version)) ? 'del ' : ''}${esc(versionCorta(e.version))}</td>
      <td><span class="estado-pill ${cls}">${esc(txt)}</span>${nota ? `<br><span class="nota">${esc(nota)}</span>` : ''}</td><td>no</td></tr>`;
  };
  $('a-versiones').innerHTML = `<h3>Versiones que lee VETA</h3>
    <div class="tabla-desliza"><table class="datos a-tabla"><thead><tr><th>Base</th><th>Versión</th><th>Estado</th><th>Publicada</th></tr></thead><tbody>
      ${fila('min_long', 'Minerales', 'var(--metales)')}${fila('fos_long', 'Combustibles fósiles', 'var(--fosiles)')}
      ${fila('agr_cultivos', 'Agricultura · cultivos', 'var(--biomasa)')}${fila('agr_comercio', 'Agricultura · comercio', 'var(--biomasa)')}</tbody></table></div>
    <p class="nota">Cada versión está fijada por su huella digital: si un fichero cambia, la construcción del visor se para en lugar de mezclar versiones. La base agraria no tiene todavía una versión sellada.</p>`;
} catch (err) {
  console.error(err);
  $('a-cifras').innerHTML = `<p class="nota">No se pudieron leer los datos del visor (${esc(err.message)}).</p>`;
}

// ───────── índice: sección activa ─────────
const enlaces = [...document.querySelectorAll('.a-indice a')];
const secciones = enlaces.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
let pendiente = false;
const marcar = () => {
  pendiente = false;
  const linea = Math.min(innerHeight * 0.35, 280);
  let activo = null;
  for (const s of secciones) if (s.getBoundingClientRect().top <= linea) activo = s.id;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) activo = secciones.at(-1)?.id;
  enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === `#${activo}`));
};
addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); } }, { passive: true });
addEventListener('resize', marcar);
// con #ancla en la dirección: se vuelve a saltar con la página ya escrita
if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: 'start' });
marcar();

pie();
window.__veta.listo = true;

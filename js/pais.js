// Países de VETA (versión 3). Sin ?id=: selector como el de CHE (globo ortográfico de d3 que se gira y vuela al país buscado,
// buscador y lista ordenable, barra de regiones, entidades históricas aparte). Con ?id=: la ficha del país o de la entidad histórica: el país frente al mundo y su región, perfil
// extractivo, peso en el mundo, minerales, comercio y consumo aparente, cuentas MFA del IRP, wiki de prueba, calidad del
// dato, fuentes y fronteras.
// El visor no estima nada. Lo que calcula aquí, y lo dice en cada bloque: sumas de la región (territorios de la región con
// cifra), cuotas sobre el total mundial o regional, puestos, cifras por habitante (con la población de la base de
// población), saldos y cocientes. Nunca suma productos de unidad o base física distinta.
// Escala (Juan, 6-dic-2026: «pon log siempre»): las gráficas de evolución de magnitudes empiezan en escala logarítmica,
// con el conmutador «log | lineal» de la barra de secciones (?esc=lin); los ceros y negativos quedan en blanco y la
// gráfica lo dice. Cuotas, puestos, saldos y cocientes van siempre en lineal.
import {
  cabecera, pie, idx, cargar, producto, resumenPais, lotePais, valor, estado, ultimoAnio, ultimoBueno, cantidad, num, pct,
  escalaUnidad, tip, esc, param, ponerParam, geoMundo, centroidePrincipal, PUNTOS_EXTRA, HEX, ESTADO, FLUJO_NOMBRE, etiquetaBase, REGION_ES,
  estadoYAviso,
} from './comun.js';
// la wiki (fichas escritas de cada base) es un componente compartido con la metodología
import { pintarWiki, fuenteLarga, resumenTramos, fuenteHTML, listaFuentesHTML } from './wiki.js';

cabecera('pais.html');
const app = document.getElementById('app');
const I = await idx();
const C = HEX.claro;
const idPedido = param('id');

const sinT = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const regionDe = (t) => REGION_ES[t?.region_m] || t?.region_m || '';
const T_OK = (tid) => { const t = I.terr.get(tid); return !!t && t.tipo !== 'agregado'; };
const conWiki = (t) => !!(t.ficha_fos || t.ficha_min);
const enlP = (pid, txt) => `<a class="enl-p" href="producto.html?p=${encodeURIComponent(pid)}">${esc(txt ?? I.prod.get(pid)?.nombre ?? pid)}</a>`;
const urlS = (pid, flujo, tid) => `series.html?p=${encodeURIComponent(pid)}&f=${flujo}&t=${encodeURIComponent(tid)}`;
const pq = (x) => (x == null ? '—' : x > 0 && x < 0.0001 ? '<0,01 %' : pct(x, x < 0.001 ? 3 : x < 0.01 ? 2 : 1));
const lista = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}`);
const mayus = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

const ESTIMADO = (e) => e === 'e' || e === 'z';

// tintas: el país en tinta, su región en naranja, el mundo en gris (validadas con el validador de la skill dataviz)
const COL = { pais: '#14181d', region: '#d9622b', mundo: '#8a8f98' };
const COMB = [['fos:coal', 'Carbón', '#5b4a8a'], ['fos:oil', 'Petróleo', '#ee5a24'], ['fos:gas', 'Gas natural', '#4b92dc']];
const CAT = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#6a4ce2'];

// ═══════════════════════════════════ selector ═══════════════════════════════════
// Juan, 6-dic-2026: «lo de mapa de países a elegir un globo más chulo». Globo ortográfico de d3 en un lienzo, como el elector
// de países de CHE: se arrastra para girarlo, gira despacio hasta que alguien lo toca, se acerca con la rueda, resalta y explica
// el país bajo el puntero, abre su ficha al pulsarlo y vuela al país que se escribe en el buscador. Solo d3 en 2D: cada país se
// dibuja con su longitud y latitud de Natural Earth 1:110 m (comun.js > geoMundo), sin texturas ni 3D, así que no puede caer
// fuera de su sitio. Las islas y los países pequeños sin polígono a esa escala van como un punto en sus coordenadas.
const PUNTOS_MAS = { CXR: [105.69, -10.45], MNP: [145.75, 15.19], BLM: [-62.83, 17.9], MAF: [-63.06, 18.07], SJM: [15.6, 78.2], TKL: [-171.85, -9.2] };
// lo que el mapa dibuja sin territorio en las bases, en español
const GEO_ES = { Antarctica: 'Antártida', 'Fr. S. Antarctic Lands': 'Tierras Australes y Antárticas Francesas', 'N. Cyprus': 'Norte de Chipre', Somaliland: 'Somalilandia' };
const ACENTO = '#e8590c'; // naranja del sistema común (css/veta.css --naranja)
const conAlfa = (hex, a) => { const c = d3.color(hex); c.opacity = a; return `${c}`; };

// Globo del selector. o: {puntos:[{iso, ll}], color(iso)→css|null, tinta()→css, estimado(iso), apagado(iso), rotulos()→[{iso,n,txt}],
//   nombre(iso), abre(iso), alPasar({iso,nombre}|null, ev, tacto), alPulsar(iso), alParar()}
function globoSel(canvas, geo, o) {
  const caja = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const proj = d3.geoOrthographic().clipAngle(90).precision(0.3);
  const path = d3.geoPath(proj, ctx);
  const gratic = d3.geoGraticule10();
  const feats = geo.fc.features;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = matchMedia('(pointer: coarse)').matches;
  const puntos = o.puntos || [];
  const porPunto = new Map(puntos.map((p) => [p.iso, p]));
  let W = 0, H = 0, R = 0, zoom = 1, rot = [-10, -22, 0];
  let girando = !quieto, pausa = false, encima = null, marcado = null, grupo = null, vuelo = null, tocado = null, pedido = 0;
  // repintar: un cuadro solo cuando algo cambia (el globo quieto no gasta nada)
  function pedir() { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; if (W) pintar(); }); }
  const centros = new Map();
  const centroDe = (iso) => {
    if (!centros.has(iso)) { const f = geo.porIso.get(iso); centros.set(iso, f ? centroidePrincipal(f) : (porPunto.get(iso)?.ll || null)); }
    return centros.get(iso);
  };
  const vista = () => [-rot[0], -rot[1]];
  const visible = (ll, margen = 0.02) => (ll && d3.geoDistance(ll, vista()) < Math.PI / 2 - margen ? proj(ll) : null);
  // tramas: «sin cifra» (rayado tenue) y «estimado por la base» (rayado oscuro y claro, se ve sobre tonos claros y oscuros)
  const trama = (rayas) => {
    const c = document.createElement('canvas'); c.width = c.height = 7;
    const x = c.getContext('2d');
    for (const [col, an, d] of rayas) { x.strokeStyle = col; x.lineWidth = an; x.beginPath(); for (let k = -7; k <= 14; k += 7) { x.moveTo(k + d, 7); x.lineTo(k + d + 7, 0); } x.stroke(); }
    return ctx.createPattern(c, 'repeat');
  };
  const T_SIN = trama([['rgba(255,255,255,.11)', 1, 0]]);
  const T_EST = trama([['rgba(6,9,12,.7)', 1.7, 0], ['rgba(255,255,255,.45)', 0.8, 3]]);
  const fuentes = () => {
    const g = W > 1000 ? 13 : W > 600 ? 12 : 11;
    return { rot: `600 ${g}px "IBM Plex Sans", "Segoe UI", system-ui, sans-serif`, num: `600 ${g - 1.5}px "IBM Plex Mono", Consolas, monospace`, alto: g + 5 };
  };

  function medir() {
    const r = caja.getBoundingClientRect();
    W = Math.max(60, Math.round(r.width)); H = Math.max(60, Math.round(r.height));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    R = Math.max(24, Math.min(W, H) / 2 - Math.max(8, Math.min(W, H) * 0.04));
    proj.translate([W / 2, H / 2]);
    pedir();
  }
  function contorno(iso, color, ancho, relleno) {
    if (!iso) return;
    const f = geo.porIso.get(iso);
    if (f) {
      ctx.beginPath(); path(f);
      if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
      ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.stroke();
    } else {
      const xy = visible(centroDe(iso));
      if (xy) { ctx.beginPath(); ctx.arc(xy[0], xy[1], 6.5, 0, 2 * Math.PI); ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.stroke(); }
    }
  }
  // capas que no cambian al girar (halo, mar y volumen): se dibujan una vez por tamaño, acercamiento y medida
  let capas = null;
  function capasFijas(r, cx, cy) {
    const clave = `${canvas.width}x${canvas.height}·${r.toFixed(2)}·${o.tinta()}`;
    if (capas?.clave === clave) return capas;
    const hacer = (f) => {
      const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
      const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); f(x); return c;
    };
    const lx = cx - r * 0.38, ly = cy - r * 0.42, tinta = o.tinta();
    const fondo = hacer((x) => {
      // halo de atmósfera, del color de la medida
      let g = x.createRadialGradient(cx, cy, r * 0.97, cx, cy, r * 1.13);
      g.addColorStop(0, conAlfa(tinta, 0.34)); g.addColorStop(0.35, conAlfa(tinta, 0.1)); g.addColorStop(1, conAlfa(tinta, 0));
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 1.13, 0, 2 * Math.PI); x.fill();
      // mar, con la luz arriba a la izquierda
      g = x.createRadialGradient(lx, ly, 0, cx, cy, r);
      g.addColorStop(0, '#16222d'); g.addColorStop(0.62, '#0b1117'); g.addColorStop(1, '#06090c');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.fill();
    });
    const luz = hacer((x) => {
      // volumen: brillo suave donde da la luz y el borde del globo más oscuro
      const g = x.createRadialGradient(lx, ly, r * 0.05, cx, cy, r * 1.01);
      g.addColorStop(0, 'rgba(255,255,255,.075)'); g.addColorStop(0.42, 'rgba(255,255,255,0)'); g.addColorStop(0.8, 'rgba(0,0,0,.08)'); g.addColorStop(1, 'rgba(0,0,0,.32)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.fill();
    });
    capas = { clave, fondo, luz };
    return capas;
  }
  const ponerCapa = (c) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(c, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  function pintar() {
    const r = R * zoom;
    proj.scale(r).rotate(rot);
    const [cx, cy] = proj.translate();
    const CF = capasFijas(r, cx, cy);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ponerCapa(CF.fondo);
    ctx.beginPath(); path(gratic); ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 0.6; ctx.stroke();
    // países: color de la medida; sin cifra, gris rayado; «señalar lo estimado», rayado encima
    for (const f of feats) {
      const iso = f.iso3, c = iso ? o.color(iso) : null;
      ctx.globalAlpha = iso && (o.apagado(iso) || (grupo && !grupo.has(iso))) ? 0.22 : 1;
      ctx.beginPath(); path(f);
      ctx.fillStyle = c || '#1f262d'; ctx.fill();
      if (!c) { ctx.fillStyle = T_SIN; ctx.fill(); } else if (o.estimado(iso)) { ctx.fillStyle = T_EST; ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    ctx.beginPath(); path(geo.borde); ctx.strokeStyle = 'rgba(5,8,11,.8)'; ctx.lineWidth = 0.6; ctx.stroke();
    ponerCapa(CF.luz);
    // islas y países pequeños sin polígono: un punto en su sitio
    const rp = Math.min(4.2, 2.4 * Math.sqrt(zoom));
    for (const p of puntos) {
      const xy = visible(p.ll); if (!xy) continue;
      ctx.globalAlpha = o.apagado(p.iso) || (grupo && !grupo.has(p.iso)) ? 0.25 : 1;
      ctx.beginPath(); ctx.arc(xy[0], xy[1], rp, 0, 2 * Math.PI);
      ctx.fillStyle = o.color(p.iso) || '#3a444e'; ctx.fill();
      ctx.strokeStyle = 'rgba(5,8,11,.9)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // grupo: los países de hoy de una entidad histórica (solo para situarla), a trazos
    if (grupo) {
      ctx.setLineDash([4, 3]);
      for (const iso of grupo) contorno(iso, 'rgba(244,241,234,.95)', 1.3, 'rgba(244,241,234,.12)');
      ctx.setLineDash([]);
    }
    if (encima && encima !== marcado) contorno(encima, '#ffffff', 1.8, 'rgba(255,255,255,.16)');
    if (marcado) contorno(marcado, ACENTO, 2.4);
    rotular();
    ctx.beginPath(); path({ type: 'Sphere' }); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // rótulos: los primeros de la medida que se ven de frente (se apagan hacia el borde y no se pisan) y el país buscado
  function rotular() {
    const F = fuentes(), cajas = [];
    const lista = o.rotulos().filter((x) => x.iso !== marcado);
    if (marcado) lista.unshift({ iso: marcado, txt: o.nombre(marcado), n: null, fuerte: true });
    ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    for (const x of lista) {
      const ll = centroDe(x.iso);
      if (!ll) continue;
      const d = d3.geoDistance(ll, vista());
      if (d > (x.fuerte ? Math.PI / 2 - 0.04 : 1.38)) continue;
      const [px, py] = proj(ll);
      ctx.font = F.num; const wN = x.n ? ctx.measureText(String(x.n)).width + 5 : 0;
      ctx.font = F.rot; const wT = ctx.measureText(x.txt).width;
      const ancho = wN + wT;
      // a la derecha del punto, salvo que se salga del globo o del lienzo: entonces a la izquierda
      const [cx, cy] = proj.translate(), r = proj.scale();
      const borde = cx + Math.sqrt(Math.max(0, r * r - (py - cy) ** 2));
      let bx = px + 7;
      if (bx + ancho > Math.min(W - 4, borde - 2)) bx = px - 7 - ancho;
      const caja1 = [bx - 2, py - F.alto / 2, ancho + 4, F.alto];
      if (!x.fuerte && cajas.some((c) => caja1[0] < c[0] + c[2] && caja1[0] + caja1[2] > c[0] && caja1[1] < c[1] + c[3] && caja1[1] + caja1[3] > c[1])) continue;
      cajas.push(caja1);
      ctx.globalAlpha = (x.fuerte ? 1 : Math.max(0, Math.min(1, (1.38 - d) / 0.26))) * (grupo && !grupo.has(x.iso) ? 0.35 : 1);
      ctx.beginPath(); ctx.arc(px, py, x.fuerte ? 3.4 : 2.4, 0, 2 * Math.PI);
      ctx.fillStyle = x.fuerte ? ACENTO : '#fff'; ctx.fill(); ctx.strokeStyle = 'rgba(5,8,11,.9)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.lineWidth = 3.2; ctx.strokeStyle = 'rgba(6,9,12,.88)';
      if (x.n) { ctx.font = F.num; ctx.strokeText(String(x.n), bx, py); ctx.fillStyle = ACENTO; ctx.fillText(String(x.n), bx, py); }
      ctx.font = F.rot; ctx.strokeText(x.txt, bx + wN, py); ctx.fillStyle = x.fuerte ? '#ffd9c2' : '#fff'; ctx.fillText(x.txt, bx + wN, py);
    }
    ctx.globalAlpha = 1;
  }
  // qué hay bajo el puntero: primero los puntos, luego el polígono que contiene el punto de la esfera
  function enXY(x, y) {
    let mejor = null, dm = 8;
    for (const p of puntos) {
      const xy = visible(p.ll); if (!xy) continue;
      const d = Math.hypot(xy[0] - x, xy[1] - y);
      if (d < dm) { dm = d; mejor = p.iso; }
    }
    if (mejor) return { iso: mejor };
    const ll = proj.invert([x, y]);
    if (!ll || !Number.isFinite(ll[0]) || !Number.isFinite(ll[1]) || d3.geoDistance(ll, vista()) > Math.PI / 2) return null;
    const f = feats.find((q) => d3.geoContains(q, ll));
    return f ? { iso: f.iso3 || null, nombre: f.properties?.name || '' } : null;
  }
  const enPunto = (ev) => { const b = canvas.getBoundingClientRect(); return enXY(ev.clientX - b.left, ev.clientY - b.top); };
  function parar() {
    if (!girando) return;
    girando = false;
    o.alParar?.();
  }
  function volar(isos, ms) {
    const lista = (Array.isArray(isos) ? isos : [isos]).filter(Boolean);
    const cs = lista.map(centroDe).filter(Boolean);
    if (!cs.length) return;
    const ll = cs.length === 1 ? cs[0] : d3.geoCentroid({ type: 'MultiPoint', coordinates: cs });
    vuelo?.stop();
    parar();
    const ini = rot.slice();
    const lam = -ll[0], fi = -Math.max(-55, Math.min(55, ll[1]));
    const fin = [ini[0] + ((((lam - ini[0]) % 360) + 540) % 360) - 180, fi, 0];
    const it = d3.interpolate(ini, fin);
    const dur = ms ?? 450 + 650 * (d3.geoDistance(ll, vista()) / Math.PI);
    if (quieto) { rot = fin; pedir(); return; }
    vuelo = d3.timer((el) => {
      const k = Math.min(1, el / dur);
      rot = it(d3.easeCubicInOut(k)).slice();
      pedir();
      if (k >= 1) { vuelo.stop(); vuelo = null; }
    });
  }

  medir();
  new ResizeObserver(() => medir()).observe(caja);
  let t0 = performance.now();
  // giro automático, unas 30 veces por segundo (basta para verlo suave); no corre con la pestaña oculta
  setInterval(() => {
    const ahora = performance.now(), dt = Math.min(100, ahora - t0); t0 = ahora;
    if (girando && !pausa && !vuelo && !document.hidden) { rot[0] = (rot[0] + dt * 0.0042) % 360; pedir(); }
  }, 33);
  if (document.fonts?.ready) document.fonts.ready.then(pedir);

  // arrastre con ratón; en pantallas táctiles d3.drag no recibe los toques (bloquearía el desplazamiento de la página):
  // arrastrar en horizontal gira el globo y en vertical se desplaza la página (touch-action: pan-y), como en CHE
  d3.select(canvas).call(d3.drag()
    .filter((ev) => (tactil ? ev.type === 'mousedown' : !ev.ctrlKey) && !ev.button)
    .on('start', () => { vuelo?.stop(); vuelo = null; parar(); tip(null); canvas.classList.add('arrastra'); })
    .on('drag', (ev) => {
      const k = 180 / Math.PI / proj.scale();
      rot = [rot[0] + ev.dx * k, Math.max(-80, Math.min(80, rot[1] - ev.dy * k)), 0];
      pedir();
    })
    .on('end', () => canvas.classList.remove('arrastra')));
  if (tactil) {
    canvas.style.touchAction = 'pan-y';
    let p0 = null;
    canvas.addEventListener('pointerdown', (ev) => { if (ev.pointerType !== 'mouse') { p0 = { x: ev.clientX, r: rot[0] }; vuelo?.stop(); vuelo = null; parar(); } });
    canvas.addEventListener('pointermove', (ev) => {
      if (!p0 || ev.pointerType === 'mouse') return;
      rot = [p0.r + (ev.clientX - p0.x) * (180 / Math.PI / proj.scale()), rot[1], 0];
      pedir();
    });
    const soltar = () => { p0 = null; };
    canvas.addEventListener('pointerup', soltar);
    canvas.addEventListener('pointercancel', soltar);
  }
  // rueda: acercar y alejar, solo cuando la página no se desplaza (escritorio)
  canvas.addEventListener('wheel', (ev) => {
    if (!matchMedia('(min-width: 861px)').matches) return;
    ev.preventDefault();
    zoom = Math.max(1, Math.min(6, zoom * Math.exp(-ev.deltaY * 0.0015)));
    parar(); pedir();
  }, { passive: false });
  canvas.addEventListener('pointermove', (ev) => {
    if (ev.pointerType && ev.pointerType !== 'mouse') return;
    if (ev.buttons) return;
    pausa = true;
    const h = enPunto(ev), iso = h?.iso || null;
    if (iso !== encima) { encima = iso; pedir(); }
    canvas.style.cursor = iso && o.abre(iso) ? 'pointer' : 'grab';
    o.alPasar(h, ev, false);
  });
  canvas.addEventListener('pointerleave', () => { pausa = false; encima = null; pedir(); tip(null); });
  // pulsar: abre la ficha; con el dedo, el primer toque enseña la ventana y el segundo abre
  canvas.addEventListener('click', (ev) => {
    const h = enPunto(ev);
    if (!h?.iso || !o.abre(h.iso)) return;
    if (ev.pointerType === 'touch' || ev.pointerType === 'pen') {
      if (tocado !== h.iso) { tocado = h.iso; encima = h.iso; pedir(); o.alPasar(h, ev, true); return; }
    }
    o.alPulsar(h.iso);
  });

  return {
    repintar() { pedir(); },
    marcar(iso) { marcado = iso; pedir(); },
    resaltar(iso) { encima = iso; pedir(); },
    grupo(isos) { grupo = isos?.length ? new Set(isos) : null; pedir(); },
    volarA: volar,
    lejos: (iso) => { const ll = centroDe(iso); return !ll || d3.geoDistance(ll, vista()) > 1.05; },
    girar(si) {
      girando = !!si && !quieto;
      if (si) { vuelo?.stop(); vuelo = null; zoom = 1; pedir(); }
    },
    // para las pruebas: dónde cae en la pantalla un país y qué país hay en un punto de la pantalla
    proyectar(iso) { const xy = visible(centroDe(iso)); if (!xy) return null; const b = canvas.getBoundingClientRect(); return [b.left + xy[0], b.top + xy[1]]; },
    isoEn(cx, cy) { const b = canvas.getBoundingClientRect(); return enXY(cx - b.left, cy - b.top)?.iso ?? null; },
    estado: () => ({ rot: rot.slice(), zoom, girando }),
  };
}

async function selector() {
  document.title = 'Países · VETA';
  document.body.classList.add('pag-sel');
  const wikiTs = ['ESP','CHL','GBR','IND','ZAF','BOL','USA','SUN','IND_BRITISH'].map(k => I.terr.get(k)).filter(t => t && conWiki(t));
  app.innerHTML = `<section class="sel">
    <div class="sel-cab">
      <p class="antetitulo">Ficha por país</p>
      <h1 class="sel-titulo">elige un <b>país</b></h1>
      <p class="sel-txt">Lo que cada territorio extrajo, comerció y consumió desde 1850 según las tres bases, frente al mundo y a su
        región; cada cifra dice si es observada o estimada.</p>
    </div>
    <div class="sel-globo">
      <div class="sel-ctl">
        <span class="ctl-t">Color del globo</span>
        <div class="seg pastillas" id="medida"></div>
        <div class="seg pastillas suaves" id="modo"><button type="button" data-m="anio" aria-pressed="true">último año</button><button type="button" data-m="acum" aria-pressed="false">acumulado</button></div>
      </div>
      <div class="globo-zona">
        <div class="globo-caja"><canvas id="globo" role="img" aria-label="Globo terráqueo coloreado por la medida elegida: arrástralo para girarlo y pulsa un país para abrir su ficha. La lista tiene los mismos países."></canvas></div>
        <div class="globo-ley" id="ley"></div>
        <div class="globo-ayuda"><button type="button" class="btn" id="girar" aria-pressed="true" title="El globo gira solo hasta que lo tocas; vuelve a ponerlo a girar">girar solo</button>
          <span class="ayuda-t">arrastra para girar · rueda para acercar · pulsa un país</span></div>
      </div>
      <div class="sel-reg" id="regiones" aria-label="Parte de cada región"></div>
    </div>
    <div class="sel-lado">
      <p class="sel-wiki"><span>Con ficha escrita de prueba</span> ${wikiTs.map((t) => `<a href="pais.html?id=${encodeURIComponent(t.id)}">${esc(t.nombre.replace(/ \(.*\)$/, ''))}</a>`).join(' ')}</p>
      <div class="buscador"><span class="lupa">BUSCAR</span><input id="buscar" type="search" autocomplete="off" placeholder="Chile, India, Unión Soviética…" aria-label="Buscar país o entidad histórica"></div>
      <div class="sel-orden"><span class="ctl-t">Ordenar por</span><div class="seg pastillas" id="orden"></div></div>
      <div class="sel-lista" id="lista"></div>
      <div class="sel-hist"><p class="sel-hist-t">Entidades históricas <span id="n-hist"></span> <small>sin mapa: la base de minerales no las reparte entre los países de hoy; al pasar por una, el globo marca a trazos los que abarca</small></p>
        <div class="sel-chips" id="hist"></div></div>
    </div></section>`;

  const [FB, FF, geo] = await Promise.all([producto('fam:biomasa'), producto('fam:fosiles'), geoMundo()]);
  const aB = ultimoBueno(FB, 'produccion'), aF = ultimoBueno(FF, 'produccion');
  const acum = (s, a1) => { if (!s) return null; let x = 0, n = 0; for (let a = s.a0; a <= a1; a++) { const v = valor(s, a); if (v != null) { x += v; n++; } } return n ? x : null; };
  // parte de lo acumulado que viene de años en que la base estimó la mitad o más de la suma (cociente del visor)
  const parteEst = (s, a1) => { let x = 0, xe = 0; for (let a = s.a0; a <= a1; a++) { const v = valor(s, a); if (v != null && v > 0) { x += v; if (ESTIMADO(estado(s, a))) xe += v; } } return x > 0 ? xe / x : null; };
  const paises = I.territorios.filter((t) => t.tipo === 'pais');
  const hist = I.territorios.filter((t) => t.tipo !== 'pais');
  const corto = (t) => (t ? t.nombre.replace(/ \(.*\)$/, '') : '');
  // tintas del globo: una rampa por medida, de oscuro (poco) a claro (mucho) sobre el mar oscuro; luminosidad monótona y extremo
  // bajo a más de 2:1 del mar, comprobadas con el validador de la skill dataviz (validateOrdinal, modo oscuro)
  const MED = {
    biomasa: { corto: 'biomasa extraída', orden: 'biomasa', unidad: 't', F: FB, a1: aB, de: 'Cosecha de cultivos primarios', rampa: ['#25604c', '#2bb187', '#d6f8e8'], tinta: '#2bb187' },
    fosiles: { corto: 'fósiles extraídos', orden: 'fósiles', unidad: 'PJ', F: FF, a1: aF, de: 'Extracción de carbón, petróleo y gas', rampa: ['#334a8c', '#5b86f0', '#e0e8ff'], tinta: '#5b86f0' },
    productos: { corto: 'nº de productos', orden: 'nº de productos', unidad: 'productos', de: 'Productos con serie en las bases', rampa: ['#5e4a22', '#bf962c', '#f7e9c2'], tinta: '#bf962c' },
  };
  const est = { medida: 'biomasa', modo: 'anio', orden: 'biomasa', region: null, senalar: false };
  const V = {}, E = {};   // valores y procedencia por medida y modo (último año: letra de estado de la base; acumulado: parte estimada)
  for (const k of ['biomasa', 'fosiles']) {
    const m = MED[k], fl = m.F.flujos.produccion || {};
    V[k] = { anio: new Map(), acum: new Map() }; E[k] = { anio: new Map(), acum: new Map() };
    for (const t of paises) {
      const s = fl[t.id];
      if (!s) continue;
      const v = valor(s, m.a1);
      if (v != null) { V[k].anio.set(t.id, v); E[k].anio.set(t.id, estado(s, m.a1)); }
      const w = acum(s, m.a1);
      if (w != null) { V[k].acum.set(t.id, w); E[k].acum.set(t.id, parteEst(s, m.a1)); }
    }
    m.mundo = { anio: valor(m.F.mundo?.produccion, m.a1), acum: acum(m.F.mundo?.produccion, m.a1) };
  }
  V.productos = { anio: new Map(I.territorios.map((t) => [t.id, t.n_productos || 0])) };
  V.productos.acum = V.productos.anio;
  const val = (k, tid, modo = est.modo) => V[k][modo].get(tid) ?? null;
  const fmtMed = (k, v) => (v == null ? '—' : k === 'productos' ? `${num(v)}` : cantidad(v, MED[k].unidad));
  const esEstimado = (tid, k = est.medida) => {
    if (k === 'productos') return false;
    return est.modo === 'anio' ? ESTIMADO(E[k].anio.get(tid)) : (E[k].acum.get(tid) ?? 0) >= 0.5;
  };
  const estTxt = (k, tid) => {
    if (est.modo === 'anio') {
      const e = E[k].anio.get(tid);
      if (!e || e === '.') return '';
      return ESTIMADO(e) ? 'la base estimó la mitad o más de esta suma' : 'la base estimó menos de la mitad de esta suma';
    }
    const p = E[k].acum.get(tid);
    return p == null ? '' : `${pct(p, p > 0 && p < 0.01 ? 1 : 0)} de lo acumulado, de años en que la base estimó la mitad o más`;
  };
  // entidades históricas que incluyen a cada país de hoy (base de minerales)
  const dentroDe = new Map();
  for (const h of hist) if (h.tipo === 'historica') for (const m of h.miembros || []) { if (!dentroDe.has(m)) dentroDe.set(m, []); dentroDe.get(m).push(corto(h)); }
  const rangos = {};
  const calcRangos = () => {
    for (const k of Object.keys(MED)) {
      const ord = [...V[k][est.modo].entries()].filter(([tid, v]) => v > 0 && I.terr.get(tid)?.tipo === 'pais').sort((a, b) => b[1] - a[1]);
      rangos[k] = new Map(ord.map(([tid], i) => [tid, [i + 1, ord.length]]));
    }
  };
  // escala de color: en las cantidades, logarítmica, del primer tono (lo que queda por debajo de una diezmilésima del mayor,
  // redondeado a una potencia de diez) al mayor país; en el número de productos, lineal de 0 al mayor (casi todos los países
  // tienen entre 280 y 530: en logarítmica saldrían iguales)
  let ESC, ROT = [];
  const calcEscala = () => {
    const k = est.medida, log = k !== 'productos';
    const vals = paises.map((t) => [t, val(k, t.id)]).filter(([, v]) => v > 0);
    const mx = d3.max(vals, (d) => d[1]) || 1;
    const lo = log ? 10 ** Math.floor(Math.log10(mx / 1e4)) : 0;
    let marcas = [];
    if (log) for (let p = Math.ceil(Math.log10(lo) - 1e-9); 10 ** p <= mx * 1.0001; p++) marcas.push(10 ** p);
    else marcas = d3.ticks(0, mx, 3);
    if (marcas.length > 4) marcas = marcas.filter((_, i) => i % 2 === 0);
    ESC = { log, marcas, s: (log ? d3.scaleLog([lo, mx], [0, 1]) : d3.scaleLinear([0, mx], [0, 1])).clamp(true),
      f: d3.piecewise(d3.interpolateLab, MED[k].rampa), lo, mx, top: vals.find(([, v]) => v === mx)?.[0] };
    ROT = vals.filter(([t]) => !est.region || t.region_m === est.region).sort((a, b) => b[1] - a[1]).slice(0, 14)
      .map(([t]) => ({ iso: t.id, n: rangos[k].get(t.id)?.[0], txt: corto(t) }));
  };
  const color = (tid) => { const v = val(est.medida, tid); return v > 0 ? ESC.f(ESC.s(v)) : null; };
  calcRangos(); calcEscala();

  document.getElementById('medida').innerHTML = Object.entries(MED).map(([k, m]) => `<button type="button" data-k="${k}" aria-pressed="${k === est.medida}">${m.corto}</button>`).join('');
  document.getElementById('orden').innerHTML = [...Object.entries(MED).map(([k, m]) => [k, m.orden]), ['az', 'A–Z']]
    .map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === est.orden}">${l}</button>`).join('');

  // ── globo ──
  const tipPais = (h, ev, tacto) => {
    const tid = h?.iso, t = tid && I.terr.get(tid);
    if (!h) { tip(null); return; }
    if (!t) { tip(`<b>${esc(GEO_ES[h.nombre] || h.nombre || '')}</b><br><span class="gris">sin series propias en las bases</span>`, ev); return; }
    const filas = ['biomasa', 'fosiles'].map((k) => {
      const v = val(k, tid), r = rangos[k].get(tid), w = MED[k].mundo[est.modo];
      const cuando = est.modo === 'anio' ? `en ${MED[k].a1}` : `1850-${MED[k].a1}`;
      const linea = `${MED[k].de} ${cuando}: <span class="n">${fmtMed(k, v)}</span>${v && w ? ` · ${pq(v / w)} del mundo` : ''}${r ? ` · puesto ${r[0]} de ${r[1]}` : ''}`;
      const et = v != null ? estTxt(k, tid) : '';
      return k === est.medida ? `<b>${linea}</b>${et ? `<br><span class="${esEstimado(tid, k) ? 't-est' : 'gris'}">${et}</span>` : ''}` : `<span class="gris">${linea}</span>`;
    });
    const rp = rangos.productos.get(tid);
    const prod = `${num(t.n_productos)} productos con serie${est.medida === 'productos' && rp ? ` · puesto ${rp[0]} de ${rp[1]}` : ''}${conWiki(t) ? ' · con ficha escrita de prueba' : ''}`;
    const dn = dentroDe.get(tid);
    tip(`<b>${esc(t.nombre)}</b> <span class="gris">· ${esc(regionDe(t))}</span><br>${filas.join('<br>')}<br>${est.medida === 'productos' ? `<b>${prod}</b>` : `<span class="gris">${prod}</span>`}${dn ? `<br><span class="gris">En la base de minerales, algunos años dentro de ${esc(lista(dn.slice(0, 3)))}</span>` : ''}<br><span class="tip-acc">${tacto ? 'toca otra vez para abrir su ficha' : 'pulsa para abrir su ficha'}</span>`, ev);
  };
  const abre = (iso) => !!iso && I.terr.has(iso) && I.terr.get(iso).tipo !== 'agregado';
  const puntos = paises.filter((t) => !geo.porIso.has(t.id)).map((t) => ({ iso: t.id, ll: PUNTOS_EXTRA[t.id] || PUNTOS_MAS[t.id] })).filter((p) => p.ll);
  const btGirar = document.getElementById('girar');
  const G = globoSel(document.getElementById('globo'), geo, {
    puntos, color, tinta: () => MED[est.medida].tinta,
    estimado: (iso) => est.senalar && esEstimado(iso),
    apagado: (iso) => !!est.region && I.terr.get(iso)?.region_m !== est.region,
    rotulos: () => ROT, nombre: (iso) => corto(I.terr.get(iso)) || iso, abre,
    alPasar: tipPais,
    alPulsar: (iso) => { location.href = `pais.html?id=${encodeURIComponent(iso)}`; },
    alParar: () => btGirar.setAttribute('aria-pressed', 'false'),
  });
  btGirar.addEventListener('click', () => {
    const si = btGirar.getAttribute('aria-pressed') !== 'true';
    btGirar.setAttribute('aria-pressed', si);
    G.girar(si);
  });
  window.__veta.globo = G;

  // ── leyenda y barra de regiones ──
  const ley = document.getElementById('ley');
  const pintarLeyenda = () => {
    const k = est.medida, m = MED[k];
    const cuando = k === 'productos' ? '' : est.modo === 'anio' ? ` en ${m.a1}` : `, acumulado 1850-${m.a1}`;
    const grad = d3.range(11).map((i) => ESC.f(i / 10)).join(',');
    // en logarítmica, la primera marca es el tope de abajo: lo que queda por debajo lleva el primer tono («≤»)
    ley.innerHTML = `<p class="ley-t">${m.de}${cuando}</p>
      <div class="ley-escala" title="${ESC.log ? `Escala logarítmica: lo que no llega a ${fmtMed(k, ESC.lo)} lleva el primer tono` : 'Escala lineal'}"><span class="ley-barra" style="background:linear-gradient(90deg,${grad})"></span>
        <span class="ley-marcas">${ESC.marcas.map((v, i) => `<i style="left:${(ESC.s(v) * 100).toFixed(1)}%">${i === 0 && ESC.log ? '≤ ' : ''}${fmtMed(k, v)}</i>`).join('')}</span></div>
      <p class="ley-nota">escala ${ESC.log ? 'logarítmica' : 'lineal'} · el mayor: ${esc(corto(ESC.top))}, ${fmtMed(k, ESC.mx)}</p>
      <p class="ley-pie"><span class="ley-sin"><i></i>sin cifra</span>${k === 'productos' ? '' : `<label class="ley-est" title="Raya los países cuya cifra estimó la base en la mitad o más (en «acumulado», si la mitad o más de lo acumulado viene de años estimados)"><input type="checkbox" id="senalar-g"${est.senalar ? ' checked' : ''}><i></i>señalar lo estimado</label>`}</p>`;
  };
  ley.addEventListener('change', (ev) => { if (ev.target.id === 'senalar-g') { est.senalar = ev.target.checked; G.repintar(); } });
  const pintarRegiones = () => {
    const k = est.medida, m = MED[k];
    const cuando = k === 'productos' ? '' : est.modo === 'anio' ? ` en ${m.a1}` : `, acumulado 1850-${m.a1}`;
    // parte de cada región: suma de sus países ÷ suma de todos los países (en «productos», cuántos países tiene con serie)
    const porReg = new Map();
    let tot = 0;
    for (const t of paises) {
      const v = k === 'productos' ? (t.n_productos > 0 ? 1 : 0) : val(k, t.id) || 0;
      if (!t.region_m) continue;
      porReg.set(t.region_m, (porReg.get(t.region_m) || 0) + v); tot += v;
    }
    const regs = [...porReg.entries()].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const el = document.getElementById('regiones');
    el.innerHTML = `<p class="reg-t">${k === 'productos' ? 'Países con serie, por región' : `Parte de cada región${cuando}`} <small>· ${k === 'productos' ? '' : 'suma de sus países ÷ la de todos (cálculo del visor) · '}pulsa una para verla en el globo y filtrar la lista</small></p>
      <div class="reg-barra">${regs.map(([r, v], i) => `<button type="button" data-r="${esc(r)}" class="${est.region === r ? 'activa' : ''}" style="flex:${v};--o:${i % 2 ? 0.72 : 1}"
        title="${esc(REGION_ES[r] || r)}: ${k === 'productos' ? `${v} países` : pct(v / tot, 1)}"><span>${esc(REGION_ES[r] || r)}</span><b>${k === 'productos' ? v : pct(v / tot, 0)}</b></button>`).join('')}</div>`;
    el.querySelectorAll('.reg-barra button').forEach((b) => {
      b.style.background = d3.interpolateRgb('#0f1317', m.rampa[1])(+b.style.getPropertyValue('--o'));
      if (b.getBoundingClientRect().width < 64) b.classList.add('estrecho');
    });
  };
  document.getElementById('regiones').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-r]'); if (!b) return;
    est.region = est.region === b.dataset.r ? null : b.dataset.r;
    calcEscala(); pintarRegiones(); pintarLista(); G.repintar();
    if (est.region) G.volarA(paises.filter((t) => t.region_m === est.region && geo.porIso.has(t.id)).map((t) => t.id));
  });

  // ── lista ──
  const listaEl = document.getElementById('lista'), histEl = document.getElementById('hist'), buscar = document.getElementById('buscar');
  // el territorio que mejor casa con lo escrito: nombre exacto o código, luego el que empieza así, luego una palabra, luego dentro
  const mejor = (txt) => {
    const q = sinT(String(txt || '').trim());
    if (!q) return null;
    const nota = (t) => { const n = sinT(t.nombre); return n === q || sinT(t.id) === q ? 0 : n.startsWith(q) ? 1 : n.includes(` ${q}`) ? 2 : n.includes(q) ? 3 : 9; };
    return I.territorios.filter((t) => nota(t) < 9).sort((a, b) => nota(a) - nota(b) || (a.tipo === 'pais' ? 0 : 1) - (b.tipo === 'pais' ? 0 : 1) || b.n_productos - a.n_productos)[0] || null;
  };
  const isosDe = (t) => (t.tipo === 'pais' ? [t.id] : (t.miembros?.length ? t.miembros : [t.ancla]).filter(Boolean));
  let enBusca = null;   // lo que el buscador ha llevado al globo
  const irA = (t) => {
    enBusca = t;
    if (!t) { G.marcar(null); G.grupo(null); return; }
    if (t.tipo === 'pais') { G.grupo(null); G.marcar(t.id); } else { G.marcar(null); G.grupo(isosDe(t)); }
    G.volarA(isosDe(t));
  };
  const pintarLista = () => {
    const q = sinT(buscar.value.trim());
    const pasa = (t) => !q || sinT(t.nombre).includes(q) || sinT(t.id) === q;
    const ps = paises.filter((t) => pasa(t) && (!est.region || t.region_m === est.region));
    const k = est.orden === 'az' ? est.medida : est.orden;
    if (est.orden === 'az') ps.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    else ps.sort((a, b) => (val(k, b.id) ?? -1) - (val(k, a.id) ?? -1) || a.nombre.localeCompare(b.nombre, 'es'));
    const mx = d3.max(V[k][est.modo].values()) || 1;
    const top = q ? enBusca?.id : null;
    listaEl.innerHTML = ps.length ? ps.map((t) => {
      const v = val(k, t.id);
      const w = v > 0 ? Math.sqrt(v / mx) * 100 : 0;
      return `<a href="pais.html?id=${encodeURIComponent(t.id)}" data-id="${t.id}"${t.id === top ? ' class="mejor"' : ''}>${esc(t.nombre)}${conWiki(t) ? '<em>wiki</em>' : ''} <span class="cifra">${fmtMed(k, v)}</span><span class="barra"><i style="width:${w}%"></i></span></a>`;
    }).join('') : '<p class="vacia">Ningún país con ese nombre.</p>';
    const hs = hist.filter((t) => pasa(t) && (!est.region || t.region_m === est.region)).sort((a, b) => b.n_productos - a.n_productos);
    document.getElementById('n-hist').textContent = `(${hs.length})`;
    histEl.innerHTML = hs.map((t) => `<a href="pais.html?id=${encodeURIComponent(t.id)}" data-id="${esc(t.id)}" class="${t.id === top ? 'mejor' : ''}" title="${esc(t.nombre)} · ${t.n_productos} series${t.tipo === 'agregado' ? ' · agregado que publica una fuente' : ''}">${esc(t.nombre)}${conWiki(t) ? '<em>wiki</em>' : ''}<small>${t.n_productos}</small></a>`).join('') || '<span class="vacia">—</span>';
  };
  // pasar por la lista resalta el país en el globo; si está de espaldas o en el borde, el globo gira hasta él
  let tL;
  listaEl.addEventListener('pointerover', (ev) => {
    const a = ev.target.closest('a[data-id]');
    G.resaltar(a ? a.dataset.id : null);
    clearTimeout(tL);
    if (a && G.lejos(a.dataset.id)) tL = setTimeout(() => G.volarA(a.dataset.id), 320);
  });
  listaEl.addEventListener('pointerleave', () => { clearTimeout(tL); G.resaltar(null); });
  // pasar por una entidad histórica marca a trazos los países de hoy que abarca (solo para situarla) y gira hasta ellos
  histEl.addEventListener('pointerover', (ev) => {
    const a = ev.target.closest('a[data-id]'); if (!a) return;
    const t = I.terr.get(a.dataset.id); if (!t) return;
    clearTimeout(tL);
    G.grupo(isosDe(t));
    tL = setTimeout(() => G.volarA(isosDe(t)), 260);
  });
  histEl.addEventListener('pointerleave', () => { clearTimeout(tL); G.grupo(enBusca && enBusca.tipo !== 'pais' ? isosDe(enBusca) : null); });
  let tB;
  buscar.addEventListener('input', () => {
    clearTimeout(tB);
    const t = mejor(buscar.value);
    enBusca = t;
    pintarLista();
    tB = setTimeout(() => irA(t), 140);
  });
  buscar.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { const t = mejor(buscar.value); if (t) location.href = `pais.html?id=${encodeURIComponent(t.id)}`; }
    if (ev.key === 'Escape') { buscar.value = ''; irA(null); pintarLista(); }
  });
  const pulsar = (sel, f) => document.getElementById(sel).addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    document.querySelectorAll(`#${sel} button`).forEach((x) => x.setAttribute('aria-pressed', x === b));
    f(b.dataset.k || b.dataset.m);
  });
  const ponerMedida = (k) => {
    est.medida = k;
    document.querySelectorAll('#medida button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.k === k));
    document.getElementById('modo').style.visibility = k === 'productos' ? 'hidden' : '';
    calcEscala(); G.repintar(); pintarLeyenda(); pintarRegiones();
  };
  pulsar('medida', (k) => { ponerMedida(k); if (est.orden !== 'az') { est.orden = k; document.querySelectorAll('#orden button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.k === k)); } pintarLista(); });
  pulsar('orden', (k) => { est.orden = k; if (k !== 'az') ponerMedida(k); pintarLista(); });
  pulsar('modo', (m) => { est.modo = m; calcRangos(); ponerMedida(est.medida); pintarLista(); });
  pintarLeyenda(); pintarRegiones(); pintarLista();
  let tR;
  addEventListener('resize', () => { clearTimeout(tR); tR = setTimeout(pintarRegiones, 150); });
}

// ═══════════════════════════════════ gráficas ═══════════════════════════════════
const DIB = new Set();      // funciones que vuelven a dibujar al cambiar el tamaño, «señalar lo estimado» o la escala
let SENALAR = false;
let LOG = param('esc') !== 'lin';   // escala de las gráficas de evolución de magnitudes: logarítmica de partida
let tRes;
addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => DIB.forEach((f) => f()), 160); });
const registrar = (f) => { DIB.add(f); f(); return f; };
const altoCab = () => (document.querySelector('.cab')?.offsetHeight || 58) + (document.querySelector('.f-nav')?.offsetHeight || 46);
// alto de una gráfica para que la fila (o las filas) quepan en la pantalla
function altoGraf(filas = 1, reserva = 0) {
  if (innerWidth < 760) return Math.round(Math.max(190, Math.min(250, innerHeight * 0.4)));
  const disp = innerHeight - altoCab() - reserva;
  return Math.round(Math.max(160, Math.min(filas > 1 ? 300 : 360, disp / filas - 96)));
}
let nTrama = 0;
function lienzo(cont, alto) {
  cont.innerHTML = '';
  const W = Math.max(240, Math.floor(cont.clientWidth || 600));
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${alto}`).attr('width', '100%').style('display', 'block');
  return { svg, W, H: alto, fs: W < 480 ? 10.5 : 11.5 };
}
function trama(svg, color = '#e9e2d2', linea = '#b9b09c') {
  const tid = `tr${++nTrama}`;
  const p = svg.append('defs').append('pattern').attr('id', tid).attr('width', 6).attr('height', 6).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)');
  p.append('rect').attr('width', 6).attr('height', 6).attr('fill', color);
  p.append('rect').attr('width', 1.6).attr('height', 6).attr('fill', linea);
  return `url(#${tid})`;
}
// Marcas del eje de años (Juan, 6-dic-2026: «ejes siempre primer y último año», la regla de CHE): siempre el primer y el
// último año del tramo dibujado; en medio, años redondos que no pisen a esos dos ni entre sí.
function ticksAnios(a0, a1, ancho, fs = 11.5) {
  if (!(a1 > a0)) return [a0];
  const wl = anchoTxt('0000', fs);                    // ancho de un año rotulado
  const pxA = ancho / (a1 - a0);                       // píxeles por año
  const lejos = (wl * 1.35) / pxA;                     // años entre dos rótulos para que no se toquen
  if (a1 - a0 < lejos) return [a1];                    // tramo tan corto que los dos rótulos se pisarían
  const n = Math.max(1, Math.floor(ancho / (wl * 2.2)));
  const hueco = Math.max(lejos, d3.tickStep(a0, a1, n) * 0.6);
  const medio = d3.ticks(a0, a1, n).filter((v) => Number.isInteger(v) && v - a0 >= hueco && a1 - v >= hueco);
  return [a0, ...medio, a1];
}
// Rotula el eje de años en g a la altura y; el primero y el último se arriman para no salirse del lienzo de ancho W.
function rotularAnios(g, x, a0, a1, y, fs, W) {
  const wl = anchoTxt('0000', fs);
  ticksAnios(a0, a1, Math.abs(x(a1) - x(a0)), fs).forEach((a) => g.append('text')
    .attr('x', Math.max(wl / 2 + 1, Math.min(W - wl / 2 - 1, x(a)))).attr('y', y).attr('text-anchor', 'middle').attr('font-size', fs).text(a));
}
const anchoTxt = (s, fs) => String(s).length * fs * 0.62;
// tramos de años consecutivos que cumplen una condición
function tramosDe(a0, a1, f) {
  const out = []; let ini = null;
  for (let a = a0; a <= a1 + 1; a++) {
    const ok = a <= a1 && f(a);
    if (ok && ini == null) ini = a;
    if (!ok && ini != null) { out.push([ini, a - 1]); ini = null; }
  }
  return out;
}
const txtTramos = (tr) => tr.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ');

// Líneas. o: {series:[{nombre, corto, color, s:{a0,v,e?}, ancho, guion, extra(a)}], a0, a1, alto, unidad, log, fmtEje, enc,
//   fmtTip, invertir, dominio, sombra (serie cuyos años estimados se señalan), extraTip(a), vacio}
function dibujarLineas(cont, o) {
  const { svg, W, H, fs } = lienzo(cont, o.alto);
  const { a0, a1 } = o;
  const ok = (v) => v != null && Number.isFinite(v) && (!o.log || v > 0);
  const vals = [];
  const enBlanco = new Set();   // años con cero o negativo, que la escala logarítmica no puede dibujar
  for (const s of o.series) {
    for (let a = a0; a <= a1; a++) { const v = valor(s.s, a); if (ok(v)) vals.push(v); else if (o.log && v != null && Number.isFinite(v)) enBlanco.add(a); }
  }
  if (!vals.length || a1 <= a0) {
    svg.attr('viewBox', `0 0 ${W} 60`);
    svg.append('text').attr('x', 10).attr('y', 32).attr('class', 'g-vacio')
      .text(o.log && enBlanco.size && a1 > a0 ? 'Solo hay ceros o negativos: en escala logarítmica no se dibujan (pasa a «lineal»).' : o.vacio || 'Sin cifras en estos años.');
    return;
  }
  const top = 22, bottom = H - 22;
  let y, ticks, fmtT, enc = o.enc ?? '';
  if (o.log) {
    let lo = d3.min(vals), hi = d3.max(vals);
    if (hi / lo < 10) { lo = hi / 10; }
    y = d3.scaleLog([lo, hi], [bottom, top]).nice();
    const todos = y.ticks();
    ticks = todos.filter((v) => Math.abs(v / 10 ** Math.floor(Math.log10(v) + 1e-9) - 1) < 1e-6);
    if (ticks.length < 3) ticks = todos.filter((v) => [1, 2, 5].includes(Math.round(v / 10 ** Math.floor(Math.log10(v) + 1e-9))));
    const maxT = Math.max(3, Math.floor((bottom - top) / 26));
    while (ticks.length > maxT) ticks = ticks.filter((_, i) => i % 2 === 0);
    // por debajo de la unidad, los decimales que pida cada potencia de diez (cantidad() redondearía 0,001 PJ a «0 PJ»)
    fmtT = o.fmtEje || ((v) => (v >= 1 || o.unidad === '%' ? cantidad(v, o.unidad) : `${num(v, Math.min(8, Math.ceil(-Math.log10(v) - 1e-9) + 1))} ${o.unidad}`));
  } else {
    let dom = o.dominio || [Math.min(0, d3.min(vals)), d3.max(vals) || 1];
    if (dom[0] === dom[1]) dom = [dom[0], dom[0] + 1];
    y = d3.scaleLinear(dom, o.invertir ? [top, bottom] : [bottom, top]);
    if (!o.dominio) y.nice();
    ticks = y.ticks(Math.max(3, Math.min(6, Math.floor((bottom - top) / 42))));
    if (o.invertir) ticks = [...new Set([1, ...ticks.filter((t) => t > 1 && Number.isInteger(t)), o.dominio[1]])].sort((p, q) => p - q)
      .filter((t, i, arr) => i === 0 || i === arr.length - 1 || (y(t) - y(arr[i - 1]) > fs * 1.6 && y(arr.at(-1)) - y(t) > fs * 1.6));
    if (o.fmtEje) fmtT = o.fmtEje;
    else {
      const { k, u } = escalaUnidad(Math.max(Math.abs(dom[0]), Math.abs(dom[1])), o.unidad);
      enc = o.enc ?? u;
      const paso = ticks.length > 1 ? Math.abs(ticks[1] - ticks[0]) / k : 1;
      fmtT = (v) => num(v / k, paso < 1 ? (paso < 0.1 ? 2 : 1) : 0);
    }
  }
  const etiq = o.rotulos === false ? [] : o.series.filter((s) => s.corto);
  const ml = Math.ceil(Math.max(anchoTxt(enc, fs) * 0.5, ...ticks.map((t) => anchoTxt(fmtT(t), fs)))) + 12;
  const mr = etiq.length && W > 420 ? Math.min(118, Math.ceil(Math.max(...etiq.map((s) => anchoTxt(s.corto, fs) * 0.92))) + 16) : 14;
  const x = d3.scaleLinear([a0, a1], [ml, W - mr]);
  const ej = svg.append('g').attr('class', 'eje');
  ticks.forEach((t) => {
    ej.append('line').attr('x1', ml).attr('x2', W - mr).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', '#ebe7de');
    ej.append('text').attr('x', ml - 7).attr('y', y(t) + 4).attr('text-anchor', 'end').attr('font-size', fs).text(fmtT(t));
  });
  if (enc) ej.append('text').attr('x', 0).attr('y', 11).attr('font-size', fs).attr('fill', '#5f6873').text(enc);
  // la escala logarítmica se declara en la propia gráfica, con los años que deja en blanco (cero o negativo)
  if (o.log) {
    const n = enBlanco.size;
    const largo = `escala logarítmica${n ? ` · ${n} año${n > 1 ? 's' : ''} con cero o negativo, en blanco` : ''}`;
    const corto = `log${n ? ` · ${n} año${n > 1 ? 's' : ''} ≤ 0 en blanco` : ''}`;
    const sitio = W - mr - anchoTxt(enc, fs) - 24;
    const nt = ej.append('text').attr('x', W - mr).attr('y', 11).attr('text-anchor', 'end').attr('font-size', fs - 1).attr('class', 'nota-log')
      .text(anchoTxt(largo, fs - 1) <= sitio ? largo : corto);
    if (n) nt.append('title').text(`En blanco por la escala logarítmica: ${txtTramos(tramosDe(a0, a1, (a) => enBlanco.has(a)).slice(0, 12))}${tramosDe(a0, a1, (a) => enBlanco.has(a)).length > 12 ? '…' : ''}. Pasa a «lineal» para verlos.`);
  }
  ej.append('line').attr('x1', ml).attr('x2', W - mr).attr('y1', bottom).attr('y2', bottom).attr('stroke', '#c9c4b8');
  rotularAnios(ej, x, a0, a1, bottom + 15, fs, W);
  if (!o.log && !o.invertir && y.domain()[0] < 0) svg.append('line').attr('x1', ml).attr('x2', W - mr).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#8a8f98');
  // años estimados del país, señalados
  if (SENALAR && o.sombra?.e) {
    const f = trama(svg);
    tramosDe(a0, a1, (a) => ESTIMADO(estado(o.sombra, a)) && valor(o.sombra, a) != null).forEach(([p, q]) => {
      svg.append('rect').attr('x', x(Math.max(a0, p - 0.5))).attr('y', top).attr('width', Math.max(1.5, x(Math.min(a1, q + 0.5)) - x(Math.max(a0, p - 0.5)))).attr('height', bottom - top).attr('fill', f).attr('opacity', 0.75);
    });
  }
  // líneas: continuo lo observado o derivado; a trazos lo que la base estimó
  for (const s of o.series) {
    let dS = '', dE = '';
    const est = (a) => s.s?.e && ESTIMADO(estado(s.s, a));
    for (let a = a0; a < a1; a++) {
      const v = valor(s.s, a), w = valor(s.s, a + 1);
      if (!ok(v) || !ok(w)) continue;
      const seg = `M${x(a).toFixed(1)},${y(v).toFixed(1)}L${x(a + 1).toFixed(1)},${y(w).toFixed(1)}`;
      if (est(a) || est(a + 1)) dE += seg; else dS += seg;
    }
    const g = svg.append('g');
    if (dS) g.append('path').attr('d', dS).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.ancho || 2).attr('stroke-linecap', 'round').attr('stroke-dasharray', s.guion || null);
    if (dE) g.append('path').attr('d', dE).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', Math.max(1.3, (s.ancho || 2) * 0.8)).attr('stroke-dasharray', '4 3').attr('opacity', 0.85);
    for (let a = a0; a <= a1; a++) {
      const v = valor(s.s, a);
      if (ok(v) && !ok(valor(s.s, a - 1)) && !ok(valor(s.s, a + 1))) g.append('circle').attr('cx', x(a)).attr('cy', y(v)).attr('r', 2.4).attr('fill', s.color);
    }
  }
  // rótulos directos a la derecha, sin solaparse
  if (mr > 20) {
    const lab = [];
    for (const s of etiq) {
      let u = null;
      for (let a = a1; a >= a0; a--) if (ok(valor(s.s, a))) { u = a; break; }
      if (u != null) lab.push({ y: y(valor(s.s, u)), s });
    }
    lab.sort((p, q) => p.y - q.y);
    for (let i = 1; i < lab.length; i++) if (lab[i].y - lab[i - 1].y < fs + 2) lab[i].y = lab[i - 1].y + fs + 2;
    lab.forEach((l) => {
      svg.append('rect').attr('x', W - mr + 4).attr('y', l.y - 1).attr('width', 7).attr('height', 2.4).attr('fill', l.s.color);
      svg.append('text').attr('x', W - mr + 14).attr('y', l.y + 4).attr('font-size', fs).attr('class', 'rot').text(l.s.corto);
    });
  }
  // cursor y ventana
  const regla = svg.append('line').attr('y1', top).attr('y2', bottom).attr('stroke', '#14181d').attr('opacity', 0).attr('pointer-events', 'none');
  svg.append('rect').attr('x', ml).attr('y', top).attr('width', Math.max(1, W - ml - mr)).attr('height', bottom - top).attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const a = Math.max(a0, Math.min(a1, Math.round(x.invert(d3.pointer(ev, svg.node())[0]))));
      regla.attr('x1', x(a)).attr('x2', x(a)).attr('opacity', 0.35);
      const filas = o.series.map((s) => {
        const v = valor(s.s, a), e = estado(s.s, a);
        return `<span style="color:${s.color}">■</span> ${esc(s.nombre)}: <span class="n">${v == null ? '—' : (o.fmtTip || ((z) => cantidad(z, o.unidad)))(v)}</span>${v != null && s.s?.e && e !== '.' ? ` <span class="gris">${estadoYAviso(s.s, a)}</span>` : ''}${s.extra ? s.extra(a) : ''}`;
      });
      tip(`<b>${a}</b><br>${filas.join('<br>')}${o.extraTip ? o.extraTip(a) : ''}`, ev);
    })
    .on('pointerleave', () => { regla.attr('opacity', 0); tip(null); });
}

// Áreas apiladas. o: {capas:[{nombre, corto, color, s}], a0, a1, alto, unidad, linea:{nombre, corto, s, color}, total:{nombre, s},
//   sombra, log}. En escala logarítmica no se apila (la suma de capas no se lee en log): cada capa es una línea y el total
//   de la base, otra en tinta.
function dibujarApiladas(cont, o) {
  if (o.log) {
    const series = [...o.capas.map((c) => ({ nombre: c.nombre, corto: c.corto || c.nombre, color: c.color, s: c.s, ancho: 1.7 })),
      ...(o.total ? [{ nombre: o.total.nombre, corto: 'total', color: '#14181d', s: o.total.s, ancho: 2.4 }] : []),
      ...(o.linea ? [{ nombre: o.linea.nombre, corto: o.linea.corto || o.linea.nombre, color: o.linea.colorLog || o.linea.color || '#14181d', s: o.linea.s, ancho: 1.6, guion: '6 2' }] : [])];
    dibujarLineas(cont, { a0: o.a0, a1: o.a1, alto: o.alto, unidad: o.unidad, log: true, sombra: o.sombra, series, rotulos: series.length <= 5 });
    return;
  }
  const { svg, W, H, fs } = lienzo(cont, o.alto);
  const anios = d3.range(o.a0, o.a1 + 1);
  const filas = anios.map((a) => { const r = { a }; o.capas.forEach((c, i) => { r[i] = Math.max(0, valor(c.s, a) || 0); }); return r; });
  const pila = d3.stack().keys(o.capas.map((_, i) => i))(filas);
  let mx = d3.max(pila.at(-1) || [], (d) => d[1]) || 0;
  if (o.linea) anios.forEach((a) => { mx = Math.max(mx, valor(o.linea.s, a) || 0); });
  if (!mx) { svg.attr('viewBox', `0 0 ${W} 60`); svg.append('text').attr('x', 10).attr('y', 32).attr('class', 'g-vacio').text('Sin cifras.'); return; }
  const top = 22, bottom = H - 22;
  const y = d3.scaleLinear([0, mx], [bottom, top]).nice();
  const { k, u } = escalaUnidad(y.domain()[1], o.unidad);
  const ticks = y.ticks(Math.max(3, Math.min(6, Math.floor((bottom - top) / 42))));
  const paso = ticks.length > 1 ? (ticks[1] - ticks[0]) / k : 1;
  const fmtT = (v) => num(v / k, paso < 1 ? 1 : 0);
  const ml = Math.ceil(Math.max(...ticks.map((t) => anchoTxt(fmtT(t), fs)))) + 12, mr = 12;
  const x = d3.scaleLinear([o.a0, o.a1], [ml, W - mr]);
  const ej = svg.append('g').attr('class', 'eje');
  ticks.forEach((t) => {
    ej.append('line').attr('x1', ml).attr('x2', W - mr).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', '#ebe7de');
    ej.append('text').attr('x', ml - 7).attr('y', y(t) + 4).attr('text-anchor', 'end').attr('font-size', fs).text(fmtT(t));
  });
  ej.append('text').attr('x', 0).attr('y', 11).attr('font-size', fs).attr('fill', '#5f6873').text(u);
  rotularAnios(ej, x, o.a0, o.a1, bottom + 15, fs, W);
  const area = d3.area().x((d) => x(d.data.a)).y0((d) => y(d[0])).y1((d) => y(d[1]));
  pila.forEach((capa, i) => {
    svg.append('path').attr('d', area(capa)).attr('fill', o.capas[i].color).attr('stroke', '#fff').attr('stroke-width', 0.8);
  });
  if (SENALAR && o.sombra?.e) {
    const f = trama(svg, 'rgba(255,255,255,.55)', 'rgba(20,24,29,.35)');
    tramosDe(o.a0, o.a1, (a) => ESTIMADO(estado(o.sombra, a))).forEach(([p, q]) => {
      svg.append('rect').attr('x', x(Math.max(o.a0, p - 0.5))).attr('y', top).attr('width', Math.max(1.5, x(Math.min(o.a1, q + 0.5)) - x(Math.max(o.a0, p - 0.5)))).attr('height', bottom - top).attr('fill', f).attr('pointer-events', 'none');
    });
  }
  // rótulo dentro de las capas gruesas
  pila.forEach((capa, i) => {
    let mejor = null, g = 0;
    capa.forEach((d) => { const gr = y(d[0]) - y(d[1]); if (gr > g) { g = gr; mejor = d; } });
    const nom = o.capas[i].nombre;
    if (mejor && g > fs * 2.2 && anchoTxt(nom, fs) < W * 0.4) {
      const xx = Math.min(Math.max(x(mejor.data.a), ml + anchoTxt(nom, fs) / 2 + 4), W - mr - anchoTxt(nom, fs) / 2 - 4);
      svg.append('text').attr('x', xx).attr('y', (y(mejor[0]) + y(mejor[1])) / 2 + 4).attr('text-anchor', 'middle').attr('font-size', fs)
        .attr('class', 'rot-capa').text(nom);
    }
  });
  if (o.linea) {
    svg.append('path').attr('d', d3.line().defined((a) => valor(o.linea.s, a) != null).x((a) => x(a)).y((a) => y(valor(o.linea.s, a)))(anios))
      .attr('fill', 'none').attr('stroke', o.linea.color || '#14181d').attr('stroke-width', 1.8).attr('stroke-dasharray', '5 3');
  }
  const regla = svg.append('line').attr('y1', top).attr('y2', bottom).attr('stroke', '#14181d').attr('opacity', 0).attr('pointer-events', 'none');
  svg.append('rect').attr('x', ml).attr('y', top).attr('width', Math.max(1, W - ml - mr)).attr('height', bottom - top).attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const a = Math.max(o.a0, Math.min(o.a1, Math.round(x.invert(d3.pointer(ev, svg.node())[0]))));
      regla.attr('x1', x(a)).attr('x2', x(a)).attr('opacity', 0.35);
      let tot = 0;
      const fs_ = o.capas.map((c) => { const v = valor(c.s, a); tot += Math.max(0, v || 0); return [c, v]; }).filter(([, v]) => v);
      const e = o.sombra ? estado(o.sombra, a) : '.';
      tip(`<b>${a}</b> · total ${cantidad(tot, o.unidad)}${e !== '.' && o.sombra ? ` <span class="gris">${ESTADO[e]?.t}</span>` : ''}<br>${fs_.reverse().map(([c, v]) =>
        `<span style="color:${c.color}">■</span> ${esc(c.nombre)}: <span class="n">${cantidad(v, o.unidad)}</span> <span class="gris">${tot ? pct(v / tot, 0) : ''}</span>`).join('<br>')}${o.linea && valor(o.linea.s, a) != null ? `<br><span class="gris">${esc(o.linea.nombre)}: ${cantidad(valor(o.linea.s, a), o.unidad)}</span>` : ''}`, ev);
    })
    .on('pointerleave', () => { regla.attr('opacity', 0); tip(null); });
}

// Tiras de procedencia (una por serie, una marca por año con el estado de la base). filas: [{nombre, href, s}]
function dibujarTiras(cont, filas, { a0, a1 }) {
  const W = Math.max(260, cont.clientWidth || 600), fs = W < 480 ? 10.5 : 11.5;
  const estrecha = W < 560, fila = 12, gap = 5, encima = estrecha ? fs + 4 : 0, paso = fila + gap + encima;
  const lab = estrecha ? 6 : Math.min(250, Math.max(150, W * 0.27));
  const H = filas.length * paso + 26;
  cont.innerHTML = '';
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').style('display', 'block');
  const x = d3.scaleLinear([a0, a1 + 1], [lab, W - 10]);
  filas.forEach((r, i) => {
    const g = svg.append('g').attr('transform', `translate(0,${i * paso + encima})`);
    const nom = r.nombre.length > (estrecha ? 60 : Math.floor(lab / (fs * 0.56))) ? r.nombre.slice(0, Math.floor(lab / (fs * 0.56)) - 1) + '…' : r.nombre;
    const t = estrecha ? g.append('text').attr('x', lab).attr('y', -4).attr('font-size', fs).attr('class', 'rot').text(r.nombre)
      : g.append('text').attr('x', lab - 8).attr('y', fila - 3).attr('text-anchor', 'end').attr('font-size', fs).attr('class', 'rot').text(nom);
    if (r.href) t.style('cursor', 'pointer').on('click', () => { location.href = r.href; });
    g.append('rect').attr('x', lab).attr('y', 0).attr('width', W - 10 - lab).attr('height', fila).attr('fill', '#fff').attr('stroke', '#c9c4b8').attr('stroke-width', 0.6);
    const s = r.s;
    if (!s?.e) return;
    let ini = null;
    for (let a = Math.max(a0, s.a0); a <= Math.min(a1, s.a0 + s.e.length - 1); a++) {
      const e = estado(s, a), sig = a < a1 ? estado(s, a + 1) : null;
      if (ini == null) ini = a;
      if (sig !== e || a === Math.min(a1, s.a0 + s.e.length - 1)) {
        if (e !== '.') {
          const p = ini;
          g.append('rect').attr('x', x(p)).attr('y', 0.5).attr('width', Math.max(0.8, x(a + 1) - x(p))).attr('height', fila - 1).attr('fill', ESTADO[e]?.c || '#ccc')
            .on('pointermove', (ev) => tip(`<b>${esc(r.nombre)}</b><br>${p === a ? p : `${p}-${a}`}: ${ESTADO[e]?.t}`, ev)).on('pointerleave', () => tip(null));
        }
        ini = null;
      }
    }
  });
  const gx = svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${filas.length * paso + 14})`);
  rotularAnios(gx, x, a0, a1, 0, fs, W);
}

// ═══════════════════════════════════ ficha ═══════════════════════════════════
async function ficha(id) {
  const t = I.terr.get(id);
  document.title = `${t.nombre} · Países · VETA`;
  document.body.classList.add('pag-ficha');
  poblaciones();   // se piden ya: las usa «frente al mundo»
  const tieneLote = (l) => (t.lotes || []).includes(l);
  const [res, agr, fos, min, MUNDO] = await Promise.all([
    resumenPais(id), tieneLote('agricultura') ? lotePais(id, 'agricultura') : null, tieneLote('fosiles') ? lotePais(id, 'fosiles') : null,
    tieneLote('minerales') ? lotePais(id, 'minerales') : null, cargar('data/mundo_produccion.json'),
  ]);
  const L = { agricultura: agr, fosiles: fos, minerales: min };
  const todos = { ...(agr?.productos || {}), ...(fos?.productos || {}), ...(min?.productos || {}) };
  const contiene = t.miembros?.length ? t.miembros : [];
  const parteDe = I.territorios.filter((x) => x.tipo !== 'pais' && (x.miembros || []).includes(id));
  const ctx = { t, id, res, agr, fos, min, L, todos, MUNDO };
  // el total de fósiles del país solo hasta el último año en que tienen cifra todos los combustibles que tiene (si falta uno, la
  // suma de familia sería una cota mínima: Chile 2024 no tiene petróleo y su consumo «cae» de 1.064 a 354 PJ)
  ctx.fosCompleto = (flujo, aMax) => {
    if (!fos) return aMax;
    for (let a = aMax; a >= aMax - 20; a--) {
      const ok = COMB.every(([pid]) => { const s = fos.productos[pid]?.[flujo]; if (!s) return true; let antes = false; for (let b = a - 5; b < a; b++) if (valor(s, b) != null) antes = true; return !antes || valor(s, a) != null; });
      if (ok) return a;
    }
    return aMax;
  };

  // peso en el mundo de cada producto (solo años con al menos tres territorios con cifra y total no parcial)
  ctx.pesos = [];
  for (const [pid, fl] of Object.entries(todos)) {
    const p = I.prod.get(pid);
    if (!p || !p.extraccion || !fl.produccion || p.agregado_visor) continue;
    const r = pesoDe(pid, fl.produccion, MUNDO);
    if (r) ctx.pesos.push(r);
  }
  ctx.pesos.sort((a, b) => b.max - a.max);

  // ── cifras de cabecera ──
  const pob = res.poblacion, aPob = pob ? ultimoAnio(pob) : null;
  const famB = res.familias?.biomasa, famF = res.familias?.fosiles;
  const aB = I.prod.get('fam:biomasa')?.a1_bueno?.produccion ?? 2023, aF = ctx.fosCompleto('produccion', I.prod.get('fam:fosiles')?.a1_bueno?.produccion ?? 2024);
  const cuotaF = (s, m, a) => { const v = valor(s, a), w = valor(m, a); return v != null && w ? v / w : null; };
  const conteo = {};
  for (const lote of [agr, fos, min]) if (lote) for (const [pid, fl] of Object.entries(lote.productos)) {
    if (I.prod.get(pid)?.agregado_visor) continue;
    for (const s of Object.values(fl)) if (s?.e) for (const e of s.e) if (e !== '.') conteo[e] = (conteo[e] || 0) + 1;
  }
  const nCifras = d3.sum(Object.values(conteo));
  let primerObs = null;
  for (const [pid, fl] of Object.entries(todos)) {
    const s = fl.produccion;
    if (!s?.e || !I.prod.get(pid)?.extraccion) continue;
    for (let i = 0; i < s.e.length; i++) if ((s.e[i] === 'o' || s.e[i] === 'r') && s.v[i] > 0) { const a = s.a0 + i; if (primerObs == null || a < primerObs) primerObs = a; break; }
  }
  const nMin = Object.keys(min?.productos || {}).filter((p) => I.prod.get(p)?.extraccion && !I.prod.get(p)?.agregado_visor && min.productos[p].produccion).length;
  const kpi = (tt, n, u, cls = '') => `<div class="kpi ${cls}"><div class="k-t">${tt}</div><div class="k-n">${n}</div><div class="k-u">${u}</div></div>`;
  const kpis = [];
  if (pob && aPob) kpis.push(kpi('Población', num(valor(pob, aPob) / 1e6, 1), `millones · ${aPob}`));
  if (famB && valor(famB, aB) != null) kpis.push(kpi('Biomasa agraria extraída', cantidad(valor(famB, aB), 't'), `${pq(cuotaF(famB, I.familias_mundo?.biomasa, aB))} del mundo · ${aB}`, 'f-biomasa'));
  if (famF && valor(famF, aF) != null) kpis.push(kpi('Combustibles fósiles extraídos', cantidad(valor(famF, aF), 'PJ'), `${pq(cuotaF(famF, I.familias_mundo?.fosiles, aF))} del mundo · ${aF}`, 'f-fosiles'));
  if (nMin) {
    const top = principales(ctx, 'minerales', 1)[0];
    kpis.push(kpi('Minerales con serie de extracción', num(nMin), top ? `su mayor peso: ${enlP(top.pid, I.prod.get(top.pid).nombre.toLowerCase())}, ${pct(top.max, 0)} (${top.amax})` : 'series de la base de minerales', 'f-metales'));
  }
  if (primerObs) kpis.push(kpi('Primera extracción observada', primerObs, 'en alguna de las tres bases'));
  if (nCifras) kpis.push(kpi('Cifras observadas en fuente', pct(((conteo.o || 0) + (conteo.r || 0)) / nCifras, 0), `de ${num(nCifras)} cifras (serie × año)`));
  kpis.push(kpi('Productos con serie', num(t.n_productos), t.bases.map(etiquetaBase).join(', ').replace(/base /g, '')));

  const tipoTxt = t.tipo === 'pais' ? 'Ficha de país' : t.tipo === 'historica' ? 'Entidad histórica' : 'Agregado que publica una fuente';
  let sub;
  if (t.tipo === 'agregado') {
    sub = 'Agregado de varios países que publica alguna fuente (por ejemplo, un declarante conjunto en las estadísticas de comercio). La base de minerales lo guarda tal cual; el visor no lo suma a su región ni lo cuenta en los puestos, para no contar dos veces.';
    if (contiene.length) sub += ` Reúne, en todo o en parte, a ${lista(contiene.map((m) => (I.terr.has(m) ? `<a href="pais.html?id=${m}">${esc(I.terr.get(m).nombre)}</a>` : esc(m))))}.`;
  } else if (t.tipo !== 'pais') {
    sub = 'Territorio propio de la base de minerales, tal como lo publicaron las fuentes de su época; no se reparte entre los países de hoy.';
    if (contiene.length) sub += ` Hoy corresponde, en todo o en parte, a ${lista(contiene.map((m) => (I.terr.has(m) ? `<a href="pais.html?id=${m}">${esc(I.terr.get(m).nombre)}</a>` : esc(m))))}.`;
  } else if (parteDe.length) {
    sub = `Las bases agraria y de fósiles dan sus cifras en las fronteras de hoy; en la de minerales, algunos años están dentro de ${lista(parteDe.map((x) => `<a href="pais.html?id=${encodeURIComponent(x.id)}">${esc(x.nombre)}</a>`))}.`;
  } else sub = 'Las tres bases dan sus cifras en las fronteras de hoy (la de minerales, cuando la fuente lo permite).';

  const secciones = [
    ['f-mundo', 'frente al mundo'], ['f-perfil', 'perfil'], ['f-peso', 'peso mundial'],
    ...(nMin ? [['f-min', 'minerales']] : []), ['f-com', 'comercio'], ...(res.mfa_irp ? [['f-mfa', 'cuentas MFA']] : []),
    ['f-wiki', 'wiki'], ['f-cal', 'calidad del dato'], ['f-fue', 'fuentes'], ['f-fro', 'fronteras'],
  ];
  const nn = (k) => String(k + 1).padStart(2, '0');
  app.innerHTML = `<section class="f-cab"><div class="envoltura f-cab-in">
      <div class="f-cab-txt">
        <p class="f-volver"><a href="pais.html">← todos los países</a><span class="mini-busca"><input id="ir" type="search" placeholder="ir a otro país…" autocomplete="off" aria-label="Ir a otro país"><span id="ir-lista" class="ir-lista"></span></span></p>
        <p class="antetitulo">${tipoTxt}${t.tipo === 'pais' ? ` · ${esc(t.id)}` : ''}</p>
        <h1 class="f-nombre">${esc(t.nombre)}</h1>
        <p class="f-reg">${esc(regionDe(t))}</p>
        <p class="f-sub">${sub}</p>
      </div>
      <div class="f-loc" id="localizador" aria-label="Situación"></div>
    </div>
    <div class="envoltura"><div class="kpis">${kpis.join('')}</div></div></section>
    <nav class="f-nav"><div class="envoltura f-nav-in"><div class="f-nav-a">${secciones.map(([a, n], k) => `<a href="#${a}"><span class="num">${nn(k)}</span>${n}</a>`).join('')}</div>
      <div class="escala" title="Escala de las gráficas de magnitudes. Cuotas, puestos, saldos y cocientes van siempre en lineal; en logarítmica, los ceros y negativos quedan en blanco."><span class="ctl-t">escala</span>${pastillas('esc', [['log', 'log'], ['lin', 'lineal']], LOG ? 'log' : 'lin')}</div>
      <label class="senalar" title="Sombrea los años que la base estimó (no observados en una fuente)"><input type="checkbox" id="senalar"> señalar lo estimado</label></div></nav>
    <div class="envoltura f-cuerpo" id="cuerpo"></div>`;
  document.documentElement.style.setProperty('--cab-h', `${document.querySelector('.cab')?.offsetHeight || 58}px`);
  const cuerpo = document.getElementById('cuerpo');
  const sec = (sid, tit, lede) => {
    const k = secciones.findIndex(([a]) => a === sid);
    const s = document.createElement('section');
    s.className = 'f-sec'; s.id = sid;
    s.innerHTML = `<h2 class="seccion"><span class="num">${nn(k)}</span>${tit}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}`;
    cuerpo.append(s);
    return s;
  };
  ctx.sec = sec;
  document.getElementById('senalar').addEventListener('change', (ev) => { SENALAR = ev.target.checked; DIB.forEach((f) => f()); });
  document.querySelector('.f-nav [data-pa="esc"]').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-k]'); if (!b) return;
    LOG = b.dataset.k === 'log';
    ponerParam('esc', LOG ? null : 'lin');
    b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    DIB.forEach((f) => f());
  });
  irAOtro();
  localizador(t);

  await bloqueMundo(sec('f-mundo', `${esc(t.nombre)} frente al mundo y su región`, ''), ctx);
  bloquePerfil(sec('f-perfil', 'perfil extractivo', 'Lo que extrajo cada año, por familia de materiales. Las tres familias no se suman entre sí: la biomasa va en toneladas de peso en fresco, los fósiles en petajulios y cada mineral en su propia base física.'), ctx);
  bloquePeso(sec('f-peso', 'dónde pesó en el mundo', `Para cada producto que extrae ${esc(t.nombre)}, la mayor parte del total mundial que llegó a tener y en qué año, y la del último año con cifra. Solo cuentan los años en que la base tiene cifras de al menos tres territorios y el total mundial no es parcial. Pulsa el nombre para abrir el estudio del producto.`), ctx);
  if (nMin) bloqueMinerales(sec('f-min', 'minerales extraídos', 'Cada mineral en la base física que publica la fuente (contenido de mina, mena bruta, óxido…): no se suman entre sí. Pulsa una fila para ver su comercio y su consumo aparente.'), ctx);
  bloqueComercio(sec('f-com', 'comercio y consumo aparente', 'Producción, importaciones, exportaciones y consumo aparente (producción + importaciones − exportaciones) de cualquier producto. Minerales y fósiles traen el consumo aparente calculado por su base; en agricultura lo calcula el visor con las cifras de la base, solo donde están los tres términos.'), ctx);
  if (res.mfa_irp) bloqueMFA(sec('f-mfa', 'cuentas de flujos de materiales (IRP, 1970-2019)', `Extracción doméstica y consumo doméstico de materiales del Panel Internacional de Recursos de la ONU (edición 2021), en toneladas${res.mfa_irp_nombre && res.mfa_irp_nombre !== t.nombre ? `, con el nombre «${esc(res.mfa_irp_nombre)}»` : ''}. Es otra medida: su biomasa incluye residuos de cosecha, pastos y madera, y sus metales son mena bruta; por eso no casa con las bases. En biomasa se añade, para comparar, la cosecha de cultivos primarios de la base agraria.`), ctx);
  bloqueWiki(sec('f-wiki', 'wiki', ''), ctx);
  bloqueCalidad(sec('f-cal', 'calidad del dato', 'Una tira por serie y una marca por año, con el estado que da la base: negro, observado en una fuente; gris oscuro, reescalado o derivado de cifras de la base; gris claro, estimado por la base; beige, cero publicado o por regla; vacío, sin dato.'), ctx);
  bloqueFuentes(sec('f-fue', 'fuentes', ''), ctx);
  bloqueFronteras(sec('f-fro', 'fronteras', ''), ctx, contiene, parteDe);
  pie();
  if (location.hash && document.querySelector(location.hash)) document.querySelector(location.hash).scrollIntoView();
}

function irAOtro() {
  const inp = document.getElementById('ir'), out = document.getElementById('ir-lista');
  const pinta = () => {
    const q = sinT(inp.value.trim());
    if (!q) { out.innerHTML = ''; return []; }
    const r = I.territorios.filter((x) => sinT(x.nombre).includes(q) || sinT(x.id) === q).sort((a, b) => sinT(a.nombre).indexOf(q) - sinT(b.nombre).indexOf(q) || b.n_productos - a.n_productos).slice(0, 8);
    out.innerHTML = r.map((x) => `<a href="pais.html?id=${encodeURIComponent(x.id)}">${esc(x.nombre)}</a>`).join('');
    return r;
  };
  inp.addEventListener('input', pinta);
  inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const r = pinta(); if (r[0]) location.href = `pais.html?id=${encodeURIComponent(r[0].id)}`; } });
}

// localizador en 2D: su parte del mundo, con el país (o los países de hoy de la entidad histórica) resaltado
async function localizador(t) {
  const el = document.getElementById('localizador');
  if (!el) return;
  const geo = await geoMundo();
  const isos = t.tipo === 'pais' ? [t.id] : (t.miembros?.length ? t.miembros : [t.ancla]);
  const fs = isos.map((i) => geo.porIso.get(i)).filter(Boolean);
  const dibuja = () => {
    el.innerHTML = '';
    const W = el.clientWidth, H = el.clientHeight;
    if (W < 40) return;
    let centro = [0, 20], radio = 60;
    if (fs.length) {
      const cs = fs.map((f) => centroidePrincipal(f));
      centro = [d3.mean(cs, (c) => c[0]), d3.mean(cs, (c) => c[1])];
      const mayor = (f) => { const g = f.geometry; if (g.type === 'Polygon') return f; let m = null, ar = -1; for (const c of g.coordinates) { const p = { type: 'Feature', geometry: { type: 'Polygon', coordinates: c } }; const a = d3.geoArea(p); if (a > ar) { ar = a; m = p; } } return m; };
      let r = 0;
      fs.forEach((f) => { const b = d3.geoBounds(mayor(f)); [[b[0][0], b[0][1]], [b[1][0], b[1][1]], [b[0][0], b[1][1]], [b[1][0], b[0][1]]].forEach((p) => { r = Math.max(r, d3.geoDistance(centro, p) * 180 / Math.PI); }); });
      radio = Math.max(16, Math.min(75, r * 1.9 + 5));
    }
    const proy = d3.geoEqualEarth().rotate([-centro[0], 0]).fitExtent([[4, 4], [W - 4, H - 4]], d3.geoCircle().center(centro).radius(radio)());
    const path = d3.geoPath(proy);
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', W).attr('height', H);
    svg.append('path').attr('d', path(d3.geoGraticule10())).attr('fill', 'none').attr('stroke', 'rgba(255,255,255,.06)');
    svg.append('path').attr('d', path(geo.fc)).attr('fill', '#2e2c29');
    svg.append('path').attr('d', path(geo.borde)).attr('fill', 'none').attr('stroke', '#111').attr('stroke-width', 0.6);
    fs.forEach((f) => svg.append('path').attr('d', path(f)).attr('fill', ACENTO).attr('stroke', '#ffd9c2').attr('stroke-width', 0.8));
    if (!fs.length) svg.append('circle').attr('cx', W / 2).attr('cy', H / 2).attr('r', 6).attr('fill', ACENTO);
  };
  dibuja();
  DIB.add(dibuja);
}

// los productos en que más pesó, prefiriendo las series con al menos 15 años de cuota (un mineral por material)
function principales(ctx, base, n) {
  const vistos = new Set(), out = [];
  const sc = (r) => r.max * Math.min(1, r.n / 40);   // cuota máxima, rebajada si la serie de cuotas es corta
  const lst = ctx.pesos.filter((r) => I.prod.get(r.pid).base === base).sort((p, q) => sc(q) - sc(p));
  for (const largo of [true, false]) for (const r of lst) {
    if (out.length >= n) break;
    const m = I.prod.get(r.pid).material || r.pid;
    if (vistos.has(m) || (largo && r.n < 15)) continue;
    vistos.add(m); out.push(r);
  }
  return out;
}
// ───────── peso en el mundo de un producto ─────────
function pesoDe(pid, s, mundo) {
  const w = mundo[pid];
  if (!s || !w) return null;
  const parcial = new Set(w.parcial || []);
  let max = 0, amax = null, ultimo = null, aU = null, nq = 0;
  const serie = { a0: s.a0, v: [] };
  for (let i = 0; i < s.v.length; i++) {
    const a = s.a0 + i, v = s.v[i], W = valor(w, a);
    const n = w.n ? w.n[a - w.a0] : null;
    let q = null;
    if (v != null && W > 0 && !parcial.has(a) && (n == null || n >= 3)) {
      q = Math.min(1, v / W);
      if (q > max && v > 0) { max = q; amax = a; }
      if (v > 0) { ultimo = q; aU = a; nq++; }
    }
    serie.v.push(q);
  }
  return amax ? { pid, max, amax, ultimo, aU, serie, n: nq } : null;
}
function rango(lista, min = 1850, max = 2025) {
  let a0 = 9999, a1 = 0;
  lista.forEach((s) => { if (s) { const u = ultimoAnio(s); const i = s.v.findIndex((x) => x != null); if (u != null) { a0 = Math.min(a0, s.a0 + i); a1 = Math.max(a1, u); } } });
  if (a0 > a1) return [min, max];
  return [Math.max(min, a0), Math.min(max, a1)];
}
const grafica = (tit, sub, extra = '') => `<div class="grafica"><div class="g-cab"><p class="g-titulo">${tit}</p>${extra}</div><p class="g-sub">${sub || ''}</p><div class="lienzo"></div></div>`;
const leyenda = (items) => `<div class="leyenda">${items.map(([n, c, tipo]) => `<span><i class="${tipo || ''}" style="--c:${c}"></i>${n}</span>`).join('')}</div>`;
const pastillas = (clave, ops, sel) => `<div class="seg pastillas" data-pa="${clave}">${ops.map(([k, l]) => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === sel}">${l}</button>`).join('')}</div>`;

// ═════════ 01 · el país frente al mundo y su región ═════════
// Series de las bases: el país y el total mundial (el de la base de minerales, la suma de países más lo sin asignar en
// fósiles, la suma de países en agricultura y familias). Cuentas del visor: la suma de su región (los territorios de la
// región con cifra ese año), las cuotas, el puesto y las cifras por habitante con la población de la base de población.
let POBS = null;
async function poblaciones() {
  if (!POBS) {
    POBS = (async () => {
      const ps = I.territorios.filter((x) => x.tipo === 'pais');
      const rs = await Promise.all(ps.map((x) => resumenPais(x.id).catch(() => null)));
      const m = new Map();
      rs.forEach((r, i) => { if (r?.poblacion) m.set(ps[i].id, r.poblacion); });
      return m;
    })();
  }
  return POBS;
}
async function bloqueMundo(caja, ctx) {
  const { t, id, todos } = ctx;
  const N = t.nombre;
  // recursos principales: las familias y los productos en que más pesó (un mineral por material)
  const ops = [];
  if (todos['fam:biomasa']?.produccion) ops.push(['fam:biomasa', 'Biomasa agraria']);
  if (todos['fam:fosiles']?.produccion) ops.push(['fam:fosiles', 'Combustibles fósiles']);
  principales(ctx, 'minerales', 4).forEach((r) => ops.push([r.pid, I.prod.get(r.pid).nombre]));
  principales(ctx, 'agricultura', 2).forEach((r) => ops.push([r.pid, I.prod.get(r.pid).nombre]));
  if (!ops.length) { caja.insertAdjacentHTML('beforeend', '<p class="vacio">Sin series de extracción para comparar con el mundo.</p>'); return; }
  // por defecto: la familia en que más pesa en el último año (para las entidades históricas, su primer mineral)
  const cuotaU = (pid) => { const r = ctx.pesos.find((q) => q.pid === pid); if (r) return r.ultimo || 0; const fam = pid === 'fam:biomasa' ? 'biomasa' : 'fosiles'; const s = ctx.res.familias?.[fam], m = I.familias_mundo?.[fam]; const a = Math.min(ultimoAnio(s) ?? 0, I.prod.get(pid)?.a1_bueno?.produccion ?? 2023); return valor(s, a) && valor(m, a) ? valor(s, a) / valor(m, a) : 0; };
  const fams = ops.filter(([p]) => p.startsWith('fam:'));
  let pid = param('r') && todos[param('r')] ? param('r') : fams.length ? fams.sort((a, b) => cuotaU(b[0]) - cuotaU(a[0]))[0][0] : ops[0][0];
  ctx.pidMundo = pid;
  if (!ops.some(([p]) => p === pid)) ops.push([pid, I.prod.get(pid)?.nombre || pid]);
  let flujo = param('f') || 'produccion';
  // el resto de productos, en un desplegable
  const otros = Object.keys(todos).filter((p) => I.prod.has(p) && !ops.some(([q]) => q === p));
  const grupos = d3.group(otros.map((p) => I.prod.get(p)), (p) => p.base);
  const optHtml = ['fosiles', 'minerales', 'agricultura'].filter((b) => grupos.has(b)).map((b) => `<optgroup label="${mayus(etiquetaBase(b))}">${grupos.get(b)
    .sort((p, q) => (q.agregado_visor ? 1 : 0) - (p.agregado_visor ? 1 : 0) || p.nombre.localeCompare(q.nombre, 'es'))
    .map((p) => `<option value="${esc(p.id)}">${esc(p.nombre)}${p.detalle && p.base === 'minerales' ? ` · ${esc(p.detalle.slice(0, 44))}` : ''}</option>`).join('')}</optgroup>`).join('');
  caja.insertAdjacentHTML('beforeend', `<div class="controles m-ctl">
      <div class="ctl"><span class="ctl-t">Recurso</span><div class="seg pastillas" data-pa="rec"></div>${otros.length ? `<select id="m-otro" aria-label="Otro producto"><option value="">otro producto…</option>${optHtml}</select>` : ''}</div>
      <div class="ctl"><span class="ctl-t">Flujo</span><div class="seg pastillas" data-pa="flujo"></div></div>
      <div class="ctl ctl-ir" id="m-ir"></div>
    </div>
    <div class="cuatro" id="m-graf">${grafica('Su serie, la de su región y la del mundo', '', '')}${grafica('Qué parte del mundo y de su región', '')}${grafica('Su puesto, año a año', '')}${grafica('Por habitante', '')}</div>
    <div class="m-leer" id="m-leer"></div><p class="nota m-nota" id="m-nota"></p>`);
  const cajas = [...caja.querySelectorAll('#m-graf .grafica')];
  const lz = cajas.map((g) => g.querySelector('.lienzo'));
  const subs = cajas.map((g) => g.querySelector('.g-sub'));
  const pintarOps = () => {
    caja.querySelector('[data-pa="rec"]').innerHTML = ops.map(([k, l]) => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === pid}">${esc(l)}</button>`).join('');
  };
  pintarOps();
  let turno = 0, dib = null;
  const montar = async () => {
    const mio = ++turno;
    const p = I.prod.get(pid);
    const [P, pobs] = await Promise.all([producto(pid), poblaciones()]);
    if (mio !== turno) return;
    const flujos = ['produccion', 'consumo', 'exportaciones', 'importaciones'].filter((f) => P.flujos?.[f]?.[id]);
    if (!flujos.includes(flujo)) flujo = flujos[0] || 'produccion';
    caja.querySelector('[data-pa="flujo"]').innerHTML = flujos.map((f) => `<button type="button" data-k="${f}" aria-pressed="${f === flujo}">${f === 'produccion' ? (p.extraccion ? 'extracción' : 'producción') : FLUJO_NOMBRE[f].toLowerCase()}</button>`).join('');
    ponerParam('r', pid); ponerParam('f', flujo === 'produccion' ? null : flujo);
    caja.querySelector('#m-ir').innerHTML = `<a class="boton" href="producto.html?p=${encodeURIComponent(pid)}">Estudio de ${esc(p.nombre.toLowerCase())} →</a><a class="boton" href="${urlS(pid, flujo, id)}">Abrir en Series →</a>`;
    const fl = P.flujos?.[flujo] || {};
    const sP = fl[id];
    const u = p.unidad;
    const a1b = ultimoBueno(P, flujo) ?? ultimoAnio(sP);
    if (!sP) { lz.forEach((l) => { l.innerHTML = '<p class="vacio">Sin cifras de este flujo.</p>'; }); return; }
    let a0 = sP.a0 + sP.v.findIndex((v) => v != null);
    const a1sin = Math.min(a1b, ultimoAnio(sP) ?? a1b);
    const a1 = pid === 'fam:fosiles' ? ctx.fosCompleto(flujo, a1sin) : a1sin;
    if (a1 - a0 < 3) a0 = Math.max(1850, a1 - 3);
    const region = t.region_m;
    const nomReg = REGION_ES[region] || region || 'su región';
    // la región: suma de los territorios de la región con cifra (países de hoy y entidades históricas; sin agregados)
    const terrReg = Object.keys(fl).filter((tid) => T_OK(tid) && I.terr.get(tid).region_m === region);
    const terrTodos = Object.keys(fl).filter(T_OK);
    const sR = { a0, v: [], n: [], est: [] };
    const sW = { a0, v: [], n: [] };
    const mundoB = P.mundo?.[flujo];
    const parcial = new Set(mundoB?.parcial || []);
    const rk = { a0, v: [] }, rkM = { a0, v: [] };
    const cuW = { a0, v: [], e: '' }, cuR = { a0, v: [], e: '' };
    for (let a = a0; a <= a1; a++) {
      let s = 0, n = 0, e = 0;
      for (const tid of terrReg) { const v = valor(fl[tid], a); if (v != null) { s += v; n++; if (ESTIMADO(estado(fl[tid], a))) e += v; } }
      sR.v.push(n ? s : null); sR.n.push(n); sR.est.push(n && s ? e / s : null);
      const vals = [];
      for (const tid of terrTodos) { const v = valor(fl[tid], a); if (v != null && v > 0) vals.push(v); }
      const W = valor(mundoB, a);
      const nW = mundoB?.n ? mundoB.n[a - mundoB.a0] : vals.length;
      // el mundo, sin los años que la base marca como total parcial ni los de menos de tres territorios con cifra
      sW.v.push(W != null && !parcial.has(a) && (nW == null || nW >= 3) ? W : null); sW.n.push(nW);
      const vp = valor(sP, a);
      rk.v.push(vp != null && vp > 0 ? 1 + vals.filter((v) => v > vp).length : null);
      rkM.v.push(vals.length || null);
      const okW = vp != null && W > 0 && !parcial.has(a) && (nW == null || nW >= 3);
      cuW.v.push(okW ? vp / W : null);
      cuR.v.push(vp != null && n && s > 0 ? vp / s : null);
      const ep = estado(sP, a); cuW.e += ep; cuR.e += ep;
    }
    // por habitante: el país ÷ su población; la región ÷ la población de sus países de hoy; el mundo ÷ la de todos los países
    const popPais = pobs.get(id) || null;
    const popReg = [...pobs.entries()].filter(([k]) => I.terr.get(k)?.region_m === region).map(([, s]) => s);
    const popW = [...pobs.values()];
    const sumaPop = (lst, a) => { let s = 0; for (const x of lst) { const v = valor(x, a); if (v) s += v; } return s || null; };
    let fPC = 1, uPC = '';
    const pcBase = (v, pop) => (v != null && pop ? v / pop : null);
    const pcP = { a0, v: [], e: sP.e ? '' : undefined }, pcR = { a0, v: [] }, pcW = { a0, v: [] };
    for (let a = a0; a <= a1; a++) {
      pcP.v.push(popPais ? pcBase(valor(sP, a), valor(popPais, a)) : null); if (sP.e) pcP.e += estado(sP, a);
      pcR.v.push(pcBase(valor(sR, a), sumaPop(popReg, a)));
      pcW.v.push(parcial.has(a) ? null : pcBase(valor(sW, a), sumaPop(popW, a)));
    }
    const mxPC = d3.max([...pcP.v, ...pcR.v, ...pcW.v].filter((v) => v != null)) || 0;
    let uCorta;
    if (u === 't') { if (mxPC >= 0.1) { fPC = 1; uPC = 'toneladas por habitante'; uCorta = 't/hab.'; } else if (mxPC >= 1e-4) { fPC = 1e3; uPC = 'kilos por habitante'; uCorta = 'kg/hab.'; } else { fPC = 1e6; uPC = 'gramos por habitante'; uCorta = 'g/hab.'; } }
    else if (u === 'PJ') { fPC = 1e6; uPC = 'gigajulios por habitante'; uCorta = 'GJ/hab.'; }
    else { fPC = 1000; uPC = `${u} por cada mil habitantes`; uCorta = `${u}/mil hab.`; }
    [pcP, pcR, pcW].forEach((s) => { s.v = s.v.map((v) => (v == null ? null : v * fPC)); });
    const fmtPC = (v) => `${num(v, v < 1 ? 3 : v < 10 ? 2 : v < 100 ? 1 : 0)} ${uCorta}`;
    const nomFlujo = flujo === 'produccion' ? (p.extraccion ? 'extracción' : 'producción') : FLUJO_NOMBRE[flujo].toLowerCase();
    const nomP = pid === 'fam:biomasa' ? `Biomasa agraria (cultivos primarios) · ${nomFlujo}` : pid === 'fam:fosiles' ? `Carbón, petróleo y gas · ${nomFlujo}` : `${p.nombre}${p.detalle && p.base === 'minerales' ? ` (${p.detalle.split(/[,(;]/)[0].trim()})` : ''} · ${nomFlujo}`;
    const extraR = (a) => { const i = a - a0; return sR.n[i] ? ` <span class="gris">· ${sR.n[i]} territorio${sR.n[i] > 1 ? 's' : ''}${sR.est[i] > 0.005 ? `, ${pct(sR.est[i], 0)} estimado` : ''}</span>` : ''; };
    const extraW = (a) => { const i = a - a0; return sW.v[i] != null ? ` <span class="gris">· ${sW.n[i] ?? '?'} territorios${parcial.has(a) ? ', total parcial' : ''}</span>` : ''; };
    subs[0].innerHTML = `${esc(nomP)} · ${p.unidad === 't' ? 'toneladas' : p.unidad} · a trazos, lo que estimó la base`;
    subs[1].textContent = `Su cifra ÷ el total mundial y ÷ la suma de ${nomReg}.`;
    subs[2].textContent = 'Entre los territorios con cifra ese año (1 = el mayor); a trazos, cuántos hay.';
    subs[3].textContent = popPais ? `${mayus(uPC)}, con la población de la base de población.` : `${N} no tiene población en la base de población (las entidades históricas no la tienen): se dibujan solo la región y el mundo.`;
    cajas[0].querySelector('.g-cab').querySelector('.leyenda')?.remove();
    const ley1 = leyenda([[esc(N), COL.pais], [esc(nomReg), COL.region], ['mundo', COL.mundo]]);
    [0, 3].forEach((k) => { cajas[k].querySelector('.leyenda')?.remove(); cajas[k].querySelector('.g-cab').insertAdjacentHTML('beforeend', ley1); });
    cajas[1].querySelector('.leyenda')?.remove(); cajas[1].querySelector('.g-cab').insertAdjacentHTML('beforeend', leyenda([['del mundo', COL.pais], [`de ${esc(nomReg)}`, COL.region]]));
    cajas[2].querySelector('.leyenda')?.remove(); cajas[2].querySelector('.g-cab').insertAdjacentHTML('beforeend', leyenda([['puesto', COL.pais], ['territorios con cifra', COL.mundo, 'guion']]));
    const maxM = d3.max(rkM.v) || 1;
    dib = () => {
      const alto = altoGraf(2, 165);
      dibujarLineas(lz[0], { a0, a1, alto, unidad: u, log: LOG, sombra: sP, series: [
        { nombre: 'mundo', corto: 'mundo', color: COL.mundo, s: sW, ancho: 1.8, extra: extraW },
        { nombre: nomReg, corto: 'su región', color: COL.region, s: sR, ancho: 1.8, extra: extraR },
        { nombre: N, corto: N.length > 14 ? N.slice(0, 13) + '…' : N, color: COL.pais, s: sP, ancho: 2.6 }] });
      dibujarLineas(lz[1], { a0, a1, alto, enc: '%', fmtEje: (v) => num(v * 100, v < 0.1 && v > 0 ? 1 : 0), fmtTip: (v) => pq(v), sombra: sP,
        dominio: [0, Math.min(1, (d3.max([...cuW.v, ...cuR.v].filter((v) => v != null)) || 0.01) * 1.08)],
        series: [{ nombre: `parte de ${nomReg}`, corto: 'de su región', color: COL.region, s: cuR, ancho: 1.8 }, { nombre: 'parte del mundo', corto: 'del mundo', color: COL.pais, s: cuW, ancho: 2.4 }] });
      dibujarLineas(lz[2], { a0, a1, alto, invertir: true, dominio: [1, maxM], enc: 'puesto', fmtEje: (v) => num(v), fmtTip: (v) => num(v),
        series: [{ nombre: 'territorios con cifra', color: COL.mundo, s: rkM, ancho: 1.2, guion: '4 3' }, { nombre: `puesto de ${N}`, corto: 'puesto', color: COL.pais, s: { ...rk, e: sP.e ? cuW.e : undefined }, ancho: 2.4 }] });
      // por habitante: magnitud, así que sigue a la escala (en logarítmica, los decimales que pida cada potencia de diez)
      const fmtPCEje = LOG ? (v) => num(v, v >= 10 ? 0 : v >= 1 ? 1 : Math.min(6, Math.ceil(-Math.log10(v)) + 1))
        : (v) => num(v, v === 0 ? 0 : v < 0.1 ? 3 : v < 1 ? 2 : v < 10 ? 1 : 0);
      dibujarLineas(lz[3], { a0, a1, alto, enc: uCorta, log: LOG, fmtEje: fmtPCEje, fmtTip: fmtPC, sombra: popPais ? pcP : null,
        series: [{ nombre: 'mundo', corto: 'mundo', color: COL.mundo, s: pcW, ancho: 1.8 }, { nombre: nomReg, corto: 'su región', color: COL.region, s: pcR, ancho: 1.8 },
          ...(popPais ? [{ nombre: N, corto: N.length > 14 ? N.slice(0, 13) + '…' : N, color: COL.pais, s: pcP, ancho: 2.6 }] : [])] });
    };
    dib();
    // lectura
    const en = (s, a) => valor(s, a);
    let yU = null;
    for (let a = a1; a >= a0; a--) if (en(cuW, a) != null) { yU = a; break; }
    const verbo = flujo === 'produccion' ? (p.extraccion ? 'extrajo' : 'produjo') : flujo === 'consumo' ? 'consumió (consumo aparente)' : flujo === 'exportaciones' ? 'exportó' : 'importó';
    let leer = '';
    if (yU != null) {
      const v = en(sP, yU), r = en(rk, yU), M = en(rkM, yU), pcv = en(pcP, yU), pcw = en(pcW, yU), pcr = en(pcR, yU);
      leer += `<p>En ${yU}, ${esc(N)} ${verbo} <b>${cantidad(v, u)}</b> de ${enlP(pid, p.nombre.toLowerCase())}: <b>${pq(en(cuW, yU))} del mundo</b> y ${pq(en(cuR, yU))} de ${esc(nomReg)}${r ? `; <b>puesto ${r} de ${M}</b> territorios con cifra` : ''}.`;
      if (pcv != null && pcw) leer += ` Por habitante, ${fmtPC(pcv)}: <b>${num(pcv / pcw, 2)} veces la media mundial</b> (${fmtPC(pcw)})${pcr ? ` y ${num(pcv / pcr, 2)} la de su región` : ''}.`;
      leer += '</p>';
      let mx = null, best = null;
      for (let a = a0; a <= a1; a++) {
        const q = en(cuW, a); if (q != null && (!mx || q > mx.q)) mx = { a, q };
        const rr = en(rk, a), mm = en(rkM, a);
        if (rr != null && mm >= 3 && (!best || rr < best.r)) best = { a, r: rr, M: mm };
      }
      if (mx) leer += `<p>Su mayor parte del mundo fue en ${mx.a}: ${pq(mx.q)}.${best ? ` Su mejor puesto, el ${best.r} de ${best.M}, ${best.a === mx.a ? 'ese mismo año' : `en ${best.a}`}.` : ''}`;
      const estP = tramosDe(a0, a1, (a) => ESTIMADO(estado(sP, a)) && valor(sP, a) != null);
      if (estP.length) leer += ` La base estimó su cifra en ${txtTramos(estP.slice(0, 6))}${estP.length > 6 ? ' y otros tramos' : ''}.`;
      leer += '</p>';
    } else leer = `<p>Sin años con total mundial suficiente (al menos tres territorios con cifra) para comparar ${esc(N)} con el mundo en este flujo.</p>`;
    caja.querySelector('#m-leer').innerHTML = leer;
    const mundoTxt = p.base === 'minerales' ? 'el total mundial que publica la base de minerales (sin los años que la base marca como total parcial ni los que tienen cifra de menos de tres territorios)'
      : p.base === 'fosiles' ? 'la suma de los países de hoy más las cifras que la base no asigna a ningún país, como hace la base' : 'la suma de los países que hace el visor, porque la base agraria no publica total mundial';
    caja.querySelector('#m-nota').innerHTML = `Mundo: ${mundoTxt}. ${esc(nomReg)} (región del Banco Mundial que usa la base de población): suma que hace el visor de los territorios de la región con cifra ese año${p.base === 'minerales' ? ', entidades históricas incluidas (la Unión Soviética en Europa y Asia central, la India británica en Asia meridional…)' : ''}; sin los agregados que publican algunas fuentes, para no contar dos veces. Cuotas: la cifra de ${esc(N)} entre esos totales del mismo año, solo con cifras de al menos tres territorios. Puesto: orden de mayor a menor de los territorios con cifra positiva ese año. Por habitante: cada total entre la población de la base de población (la del mundo, la de todos los países de hoy; la de la región, la de sus países de hoy). Último año: ${a1}, el último con cobertura suficiente de este producto${a1 < a1sin ? ` y, en fósiles, el último en que ${esc(N)} tiene cifra de todos sus combustibles (en ${a1 + 1}-${a1sin} falta alguno y el total sería solo una cota mínima)` : ''}.`;
  };
  caja.addEventListener('click', (ev) => {
    const b = ev.target.closest('.pastillas button'); if (!b) return;
    const pa = b.closest('.pastillas').dataset.pa;
    if (pa === 'rec') { pid = b.dataset.k; const sel = caja.querySelector('#m-otro'); if (sel) sel.value = ''; }
    else if (pa === 'flujo') flujo = b.dataset.k;
    b.closest('.pastillas').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    montar();
  });
  caja.querySelector('#m-otro')?.addEventListener('change', (ev) => {
    if (!ev.target.value) return;
    pid = ev.target.value;
    caja.querySelectorAll('[data-pa="rec"] button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    montar();
  });
  DIB.add(() => dib && dib());
  await montar();
}

// ═════════ 02 · perfil extractivo ═════════
function sumaSeries(lista, { completa = false } = {}) {
  let a0 = 9999, a1 = 0, a1min = 9999;
  lista.forEach((s) => { if (s) { a0 = Math.min(a0, s.a0); const u = ultimoAnio(s) ?? s.a0; a1 = Math.max(a1, u); a1min = Math.min(a1min, u); } });
  if (completa) a1 = Math.min(a1, a1min);
  if (a0 > a1) return null;
  const v = [];
  for (let a = a0; a <= a1; a++) { let x = null; lista.forEach((s) => { const y = valor(s, a); if (y != null) x = (x || 0) + y; }); v.push(x); }
  return { a0, v };
}
function bloquePerfil(caja, ctx) {
  const { agr, fos, min, res } = ctx;
  const piezas = [];
  const aB = I.prod.get('fam:biomasa')?.a1_bueno?.produccion ?? 2023, aF = I.prod.get('fam:fosiles')?.a1_bueno?.produccion ?? 2024;
  if (agr?.productos['fam:biomasa']?.produccion) {
    // grupos FAOSTAT de cultivos primarios (agregados del visor, misma unidad), los seis mayores y el resto
    const grupos = Object.entries(agr.productos).filter(([pid, fl]) => pid.startsWith('agg:fao:') && fl.produccion)
      .map(([pid, fl]) => { const u = ultimoAnio(fl.produccion) ?? aB; return [pid, fl, d3.sum(d3.range(u - 9, u + 1), (a) => valor(fl.produccion, a) || 0)]; })
      .sort((a, b) => b[2] - a[2]);
    const top = grupos.slice(0, 6), resto = grupos.slice(6);
    const capas = top.map(([pid, fl], i) => ({ pid, nombre: I.prod.get(pid).nombre, color: CAT[i], s: fl.produccion }));
    if (resto.length) capas.push({ nombre: `Otros ${resto.length} grupos`, color: '#c9c4b8', s: sumaSeries(resto.map(([, fl]) => fl.produccion)), pids: resto.map(([p]) => p) });
    const sB = agr.productos['fam:biomasa'].produccion;
    const [a0] = rango([sB]);
    const total = { nombre: 'Total de cultivos primarios', s: sB };
    piezas.push({ tit: `${enlP('fam:biomasa', 'Biomasa agraria')}, por grupos de cultivos`,
      sub: (lg) => `Cosecha de los cultivos primarios en toneladas de peso en fresco, por grupos de FAOSTAT: los seis mayores de la última década y el resto${lg ? '; en escala logarítmica cada grupo es una línea y el total, la línea en tinta (las áreas apiladas, en «lineal»)' : ''}.`,
      ley: (lg) => [...capas, ...(lg ? [{ nombre: total.nombre, color: '#14181d' }] : [])],
      f: (el) => dibujarApiladas(el, { capas, a0, a1: aB, unidad: 't', alto: altoGraf(1, 40), sombra: sB, total, log: LOG }) });
  }
  if (fos?.productos['fam:fosiles']?.produccion) {
    const capas = COMB.filter(([pid]) => fos.productos[pid]?.produccion).map(([pid, n, c]) => ({ pid, nombre: n, color: c, s: fos.productos[pid].produccion }));
    const cons0 = fos.productos['fam:fosiles']?.consumo;
    const aC = cons0 ? ctx.fosCompleto('consumo', Math.min(aF, ultimoAnio(cons0) ?? aF)) : null;
    const cons = cons0 ? { a0: cons0.a0, v: cons0.v.slice(0, aC - cons0.a0 + 1), e: cons0.e?.slice(0, aC - cons0.a0 + 1) } : null;
    const sF = fos.productos['fam:fosiles'].produccion;
    const [a0] = rango([sF, cons]);
    const total = { nombre: 'Extracción de los tres', s: sF };
    const linea = cons ? { nombre: 'Consumo aparente', corto: 'consumo ap.', s: cons, color: '#14181d', colorLog: '#6a4ce2' } : null;
    piezas.push({ tit: `${enlP('fam:fosiles', 'Combustibles fósiles')}, por combustible`,
      sub: (lg) => (lg ? 'Extracción de carbón, petróleo y gas en petajulios, cada uno una línea, y la de los tres en tinta (las áreas apiladas, en «lineal»); a trazos, el consumo aparente de los tres (cálculo de la base).'
        : 'Extracción de carbón, petróleo y gas en petajulios; la línea a trazos es el consumo aparente de los tres (cálculo de la base).'),
      ley: (lg) => [...capas, ...(lg ? [{ nombre: total.nombre, color: '#14181d' }] : []), ...(cons ? [{ nombre: 'Consumo aparente', color: lg ? linea.colorLog : '#14181d', guion: true }] : [])],
      f: (el) => dibujarApiladas(el, { capas: capas.map((c) => ({ ...c, corto: c.nombre.toLowerCase() })), a0, a1: aF, unidad: 'PJ', alto: altoGraf(1, 40), sombra: sF, total, linea, log: LOG }) });
  }
  if (min) {
    const big = principales(ctx, 'minerales', piezas.length ? 4 : 6);
    big.forEach((r) => {
      const p = I.prod.get(r.pid), fl = min.productos[r.pid];
      const ss = [fl.produccion, fl.exportaciones, fl.importaciones];
      const [a0, a1] = rango(ss);
      const a1b = Math.min(a1, p.a1_bueno?.produccion ?? a1);
      const series = [{ nombre: 'Producción', corto: 'producción', color: C[p.familia], s: fl.produccion, ancho: 2.2 },
        ...(fl.exportaciones ? [{ nombre: 'Exportaciones', corto: 'exportación', color: '#14181d', s: fl.exportaciones, ancho: 1.4 }] : []),
        ...(fl.importaciones ? [{ nombre: 'Importaciones', corto: 'importación', color: '#8a8f98', s: fl.importaciones, ancho: 1.4 }] : [])];
      piezas.push({ tit: enlP(r.pid, p.nombre), sub: `${esc(p.detalle || p.base_fisica)} · ${p.unidad === 't' ? 'toneladas' : p.unidad}. Llegó a ser el ${pct(r.max, 0)} del mundo (${r.amax}).`,
        ley: series.map((s) => ({ nombre: s.nombre, color: s.color })), f: (el) => dibujarLineas(el, { series, a0, a1: Math.max(a0 + 3, a1b), unidad: p.unidad, alto: altoGraf(2, 20), sombra: fl.produccion, log: LOG }) });
    });
  }
  if (!piezas.length) { caja.insertAdjacentHTML('beforeend', '<p class="vacio">Este territorio no tiene series de extracción en las bases.</p>'); return; }
  const rej = document.createElement('div'); rej.className = 'par'; caja.append(rej);
  piezas.forEach((pz) => {
    const d = document.createElement('div');
    d.innerHTML = grafica(pz.tit, typeof pz.sub === 'function' ? '' : pz.sub, '');
    const g = d.firstElementChild;
    rej.append(g);
    const l = g.querySelector('.lienzo');
    // la leyenda y el subtítulo cambian con la escala (en logarítmica, las áreas apiladas pasan a líneas)
    let lgAntes = null;
    const cabecera = () => {
      if (lgAntes === LOG) return;
      lgAntes = LOG;
      const ley = typeof pz.ley === 'function' ? pz.ley(LOG) : pz.ley;
      g.querySelector('.g-cab .leyenda')?.remove();
      g.querySelector('.g-cab').insertAdjacentHTML('beforeend', `<div class="leyenda">${ley.map((c) => `<span><i class="${c.guion ? 'guion' : ''}" style="--c:${c.color}"></i>${c.pid ? enlP(c.pid, c.nombre) : esc(c.nombre)}</span>`).join('')}</div>`);
      if (typeof pz.sub === 'function') g.querySelector('.g-sub').innerHTML = pz.sub(LOG);
    };
    registrar(() => { cabecera(); pz.f(l); });
  });
  if (res.familias?.biomasa?.pe || res.familias?.fosiles?.pe) {
    const parte = (fam) => { const f = res.familias?.[fam]; if (!f?.pe) return ''; const s = { a0: f.a0, v: f.pe }; return [1870, 1900, 1930, 1960, 1990, 2020].filter((a) => valor(s, a) != null).map((a) => `${a}: <b>${pct(valor(s, a), 0)}</b>`).join(' · '); };
    caja.insertAdjacentHTML('beforeend', `<p class="nota">Parte estimada por la base, en volumen. ${res.familias?.biomasa?.pe ? `Biomasa: ${parte('biomasa')}. ` : ''}${res.familias?.fosiles?.pe ? `Fósiles: ${parte('fosiles')}.` : ''} Con «señalar lo estimado» se sombrean los años en que la base marca el total como estimado (la parte estimada pesa la mitad o más).</p>`);
  }
}

// ═════════ 03 · peso en el mundo ═════════
function bloquePeso(caja, ctx) {
  const filas = ctx.pesos.slice(0, 12);
  if (!filas.length) { caja.insertAdjacentHTML('beforeend', '<p class="vacio">Sin series de extracción con total mundial.</p>'); return; }
  const el = document.createElement('div'); el.className = 'pesos'; caja.append(el);
  el.innerHTML = filas.map((r, i) => {
    const p = I.prod.get(r.pid);
    return `<div class="peso" style="--c:${C[p.familia]}"><div class="nom">${enlP(r.pid, p.nombre)}</div><div class="det">${esc(p.detalle || p.categoria || '')}</div>
      <div class="max">${pct(r.max, r.max < 0.1 ? 1 : 0)}<small>en ${r.amax}</small></div>
      <div class="hoy">${r.aU ? `${pq(r.ultimo)} en ${r.aU}` : ''} · <a href="${urlS(r.pid, 'produccion', ctx.id)}">serie</a> · <button type="button" class="enl-b" data-pid="${esc(r.pid)}">frente al mundo</button></div><div class="mini" id="pm${i}"></div></div>`;
  }).join('');
  registrar(() => filas.forEach((r, i) => {
    const c = document.getElementById(`pm${i}`); if (!c) return;
    const w = Math.max(120, c.clientWidth || 200);
    miniSerie(c, r.serie, { color: C[I.prod.get(r.pid).familia], ancho: w, alto: 30 });
  }));
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-pid]'); if (!b) return;
    const pid = b.dataset.pid, caja1 = document.getElementById('f-mundo');
    let bt = caja1.querySelector(`[data-pa="rec"] button[data-k="${CSS.escape(pid)}"]`);
    if (!bt) { const sel = caja1.querySelector('#m-otro'); if (sel && [...sel.options].some((o) => o.value === pid)) { sel.value = pid; sel.dispatchEvent(new Event('change')); } }
    else bt.click();
    caja1.scrollIntoView({ behavior: 'smooth' });
  });
}
function miniSerie(cont, s, { color, ancho, alto }) {
  cont.innerHTML = '';
  if (!s) return;
  const vals = s.v.map((v, i) => [s.a0 + i, v]).filter(([, v]) => v != null);
  if (!vals.length) return;
  const svg = d3.select(cont).append('svg').attr('viewBox', `0 0 ${ancho} ${alto}`).attr('width', '100%').attr('height', alto);
  const x = d3.scaleLinear([1850, 2025], [1, ancho - 1]), y = d3.scaleLinear([0, d3.max(vals, (d) => d[1]) || 1], [alto - 1, 2]);
  const pts = s.v.map((v, i) => [s.a0 + i, v]);
  svg.append('path').attr('d', d3.area().defined((d) => d[1] != null).x((d) => x(d[0])).y0(alto - 1).y1((d) => y(d[1]))(pts)).attr('fill', color).attr('opacity', 0.16);
  svg.append('path').attr('d', d3.line().defined((d) => d[1] != null).x((d) => x(d[0])).y((d) => y(d[1]))(pts)).attr('fill', 'none').attr('stroke', color).attr('stroke-width', 1.4);
}

// ═════════ 04 · minerales ═════════
function bloqueMinerales(caja, ctx) {
  const { min } = ctx;
  const filas = [];
  for (const [pid, fl] of Object.entries(min.productos)) {
    const p = I.prod.get(pid);
    if (!p || !fl.produccion || !p.extraccion || p.agregado_visor) continue;
    const s = fl.produccion, r = ctx.pesos.find((q) => q.pid === pid), u = ultimoAnio(s);
    let amx = s.a0, vmx = -1;
    s.v.forEach((v, i) => { if (v != null && v > vmx) { vmx = v; amx = s.a0 + i; } });
    filas.push({ pid, p, s, r, u, amx, vmx });
  }
  filas.sort((a, b) => (b.r?.max || 0) - (a.r?.max || 0));
  const CORTE = 12;
  caja.insertAdjacentHTML('beforeend', `<div class="tabla-desliza"><table class="datos" id="tabla-min"><thead><tr><th>Mineral</th><th>Base física</th><th>Años</th><th class="n">Máximo</th><th class="n">Último</th>
    <th class="n">Mayor parte del mundo</th><th>Serie</th><th>Procedencia</th><th></th></tr></thead><tbody>${filas.map((f, i) => `
    <tr class="clic${i >= CORTE ? ' oculta' : ''}" data-pid="${esc(f.pid)}"><td>${enlP(f.pid, f.p.nombre)}</td><td class="nota">${esc(f.p.base_fisica || '')}${f.p.unidad !== 't' ? ' · ' + f.p.unidad : ''}</td>
    <td class="mono nota">${f.s.a0 + f.s.v.findIndex((v) => v != null)}–${f.u}</td><td class="n">${cantidad(f.vmx, f.p.unidad)} <span class="nota">${f.amx}</span></td>
    <td class="n">${cantidad(valor(f.s, f.u), f.p.unidad)} <span class="nota">${f.u}</span></td><td class="n">${f.r ? `${pct(f.r.max, f.r.max < 0.1 ? 1 : 0)} <span class="nota">${f.r.amax}</span>` : '—'}</td>
    <td><span class="mini-t" data-i="${i}"></span></td><td><span class="barra-e" data-i="${i}"></span></td><td><a class="nota" href="${urlS(f.pid, 'produccion', ctx.id)}">serie</a></td></tr>`).join('')}</tbody></table></div>
    ${filas.length > CORTE ? `<button class="boton" id="ver-min" type="button">Ver los ${filas.length} minerales</button>` : ''}`);
  const tb = caja.querySelector('#tabla-min');
  filas.forEach((f, i) => {
    miniSerie(tb.querySelector(`.mini-t[data-i="${i}"]`), f.s, { color: C[f.p.familia], ancho: 130, alto: 24 });
    const c = {}; let n = 0;
    for (const e of f.s.e || '') if (e !== '.') { c[e] = (c[e] || 0) + 1; n++; }
    tb.querySelector(`.barra-e[data-i="${i}"]`).innerHTML = `<span class="barra-estados">${'ordezc'.split('').filter((e) => c[e]).map((e) => `<i style="flex:${c[e]};background:${ESTADO[e].c}" title="${ESTADO[e].t}: ${c[e]} años"></i>`).join('')}</span>`;
  });
  caja.querySelector('#ver-min')?.addEventListener('click', (ev) => { tb.querySelectorAll('tr.oculta').forEach((r) => r.classList.remove('oculta')); ev.target.remove(); });
  tb.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) return;
    const tr = ev.target.closest('tr.clic');
    if (tr) { const sel = document.getElementById('sel-prod'); sel.value = tr.dataset.pid; sel.dispatchEvent(new Event('change')); document.getElementById('f-com').scrollIntoView({ behavior: 'smooth' }); }
  });
}

// ═════════ 05 · comercio y consumo aparente ═════════
function bloqueComercio(caja, ctx) {
  const { todos, id } = ctx;
  const opciones = Object.entries(todos).filter(([pid, fl]) => I.prod.has(pid) && Object.keys(fl).length >= 2)
    .map(([pid, fl]) => { const p = I.prod.get(pid); const s = fl.produccion || fl.exportaciones || fl.importaciones; const u = ultimoAnio(s) ?? 2020;
      return [pid, p, d3.sum(d3.range(u - 9, u + 1), (a) => (valor(fl.produccion, a) || 0) + (valor(fl.exportaciones, a) || 0) + (valor(fl.importaciones, a) || 0))]; });
  if (!opciones.length) { caja.insertAdjacentHTML('beforeend', '<p class="vacio">Sin series de comercio.</p>'); return; }
  const grupos = d3.group(opciones, ([, p]) => p.base);
  const def = opciones.find(([q]) => q === ctx.pidMundo) || ['fam:biomasa', 'fam:fosiles'].map((p) => opciones.find(([q]) => q === p)).find(Boolean)
    || [...opciones].sort((a, b) => b[2] - a[2])[0];
  caja.insertAdjacentHTML('beforeend', `<div class="controles"><select id="sel-prod" aria-label="Producto">${['fosiles', 'minerales', 'agricultura'].filter((b) => grupos.has(b)).map((b) => `<optgroup label="${mayus(etiquetaBase(b))}">${
    grupos.get(b).sort((a, c) => (c[1].agregado_visor ? 1 : 0) - (a[1].agregado_visor ? 1 : 0) || c[2] - a[2]).map(([pid, p]) => `<option value="${esc(pid)}">${esc(p.nombre)}${p.detalle && p.base === 'minerales' ? ' · ' + esc(p.detalle.slice(0, 50)) : ''}</option>`).join('')}</optgroup>`).join('')}</select>
    <span id="com-enl"></span></div><div class="par par-ancho" id="com-par"></div>`);
  const sel = caja.querySelector('#sel-prod');
  sel.value = def[0];
  const par = caja.querySelector('#com-par');
  par.innerHTML = grafica('Producción, comercio y consumo aparente', '', '') + grafica('Saldos y cocientes', '', pastillas('coc', [['saldo', 'saldo físico'], ['exp', 'exportado ÷ producido'], ['dep', 'importado ÷ consumo']], 'saldo'));
  const [g1, g2] = par.querySelectorAll('.grafica');
  let coc = 'saldo';
  const dib = () => {
    const pid = sel.value, fl = todos[pid], p = I.prod.get(pid);
    caja.querySelector('#com-enl').innerHTML = `${enlP(pid, `Estudio de ${p.nombre.toLowerCase()} →`)} <a class="enl-s" href="${urlS(pid, 'exportaciones', id)}">Abrir en Series →</a>`;
    const series = [['produccion', 'Producción', C[p.familia], 2.2], ['exportaciones', 'Exportaciones', '#14181d', 1.6],
      ['importaciones', 'Importaciones', '#8a8f98', 1.6], ['consumo', 'Consumo aparente', '#6a4ce2', 1.8]]
      .filter(([f]) => fl[f]).map(([f, n, c, g]) => ({ nombre: n, corto: n.replace(' aparente', ' ap.').toLowerCase(), color: c, s: fl[f], ancho: g, guion: f === 'consumo' ? '6 2' : null }));
    const [r0, r1] = rango(series.map((x) => x.s));
    let a1 = Math.min(r1, Math.max(...Object.keys(fl).map((f) => p.a1_bueno?.[f] ?? r1)));
    if (pid === 'fam:fosiles') a1 = Math.min(...['produccion', 'consumo'].filter((f) => fl[f]).map((f) => ctx.fosCompleto(f, a1)));
    g1.querySelector('.leyenda')?.remove();
    g1.querySelector('.g-cab').insertAdjacentHTML('beforeend', leyenda(series.map((s) => [s.nombre, s.color, s.guion ? 'guion' : ''])));
    const alto = altoGraf(1, 60);
    dibujarLineas(g1.querySelector('.lienzo'), { series, a0: r0, a1: Math.max(r0 + 3, a1), unidad: p.unidad, alto, sombra: fl.produccion || fl.exportaciones, log: LOG });
    // saldo (X − M) o cocientes, cálculo del visor sobre las cifras de la base
    let s, enc, fmtE, fmtT, sub;
    const X = fl.exportaciones, M = fl.importaciones, P = fl.produccion, Cn = fl.consumo;
    const op = (f) => { const v = []; for (let a = r0; a <= a1; a++) v.push(f(a)); return { a0: r0, v }; };
    if (coc === 'saldo') {
      s = op((a) => { const x = valor(X, a), m = valor(M, a); return x == null && m == null ? null : (x || 0) - (m || 0); });
      sub = 'Exportaciones − importaciones. Por encima de cero sale más de lo que entra.'; fmtT = (v) => cantidad(v, p.unidad); enc = null; fmtE = null;
    } else if (coc === 'exp') {
      s = op((a) => { const x = valor(X, a), q = valor(P, a); return x != null && q > 0 ? x / q : null; });
      sub = 'Exportaciones ÷ producción del mismo año: cuánto de lo que extrae sale del país (puede pasar del 100 % si reexporta).'; enc = '%'; fmtE = (v) => num(v * 100, 0); fmtT = (v) => pct(v, 1);
    } else {
      s = op((a) => { const m = valor(M, a), c = valor(Cn, a); return m != null && c > 0 ? m / c : null; });
      sub = 'Importaciones ÷ consumo aparente del mismo año: cuánto de lo que consume viene de fuera.'; enc = '%'; fmtE = (v) => num(v * 100, 0); fmtT = (v) => pct(v, 1);
    }
    g2.querySelector('.g-sub').textContent = sub;
    dibujarLineas(g2.querySelector('.lienzo'), { series: [{ nombre: coc === 'saldo' ? 'Saldo físico' : coc === 'exp' ? 'Exportado ÷ producido' : 'Importado ÷ consumo', color: '#14181d', s, ancho: 2 }],
      a0: r0, a1: Math.max(r0 + 3, a1), unidad: p.unidad, alto, enc, fmtEje: fmtE, fmtTip: fmtT, vacio: 'Este producto no tiene los dos términos del cociente.' });
  };
  sel.addEventListener('change', dib);
  par.querySelector('[data-pa="coc"]').addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    coc = b.dataset.k; par.querySelectorAll('[data-pa="coc"] button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    dib();
  });
  registrar(dib);
}

// ═════════ 06 · cuentas MFA del IRP ═════════
async function bloqueMFA(caja, ctx) {
  const { res } = ctx;
  const W = await cargar('data/mfa_irp_mundo.json').catch(() => null);
  const cats = [['biomasa', 'Biomasa'], ['metales', 'Menas metálicas'], ['minerales', 'Minerales no metálicos'], ['fosiles', 'Combustibles fósiles']].filter(([c]) => res.mfa_irp[c]);
  const rej = document.createElement('div'); rej.className = 'par'; caja.append(rej);
  cats.forEach(([c, n]) => {
    const d = res.mfa_irp[c];
    const series = [{ nombre: 'Extracción (IRP)', corto: 'extracción', color: C[c], s: d.extraccion, ancho: 2.2 }, { nombre: 'Consumo doméstico (IRP)', corto: 'consumo', color: '#14181d', s: d.consumo, guion: '6 2', ancho: 1.6 }];
    if (c === 'biomasa' && res.familias?.biomasa) series.push({ nombre: 'Cultivos primarios (base agraria)', corto: 'cultivos', color: '#8a8f98', s: res.familias.biomasa, ancho: 1.6 });
    const cuota = W?.[c]?.extraccion ? (a) => { const v = valor(d.extraccion, a), w = valor(W[c].extraccion, a); return v != null && w ? ` <span class="gris">(${pq(v / w)} de la extracción mundial del IRP)</span>` : ''; } : null;
    if (cuota) series[0].extra = cuota;
    const tmp = document.createElement('div');
    tmp.innerHTML = grafica(n, '');
    const g = tmp.firstElementChild;
    g.querySelector('.g-cab').insertAdjacentHTML('beforeend', leyenda(series.map((s) => [s.nombre, s.color, s.guion ? 'guion' : ''])));
    rej.append(g);
    registrar(() => dibujarLineas(g.querySelector('.lienzo'), { series, a0: 1970, a1: 2019, unidad: 't', alto: altoGraf(2, 20), log: LOG }));
  });
}

// ═════════ 07 · wiki ═════════
// Las fichas escritas de cada base, con el componente compartido js/wiki.js (el mismo que la metodología). Los minerales
// del prototipo se ordenan por la mayor parte del mundo que llegó a tener cada serie.
async function bloqueWiki(caja, ctx) {
  const { t } = ctx;
  const w = await pintarWiki(caja, ctx.id, {
    orden: new Map(ctx.pesos.map((r) => [r.pid, r.max])),
    mientras: {
      fos: () => `Mientras tanto, las series de ${esc(t.nombre)} y su procedencia año a año están en «perfil extractivo» y «calidad del dato».`,
      min: () => `La procedencia año a año de los minerales de ${esc(t.nombre)} está en «calidad del dato».`,
    },
  });
  DIB.add(() => w.redibujar());
}

// ═════════ 08 · calidad del dato ═════════
function bloqueCalidad(caja, ctx) {
  const { agr, fos, min, t } = ctx;
  const filas = [];
  const FL = [['produccion', 'producción'], ['importaciones', 'importaciones'], ['exportaciones', 'exportaciones'], ['consumo', 'consumo aparente']];
  if (agr?.productos['fam:biomasa']) FL.forEach(([f, n]) => { const s = agr.productos['fam:biomasa'][f]; if (s) filas.push({ nombre: `Biomasa agraria · ${n}`, s, href: urlS('fam:biomasa', f, t.id) }); });
  if (fos) COMB.forEach(([pid, nom]) => FL.forEach(([f, n]) => { const s = fos.productos[pid]?.[f]; if (s) filas.push({ nombre: `${nom} · ${n}`, s, href: urlS(pid, f, t.id) }); }));
  if (min) {
    principales(ctx, 'minerales', filas.length ? 10 : 22).forEach((r) => filas.push({ nombre: `${I.prod.get(r.pid).nombre} · producción`, s: min.productos[r.pid].produccion, href: urlS(r.pid, 'produccion', t.id) }));
  }
  if (agr) {
    principales(ctx, 'agricultura', 4).forEach((r) => filas.push({ nombre: `${I.prod.get(r.pid).nombre} · producción`, s: agr.productos[r.pid].produccion, href: urlS(r.pid, 'produccion', t.id) }));
  }
  if (!filas.length) { caja.insertAdjacentHTML('beforeend', '<p class="vacio">Sin series.</p>'); return; }
  let a0 = 2025;
  filas.forEach((f) => { const i = f.s.v.findIndex((v) => v != null); if (i >= 0) a0 = Math.min(a0, f.s.a0 + i); });
  caja.insertAdjacentHTML('beforeend', `<div class="leyenda">${'ordezc'.split('').map((e) => `<span><i style="--c:${ESTADO[e].c}"></i>${ESTADO[e].t}</span>`).join('')}</div><div class="grafica"><div class="lienzo"></div></div>
    <p class="nota">Pulsa el nombre de una serie para abrirla en Series. ${ctx.t.ficha_min ? 'Los tramos de minerales por fuente están en la wiki (prototipo).' : ''}</p>`);
  const l = caja.querySelector('.lienzo');
  registrar(() => dibujarTiras(l, filas, { a0: Math.max(1850, a0), a1: 2025 }));
}

// ═════════ 09 · fuentes ═════════
function bloqueFuentes(caja, ctx) {
  const { res, L, t } = ctx;
  const html = [];
  for (const b of ['minerales', 'fosiles', 'agricultura']) {
    const lote = L[b];
    if (!lote) continue;
    const c = {};
    for (const [pid, fl] of Object.entries(lote.productos)) { if (I.prod.get(pid)?.agregado_visor) continue; for (const s of Object.values(fl)) if (s?.e) for (const e of s.e) if (e !== '.') c[e] = (c[e] || 0) + 1; }
    const n = d3.sum(Object.values(c));
    const fu = listaFuentesHTML(res.fuentes?.[b] || []);
    html.push(`<div class="grafica fuente-base"><div class="g-cab"><p class="g-titulo">${mayus(etiquetaBase(b))}</p></div>
      <p class="g-sub">${num(n)} cifras (serie × año) de ${esc(t.nombre)}: ${'ordezc'.split('').filter((e) => c[e]).map((e) => `${ESTADO[e].t} <b>${pct(c[e] / n, 1)}</b>`).join(' · ')}</p>
      <div class="barra-grande">${'ordezc'.split('').filter((e) => c[e]).map((e) => `<i style="flex:${c[e]};background:${ESTADO[e].c}" title="${ESTADO[e].t}: ${num(c[e])} (${pct(c[e] / n, 1)})"></i>`).join('')}</div>
      ${fu.length ? `<p class="nota">Fuentes de las cifras observadas (${fu.length}):</p><ul class="fuentes-lista">${fu.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}
      ${b === 'minerales' && t.ficha_min ? '<div id="tabla-fuentes-min"></div>' : ''}</div>`);
  }
  caja.insertAdjacentHTML('beforeend', `<p class="lede">Todas las fuentes que dan alguna cifra observada de esta ficha, por base, y la parte de sus cifras que es observada, derivada o estimada.</p><div class="par">${html.join('')}</div>
    <p class="nota">Los nombres de las fuentes salen de los registros de fuentes de cada base; las citas completas, con su edición, están en la metodología de cada base. <a href="metodo.html">Cómo se hizo VETA →</a></p>`);
  if (t.ficha_min) tablaFuentesMin(t.id);
}
async function tablaFuentesMin(tid) {
  const el = document.getElementById('tabla-fuentes-min');
  const F = el && await cargar(`data/fichas/minerales/${tid}.json`).catch(() => null);
  if (!F) return;
  const { porF } = resumenTramos(F, I);
  el.innerHTML = `<p class="nota">Según el prototipo de ficha de minerales (wiki), años-serie de producción que da cada fuente:</p><div class="tabla-desliza"><table class="datos"><thead><tr><th>Fuente</th><th>Años</th><th class="n">Series</th><th class="n">Años-serie</th><th class="n">Observados</th></tr></thead><tbody>${
    [...porF.entries()].sort((a, b) => b[1].n - a[1].n).map(([f, u]) => `<tr><td>${fuenteHTML(f)}</td><td class="mono nota">${u.d}–${u.h}</td><td class="n">${u.series.size}</td><td class="n">${num(u.n)}</td><td class="n">${pct(u.obs / u.n, 0)}</td></tr>`).join('')}</tbody></table></div>`;
}

// ═════════ 10 · fronteras ═════════
function bloqueFronteras(caja, ctx, contiene, parteDe) {
  const { t } = ctx;
  const partes = [];
  if (t.tipo !== 'pais') {
    partes.push(`<p>${esc(t.nombre)} es un territorio de la base de minerales tal como lo publicaron las fuentes de su época. Sus cifras no se reparten entre los países de hoy ni se suman a ellos.</p>`);
    if (contiene.length) partes.push(`<p>Corresponde, en todo o en parte, a los países de hoy: ${contiene.map((m) => (I.terr.has(m) ? `<a class="chip" href="pais.html?id=${m}">${esc(I.terr.get(m).nombre)}</a>` : `<span class="chip">${esc(m)}</span>`)).join(' ')}</p>`);
    partes.push(`<p class="nota">El mapa de la cabecera resalta esos países de hoy solo para situarla.</p>`);
  } else {
    partes.push(`<p>La base agraria y la de fósiles dan las cifras de ${esc(t.nombre)} en sus fronteras de hoy: cuando el país no existía, la base reparte o estima la parte de su territorio actual y lo marca como estimado. La base de minerales sigue a las fuentes: cuando el territorio formaba parte de otra entidad, la cifra está en esa entidad.</p>`);
    if (parteDe.length) partes.push(`<p>Entidades históricas de la base de minerales que incluyen ${esc(t.nombre)}: ${parteDe.map((x) => `<a class="chip" href="pais.html?id=${encodeURIComponent(x.id)}">${esc(x.nombre)}</a>`).join(' ')}</p>`);
    if (t.ficha_fos) partes.push(`<p class="nota">La ficha de fósiles de la wiki detalla, combustible por combustible, qué territorio cubre cada tramo de años.</p>`);
  }
  caja.insertAdjacentHTML('beforeend', `<div class="fronteras">${partes.join('')}</div>`);
}

// ───────── arranque (al final: las constantes de arriba ya existen) ─────────
if (!idPedido || !I.terr.has(idPedido)) await selector();
else await ficha(idPedido);
window.__veta.listo = true;

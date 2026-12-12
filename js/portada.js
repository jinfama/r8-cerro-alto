// Saldos físicos del atlas. Conservamos ambos términos de cada saldo y las ausencias.
// El mercado común es simbólico. No se atribuye una compra a un vendedor concreto.
import { crearVenas, TEMAS } from './venas3d.js';
import { iconoSVG } from './iconos.js';
import { cabecera, idx, producto, mfaIrp, valor, estado, cantidad, pct, num, tip, esc,
  param, ponerParam, REGION_ES, aviso, origenDato, estadoDato } from './comun.js';

cabecera('index.html');
const ESTILO = Object.hasOwn(TEMAS, param('estilo')) ? param('estilo') : 'd';
const TEMA = TEMAS[ESTILO];
document.body.classList.add('estilo-' + ESTILO);
const $ = s => document.querySelector(s);
const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const url = encodeURIComponent;
const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const tinta = clave => getComputedStyle(document.body).getPropertyValue('--' + clave).trim();
const COLOR_RAIZ = tinta('blood'), COLOR_RAMA = tinta('light');
const I = await idx().catch(e => {
  $('#fallo').hidden = false;
  $('#fallo').textContent = 'No se pudo leer el índice. Recarga la página para volver a intentarlo.';
  throw e;
});

const RECURSOS = [
  { g: 'Metales', items: [
    { r: 'min:copper__refined', n: 'Cobre', d: 'cobre refinado' },
    { r: 'min:tin__refined', n: 'Estaño', d: 'estaño refinado' },
    { r: 'min:iron__ore', n: 'Hierro', d: 'mena y concentrado de hierro, masa bruta' },
    { r: 'min:aluminium__ore', n: 'Bauxita', d: 'mena de aluminio, masa bruta' },
    { r: 'min:gold__metal', n: 'Oro', d: 'oro metal sin labrar o semilabrado' },
  ] },
  { g: 'Minerales', items: [
    { r: 'min:sodium_nitrate__crude', n: 'Nitrato', d: 'nitrato sódico natural, masa bruta' },
    { r: 'min:phosphate__crude', n: 'Fosfato', d: 'roca fosfórica, masa bruta' },
  ] },
  { g: 'Fósiles', items: [
    { r: 'fos:coal', n: 'Carbón', d: 'energía primaria, petajulios' },
    { r: 'fos:oil', n: 'Petróleo', d: 'energía primaria, petajulios' },
    { r: 'fos:gas', n: 'Gas', d: 'energía primaria, petajulios' },
    { r: 'fam:fosiles', n: 'Todos', t: 'Todos los fósiles', d: 'carbón + petróleo + gas, petajulios' },
  ] },
  { g: 'Biomasa', items: [
    { r: 'agr:656', n: 'Café', d: 'café verde' },
    { r: 'agr:162', n: 'Azúcar', d: 'azúcar en bruto de caña o remolacha' },
    { r: 'agr:836', n: 'Caucho', d: 'caucho natural', hasta: 1960,
      nota: 'Se para en 1960 porque desde 1961 la base registra casi todo el comercio de caucho en otra partida («caucho natural, comercio»), que no se empalma aquí.' },
    { r: 'agr:661', n: 'Cacao', d: 'cacao en grano' },
    { r: 'fam:biomasa', n: 'Cultivos', t: 'Biomasa agraria', d: 'cultivos primarios, toneladas' },
  ] },
  { g: 'Todo', items: [
    { r: 'irp', n: 'Materiales (IRP)', t: 'Todos los materiales', d: 'cuentas de materiales del IRP (ONU), toneladas' },
  ] },
];
const REC = new Map(RECURSOS.flatMap((g) => g.items.map((it) => [it.r, { ...it, grupo: g.g }])));
const DEF = 'min:copper__refined';
const MINA = new Map([['min:copper__refined','min:copper__mine_content'],['min:tin__refined','min:tin__mine_content'],['min:gold__metal','min:gold__mine_content']]);
const LECTURAS = {
  'min:copper__refined':'El cobre sale. Las escombreras se quedan. ¿Quién asume los costes que la balanza comercial deja fuera?',
  'min:gold__metal':'¿Cuánta roca se mueve para que viaje un kilo de oro? El peso del metal que cruza la frontera oculta el de los residuos.',
  'min:tin__refined':'Las fundiciones pueden importar la mena. ¿Dónde se acumula el valor y dónde quedan los residuos de la mina?',
  'agr:656':'El café recorre miles de kilómetros. ¿Qué parte del precio de una taza vuelve a quienes cultivaron el grano?',
  'agr:661':'¿Dónde se cultiva el cacao y dónde se vende el chocolate? ¿Quién fija el precio que recibe el productor?',
  'agr:836':'Las fábricas demandaban caucho. ¿Qué formas de trabajo impusieron las empresas que controlaban la cosecha?',
  'agr:162':'El azúcar viajaba en barcos. ¿Cómo cambiaron las plantaciones la propiedad de la tierra y las condiciones de trabajo?',
  'fos:oil':'Los puertos y las refinerías también exportan petróleo. ¿Quién decide abrir un pozo y quién convive con sus vertidos?',
  irp:'¿Qué economías dependen del suelo y del subsuelo de otros territorios? El peso de los materiales deja fuera el coste de extraerlos.',
  Fósiles:'La energía alimenta industrias lejos del yacimiento. ¿Qué queda en las regiones de extracción cuando el combustible se agota?',
  Biomasa:'La cosecha cruza la frontera. ¿Quién pierde acceso a la tierra y al agua cuando el campo se especializa en exportar?',
  Minerales:'¿Quién se beneficia de la extracción? El peso que cruza la frontera deja fuera la roca descartada y el agua consumida.'
};
// sectores del círculo: una región del Banco Mundial cada uno (la base de población, como en CHE)
const ORDEN_REG = ['Latin America & Caribbean', 'North America', 'Western Europe', 'Europe & Central Asia',
  'Middle East & North Africa', 'Sub-Saharan Africa', 'South Asia', 'East Asia & Pacific'];
const REG_CORTO = {
  'Latin America & Caribbean': 'América Latina', 'North America': 'Norteamérica', 'Western Europe': 'Europa occidental',
  'Europe & Central Asia': 'Europa del Este y Asia central', 'Middle East & North Africa': 'Oriente Medio y Norte de África',
  'Sub-Saharan Africa': 'África subsahariana', 'South Asia': 'Asia meridional', 'East Asia & Pacific': 'Asia oriental y Pacífico',
  otras: 'Sin región',
};
const IRP_FAM = [['biomasa', 'biomasa'], ['metales', 'metálicos'], ['minerales', 'no metálicos'], ['fosiles', 'fósiles']];

const nombreT = (id) => I.terr.get(id)?.nombre || ({MCO:'Mónaco',SMR:'San Marino'})[id] || id;
const regionDe = (tid) => {
  const t = I.terr.get(tid);
  const r = t?.region_m || I.terr.get(t?.ancla)?.region_m;
  return ORDEN_REG.includes(r) ? r : 'otras';
};
const esAgregado = (tid) => I.terr.get(tid)?.tipo === 'agregado';

// ───────── datos de un recurso ─────────
// Por territorio y año: saldo con dos flujos, estimado (0/1), un solo flujo (0/1).
async function preparar(r) {
  const rec = REC.get(r);
  let unidad = 't', a0, a1, series, mundoX = null, irp = null, produccion = {}, mina = null;
  if (r === 'irp') {
    const m = await mfaIrp();
    a0 = m.anios[0]; a1 = m.anios[m.anios.length - 1];
    irp = m;
    series = {};
    for (const [iso, c] of Object.entries(m.paises)) {
      const suma = (f) => m.anios.map((_, i) => {
        const vs = IRP_FAM.map(([k]) => c[k]?.[f]?.[i]);
        return vs.every(v => v != null) ? d3.sum(vs) : null;
      });
      // el último año del IRP es una proyección, no un dato (metodo.html): se trata como estimado
      const e = m.anios.map((a) => (a === a1 ? 'e' : 'o')).join('');
      series[iso] = { x: { a0, v: suma('exportaciones'), e }, m: { a0, v: suma('importaciones'), e } };
    }
    mundoX = { a0, v: m.anios.map((_, i) => {
      const vs = IRP_FAM.map(([k]) => m.mundo[k]?.exportaciones?.[i]);
      return vs.every(v => v != null) ? d3.sum(vs) : null;
    }) };
  } else {
    const d = await producto(r);
    produccion = d.flujos.produccion || {};
    if (MINA.has(r)) {
      try { mina = (await producto(MINA.get(r))).flujos.produccion; }
      catch { mina = null; }
    }
    const ficha = I.prod.get(r);
    unidad = ficha.unidad;
    const X = d.flujos.exportaciones || {}, M = d.flujos.importaciones || {};
    a1 = Math.min(ficha.a1_bueno?.exportaciones ?? ficha.a1, ficha.a1_bueno?.importaciones ?? ficha.a1);
    if (rec.hasta) a1 = Math.min(a1, rec.hasta);
    series = {};
    for (const tid of new Set([...Object.keys(X), ...Object.keys(M)])) if (!esAgregado(tid)) series[tid] = { x: X[tid], m: M[tid] };
    // primer año con al menos dos exportadores netos y dos importadores netos
    a0 = null;
    for (let a = 1850; a <= a1 && a0 == null; a++) {
      let nx = 0, nm = 0;
      for (const s of Object.values(series)) {
        const x = valor(s.x,a), m = valor(s.m,a);
        if (x == null || m == null) continue;
        if (x > m) nx++;
        if (m > x) nm++;
      }
      if (nx >= 2 && nm >= 2) a0 = a;
    }
    a0 = a0 ?? a1;
    mundoX = d.mundo?.exportaciones || null;
  }
  const nA = a1 - a0 + 1;
  const ids = Object.keys(series);
  const T = ids.map((id) => {
    const s = series[id];
    const net = new Float64Array(nA).fill(NaN), est = new Uint8Array(nA), una = new Uint8Array(nA);
    let alguno = false;
    for (let i = 0; i < nA; i++) {
      const a = a0 + i, x = valor(s.x, a), m = valor(s.m, a);
      if (x == null && m == null) continue;
      alguno = true;
      if (x == null || m == null) { una[i] = 1; continue; }
      net[i] = x - m;
      est[i] = [estado(s.x,a), estado(s.m,a)].some(e => e === 'e' || e === 'z') ? 1 : 0;
    }
    return alguno ? { id, reg: regionDe(id), net, est, una, s } : null;
  }).filter(Boolean);
  const totR = new Float64Array(nA), totM = new Float64Array(nA), nR = new Uint16Array(nA), nM = new Uint16Array(nA);
  for (const t of T) for (let i = 0; i < nA; i++) {
    const v = t.net[i];
    if (v > 0) { totR[i] += v; nR[i]++; } else if (v < 0) { totM[i] -= v; nM[i]++; }
  }
  // venas: territorios con peso (cuota ≥ 1,2 % algún año o entre los seis primeros de algún año); el resto, por región
  const venas = [], miembros = [];
  for (const lado of ['raiz', 'rama']) {
    const sg = lado === 'raiz' ? 1 : -1, tot = lado === 'raiz' ? totR : totM;
    const top = new Set();
    for (let i = 0; i < nA; i++) {
      T.filter((t) => sg * t.net[i] > 0).sort((p, q) => sg * q.net[i] - sg * p.net[i]).slice(0, 6).forEach((t) => top.add(t.id));
    }
    const cand = T.map((t) => {
      let mc = 0;
      for (let i = 0; i < nA; i++) if (sg * t.net[i] > 0 && tot[i] > 0) mc = Math.max(mc, (sg * t.net[i]) / tot[i]);
      return { t, mc };
    }).filter((c) => c.mc > 0).sort((p, q) => q.mc - p.mc);
    const propias = cand.filter((c, k) => top.has(c.t.id) || (c.mc >= 0.012 && k < 70));
    const resto = cand.filter((c) => !propias.includes(c));
    const sectores = [...ORDEN_REG, 'otras'];
    for (const reg of sectores) {
      const aqui = propias.filter((c) => c.t.reg === reg);
      const rr = resto.filter((c) => c.t.reg === reg);
      const lista = aqui.map((c) => ({ id: c.t.id, lado, reg, mc: c.mc, miembros: [c.t] }));
      if (rr.length) lista.push({ id: `resto|${lado}|${reg}`, lado, reg, mc: 0, resto: true, miembros: rr.map((c) => c.t) });
      // posiciones: el mayor en el centro del sector, los demás alternando hacia los bordes; el resto, en un borde
      const n = lista.length, orden = [];
      const mid = (n - 1) / 2;
      for (let k = 0; k < n; k++) orden.push(Math.round(mid + (k % 2 ? 1 : -1) * Math.ceil(k / 2)));
      const usados = new Set(), sitio = [];
      for (let k = 0; k < n; k++) {
        let p = Math.min(n - 1, Math.max(0, orden[k]));
        while (usados.has(p)) p = (p + 1) % n;
        usados.add(p); sitio.push(p);
      }
      lista.forEach((v, k) => { venas.push({ ...v, sector: sectores.indexOf(reg), k: sitio[k], n }); miembros.push(v.miembros); });
    }
  }
  const nV = venas.length;
  const val = new Float32Array(nA * nV), est = new Uint8Array(nA * nV), una = new Uint8Array(nA * nV);
  venas.forEach((v, j) => {
    const sg = v.lado === 'raiz' ? 1 : -1;
    for (let i = 0; i < nA; i++) {
      let s = 0, pe = 0, pu = 0;
      for (const t of v.miembros) {
        const x = sg * t.net[i];
        if (x > 0) { s += x; if (t.est[i]) pe += x; if (t.una[i]) pu += x; }
      }
      val[i * nV + j] = s;
      est[i * nV + j] = pe > 0 ? 1 : 0;
      una[i * nV + j] = s > 0 && pu / s >= 0.5 ? 1 : 0;
    }
  });
  const usaOtras = venas.some((v) => v.reg === 'otras');
  return { r, rec, unidad, a0, a1, nA, T, venas, val, est, una, totR, totM, nR, nM, mundoX, irp, mina, produccion, nSect: usaOtras ? 9 : 8 };
}


// El foco elegido persiste al cambiar de año, incluso si pasa al lado opuesto.
const E = { r: null, D: null, t: 0, jugando: false, escala: param('escala') === 'anual' ? 'anual' : 'fija',
  anioPint: null, fijo: null, sobre: null, enTabla: false };
const anio = () => Math.min(E.D.a1, Math.max(E.D.a0, Math.floor(E.t)));
const cant = x => cantidad(x, E.D.unidad);
const corto = id => nombreT(id).replace(/\s*\(.*\)\s*$/, '');
const actual = () => anio()-E.D.a0;
const top = sg => E.D.T.filter(t => sg*t.net[actual()] > 0).sort((a,b) => sg*(b.net[actual()]-a.net[actual()]));
const cuota = (x,total,n) => n >= 3 && total > 0 ? pct(x/total, 1) : '—';
const neto = x => Number.isFinite(x) ? (x > 0 ? '+' : '') + cant(x) : '—';
const serieURL = (t='') => E.r === 'irp' ? `series.html?tema=mfa&f=saldo&modo=lineas&ter=${url(t||'@hoy')}&a=${anio()}` :
  `series.html?p=${url(E.r)}&f=saldo&a=${anio()}&ter=${url(t || '@hoy')}`;
const paisURL = id => `pais.html?id=${url(id)}` + (E.r === 'irp' ? '#f-mfa' : '&r='+url(E.r)+'&f=exportaciones');
const metodoURL = id => `metodo.html?pais=${url(id)}&base=${({Metales:'min',Minerales:'min',Fósiles:'fos',Biomasa:'agr'})[E.D.rec.grupo] || ''}`;
const enfoque = () => E.sobre || E.fijo;
function resaltar() {
  const id = enfoque(), i = actual();
  const j = id ? E.D.venas.findIndex((v,j) => E.D.val[i*E.D.venas.length+j] > 0 &&
    (v.id === id || (v.resto && v.miembros.some(t => t.id === id && (v.lado==='raiz'?1:-1)*t.net[i]>0)))) : -1;
  venas?.señalar(j >= 0 ? j : null);
}
function elegir(id) {
  E.sobre = null;
  E.fijo = id;
  ponerParam('pais',id);
  tip(null);
  if (id) pausar();
  resaltar();
  mostrarSeleccion();
}
function terminos(t, flujo) {
  const s = t.s[flujo], a = anio(), v = valor(s,a);
  const nombre = flujo==='x' ? 'Exporta' : 'Importa';
  const info = E.r === 'irp' ? (a===2019?'proyección del IRP':'IRP') : estadoDato(I.prod.get(E.r), estado(s,a));
  return `${nombre} <b>${cant(v)}</b> ${esc(v == null ? 'sin cifra' : info)} ${esc(aviso(s,a) || '')}`;
}
function actividad(t) {
  const {mina,produccion,irp} = E.D;
  if (irp) return '';
  const mostrar = (s,pid,titulo) => {
    const v=valor(s,anio());
    if(v==null) return `<p>${titulo} · sin cifra</p>`;
    return `<p>${titulo} <b>${cant(v)}</b> ${esc(estadoDato(I.prod.get(pid),estado(s,anio())))} ${esc(aviso(s,anio()) || '')}</p>`;
  };
  const texto = MINA.has(E.r) ? (mina ? mostrar(mina[t.id],MINA.get(E.r),'Extracción en mina · metal contenido') : '<p>La serie minera no se pudo cargar.</p>') : '';
  const pr = I.prod.get(E.r).flujos.includes('produccion') ?
    mostrar(produccion[t.id],E.r,MINA.has(E.r)?'Producción de refinado':'Producción en el territorio') : '';
  return `<div class="actividad">${texto}${pr}${MINA.has(E.r)?'<p>La mina y la fundición pueden estar en países distintos.</p>':''}</div>`;
}
function mostrarSeleccion() {
  const t = E.D.T.find(t => t.id === E.fijo);
  $('#inspector').hidden = !t;
  document.querySelectorAll('.lado button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.id === E.fijo)));
  if (!t) return;
  const x = t.net[actual()];
  const signo = x>0?'Exportación neta':x<0?'Importación neta':Number.isFinite(x)?'Equilibrio':'Saldo desconocido';
  const grupo = E.D.venas.some(v => v.resto && v.miembros.includes(t) && (v.lado==='raiz'?1:-1)*x>0);
  $('#detalle').innerHTML = `<small>${esc(E.D.rec.t || E.D.rec.n)} · ${anio()}</small>
    <h2>${esc(nombreT(t.id))}</h2><p>${terminos(t,'x')}</p><p>${terminos(t,'m')}</p>
    <p>${signo} <b>${cant(Math.abs(x))}</b>${grupo?'Incluido en el resto de su región.':''}</p>
    ${actividad(t)}
    ${I.terr.has(t.id) ? `<a href="${paisURL(t.id)}">Ficha del país ↗</a>` : ''}
    <a href="${serieURL(t.id)}">${E.r==='irp'?'Series por categoría':'Series'} ↗</a>
    <a href="${fuente(t.id)}">Fuentes ↗</a>`;
}
function sobreVena(info, ev) {
  if (!info || !E.D) { tip(null); E.sobre = null; if (E.D) resaltar(); return; }
  if (info.tipo === 'tronco') {
    E.sobre='__tronco';
    tip(`<b>Mercado mundial · ${anio()}</b><br>Exportación bruta mundial · ${cant(valor(E.D.mundoX,anio()))}<br>Los saldos nacionales no identifican rutas bilaterales.`,ev);
    return;
  }
  const v=E.D.venas[info.i];
  if (!v) return;
  E.sobre=v.id;
  const raiz=v.lado==='raiz', sg=raiz?1:-1, t=v.miembros[0];
  const xs=v.miembros.filter(m=>sg*m.net[actual()]>0);
  const x=d3.sum(xs,m=>sg*m.net[actual()]);
  const titulo=v.resto?'Resto · '+(REGION_ES[v.reg] || REG_CORTO[v.reg]):nombreT(t.id);
  tip(`<b>${esc(titulo)} · ${anio()}</b><br>${raiz?'Exportación':'Importación'} neta · ${cant(x)}
    <br>${v.resto ? num(xs.length)+' territorios' : terminos(t,'x')+'<br>'+terminos(t,'m')}`,ev);
}
let venas;
try {
  if (document.createElement('canvas').getContext('webgl2')) {
    venas = crearVenas($('#venas'), {tema:TEMA, alPasar:sobreVena, alPulsar(inf) {
      if (!inf) return elegir(null);
      if (inf.tipo === 'tronco') return $('#clave').showModal();
      const v = E.D.venas[inf.i];
      if (!v.resto) elegir(v.id === E.fijo ? null : v.id);
      else {
        const ids = v.miembros.filter(t => (v.lado==='raiz'?1:-1)*t.net[actual()]>0);
        if (ids.length) elegir(d3.greatest(ids, t => Math.abs(t.net[actual()])).id);
      }
    }});
    venas.controles.addEventListener('start',()=>{ giro(false); pausar(); });
    venas.renderer.domElement.addEventListener('webglcontextlost',()=> fallo('Se ha interrumpido la vista 3D. La tabla y los saldos siguen disponibles.'));
    venas.renderer.domElement.addEventListener('webglcontextrestored',()=> { $('#fallo').hidden=true; });
  }
} catch (e) { console.warn('Vista 3D no disponible.', e); }
function fallo(msg) { $('#fallo').hidden = false; $('#fallo').textContent = msg; }
if (!venas) {
  fallo('Para ver la escultura hace falta WebGL 2. Puedes explorar los saldos con la línea temporal y la tabla.');
  $('.herramientas').hidden = true;
  $('.escala').hidden = true;
}
function giro(si) {
  if (venas) venas.controles.autoRotate = si;
  $('#girar').setAttribute('aria-pressed',String(si));
}
$('#girar').onclick = () => giro(!venas.controles.autoRotate);
$('#mas').onclick = () => venas.mover(.84);
$('#menos').onclick = () => venas.mover(1.19);
$('#centrar').onclick = () => {giro(false);venas.centrar();elegir(null);};
$('#venas').onkeydown = ev => {
  const op = {ArrowUp:[1,0,-.12],ArrowDown:[1,0,.12],ArrowLeft:[1,-.22],ArrowRight:[1,.22],'+':[.84],'-':[1.19]}[ev.key];
  if (op && venas) {ev.preventDefault();giro(false);venas.mover(...op);}
};
$('#inspector .cerrar').onclick=()=>elegir(null);
document.addEventListener('keydown', ev=>{if(ev.key==='Escape' && E.fijo) elegir(null);});
$('#ayuda').onclick=()=>{pausar();$('#clave').showModal();};
$('#clave .cerrar').onclick=()=>$('#clave').close();
$('#clave').onclick=e=>{if(e.target===$('#clave') && !e.target.matches(':hover')) e.target.close();};
for(const b of document.querySelectorAll('[data-s]')) {
  b.setAttribute('aria-pressed',String(b.dataset.s===ESTILO));
  b.onclick=()=>{ponerParam('estilo',b.dataset.s);ponerParam('anio',anio());location.reload();};
}
function escala(tipo) {
  E.escala=tipo;
  venas?.escala(tipo);
  for (const b of document.querySelectorAll('[data-e]')) b.setAttribute('aria-pressed',String(b.dataset.e===tipo));
}
for (const b of document.querySelectorAll('[data-e]')) b.onclick=()=>{
  escala(b.dataset.e);ponerParam('escala',E.escala==='anual'?'anual':null);
};

// Rótulos con líneas guía ancladas a la geometría, sin confundir los tubos con sus fábricas.
const rot = $('#rotulos');
let anteriorRot = '';
venas?.alCuadro(()=>{
  if(!E.D) return;
  const W=rot.clientWidth, H=rot.clientHeight, mini=W<500, i=actual();
  const pCam = venas.camara.position;
  const key=[W,H,E.r,i,enfoque(),...pCam.toArray().map(x=>x.toFixed(3))].join(':');
  if(key===anteriorRot) return;
  anteriorRot=key;
  const tags = [], rects = [];
  for(const l of ['rama','raiz']) {
    const sg = l==='raiz'?1:-1;
    const mayores=E.D.venas.map((v,j)=>({v,j,valor:sg*v.miembros[0].net[i]}))
      .filter(c=>c.v.lado===l && !c.v.resto && c.valor>0)
      .sort((a,b)=>Number(b.v.id===enfoque())-Number(a.v.id===enfoque()) || b.valor-a.valor);
    const posiciones = mayores.slice(0,mini?2:3).filter(({v})=>!enfoque() || v.id===enfoque())
      .map(m=>{
        const pt=venas.punta(m.j);
        return {...m,p:venas.aPantalla(pt.x,pt.y,pt.z)};
      }).filter(({p})=>p.delante && p.x>=0 && p.x<=W && p.y>=0 && p.y<=H)
      .sort((a,b)=>a.p.x-b.p.x);
    for(const [k,{v,valor:x,p}] of posiciones.entries()) {
      const nom=corto(v.id);
      // Repartir los rótulos por abscisa evita que las líneas se crucen al cambiar la cámara.
      const dir=posiciones.length===1 ? (p.x<W/2?-1:1) : k===0?-1:k===posiciones.length-1?1:(p.x<W/2?-1:1);
      const w=Math.min(W*.39,Math.max(nom.length*(mini?5.8:6.8),52));
      const dy=l==='raiz'?1:-1;
      const left=dir<0 ? 6 : W-w-6;
      const primero=rects.filter(c=>c.l===l && c.dir===dir).length===0;
      const exterior=dy===1 ? H-30 : 35;
      const y=primero?exterior:exterior-dy*45;
      rects.push({l,dir});
      const tx=dir<0?left:left+w, end=dir<0?left+w+5:left-5;
      const bend=end-dir*Math.min(22,Math.abs(p.x-end)*.4);
      const color=l==='raiz'?COLOR_RAIZ:COLOR_RAMA;
      tags.push(`<g style="color:${color}"><path d="M${p.x},${p.y}L${bend},${y}H${end}"/><circle cx="${p.x}" cy="${p.y}" r="2.7"/>
        <text x="${tx}" y="${y-2}" text-anchor="${dir<0?'start':'end'}">${esc(nom)}<tspan x="${tx}" dy="14" class="cantidad">${esc(cant(x))}</tspan></text></g>`);
    }
  }
  rot.innerHTML=tags.join('');
});
function lista(sg,arr) {
  const i=actual(), total=sg>0?E.D.totR[i]:E.D.totM[i];
  const k=sg>0?'sale':'llega';
  $('#'+k+'-n').textContent=num(arr.length)+' '+(arr.length===1?'territorio':'territorios');
  $('#'+k+'-v').textContent=arr.length?cant(total):'—';
  const ol=$(sg>0?'#top-x':'#top-m');
  ol.innerHTML=arr.slice(0,5).map((t,j)=>{
    const x=sg*t.net[i];
    return `<li><button data-id="${esc(t.id)}" aria-pressed="${t.id===E.fijo}" title="${esc(nombreT(t.id))} · ${cant(x)}${t.est[i]?' · incluye estimación':''}">
      <span class="ordinal">0${j+1}</span><span class="nom">${esc(corto(t.id))}${t.est[i]?'<sup>e</sup>':''}</span>
      <span class="v">${cant(x)}</span><span class="c">${cuota(x,total,arr.length)}</span>
      ${arr.length>=3?`<span class="b" style="width:${100*x/total}%"></span>`:''}</button></li>`;
  }).join('') || '<li class="vacia">Sin saldos de este signo</li>';
}
$('#lectura').addEventListener('pointerover', e=>{
  const b=e.target.closest('button[data-id]'); if(b && E.D){E.sobre=b.dataset.id;resaltar();}
});
$('#lectura').addEventListener('pointerout',e=>{if(E.sobre && !e.relatedTarget?.closest?.('button[data-id]')){E.sobre=null;resaltar();}});
$('#lectura').addEventListener('click',e=>{
  const b=e.target.closest('button[data-id]'); if(b)elegir(b.dataset.id===E.fijo?null:b.dataset.id);
});

// El eje usa una sola escala para los dos lados. Un hueco de cobertura interrumpe el trazo.
const barra = $('#barra');
let xTiempo, cursor;
function linea() {
  if (!E.D) return;
  const {a0,a1,totR,totM,nR,nM} = E.D;
  const w = Math.max(100, $('#linea').clientWidth), alto = $('#linea').clientHeight;
  const svg = d3.select('#linea').attr('viewBox', [0,0,w,alto].join(' '));
  svg.selectAll('*').remove();
  const x = xTiempo = d3.scaleLinear().domain([a0,a1]).range([1,w-1]);
  const y = d3.scaleLinear().domain([0,Math.max(...totR,...totM)||1]).range([alto-22,5]);
  const ticks = x.ticks(Math.max(2,Math.floor(w/86))).filter(a => x(a)>46 && x(a)<w-46 && Number.isInteger(a));
  for (const a of new Set([a0,...ticks,a1])) {
    svg.append('line').attr('x1',x(a)).attr('x2',x(a)).attr('y1',4).attr('y2',alto-18).attr('stroke','var(--line)');
    svg.append('text').attr('x',x(a)).attr('y',alto-3).attr('text-anchor',a===a0?'start':a===a1?'end':'middle')
      .attr('class',a===a0||a===a1?'extremo':null).text(a);
  }
  for(const [vs,ns,color] of [[totR,nR,COLOR_RAIZ],[totM,nM,COLOR_RAMA]]){
    const trazo = g => g.defined((_,i)=>ns[i]>0).x((_,i)=>x(i+a0));
    svg.append('path').attr('d',trazo(d3.area()).y0(y(0)).y1(y)(vs)).attr('fill',color).attr('opacity',.12);
    svg.append('path').attr('d',trazo(d3.line()).y(y)(vs)).attr('stroke',color).attr('stroke-width',1.65).attr('fill','none');
  }
  cursor=svg.append('g');
  cursor.append('line').attr('y1',0).attr('y2',alto-19).attr('stroke','var(--fg)').attr('stroke-width',1.5);
  cursor.append('circle').attr('cy',alto-22).attr('r',4.7).attr('fill','var(--fg)');
  moverCursor();
}
function moverCursor(){cursor?.attr('transform',`translate(${xTiempo(E.t)},0)`);}
new ResizeObserver(linea).observe($('#linea'));
function fuente(id='') {
  if(E.r==='irp')return 'metodo.html#comparar-irp';
  const fam=I.prod.get(E.r).base;
  return id && I.terr.has(id)?metodoURL(id):'metodo.html?familia='+(fam==='agricultura'?'biomasa':fam);
}
function balance() {
  const {D,r}=E, i=actual(), a=anio();
  $('#titulo-balance').textContent=(D.rec.t || D.rec.n)+' · '+a;
  $('#ver-series').href=serieURL();
  $('#ver-series').textContent=r==='irp'?'Series de las cuatro categorías ↗':'Ver en Series ↗';
  const origen=origenDato(I,r==='irp'?'irp:total':r,'saldo');
  const cuenta=sg=>{
    const ts=top(sg), total=sg>0?D.totR[i]:D.totM[i];
    if(ts.length<4) return '—';
    return cuota(d3.sum(ts.slice(0,3),t=>sg*t.net[i]),total,ts.length);
  };
  $('#concentracion').innerHTML = D.nR[i]>3 && D.nM[i]>3 ?
    `Los tres mayores exportadores concentran el <b>${cuenta(1)}</b> de las salidas netas registradas. Del otro lado, tres importadores reúnen el <b>${cuenta(-1)}</b> de las entradas netas.`
    : 'La cobertura es demasiado reducida para comparar los tres primeros territorios de cada lado.';
  const ambos = D.T.filter(t=>Number.isFinite(t.net[i])).length;
  const uno = d3.sum(D.T,t=>t.una[i]);
  $('#cobertura').innerHTML = `Se conocen ambos flujos para <b>${num(ambos)}</b> territorios. Con un solo flujo hay <b>${num(uno)}</b>. Las diferencias de registro y cobertura impiden interpretar el desfase como una pérdida física.`;
  $('#version').innerHTML = `<a href="${fuente()}">${esc(origen.proyecto)} ↗</a> · ${esc(origen.entrada)} · ${esc(origen.version)} · ${esc(D.unidad)} <details><summary>Identificación del dato</summary>Recurso ${esc(r)} · Año ${a} · Exportaciones e importaciones por código de territorio. Huella SHA-256 de la entrada <code>${esc(origen.sha256)}</code></details>`;
  tabla();
}
function tabla() {
  if(!E.D) return;
  const term=normal($('#buscar').value), tipo=$('#lado').value, i=actual(), a=anio();
  const filas=E.D.T.filter(t=>{
    const x=t.net[i];
    if (!Number.isFinite(x) && !t.una[i]) return false;
    return normal(nombreT(t.id)+' '+t.id).includes(term) &&
      (tipo==='todos' || (tipo==='sin' && !Number.isFinite(x)) || (tipo==='sale' && x>0) || (tipo==='entra' && x<0));
  }).sort((a,b)=>(Math.abs(b.net[i])||0)-(Math.abs(a.net[i])||0) || nombreT(a.id).localeCompare(nombreT(b.id),'es'));
  $('#conteo').textContent=num(filas.length)+(filas.length===1?' territorio':' territorios');
  const celda=s=>{
    const v=valor(s,a), av=aviso(s,a);
    const e=estado(s,a);
    const info = E.r==='irp'?(a===2019?'Proyección IRP':'IRP'):estadoDato(I.prod.get(E.r),e);
    return v==null ? '<td>—</td>' : `<td title="${esc([v,E.D.unidad,info,av].filter(x=>x!=null).join(' '))}">${cant(v)}${e==='e'?'<sup>e</sup>':''}${av?' ⚠':''}</td>`;
  };
  $('#filas').innerHTML=filas.map(t=>{
    const id=t.id, x=t.net[i], pais=esc(nombreT(id));
    return `<tr data-id="${esc(id)}"><td><button type="button" class="enfocar" title="Ver en la escena">${pais}</button> <small>${esc(id)}</small></td>
      ${celda(t.s.x)}${celda(t.s.m)}<td class="${x>0?'positivo':x<0?'negativo':''}">${neto(x)}</td>
      <td><a href="${fuente(id)}">${E.r==='irp'?'IRP':'Metodología'} ↗</a> · <a href="${serieURL(id)}">${E.r==='irp'?'Categorías':'Serie'} ↗</a></td></tr>`;
  }).join('') || '<tr><td colspan="5">Sin coincidencias para este año y filtro.</td></tr>';
}
$('#filas').onclick=e=>{
  const b=e.target.closest('.enfocar');
  if(!b)return;
  elegir(b.closest('tr').dataset.id);
  $('#hero').scrollIntoView({block:'start'});
  $('#inspector .cerrar').focus({preventScroll:true});
};
$('#buscar').oninput=tabla;
$('#lado').onchange=tabla;
new IntersectionObserver(([entry])=>{
  E.enTabla=entry.isIntersecting;
  if (E.D && E.enTabla) { pausar(); balance(); }
}).observe($('#balance'));

function pintar() {
  const a=anio();
  venas?.tiempo(E.t);
  moverCursor();
  if (E.anioPint===a)return;
  E.anioPint=a;
  barra.value=a;
  $('#anio').value=a;
  const enlace=$('#ir-focos');
  if(enlace) {
    const consumo=I.prod.get(E.r)?.a1_bueno?.consumo;
    const comparar=consumo && a>consumo?consumo:a;
    enlace.href=E.r==='agr:162'?'focos.html':'focos.html?r='+url(E.r)+'&anio='+comparar;
    enlace.textContent=E.r==='agr:162'?'Ver otros recursos en Focos ↗':
      'Extracción y consumo'+(comparar!==a?' · '+comparar:'')+' ↗';
  }
  $('#anterior').disabled=a<=E.D.a0;
  $('#siguiente').disabled=a>=E.D.a1;
  lista(1,top(1)); lista(-1,top(-1));
  mostrarSeleccion(); resaltar();
  if (E.enTabla || !E.jugando) balance();
  if (E.jugando) tip(null);
  const notas=[E.D.rec.nota];
  if (!E.D.nR[actual()] && !E.D.nM[actual()]) notas.push('Sin saldos distintos de cero para este año.');
  if(E.r==='irp' && a===2019) notas.push('2019 es una proyección del IRP.');
  if(E.r.startsWith('fam:')) notas.push('Suma de partidas disponibles. La cobertura puede variar entre flujos.');
  if((E.r.startsWith('fos:')||E.r==='fam:fosiles')&&a>=2023)notas.push('Cifras provisionales.');
  $('#rec-nota').textContent=notas.filter(Boolean).join(' ');
}
function boton() {
  $('#play').setAttribute('aria-pressed',String(E.jugando));
  $('#play').title=E.jugando?'Pausar':'Reproducir la historia';
  $('#play').setAttribute('aria-label', $('#play').title);
  $('#play path').setAttribute('d',E.jugando?'M4 3h5v16H4zm9 0h5v16h-5z':'M5 2l14 9-14 9Z');
}
let frame, ultimo;
function pausar() {
  if (!E.D || !E.jugando) return;
  E.jugando=false;
  cancelAnimationFrame(frame);
  E.t=anio();
  boton(); pintar(); balance(); ponerParam('anio',anio());
}
function avanzar(t) {
  if (!E.jugando) return;
  E.t=Math.min(E.D.a1,E.t+Math.min(250,t-ultimo)*.004);
  ultimo=t;
  pintar();
  if(E.t===E.D.a1) pausar();
  else frame=requestAnimationFrame(avanzar);
}
function ir(a) {
  if(!E.D)return;
  pausar();tip(null);
  E.t=Math.max(E.D.a0,Math.min(E.D.a1,a));
  pintar();ponerParam('anio',anio());
}
barra.oninput=()=>ir(+barra.value);
$('#anterior').onclick=()=>ir(anio()-1);
$('#siguiente').onclick=()=>ir(anio()+1);
$('#play').onclick=()=>{
  if (!E.D)return;
  if(E.jugando)return pausar();
  if(E.t>=E.D.a1) ir(E.D.a0);
  E.jugando=true; boton();ultimo=performance.now();frame=requestAnimationFrame(avanzar);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar();});
const selector=$('#recurso');
selector.innerHTML=RECURSOS.map(g=>`<optgroup label="${esc(g.g)}">${g.items.map(it=>`<option value="${it.r}">${esc(it.t||it.n)}</option>`).join('')}</optgroup>`).join('');
let peticion=0;
async function cargar(r,a) {
  const n=++peticion;
  pausar();tip(null);
  selector.value=r;
  window.__veta.listo=false;
  $('#tiempo').inert=true;
  let D;
  try { D=await preparar(r); }
  catch(e) {
    if(n===peticion) {
      selector.value=E.r||'';
      fallo('Error al cargar este recurso. Prueba otra vez o elige otro recurso.');
      $('#tiempo').inert=!E.D;
      window.__veta.listo=!!E.D;
      console.error(e);
    }
    return;
  }
  if(n!==peticion)return;
  if(venas)$('#fallo').hidden=true;
  E.D=D;E.r=r;E.sobre=null;E.anioPint=null;
  E.t=Number.isInteger(a) && a>0?Math.max(D.a0,Math.min(D.a1,a)):D.a1;
  barra.min=D.a0;barra.max=D.a1;
  $('#icono').innerHTML=iconoSVG(I.prod.get(r)||'biomasa',{px:23,color:'var(--light)'});
  $('.lede').textContent=LECTURAS[r]||LECTURAS[D.rec.grupo]||LECTURAS.Minerales;
  $('#rec-detalle').textContent=D.rec.d+' · '+D.a0+'–'+D.a1;
  $('#fuentes').href=fuente();
  if (n===1) E.fijo=param('pais');
  if(!D.T.some(t=>t.id===E.fijo)) {E.fijo=null;ponerParam('pais',null);}
  venas?.montar({venas:D.venas,sectores:D.nSect,a0:D.a0,nA:D.nA,val:D.val,est:D.est,una:D.una});
  escala(E.escala);
  anteriorRot='';
  linea(); pintar(); boton();
  ponerParam('r',r===DEF?null:r);
  ponerParam('anio',anio()===D.a1?null:anio());
  $('#tiempo').inert=false;
  window.__veta.listo=true;
}
selector.onchange=()=>cargar(selector.value,E.D?anio():null);
function movimiento(){venas?.animar(!reducido.matches);}
movimiento();
reducido.addEventListener('change',movimiento);
const contar=tipo=>num(I.territorios.filter(t=>t.tipo===tipo).length);
$('#cifras-dentro').textContent=`${num(I.productos.length)} productos y agrupaciones. ${contar('pais')} territorios actuales, ${contar('historica')} históricos y ${contar('agregado')} agregados.`;
window.__veta.portada={venas,E};
await cargar(REC.has(param('r'))?param('r'):DEF, Number(param('anio')));

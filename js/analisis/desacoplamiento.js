// VETA · Análisis «Desacoplamiento» (analisis.html?a=desacoplamiento; tarea VETA-18).
// Juan, 5-dic-2026: «otra de decoupling como en emisiones». Juan, 6-dic-2026: «en desacoplamiento meter siempre todos los
// productos no tiene sentido hacerlo sobre biomasa si dividimos por todo pib. mejor comparar por pib o hdi. y los tramos
// se... el mapa también con timelapse por año».
// Por eso el material es, por defecto, TODOS los materiales: el total de las cuentas de flujos de materiales del IRP
// (extracción doméstica, DE, o consumo doméstico, DMC; suma de las cuatro familias, en toneladas, 1970-2019), con las
// familias como desglose; las series de una sola familia o un producto de las bases quedan como comparación parcial.
// El denominador es el PIB (total o por habitante) o el IDH (el de la base curada o el aumentado histórico); con el IDH, el
// material va por habitante (desacoplar el bienestar del uso de materiales, como el IDH en el análisis de CHE).
//
// Todo se calcula aquí con las series de data/; nada se estima, rellena ni interpola:
//   · tasa media anual compuesta g = (X₁ ÷ X₀)^(1/n) − 1, solo con cifra positiva en los dos años del tramo;
//   · elasticidad b = g(material) ÷ g(denominador) y seis clases de Tapio con los umbrales 0,8 y 1,2, en la versión de
//     Infante-Amate, Travieso y Aguilera (2025, Métodos, «Tapio model», p. 7); en tramos de un año es el cambio de un año
//     al siguiente, como en el artículo;
//   · mapa en el tiempo: la clase de cada año es la de los N años que acaban en él (ventana móvil, N a elegir);
//   · intensidad = material ÷ PIB; por habitante = material ÷ población de la base de población; con IDH,
//     material por habitante ÷ IDH;
//   · mundo: el total mundial del material (IRP o base) frente al PIB o el IDH mundial de su base, con la población que
//     lleva la base del PIB (PIB mundial ÷ PIB mundial por habitante).
// Las entidades históricas (URSS…) no tienen PIB ni IDH en sus bases, que son por país de hoy: quedan fuera y se dice.
// Colores de las seis clases validados con la skill dataviz (todos los pares, superficie blanca).
import {
  valor, estado, aviso, ESTADO, HEX, REGIONES, REGION_ES, pib as cargarPib, mfaIrp, producto, resumenPais, ultimoBueno, cargar,
  num, cantidad, tip, esc, geoMundo,
} from '../comun.js';

export const meta = {
  id: 'desacoplamiento', titulo: 'Desacoplamiento', grupo: 'Economía',
  resumen: 'todos los materiales frente al PIB o el IDH: clases de Tapio, mapa en el tiempo e intensidad',
};

// ───────── constantes ─────────
const CLASES = {
  abs: { col: '#1b64be', es: 'Desacoplamiento absoluto', exp: 'el denominador crece y el material baja' },
  rel: { col: '#00a888', es: 'Desacoplamiento relativo', exp: 'crecen los dos, el material a menos del 80 % del ritmo del denominador (b < 0,8)' },
  aco: { col: '#f2a600', es: 'Crecimiento acoplado', exp: 'crecen los dos a un ritmo parecido (b entre 0,8 y 1,2)' },
  suc: { col: '#d1332e', es: 'Crecimiento sucio', exp: 'crecen los dos, el material a más del 120 % del ritmo del denominador (b > 1,2)' },
  rrec: { col: '#9d87e0', es: 'Reducción recesiva', exp: 'el denominador no crece y el material baja' },
  rsuc: { col: '#8e2468', es: 'Recesión sucia', exp: 'el denominador no crece y el material sube' },
};
const ORDEN = ['abs', 'rel', 'aco', 'suc', 'rrec', 'rsuc'];
const clase = (gp, gm) => (gp > 0 ? (gm < 0 ? 'abs' : gm / gp < 0.8 ? 'rel' : gm / gp <= 1.2 ? 'aco' : 'suc') : gm < 0 ? 'rrec' : 'rsuc');
const tinte = (c, k = 0.15) => d3.interpolateRgb('#ffffff', c)(k);
const SIN = '#e9e5dc';
const TINTA = '#14181d';
const COL_TOTAL = '#4a5560';
// países en las líneas de intensidad: los ocho huecos de la paleta validada de la skill dataviz, en su orden
const PAL = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
const PRE = {
  G7: ['USA', 'JPN', 'DEU', 'GBR', 'FRA', 'ITA', 'CAN'], BRICS: ['BRA', 'RUS', 'IND', 'CHN', 'ZAF'],
  'América Latina': ['MEX', 'BRA', 'ARG', 'CHL', 'PER', 'BOL'], 'Europa del sur': ['ESP', 'PRT', 'ITA', 'GRC'],
};
const FAMS = ['biomasa', 'metales', 'minerales', 'fosiles'];
const IRP_CAT = { biomasa: 'biomasa', metales: 'minerales metálicos', minerales: 'minerales no metálicos', fosiles: 'combustibles fósiles' };
const IRP_CORTO = { biomasa: 'biomasa', metales: 'metálicos', minerales: 'no metálicos', fosiles: 'fósiles' };
const DEN = {
  pib: { nom: 'PIB', art: 'el PIB', pc: false },
  pibpc: { nom: 'PIB por habitante', art: 'el PIB por habitante', pc: true },
  idh: { nom: 'IDH', art: 'el IDH', pc: true },
  idha: { nom: 'IDH aumentado', art: 'el IDH aumentado', pc: true },
};
const VISTAS = [['cuad', 'Cuadrantes'], ['mapa', 'Mapa de clases'], ['tapio', 'Clases por periodos'], ['int', 'Intensidad y por habitante']];
const PERIODOS = [[1, 'año a año'], [5, 'cada 5 años'], [10, 'décadas']];
const VENTANAS = [[5, '5 años'], [10, '10 años'], [20, '20 años']];
const NOTA_PIB = 'El PIB total y el IDH de la base curada, que sus bases marcan enteros como estimados, no se señalan (su estado, al pasar el ratón).';
const sinT = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const minus = (s) => String(s).replace(/^-/, '−');
const esEst = (e) => e === 'e' || e === 'z';
const dec = (v) => (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2);
// decimales para que una cifra pequeña no salga «0» (dos cifras significativas por debajo de 1)
const decS = (v) => { const a = Math.abs(v); return !a ? 0 : a >= 1 ? dec(a) : Math.min(8, Math.ceil(-Math.log10(a)) + 1); };
const pctA = (g) => (g == null || !isFinite(g) ? '—' : `${g > 0 ? '+' : g < 0 ? '−' : ''}${num(Math.abs(g * 100), Math.abs(g) < 0.001 ? 2 : 1)} %`);
const solapa = (a, b) => !(a[2] < b[0] || a[0] > b[2] || a[3] < b[1] || a[1] > b[3]);

// escalas de unidades para intensidad y por habitante (se elige la primera que deja el máximo en 0,1 o más)
const ESCALAS = {
  t: { int: [[1e3, 'kg por dólar'], [1e6, 'g por dólar'], [1e9, 'mg por dólar']],
    hab: [[1, 't por habitante'], [1e3, 'kg por habitante'], [1e6, 'g por habitante'], [1e9, 'mg por habitante']] },
  PJ: { int: [[1e9, 'MJ por dólar'], [1e12, 'kJ por dólar']], hab: [[1e6, 'GJ por habitante'], [1e9, 'MJ por habitante'], [1e12, 'kJ por habitante']] },
  quilates: { int: [[1e6, 'quilates por millón de dólares'], [1e9, 'quilates por mil millones de dólares']],
    hab: [[1, 'quilates por habitante'], [1e3, 'quilates por mil habitantes'], [1e6, 'quilates por millón de habitantes']] },
};
function escalaDe(max, unidad, tipo) {
  const L = (ESCALAS[unidad] || ESCALAS.t)[tipo];
  for (const [k, u] of L) if (max * k >= 0.1) return { k, u };
  const [k, u] = L[L.length - 1];
  return { k, u };
}
// años en un eje de tiempo: siempre el primero y el último; entre medias, pasos redondos que no se peguen a ellos
function marcasAnios(a0, a1, x, gap = 34) {
  const span = a1 - a0, paso = span > 120 ? 25 : span > 50 ? 10 : span > 20 ? 5 : span > 8 ? 2 : 1;
  const out = [a0];
  for (let a = Math.ceil((a0 + 1) / paso) * paso; a < a1; a += paso) {
    if (x(a) - x(out[out.length - 1]) >= gap && x(a1) - x(a) >= gap) out.push(a);
  }
  if (a1 !== a0) out.push(a1);
  return out;
}

export async function montar(ctx) {
  const { I } = ctx;
  let vivo = true, TOK = 0, DIB = 0, M = null, raf = 0, tamDib = '', reloj = 0;
  ctx.titulo.innerHTML = '<p class="antetitulo">Análisis · Desacoplamiento</p><h1>Desacoplamiento</h1><p>Cargando las series…</p>';
  const [PIB, IDH] = await Promise.all([cargarPib(), cargar('data/idh.json').catch(() => ({ paises: {} }))]);
  const HAY_IDH = !!IDH.paises?.WLD;
  const PAISES = I.territorios.filter((t) => t.tipo === 'pais' && (PIB.paises[t.id]?.pib || IDH.paises?.[t.id]));
  const PAIS = new Map(PAISES.map((t) => [t.id, t]));
  const ultimo = (s, d) => { if (!s) return d; for (let i = s.v.length - 1; i >= 0; i--) if (s.v[i] != null) return s.a0 + i; return d; };
  const primero = (s, d) => { if (!s) return d; for (let i = 0; i < s.v.length; i++) if (s.v[i] != null) return s.a0 + i; return d; };
  const RANGO_DEN = {
    pib: [primero(PIB.paises.WLD.pib, 1850), ultimo(PIB.paises.WLD.pib, 2022)],
    pibpc: [primero(PIB.paises.WLD.pib_pc, 1850), ultimo(PIB.paises.WLD.pib_pc, 2022)],
    idh: HAY_IDH ? [primero(IDH.paises.WLD.idh, 1870), ultimo(IDH.paises.WLD.idh, 2022)] : [1870, 2022],
    idha: HAY_IDH ? [primero(IDH.paises.WLD.idh_aumentado, 1870), ultimo(IDH.paises.WLD.idh_aumentado, 2022)] : [1870, 2022],
  };
  const nombre = (id) => (id === 'WLD' ? 'Mundo' : I.terr.get(id)?.nombre || id);

  // ───────── estado (en la URL, claves propias) ─────────
  const q = ctx.param;
  const E = {
    fu: q('fu') === 'base' ? 'base' : 'irp', ma: q('ma', 'total'), fl: q('fl') === 'produccion' ? 'produccion' : 'consumo',
    den: DEN[q('den')] && (HAY_IDH || !q('den').startsWith('idh')) ? q('den') : q('pc') === '1' ? 'pibpc' : 'pib',
    v: VISTAS.some(([k]) => k === q('v')) ? q('v') : 'cuad',
    a0: +q('d0', 1970) || 1970, a1: +q('d1', 2019) || 2019, per: [1, 5, 10].includes(+q('per')) ? +q('per') : 10,
    p: (q('p', 'USA,GBR,ESP,CHN,IND,CHL') || '').split(',').filter((x) => PAIS.has(x)).slice(0, 8),
    dp: q('dp', ''), reg: REGIONES.includes(q('reg')) ? q('reg') : '', fac: q('fac') === '1', est: q('est') === '1', log: q('log') === '1',
    mv: q('mv') === 'tramo' ? 'tramo' : 'ventana', vn: [5, 10, 20].includes(+q('vn')) ? +q('vn') : 10, ta: +q('ta') || 0, des: q('des') === '1',
  };
  if (E.fu === 'irp' && E.ma !== 'total' && !IRP_CAT[E.ma]) E.ma = 'total';
  if (E.fu === 'base' && !I.prod.has(E.ma)) E.ma = 'fam:biomasa';
  const PC = () => DEN[E.den].pc;
  function guardar() {
    const P = { fu: E.fu, ma: E.ma, fl: E.fl, den: E.den, pc: null, v: E.v, d0: E.a0, d1: E.a1, per: E.v === 'tapio' ? E.per : null,
      p: E.p.join(','), dp: (E.v === 'tapio' || (E.v === 'int' && E.des)) && E.dp ? E.dp : null, reg: E.v === 'cuad' && E.reg ? E.reg : null,
      fac: E.v === 'cuad' && E.fac ? '1' : null, est: E.est ? '1' : null, log: E.v === 'int' && E.log ? '1' : null,
      mv: E.v === 'mapa' ? E.mv : null, vn: E.v === 'mapa' && E.mv === 'ventana' ? E.vn : null,
      ta: E.v === 'mapa' && E.mv === 'ventana' ? E.ta : null, des: E.v === 'int' && E.des ? '1' : null };
    for (const [k, v] of Object.entries(P)) ctx.ponerParam(k, v);
  }

  // ───────── datos: material elegido, población ─────────
  const CACHE = new Map();
  async function cargarMaterial() {
    const clave = `${E.fu}|${E.ma}|${E.fl}`;
    if (CACHE.has(clave)) return CACHE.get(clave);
    let m;
    if (E.fu === 'irp') {
      const d = await mfaIrp();
      const fl = E.fl === 'produccion' ? 'extraccion' : 'consumo';
      const a0 = d.anios[0], a1 = d.anios[d.anios.length - 1], total = E.ma === 'total';
      const famSerie = (f, id) => { const v = id === 'WLD' ? d.mundo[f]?.[fl] : d.paises[id]?.[f]?.[fl]; return v ? { a0, v } : null; };
      // el total: suma de las cuatro familias del mismo año, solo si las cuatro tienen cifra
      const memo = new Map();
      const sumaFam = (id) => {
        if (!memo.has(id)) {
          const ss = FAMS.map((f) => famSerie(f, id));
          memo.set(id, ss.some((s) => !s) ? null : { a0, v: ss[0].v.map((_, i) => (ss.some((s) => s.v[i] == null) ? null : ss.reduce((acc, s) => acc + s.v[i], 0))) });
        }
        return memo.get(id);
      };
      const mat = total ? 'materiales' : IRP_CAT[E.ma];
      m = { clave, irp: true, total, famSerie, familia: total ? null : E.ma, color: total ? COL_TOTAL : HEX.claro[E.ma], unidad: 't', fl: E.fl,
        flujos: ['produccion', 'consumo'], a0min: a0, a1max: a1,
        serie: total ? sumaFam : (id) => famSerie(E.ma, id), ids: Object.keys(d.paises),
        mundo: total ? sumaFam('WLD') : famSerie(E.ma, 'WLD'), mundoNota: total ? 'suma de las cuatro familias del total mundial del IRP' : 'total mundial del IRP',
        mat, nom: `${fl === 'extraccion' ? 'extracción doméstica' : 'consumo doméstico'} de ${mat} (${fl === 'extraccion' ? 'DE' : 'DMC'})`,
        fuente: `cuentas de flujos de materiales del IRP de la ONU (edición 2021), en toneladas${total ? '; todos los materiales = suma de sus cuatro familias' : ''}` };
      m.art = `${fl === 'extraccion' ? 'la' : 'el'} ${m.nom}`;
      m.corto = `${fl === 'extraccion' ? 'la extracción' : 'el consumo'} de ${mat}`;
      m.verbo = fl === 'extraccion' ? 'extraer' : 'consumir';
      m.flCorto = fl === 'extraccion' ? 'extracción' : 'consumo';
      m.matT = `${mat} (${fl === 'extraccion' ? 'DE' : 'DMC'} del IRP)`;
    } else {
      const p = I.prod.get(E.ma), f = await producto(E.ma);
      let fl = E.fl;
      if (!f.flujos[fl]) fl = f.flujos.produccion ? 'produccion' : 'consumo';
      const mat = p.id === 'fam:biomasa' ? 'biomasa agraria' : p.id === 'fam:fosiles' ? 'combustibles fósiles'
        : (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]/.test(p.nombre) ? p.nombre[0].toLowerCase() + p.nombre.slice(1) : p.nombre);
      const flNom = fl === 'consumo' ? 'consumo aparente' : p.extraccion ? 'extracción' : 'producción';
      const mu = f.mundo?.[fl];
      m = { clave, irp: false, total: false, familia: p.familia, color: HEX.claro[p.familia] || TINTA, unidad: p.unidad, fl, flujos: Object.keys(f.flujos), p,
        a0min: Math.max(1850, p.a0 || 1850), a1max: ultimoBueno(f, fl) ?? p.a1,
        serie: (id) => f.flujos[fl]?.[id] || null, ids: Object.keys(f.flujos[fl] || {}),
        mundo: mu || null, mundoNota: mu?.nota || 'total mundial', mat, nom: `${flNom} de ${mat}`,
        fuente: `${{ agricultura: 'base agraria', minerales: 'base de minerales', fosiles: 'base de fósiles' }[p.base] || 'base'} (${p.unidad === 'PJ' ? 'petajulios' : p.unidad === 't' ? 'toneladas' : p.unidad}); comparación parcial: una sola serie frente a toda la economía` };
      m.art = `${fl === 'consumo' ? 'el' : 'la'} ${m.nom}`;
      m.corto = m.art;
      m.verbo = fl === 'consumo' ? 'consumir' : p.extraccion ? 'extraer' : 'producir';
      m.flCorto = flNom;
      m.matT = mat;
    }
    CACHE.set(clave, m);
    return m;
  }
  // años posibles: los del material y los del denominador a la vez
  const rango = () => [Math.max(M.a0min, RANGO_DEN[E.den][0]), Math.min(M.a1max, RANGO_DEN[E.den][1])];
  const POB = new Map();
  async function cargarPob(ids) {
    const falta = ids.filter((id) => id !== 'WLD' && !POB.has(id));
    await Promise.all(falta.map(async (id) => {
      try { POB.set(id, (await resumenPais(id))?.poblacion || null); } catch { POB.set(id, null); }
    }));
  }
  const necesitaPob = () => {
    if (E.v === 'int') return E.p;
    if (!PC()) return [];
    return E.v === 'tapio' ? E.p : PAISES.map((t) => t.id);
  };

  // valor y estado: PIB (total o por habitante), IDH, población y material (total o por habitante)
  function pibDe(id, a, pc) {
    const s = PIB.paises[id]?.[pc ? 'pib_pc' : 'pib'];
    const v = valor(s, a);
    return [v, v == null ? '.' : estado(s, a)];
  }
  function idhDe(id, a, cual = E.den) {
    const s = IDH.paises?.[id]?.[cual === 'idha' ? 'idh_aumentado' : 'idh'];
    const v = valor(s, a);
    return [v, v == null ? '.' : estado(s, a)];
  }
  const denDe = (id, a) => (E.den.startsWith('idh') ? idhDe(id, a) : pibDe(id, a, E.den === 'pibpc'));
  function pobDe(id, a) {
    if (id === 'WLD') { const g = valor(PIB.paises.WLD.pib, a), gp = valor(PIB.paises.WLD.pib_pc, a); return g > 0 && gp > 0 ? g / gp : null; }
    return valor(POB.get(id), a);
  }
  function deSerie(s, id, a, pc) {
    const v = valor(s, a);
    if (v == null) return [null, '.'];
    const e = id === 'WLD' ? 'm' : M.irp ? 'i' : s.e ? estado(s, a) : '.';
    const av = id === 'WLD' || M.irp ? null : aviso(s, a);     // consumo aparente negativo (VETA-48)
    if (!pc) return [v, e, av];
    const p = pobDe(id, a);
    return p > 0 ? [v / p, e, av] : [null, e, av];
  }
  const matDe = (id, a, pc = PC()) => deSerie(id === 'WLD' ? M.mundo : M.serie(id), id, a, pc);
  const denEstSenal = () => E.den === 'pibpc' || E.den === 'idha';
  function tasas(id, a0, a1) {
    const [x0, ex0] = denDe(id, a0), [x1, ex1] = denDe(id, a1), [m0, em0] = matDe(id, a0), [m1, em1] = matDe(id, a1);
    if (!(x0 > 0 && x1 > 0 && m0 > 0 && m1 > 0)) return null;
    const n = a1 - a0, gp = (x1 / x0) ** (1 / n) - 1, gm = (m1 / m0) ** (1 / n) - 1;
    return { id, a0, a1, x0, x1, m0, m1, ex0, ex1, em0, em1, gp, gm, b: gp !== 0 ? gm / gp : null, c: clase(gp, gm),
      // lo estimado que se señala: el material y, con PIB por habitante o IDH aumentado, el denominador (el PIB total y el
      // IDH de la base curada sus bases los marcan enteros como estimados)
      est: [em0, em1].some(esEst) || (denEstSenal() && [ex0, ex1].some(esEst)), estM: [em0, em1].some(esEst) };
  }

  // ───────── formato ─────────
  const denNom = () => DEN[E.den].nom;
  function fmtDen(x) {
    if (x == null) return '—';
    if (E.den.startsWith('idh')) return num(x, 3);
    if (E.den === 'pibpc') return `${num(x, 0)} $`;
    if (x >= 1e12) return `${num(x / 1e12, dec(x / 1e12))} billones $`;
    if (x >= 1e9) return `${num(x / 1e9, dec(x / 1e9))} mil millones $`;
    return `${num(x / 1e6, dec(x / 1e6))} millones $`;
  }
  function fmtMat(v, pc = PC()) {
    if (v == null) return '—';
    if (!pc) return cantidad(v, M.unidad);
    const { k, u } = escalaDe(v, M.unidad, 'hab');
    return `${num(v * k, decS(v * k))} ${u.replace(' por habitante', '/hab.').replace(' por mil habitantes', ' por mil hab.').replace(' por millón de habitantes', ' por millón de hab.')}`;
  }
  const estDen = (e) => (e === 'e' ? `estimado por la base del ${E.den.startsWith('idh') ? 'IDH' : 'PIB'}` : e === 'o' ? 'de fuente' : 'sin dato');
  const estMat = (e, a) => (e === 'm' ? (M.mundo?.parcial?.includes(a) ? 'total mundial parcial' : M.mundoNota)
    : e === 'i' ? 'cifra del IRP' : ESTADO[e]?.t || 'sin estado');
  function estadosTxt(d) {
    const una = (f, e0, e1) => (f(e0, d.a0) === f(e1, d.a1) ? f(e0, d.a0) : `${f(e0, d.a0)} (${d.a0}), ${f(e1, d.a1)} (${d.a1})`);
    return `${denNom()}: ${una(estDen, d.ex0, d.ex1)} · material: ${una(estMat, d.em0, d.em1)}`;
  }
  // con todos los materiales, la tasa de cada familia en el mismo tramo (desglose)
  function porFamilias(d) {
    if (!M.total) return '';
    const g = FAMS.map((f) => {
      const s = d.id === 'WLD' ? M.famSerie(f, 'WLD') : M.famSerie(f, d.id);
      const [m0] = deSerie(s, d.id, d.a0, PC()), [m1] = deSerie(s, d.id, d.a1, PC());
      return `${IRP_CORTO[f]} ${m0 > 0 && m1 > 0 ? pctA((m1 / m0) ** (1 / (d.a1 - d.a0)) - 1) : '—'}`;
    });
    return `<br><span class="gris">Por familias, al año: ${g.join(' · ')}</span>`;
  }
  function tipTasas(d) {
    const C = CLASES[d.c];
    return `<b>${esc(nombre(d.id))}</b> · ${d.a0}–${d.a1}<br><span style="color:${C.col}">■</span> ${C.es}${d.gp > 0 && d.gm >= 0 ? ` · b = ${num(d.b, 2)}` : ''}<br>`
      + `${denNom()}: <span class="n">${pctA(d.gp)}</span> al año <span class="gris">(${fmtDen(d.x0)} → ${fmtDen(d.x1)})</span><br>`
      + `${esc(cap(M.nom))}${PC() ? ' por hab.' : ''}: <span class="n">${pctA(d.gm)}</span> al año <span class="gris">(${fmtMat(d.m0)} → ${fmtMat(d.m1)})</span>`
      + `${porFamilias(d)}<br><span class="gris">${esc(estadosTxt(d))}</span>`;
  }

  // ───────── armazón de la gráfica ─────────
  const dlg = document.createElement('dialog');
  dlg.className = 'an-ventana';
  dlg.innerHTML = '<div class="an-ventana-cab"><h2></h2><button type="button" class="an-ventana-x" aria-label="cerrar">×</button></div><div class="an-ventana-cuerpo"></div>';
  dlg.querySelector('.an-ventana-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
  ctx.pie.innerHTML = '<div class="dz-pie"></div>';
  ctx.pie.appendChild(dlg);

  const enVentana = () => E.v === 'mapa' && E.mv === 'ventana';
  function parar() {
    clearInterval(reloj); reloj = 0;
    const b = ctx.grafica.querySelector('.play');
    if (b) { b.textContent = '▶'; b.setAttribute('aria-label', 'reproducir'); }
  }
  // barra de años al pie: dos tiradores (tramo libre) o, en el mapa en el tiempo, un año con su botón de reproducir
  function marco() {
    parar();
    ctx.grafica.innerHTML = '<div class="an-graf"><div class="g-plot"></div><div class="g-abajo"></div><div class="an-mandos"></div></div>';
    const r = ctx.grafica.querySelector('.an-mandos'), [lo, hi] = rango();
    if (enVentana()) {
      const t0 = lo + E.vn;
      r.innerHTML = '<button type="button" class="btn play" aria-label="reproducir">▶</button>'
        + `<span class="anio-grande">${E.ta - E.vn}–${E.ta}</span><span class="extremo">${t0}</span>`
        + `<div class="rango2 uno"><div class="pista"><i></i></div><input type="range" min="${t0}" max="${hi}" step="1" value="${E.ta}" aria-label="último año de la ventana"></div>`
        + `<span class="extremo">${hi}</span>`;
      const inp = r.querySelector('input'), big = r.querySelector('.anio-grande'), sel = r.querySelector('.pista i'), play = r.querySelector('.play');
      const pinta = () => { sel.style.left = '0%'; sel.style.right = `${100 - ((E.ta - t0) / Math.max(1, hi - t0)) * 100}%`; big.textContent = `${E.ta - E.vn}–${E.ta}`; inp.value = E.ta; };
      pinta();
      inp.addEventListener('input', () => { parar(); E.ta = +inp.value; pinta(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => dibujar()); });
      inp.addEventListener('change', () => guardar());
      play.addEventListener('click', () => {
        if (reloj) { parar(); guardar(); return; }
        if (E.ta >= hi) E.ta = t0;
        play.textContent = '❚❚'; play.setAttribute('aria-label', 'pausa');
        pinta(); dibujar();
        reloj = setInterval(() => {
          if (!vivo || E.ta >= hi) { parar(); guardar(); return; }
          E.ta += 1; pinta(); dibujar();
        }, 480);
      });
      return;
    }
    r.innerHTML = `<span class="anio-grande">${E.a0}–${E.a1}</span><span class="extremo">${lo}</span>`
      + `<div class="rango2"><div class="pista"><i></i></div><input type="range" min="${lo}" max="${hi}" step="1" value="${E.a0}" aria-label="primer año del tramo">`
      + `<input type="range" min="${lo}" max="${hi}" step="1" value="${E.a1}" aria-label="último año del tramo"></div><span class="extremo">${hi}</span>`;
    const [r0, r1] = r.querySelectorAll('input'), big = r.querySelector('.anio-grande'), sel = r.querySelector('.pista i');
    const pinta = () => {
      const k = (a) => ((a - lo) / Math.max(1, hi - lo)) * 100;
      sel.style.left = `${k(E.a0)}%`; sel.style.right = `${100 - k(E.a1)}%`;
      big.textContent = `${E.a0}–${E.a1}`;
      // el tirador de la izquierda pasa delante cuando está en la mitad derecha (para poder moverlo si se juntan)
      r0.style.zIndex = E.a0 > (lo + hi) / 2 ? 3 : 1;
    };
    pinta();
    const mover = (cual) => {
      let a0 = +r0.value, a1 = +r1.value;
      if (a0 >= a1) { if (cual === 0) { a0 = a1 - 1; r0.value = a0; } else { a1 = a0 + 1; r1.value = a1; } }
      E.a0 = a0; E.a1 = a1; pinta();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => dibujar());
    };
    r0.addEventListener('input', () => mover(0));
    r1.addEventListener('input', () => mover(1));
    [r0, r1].forEach((x) => x.addEventListener('change', () => { guardar(); montarOpciones(); }));
  }
  const partes = () => {
    const g = ctx.grafica;
    return { plot: g.querySelector('.g-plot'), abajo: g.querySelector('.g-abajo') };
  };
  function svgEn(el) {
    const W = Math.max(60, el.clientWidth), H = Math.max(60, el.clientHeight);
    const svg = d3.select(el).append('svg').attr('width', W).attr('height', H);
    return { svg, W, H };
  }
  let nPat = 0;
  function rayas(svg) {
    const id = `dz-raya-${++nPat}`;
    svg.append('defs').append('pattern').attr('id', id).attr('patternUnits', 'userSpaceOnUse').attr('width', 5).attr('height', 5)
      .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 5).attr('fill', '#fff').attr('fill-opacity', 0.85);
    return `url(#${id})`;
  }
  function vacio(plot, t, s) { plot.innerHTML = `<div class="vacio-an"><b>${t}</b>${s}</div>`; }
  function titular(h1, p) {
    ctx.titulo.innerHTML = `<p class="antetitulo">Análisis · Desacoplamiento</p><h1>${h1}</h1>${p ? `<p>${p}</p>` : ''}`;
  }
  const ley = (items, notas = []) => `<div class="leyenda">${items.join('')}${notas.filter(Boolean).map((n) => `<span class="nota1">${n}</span>`).join('')}</div>`;
  const cuad = (col, txt, extra = '') => `<span><i class="cuad ${extra}" style="${col ? `background:${col}` : ''}"></i>${txt}</span>`;
  const pregunta = (dn) => `¿${dn} <b>${DEN[E.den].art}</b> sin ${M.verbo} más <b>${esc(M.mat)}</b>${PC() ? ' por habitante' : ''}?`;
  const notaParcial = () => (M.irp ? '' : `Comparación parcial: una sola serie de las bases frente a todo el ${denNom()}.`);
  function alternar(id) {
    if (E.p.includes(id)) E.p = E.p.filter((x) => x !== id);
    else if (E.p.length < 8) E.p = [...E.p, id];
    else return;
    pintarTodo();
  }

  // ───────── qué entra y qué no (para la leyenda) ─────────
  function fuera(a0, a1) {
    const hist = I.territorios.filter((t) => t.tipo === 'historica' && (matDe(t.id, a0, false)[0] > 0 || matDe(t.id, a1, false)[0] > 0));
    if (!hist.length) return '';
    const nom = hist.slice(0, 2).map((t) => t.nombre.replace(/ \(.*\)$/, '')).join(', ');
    return `${hist.length} entidad${hist.length > 1 ? 'es' : ''} histórica${hist.length > 1 ? 's' : ''} (${esc(nom)}${hist.length > 2 ? '…' : ''}) fuera: sin PIB ni IDH por país de hoy.`;
  }
  function datosCuad(a0 = E.a0, a1 = E.a1) {
    const pts = [];
    for (const t of PAISES) {
      const r = tasas(t.id, a0, a1);
      if (r) { r.t = t; r.vol = matDe(t.id, a1, false)[0]; pts.push(r); }
    }
    return { pts, mundo: tasas('WLD', a0, a1) };
  }
  function limites(pts) {
    // cada lado de cada eje con su propia extensión (el cuantil 97 de los países de ese lado), y al menos un 30 % del otro
    // lado, para que se vean siempre las seis zonas; lo que se sale, en el borde
    const lado = (vals) => (vals.length ? d3.quantile(vals.sort(d3.ascending), 0.97) * 1.15 : 0);
    const gp = pts.map((d) => d.gp * 100), gm = pts.map((d) => d.gm * 100);
    const r = lado(gp.filter((v) => v > 0)), l = lado(gp.filter((v) => v < 0).map(Math.abs));
    const u = lado(gm.filter((v) => v > 0)), d = lado(gm.filter((v) => v < 0).map(Math.abs));
    return { xR: Math.min(15, Math.max(0.8, r, 0.3 * l)), xL: Math.min(15, Math.max(0.8, l, 0.3 * r)),
      yU: Math.min(25, Math.max(0.8, u, 0.3 * d)), yD: Math.min(25, Math.max(0.8, d, 0.3 * u)) };
  }

  // ───────── 1 · cuadrantes ─────────
  function planoCuad(svg, W, H, pts, o) {
    const m = o.mini ? { t: 6, r: 8, b: 18, l: 30 } : { t: 26, r: 14, b: 40, l: 44 };
    const { xL, xR, yD, yU } = o;
    const x = d3.scaleLinear([-xL, xR], [m.l, W - m.r]).clamp(true), y = d3.scaleLinear([-yD, yU], [H - m.b, m.t]).clamp(true);
    const P = ([a, b]) => `${x(a)},${y(b)}`;
    const sal = (k) => (k === Infinity ? [0, yU] : k * xR <= yU ? [xR, k * xR] : [yU / k, yU]);
    const cuna = (k1, k2) => {
      const a = sal(k1), b = sal(k2), poly = [[0, 0], a];
      if (a[0] === xR && b[1] === yU && b[0] !== xR) poly.push([xR, yU]);
      poly.push(b);
      return poly;
    };
    const zona = (poly, c) => svg.append('path').attr('d', `M${poly.map(P).join('L')}Z`).attr('fill', tinte(CLASES[c].col, o.mini ? 0.13 : 0.16));
    zona([[0, 0], [xR, 0], [xR, -yD], [0, -yD]], 'abs');
    zona(cuna(0, 0.8), 'rel'); zona(cuna(0.8, 1.2), 'aco'); zona(cuna(1.2, Infinity), 'suc');
    zona([[0, 0], [-xL, 0], [-xL, -yD], [0, -yD]], 'rrec');
    zona([[0, 0], [-xL, 0], [-xL, yU], [0, yU]], 'rsuc');
    // rejilla y marcas
    const ge = svg.append('g').attr('class', 'eje');
    const tx = x.ticks(o.mini ? 4 : Math.max(4, Math.round(W / 90))), ty = y.ticks(o.mini ? 4 : Math.max(4, Math.round(H / 60)));
    tx.forEach((t) => {
      ge.append('line').attr('x1', x(t)).attr('x2', x(t)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', 'rgba(20,24,29,.07)');
      ge.append('text').attr('x', x(t)).attr('y', H - m.b + (o.mini ? 12 : 15)).attr('text-anchor', 'middle').text(minus(num(t, 1)));
    });
    ty.forEach((t) => {
      ge.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', 'rgba(20,24,29,.07)');
      ge.append('text').attr('x', m.l - 6).attr('y', y(t) + 4).attr('text-anchor', 'end').text(minus(num(t, 1)));
    });
    svg.append('line').attr('x1', x(-xL)).attr('x2', x(xR)).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', TINTA).attr('stroke-width', 1.2);
    svg.append('line').attr('x1', x(0)).attr('x2', x(0)).attr('y1', y(-yD)).attr('y2', y(yU)).attr('stroke', TINTA).attr('stroke-width', 1.2);
    [0.8, 1.2].forEach((k) => {
      const [a, b] = sal(k);
      svg.append('line').attr('x1', x(0)).attr('y1', y(0)).attr('x2', x(a)).attr('y2', y(b)).attr('stroke', TINTA).attr('stroke-opacity', 0.55)
        .attr('stroke-dasharray', '4 4');
      if (!o.mini) {
        const enDcha = a === xR;
        svg.append('text').attr('class', 'rotulo gris').attr('x', enDcha ? x(a) - 4 : x(a) + 5).attr('y', enDcha ? y(b) + (k < 1 ? 14 : -6) : y(b) + 13)
          .attr('text-anchor', enDcha ? 'end' : 'start').text(`b = ${num(k, 1)}`);
      }
    });
    if (!o.mini) {
      // títulos de los ejes
      svg.append('text').attr('class', 'rotulo').attr('x', W - m.r).attr('y', H - 6).attr('text-anchor', 'end').text(`${denNom()}, % al año →`);
      const tt = `${cap(M.nom)}${PC() ? ' por habitante' : ''}, % al año`;
      const ty0 = svg.append('text').attr('class', 'rotulo').attr('x', x(0) + 6).attr('y', m.t - 9).text(`↑ ${tt}`);
      if (x(0) + 6 + ty0.node().getComputedTextLength() > W - m.r - 50) ty0.attr('x', m.l).text(`${tt} ↑`);
    }
    // puntos: tamaño según el volumen del último año (total, aunque el eje vaya por habitante)
    const fam = M.color;
    const rmax = o.mini ? Math.max(5, Math.min(W, H) * 0.055) : Math.max(12, Math.min(W, H) * 0.05);
    const rad = d3.scaleSqrt([0, o.volMax || 1], [o.mini ? 1.6 : 2.4, rmax]);
    const on = (d) => !o.resalta || d.t.region_m === o.resalta;
    const orden = pts.slice().sort((p1, p2) => (on(p1) - on(p2)) || (p2.vol || 0) - (p1.vol || 0));
    const hueco = (d) => E.est && d.est && on(d);
    svg.append('g').selectAll('circle').data(orden).join('circle')
      .attr('cx', (d) => x(d.gp * 100)).attr('cy', (d) => y(d.gm * 100))
      .attr('r', (d) => (o.mini && !on(d) ? 1.6 : rad(d.vol || 0)))
      .attr('fill', (d) => (!on(d) ? '#b9b4aa' : hueco(d) ? '#fff' : fam))
      .attr('fill-opacity', (d) => (!on(d) ? 0.5 : hueco(d) ? 1 : 0.75))
      .attr('stroke', (d) => (E.p.includes(d.id) && on(d) ? TINTA : hueco(d) ? fam : '#fff'))
      .attr('stroke-width', (d) => (E.p.includes(d.id) && on(d) ? 2.2 : hueco(d) ? 1.8 : 0.7))
      .style('cursor', 'pointer')
      .on('mousemove', (ev, d) => tip(`${tipTasas(d)}<br><span class="gris">${esc(REGION_ES[d.t.region_m] || '')}</span>`, ev))
      .on('mouseleave', () => tip(null))
      .on('click', (ev, d) => { tip(null); alternar(d.id); });
    if (o.mini) return;
    // nombre de cada zona, encima de los puntos (halo blanco y su color en un cuadradito): de varios sitios posibles dentro
    // de la zona, el que tapa menos puntos
    const enPx = pts.filter(on).map((d) => [x(d.gp * 100), y(d.gm * 100), rad(d.vol || 0)]);
    if (o.mundo) enPx.push([x(o.mundo.gp * 100), y(o.mundo.gm * 100), 8]);
    const cajas = [];
    const etq = (c, cands) => {
      const g = svg.append('g').attr('pointer-events', 'none');
      const t = g.append('text').attr('class', 'cuadrante').attr('fill', TINTA).text(CLASES[c].es);
      const w = t.node().getComputedTextLength() + 13;
      let mejor = null, pen = Infinity;
      cands.forEach(([px, py, anc, rot = 0], i) => {
        const ca = Math.cos(rot * Math.PI / 180), sa = Math.sin(rot * Math.PI / 180), d0 = anc === 'end' ? w : anc === 'middle' ? w / 2 : 0;
        const sx = px - d0 * ca, sy = py - d0 * sa, ex = sx + w * ca, ey = sy + w * sa;
        let n = i * 0.3;
        if (Math.min(sx, ex) < m.l + 2 || Math.max(sx, ex) > W - m.r - 2 || Math.min(sy, ey) < m.t + 12 || Math.max(sy, ey) > H - m.b - 2) n += 100;
        const bx = [Math.min(sx, ex), Math.min(sy, ey) - 13, Math.max(sx, ex), Math.max(sy, ey) + 3];
        if (cajas.some((c2) => solapa(bx, c2))) n += 100;
        for (const [qx, qy, r] of enPx) {
          const dx = qx - sx, dy = qy - sy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
          if (u > -r - 3 && u < w + r + 3 && v > -14 - r && v < 4 + r) n += 1;
        }
        if (n < pen) { pen = n; mejor = { px, py, anc, rot, x0: -d0 }; }
      });
      // la franja de acoplamiento es estrecha: si todos sus sitios tapan puntos, su nombre queda solo en la leyenda; y ningún
      // nombre se pinta si no cabe sin pisar otro o salirse (pantallas estrechas)
      if ((c === 'aco' && pen >= 2.5) || pen >= 100) { g.remove(); return; }
      g.attr('transform', `translate(${mejor.px},${mejor.py}) rotate(${mejor.rot})`);
      t.attr('x', mejor.x0 + 13);
      g.insert('rect', 'text').attr('x', mejor.x0 - 2).attr('y', -11.5).attr('width', 13).attr('height', 13).attr('fill', '#fff');
      g.insert('rect', 'text').attr('x', mejor.x0).attr('y', -9.5).attr('width', 9).attr('height', 9).attr('fill', CLASES[c].col);
      if (!mejor.rot) cajas.push([mejor.px + mejor.x0, mejor.py - 12, mejor.px + mejor.x0 + w, mejor.py + 3]);
    };
    const [a12] = sal(1.2), yRel = Math.min(0.8 * xR, yU);
    etq('abs', [[x(xR) - 8, y(-yD) - 9, 'end'], [x(0) + 8, y(-yD) - 9, 'start'], [x(xR) - 8, y(0) + 22, 'end']]);
    etq('rrec', [[x(-xL) + 8, y(-yD) - 9, 'start'], [x(0) - 8, y(-yD) - 9, 'end'], [x(-xL) + 8, y(0) + 22, 'start']]);
    etq('rsuc', [[x(-xL) + 8, y(yU) + 18, 'start'], [x(0) - 8, y(yU) + 18, 'end'], [x(-xL) + 8, y(0) - 10, 'start']]);
    etq('suc', [[x(0) + 8, y(yU) + 18, 'start'], [x(a12) - 10, y(yU) + 18, 'end'], [x(0) + 8, y(yU * 0.7), 'start']]);
    etq('rel', [0.07, 0.22, 0.38, 0.55].map((f) => [x(xR) - 8, y(f * yRel) - 4, 'end']));
    const [a1, b1] = sal(1), ang = Math.atan2(y(b1) - y(0), x(a1) - x(0)) * 180 / Math.PI;
    etq('aco', [0.55, 0.72, 0.4, 0.88].map((f) => [x(a1 * f), y(b1 * f) - 5, 'middle', ang]));
    // el mundo: anillo de tinta
    if (o.mundo) {
      const w = o.mundo, gx = x(w.gp * 100), gy = y(w.gm * 100);
      const g = svg.append('g').style('cursor', 'default').on('mousemove', (ev) => tip(tipTasas(w), ev)).on('mouseleave', () => tip(null));
      g.append('circle').attr('cx', gx).attr('cy', gy).attr('r', 7).attr('fill', '#fff').attr('stroke', TINTA).attr('stroke-width', 2.4);
      g.append('circle').attr('cx', gx).attr('cy', gy).attr('r', 2).attr('fill', TINTA);
      g.append('text').attr('class', 'etq-pais').attr('x', gx - 10).attr('y', gy + 4).attr('text-anchor', 'end').text('Mundo');
      cajas.push([gx - 60, gy - 9, gx + 8, gy + 8]);
    }
    // rótulos de los países elegidos, sin pisarse entre sí ni pisar los nombres de las zonas
    pts.filter((d) => E.p.includes(d.id) && on(d)).sort((p1, p2) => y(p1.gm * 100) - y(p2.gm * 100)).forEach((d) => {
      const cx = x(d.gp * 100), cy = y(d.gm * 100), r = rad(d.vol || 0), txt = nombre(d.id);
      const te = svg.append('text').attr('class', 'etq-pais').text(txt), w = te.node().getComputedTextLength() + 4;
      const prueba = [[cx + r + 4, cy + 4, 'start'], [cx - r - 4, cy + 4, 'end'], [cx + r + 2, cy - r - 2, 'start'], [cx + r + 2, cy + r + 12, 'start']];
      let el = prueba[0];
      for (const p of prueba) {
        const x0 = p[2] === 'end' ? p[0] - w : p[0], caja = [x0, p[1] - 11, x0 + w, p[1] + 3];
        if (caja[0] < 2 || caja[2] > W - 2) continue;
        if (!cajas.some((c) => solapa(caja, c))) { el = p; cajas.push(caja); break; }
      }
      te.attr('x', el[0]).attr('y', el[1]).attr('text-anchor', el[2]);
    });
  }
  function cuentaClases(pts) { const c = d3.rollup(pts, (v) => v.length, (d) => d.c); return (k) => c.get(k) || 0; }
  function vistaCuad(P) {
    const D = datosCuad(), pts = D.pts, n = cuentaClases(pts);
    titular(`${pregunta('Quién hizo crecer')} ${E.a0}–${E.a1}`,
      pts.length ? `De ${pts.length} países con las cuatro cifras: <b>${n('abs')}</b> con desacoplamiento absoluto, <b>${n('rel')}</b> relativo y `
        + `<b>${n('aco') + n('suc')}</b> con el material al ritmo del ${denNom()} o más deprisa.`
        + (D.mundo ? ` Mundo: ${CLASES[D.mundo.c].es.toLowerCase()} (${denNom()} ${pctA(D.mundo.gp)}, material ${pctA(D.mundo.gm)} al año).` : '') : '');
    if (pts.length < 3) {
      P.abajo.innerHTML = '';
      return vacio(P.plot, 'Pocos países con las cuatro cifras', `Prueba otros años u otro material. ${fuera(E.a0, E.a1)}`);
    }
    const lim = limites(pts), volMax = d3.max(pts, (d) => d.vol || 0);
    const items = ORDEN.map((k) => cuad(CLASES[k].col, `${CLASES[k].es} · <b>${n(k)}</b>`));
    items.push(`<span><svg class="mues" viewBox="0 0 30 12"><circle cx="6" cy="6" r="3" fill="${M.color}"/><circle cx="20" cy="6" r="5.5" fill="${M.color}"/></svg>tamaño: ${esc(M.nom)} en ${E.a1}</span>`);
    if (E.est) items.push(cuad('', 'alguna cifra estimada', 'hueco'));
    const notas = [E.fac ? 'Una gráfica por región, con la misma escala; en gris, los demás países.' : E.reg ? `En color, ${REGION_ES[E.reg]}; en gris, el resto.` : '',
      'Lo que se sale de la escala se dibuja en el borde (la cifra exacta, al pasar el ratón).', fuera(E.a0, E.a1),
      E.est && !denEstSenal() ? NOTA_PIB : '', notaParcial()];
    P.abajo.innerHTML = ley(items, notas);
    if (E.fac) {
      const W = P.plot.clientWidth, H = P.plot.clientHeight, cols = W / H > 1.3 ? 4 : 2, rows = 8 / cols;
      P.plot.innerHTML = `<div class="facetas" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">${REGIONES.map((r) => {
        const pr = pts.filter((d) => d.t.region_m === r), nr = cuentaClases(pr);
        return `<div class="faceta"><h4 title="${REGION_ES[r]}">${REGION_ES[r]}<small class="linea">${pr.length} países · ${nr('abs')} abs. · ${nr('rel')} rel.</small></h4><div class="lienzo"></div></div>`;
      }).join('')}</div>`;
      P.plot.querySelectorAll('.lienzo').forEach((el, i) => { const { svg, W: w, H: h } = svgEn(el); planoCuad(svg, w, h, pts, { ...lim, volMax, mini: true, resalta: REGIONES[i] }); });
      return;
    }
    const { svg, W, H } = svgEn(P.plot);
    planoCuad(svg, W, H, pts, { ...lim, volMax, resalta: E.reg, mundo: D.mundo });
  }

  // ───────── 2 · mapa de clases (un tramo o, en el tiempo, una ventana móvil de N años) ─────────
  async function vistaMapa(P, tok) {
    const [lo] = rango();
    const tv = enVentana(), b1 = tv ? E.ta : E.a1, b0 = tv ? Math.max(lo, E.ta - E.vn) : E.a0;
    const D = datosCuad(b0, b1), pts = D.pts, n = cuentaClases(pts), porId = new Map(pts.map((d) => [d.id, d]));
    titular(`${pregunta('Dónde creció')} ${b0}–${b1}`,
      pts.length ? `${tv ? `Clases de los ${E.vn} años que acaban en ${b1}` : 'Clases del tramo'}: <b>${n('abs')}</b> países con desacoplamiento absoluto, <b>${n('rel')}</b> relativo, `
        + `<b>${n('aco')}</b> acoplado y <b>${n('suc')}</b> con crecimiento sucio; <b>${n('rrec') + n('rsuc')}</b> con el ${denNom()} a la baja.`
        + (D.mundo ? ` Mundo: ${CLASES[D.mundo.c].es.toLowerCase()}.` : '') : '');
    const g = await geoMundo();
    if (tok !== DIB || !vivo) return;
    const feats = g.fc.features.filter((f) => f.iso3 !== 'ATA');
    const sinForma = pts.filter((d) => !g.porIso.has(d.id)).length;
    const items = ORDEN.map((k) => cuad(CLASES[k].col, `${CLASES[k].es} · <b>${n(k)}</b>`));
    items.push(cuad(SIN, 'sin las cuatro cifras'));
    if (E.est) items.push(cuad('', 'alguna cifra estimada', 'rayado'));
    P.abajo.innerHTML = ley(items, [tv ? `Cada año, la clase de las tasas medias de los ${E.vn} años que acaban en él (ventana móvil): ▶ recorre los años.` : '',
      sinForma ? `${sinForma} países pequeños no tienen forma en este mapa: están en los cuadrantes.` : '', fuera(b0, b1),
      E.est && !denEstSenal() ? NOTA_PIB : '', notaParcial()]);
    if (pts.length < 3) return vacio(P.plot, 'Pocos países con las cuatro cifras', 'Prueba otros años u otro material.');
    const { svg, W, H } = svgEn(P.plot);
    const raya = rayas(svg);
    const proj = d3.geoEqualEarth().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'FeatureCollection', features: feats });
    const path = d3.geoPath(proj);
    const tipF = (ev, f) => {
      const d = porId.get(f.iso3);
      tip(d ? tipTasas(d) : `<b>${esc(PAIS.get(f.iso3)?.nombre || f.properties?.name || '')}</b><br><span class="gris">Sin las cuatro cifras (${denNom()} y material en ${b0} y ${b1}).</span>`, ev);
    };
    svg.append('path').attr('d', path({ type: 'Sphere' })).attr('fill', '#f7f5f0').attr('stroke', '#e2ddd2');
    svg.append('g').selectAll('path').data(feats).join('path').attr('class', 'pais-mapa').attr('d', path)
      .attr('fill', (f) => (porId.has(f.iso3) ? CLASES[porId.get(f.iso3).c].col : SIN))
      .on('mousemove', tipF).on('mouseleave', () => tip(null))
      .on('click', (ev, f) => { if (PAIS.has(f.iso3)) { tip(null); alternar(f.iso3); } });
    if (E.est) {
      svg.append('g').attr('pointer-events', 'none').selectAll('path').data(feats.filter((f) => porId.get(f.iso3)?.est)).join('path')
        .attr('d', path).attr('fill', raya);
    }
    svg.append('path').attr('d', path(g.borde)).attr('fill', 'none').attr('stroke', '#fff').attr('stroke-width', 0.6).attr('pointer-events', 'none');
    svg.append('g').attr('pointer-events', 'none').selectAll('path').data(feats.filter((f) => E.p.includes(f.iso3))).join('path')
      .attr('d', path).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.6);
    // el año en grande, abajo a la izquierda (sobre el océano), para el recorrido en el tiempo
    if (tv) {
      const [[bx0], [, by1]] = path.bounds({ type: 'Sphere' });
      svg.append('text').attr('class', 'anio-mapa').attr('x', Math.max(8, bx0 + 6)).attr('y', Math.min(H - 8, by1 - 6)).text(`${b0}–${b1}`);
    }
  }

  // ───────── 3 · clases de Tapio por periodos ─────────
  function periodos(a0, a1, L) { const out = []; for (let s = a0; s < a1; s += L) out.push([s, Math.min(s + L, a1)]); return out; }
  function vistaTapio(P) {
    const pers = periodos(E.a0, E.a1, E.per);
    const filas = ['WLD', ...E.p].map((id) => ({ id, cel: pers.map(([s, e]) => tasas(id, s, e)) }));
    const det = filas.find((f) => f.id === E.dp) || filas[1] || filas[0];
    const conC = det.cel.filter(Boolean), nd = cuentaClases(conC);
    // escala del detalle (se recorta lo muy extremo, que se marca con un triángulo)
    const vals = conC.flatMap((c) => [c.gp * 100, c.gm * 100]);
    const q98 = d3.quantile(vals.map(Math.abs).sort(d3.ascending), 0.98) || 1;
    const lim = Math.min(E.per === 1 ? 30 : 15, Math.max(1, q98 * 1.12));
    const [ylo, yhi] = d3.scaleLinear().domain([Math.max(-lim, Math.min(0, (d3.min(vals) || 0) * 1.08)), Math.min(lim, Math.max(0.5, (d3.max(vals) || 0) * 1.08))]).nice().domain();
    const fueraEsc = vals.some((v) => v > yhi || v < ylo);
    const perNom = E.per === 1 ? 'año a año' : E.per === 5 ? 'por quinquenios' : 'por décadas';
    titular(`${pregunta('Creció')} ${E.a0}–${E.a1}`,
      conC.length ? `Clases de Tapio ${perNom}. <b>${esc(nombre(det.id))}</b>: de ${conC.length} ${E.per === 1 ? 'años' : 'periodos'} con cifra, ${ORDEN.filter((k) => nd(k)).map((k) => `<b>${nd(k)}</b> de ${CLASES[k].es.toLowerCase()}`).join(', ')}.`
        : `<b>${esc(nombre(det.id))}</b> no tiene las cuatro cifras en ningún periodo del tramo.`);
    const items = ORDEN.map((k) => cuad(CLASES[k].col, `${CLASES[k].es}${conC.length ? ` · <b>${nd(k)}</b>` : ''}`));
    items.push(cuad(SIN, 'sin las cuatro cifras'));
    if (E.est) items.push(cuad('', 'alguna cifra estimada', 'rayado'));
    P.abajo.innerHTML = ley(items, [`Cuentas de ${esc(nombre(det.id))}. Pulsa otro nombre para ver su detalle.`,
      E.p.length ? '' : 'Añade países en las opciones para compararlos con el mundo.',
      E.est && !denEstSenal() ? NOTA_PIB : '', notaParcial(), fueraEsc ? '▲▼ en el detalle: fuera de escala (la cifra, al pasar el ratón).' : '']);
    const { svg, W, H } = svgEn(P.plot);
    const raya = rayas(svg);
    const wL = Math.min(190, Math.max(84, d3.max(filas, (f) => nombre(f.id).length) * 7.2 + 14));
    const x = d3.scaleLinear([E.a0, E.a1], [wL, W - 12]);
    const top = 20, rowH = Math.max(13, Math.min(26, (H * 0.44 - top) / filas.length));
    // años encima de las franjas: el primero y el último siempre
    const ge = svg.append('g').attr('class', 'eje');
    const ma = marcasAnios(E.a0, E.a1, x, 38);
    ma.forEach((a, i) => ge.append('text').attr('x', x(a)).attr('y', 12).attr('text-anchor', i === 0 ? 'start' : i === ma.length - 1 ? 'end' : 'middle').text(a));
    filas.forEach((f, i) => {
      const y0 = top + i * rowH;
      svg.append('text').attr('class', `fila-etq${f === det ? ' activa' : ''}`).attr('x', wL - 8).attr('y', y0 + rowH / 2 + 4).attr('text-anchor', 'end')
        .text(nombre(f.id)).on('click', () => { E.dp = f.id; guardar(); dibujar(); });
      const g = svg.append('g');
      f.cel.forEach((c, j) => {
        const [s, e] = pers[j], x0 = x(s), w = Math.max(0.5, x(e) - x(s) - (x(e) - x(s) > 4 ? 1 : 0));
        g.append('rect').attr('x', x0).attr('y', y0 + 1).attr('width', w).attr('height', rowH - 2).attr('fill', c ? CLASES[c.c].col : SIN)
          .on('mousemove', (ev) => tip(c ? tipTasas(c) : `<b>${esc(nombre(f.id))}</b> · ${s}–${e}<br><span class="gris">Sin las cuatro cifras.</span>`, ev))
          .on('mouseleave', () => tip(null));
        if (E.est && c?.est) g.append('rect').attr('x', x0).attr('y', y0 + 1).attr('width', w).attr('height', rowH - 2).attr('fill', raya).attr('pointer-events', 'none');
      });
      if (f === det) svg.append('rect').attr('x', wL - 2).attr('y', y0).attr('width', W - 12 - wL + 4).attr('height', rowH).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.4);
    });
    // detalle: tasas de cada periodo del país elegido
    const yT = top + filas.length * rowH + 34, yB = H - 22;
    if (yB - yT < 60 || !vals.length) return;
    const fam = M.color;
    const tt = svg.append('text').attr('class', 'rotulo fuerte').attr('x', wL).attr('y', yT - 12).text(`${nombre(det.id)}: crecimiento medio anual`);
    const wt = tt.node().getComputedTextLength();
    const ml = svg.append('g').attr('transform', `translate(${wL + wt + 16},${yT - 21})`);
    const libre = W - 12 - (wL + wt + 16);
    [[TINTA, denNom()], [fam, `${cap(M.nom)}${PC() ? ' por hab.' : ''}`]].reduce((dx, [c, t]) => {
      ml.append('rect').attr('x', dx).attr('y', 1).attr('width', 10).attr('height', 10).attr('fill', c);
      const tx = ml.append('text').attr('class', 'rotulo').attr('x', dx + 14).attr('y', 10).text(t);
      let s = t;
      while (dx + 14 + tx.node().getComputedTextLength() > libre && s.length > 6) { s = s.slice(0, -1); tx.text(`${s}…`); }
      return dx + 14 + tx.node().getComputedTextLength() + 14;
    }, 0);
    const y = d3.scaleLinear([ylo, yhi], [yB, yT]);
    const gf = svg.append('g'), gr = svg.append('g').attr('class', 'eje'), gb = svg.append('g');
    det.cel.forEach((c, j) => {
      const [s, e] = pers[j], bw = x(e) - x(s);
      if (c) gf.append('rect').attr('x', x(s)).attr('y', yT).attr('width', Math.max(0.5, bw - (bw > 4 ? 1 : 0))).attr('height', yB - yT).attr('fill', tinte(CLASES[c.c].col, 0.2));
    });
    y.ticks(Math.max(3, Math.round((yB - yT) / 45))).forEach((t) => {
      gr.append('line').attr('x1', wL).attr('x2', W - 12).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', 'rgba(20,24,29,.1)');
      gr.append('text').attr('x', wL - 6).attr('y', y(t) + 4).attr('text-anchor', 'end').text(`${minus(num(t, 1))} %`);
    });
    det.cel.forEach((c, j) => {
      const [s, e] = pers[j], x0 = x(s), bw = x(e) - x(s);
      if (!c) return;
      const anch = Math.max(0.6, (bw * 0.78) / 2), pad = (bw - 2 * anch) / 2;
      [[c.gp * 100, TINTA, 0], [c.gm * 100, fam, 1]].forEach(([v, col, k]) => {
        const vc = Math.max(ylo, Math.min(yhi, v)), y0 = y(Math.max(0, vc)), y1 = y(Math.min(0, vc));
        gb.append('rect').attr('x', x0 + pad + k * anch).attr('y', y0).attr('width', Math.max(0.6, anch - (anch > 3 ? 0.8 : 0))).attr('height', Math.max(0.5, y1 - y0))
          .attr('fill', col).attr('fill-opacity', E.est && (k ? c.estM : denEstSenal() && (esEst(c.ex0) || esEst(c.ex1))) ? 0.45 : 1);
        if (v !== vc) gb.append('path').attr('d', v > 0 ? `M${x0 + pad + k * anch},${y(yhi)}l${anch / 2},-5l${anch / 2},5Z` : `M${x0 + pad + k * anch},${y(ylo)}l${anch / 2},5l${anch / 2},-5Z`).attr('fill', col);
      });
    });
    svg.append('line').attr('x1', wL).attr('x2', W - 12).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', TINTA).attr('stroke-width', 1.1);
    // años debajo: el primero y el último siempre
    const mb = marcasAnios(E.a0, E.a1, x, 38);
    mb.forEach((a, i) => ge.append('text').attr('x', x(a)).attr('y', yB + 15).attr('text-anchor', i === 0 ? 'start' : i === mb.length - 1 ? 'end' : 'middle').text(a));
    // capa para el ratón: un periodo entero
    svg.append('g').selectAll('rect').data(pers).join('rect').attr('x', (p) => x(p[0])).attr('y', yT).attr('width', (p) => Math.max(1, x(p[1]) - x(p[0])))
      .attr('height', yB - yT).attr('fill', 'transparent')
      .on('mousemove', (ev, p) => { const c = det.cel[pers.indexOf(p)]; tip(c ? tipTasas(c) : `<b>${esc(nombre(det.id))}</b> · ${p[0]}–${p[1]}<br><span class="gris">Sin las cuatro cifras.</span>`, ev); })
      .on('mouseleave', () => tip(null));
  }

  // ───────── 4 · intensidad y por habitante ─────────
  function ejeTiempo(svg, x, y, W, H, m, o) {
    const ge = svg.append('g').attr('class', 'eje');
    let ticks = y.ticks(Math.max(3, Math.round(H / 55)));
    if (o.log && ticks.length > 7) ticks = ticks.filter((t) => [1, 2, 5].includes(Math.round(t / 10 ** Math.floor(Math.log10(t) + 1e-9))));
    ticks.forEach((t) => {
      ge.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(t)).attr('y2', y(t));
      ge.append('text').attr('x', m.l - 6).attr('y', y(t) + 4).attr('text-anchor', 'end').text(num(t, decS(t)));
    });
    ge.append('line').attr('class', 'base').attr('x1', m.l).attr('x2', W - m.r).attr('y1', H - m.b).attr('y2', H - m.b);
    marcasAnios(E.a0, E.a1, x, 36).forEach((a) => ge.append('text').attr('x', x(a)).attr('y', H - m.b + 16).attr('text-anchor', 'middle').text(a));
  }
  function cursorTiempo(svg, x, W, H, m, html) {
    const cur = svg.append('line').attr('y1', m.t).attr('y2', H - m.b).attr('stroke', TINTA).attr('opacity', 0).attr('pointer-events', 'none');
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', Math.max(1, W - m.r - m.l)).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const [px] = d3.pointer(ev, svg.node()), a = Math.max(E.a0, Math.min(E.a1, Math.round(x.invert(px))));
        cur.attr('x1', x(a)).attr('x2', x(a)).attr('opacity', 0.3);
        tip(html(a), ev);
      })
      .on('pointerleave', () => { cur.attr('opacity', 0); tip(null); });
  }
  function lineasDz(lienzo, S, o) {
    const { svg, W, H } = svgEn(lienzo);
    const vals = S.flatMap((s) => s.pts.filter((p) => p && p.v > 0).map((p) => p.v * o.k));
    if (!vals.length) { svg.append('text').attr('class', 'rotulo gris').attr('x', 10).attr('y', 24).text('Sin cifras en este tramo'); return; }
    const m = { t: 10, r: Math.min(130, Math.max(70, W * 0.16)), b: 24, l: 50 };
    const x = d3.scaleLinear([E.a0, E.a1], [m.l, W - m.r]);
    const y = o.log ? d3.scaleLog([d3.min(vals), d3.max(vals)], [H - m.b, m.t]).nice() : d3.scaleLinear([0, d3.max(vals)], [H - m.b, m.t]).nice();
    ejeTiempo(svg, x, y, W, H, m, o);
    const ok = (p) => p && (o.log ? p.v > 0 : p.v != null);
    const linea = d3.line().defined(ok).x((p) => x(p.a)).y((p) => y(p.v * o.k));
    const etqs = [];
    S.forEach((s) => {
      svg.append('path').attr('d', linea(s.pts)).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', s.id === 'WLD' ? 2.2 : 2)
        .attr('stroke-dasharray', s.id === 'WLD' ? '6 4' : null).attr('stroke-linejoin', 'round');
      if (E.est) {
        svg.append('path').attr('d', d3.line().defined((p) => ok(p) && p.e).x((p) => x(p.a)).y((p) => y(p.v * o.k))(s.pts))
          .attr('fill', 'none').attr('stroke', '#fff').attr('stroke-width', 1.1).attr('stroke-dasharray', '2 3');
      }
      const u = [...s.pts].reverse().find(ok);
      if (u) etqs.push({ y: y(u.v * o.k), x: x(u.a), t: s.nombre, c: s.color });
    });
    etqs.sort((p1, p2) => p1.y - p2.y);
    for (let i = 1; i < etqs.length; i++) if (etqs[i].y - etqs[i - 1].y < 13) etqs[i].y = etqs[i - 1].y + 13;
    const sobra = etqs.length ? etqs[etqs.length - 1].y - (H - m.b) : 0;
    if (sobra > 0) etqs.forEach((l) => { l.y -= sobra; });
    etqs.forEach((l) => {
      svg.append('line').attr('x1', l.x + 3).attr('x2', W - m.r + 12).attr('y1', l.y).attr('y2', l.y).attr('stroke', l.c).attr('stroke-width', 2)
        .attr('stroke-opacity', 0.9).attr('stroke-dasharray', l.t === 'Mundo' ? '4 3' : null);
      const tx = svg.append('text').attr('class', 'etq-fin').attr('x', W - m.r + 15).attr('y', l.y + 4).attr('fill', TINTA).text(l.t);
      let t = l.t;
      while (tx.node().getComputedTextLength() > m.r - 18 && t.length > 4) { t = t.slice(0, -1); tx.text(`${t}…`); }
    });
    cursorTiempo(svg, x, W, H, m, (a) => `<b>${a}</b> · ${esc(o.u)}<br>${S.map((s) => {
      const p = s.pts[a - E.a0];
      return `<span style="color:${s.color}">■</span> ${esc(s.nombre)}: <span class="n">${p && p.v != null ? num(p.v * o.k, decS(p.v * o.k)) : '—'}</span>${p ? ` <span class="gris">${esc(o.estTxt(p, a))}</span>` : ''}`;
    }).join('<br>')}`);
  }
  // desglose por familias de un territorio: áreas apiladas (lo negativo, a cero) y el total del mundo como referencia
  function apiladoDz(lienzo, capas, ref, o) {
    const { svg, W, H } = svgEn(lienzo);
    const anios = d3.range(E.a0, E.a1 + 1);
    const filas = anios.map((a, i) => { const r = { a }; capas.forEach((c, k) => { r[k] = Math.max(0, c.pts[i]?.v || 0) * o.k; }); return r; });
    const pila = d3.stack().keys(capas.map((_, k) => k))(filas);
    const mx = Math.max(d3.max(pila[pila.length - 1], (d) => d[1]) || 0, d3.max(ref?.pts || [], (p) => (p ? p.v * o.k : 0)) || 0);
    if (!mx) { svg.append('text').attr('class', 'rotulo gris').attr('x', 10).attr('y', 24).text('Sin cifras en este tramo'); return; }
    const m = { t: 10, r: Math.min(130, Math.max(70, W * 0.16)), b: 24, l: 50 };
    const x = d3.scaleLinear([E.a0, E.a1], [m.l, W - m.r]), y = d3.scaleLinear([0, mx], [H - m.b, m.t]).nice();
    ejeTiempo(svg, x, y, W, H, m, {});
    const area = d3.area().x((d) => x(d.data.a)).y0((d) => y(d[0])).y1((d) => y(d[1]));
    pila.forEach((capa, k) => svg.append('path').attr('d', area(capa)).attr('fill', capas[k].color).attr('fill-opacity', 0.85).attr('stroke', '#fff').attr('stroke-width', 0.8));
    if (ref) {
      svg.append('path').attr('d', d3.line().defined((p) => p && p.v != null).x((p) => x(p.a)).y((p) => y(p.v * o.k))(ref.pts))
        .attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 2).attr('stroke-dasharray', '6 4');
    }
    // rótulos a la derecha, en el orden de las capas
    const ult = filas[filas.length - 1];
    const etqs = pila.map((capa, k) => ({ y: y((capa[capa.length - 1][0] + capa[capa.length - 1][1]) / 2), t: capas[k].nombre, c: capas[k].color })).filter((l, k) => ult[k] > 0);
    if (ref) { const u = [...ref.pts].reverse().find((p) => p && p.v != null); if (u) etqs.push({ y: y(u.v * o.k), t: ref.nombre, c: TINTA, ref: true }); }
    etqs.sort((p1, p2) => p1.y - p2.y);
    for (let i = 1; i < etqs.length; i++) if (etqs[i].y - etqs[i - 1].y < 13) etqs[i].y = etqs[i - 1].y + 13;
    etqs.forEach((l) => {
      svg.append('rect').attr('x', W - m.r + 4).attr('y', l.y - 4).attr('width', 9).attr('height', l.ref ? 2 : 9).attr('fill', l.c);
      svg.append('text').attr('class', 'etq-fin').attr('x', W - m.r + 17).attr('y', l.y + 4).attr('fill', TINTA).text(l.t);
    });
    cursorTiempo(svg, x, W, H, m, (a) => {
      const i = a - E.a0;
      let tot = 0;
      const lin = capas.map((c) => { const p = c.pts[i]; if (p?.v > 0) tot += p.v; return `<span style="color:${c.color}">■</span> ${esc(c.nombre)}: <span class="n">${p && p.v != null ? num(p.v * o.k, decS(p.v * o.k)) : '—'}</span>`; });
      const r = ref?.pts[i];
      return `<b>${a}</b> · ${esc(o.u)}<br>total: <span class="n">${num(tot * o.k, decS(tot * o.k))}</span><br>${lin.reverse().join('<br>')}`
        + (r ? `<br><span class="gris">${esc(ref.nombre)}: ${num(r.v * o.k, decS(r.v * o.k))}</span>` : '');
    });
  }
  function vistaInt(P) {
    const ids = [...E.p, 'WLD'], anios = d3.range(E.a0, E.a1 + 1), conIdh = E.den.startsWith('idh');
    const col = (id) => (id === 'WLD' ? TINTA : PAL[E.p.indexOf(id) % PAL.length]);
    // A: por unidad de PIB (material ÷ PIB total) o, con IDH, material por habitante ÷ IDH; B: por habitante
    const ptsA = (s, id) => anios.map((a) => {
      const [m, em, av] = deSerie(s, id, a, conIdh);
      const [g, eg] = conIdh ? idhDe(id, a) : pibDe(id, a, false);
      return m != null && g > 0 ? { a, v: m / g, e: esEst(em) || (E.den === 'idha' && esEst(eg)), em, eg, av } : null;
    });
    const ptsB = (s, id) => anios.map((a) => { const [m, em, av] = deSerie(s, id, a, true); return m != null ? { a, v: m, e: esEst(em), em, av } : null; });
    const serieDe = (id) => (id === 'WLD' ? M.mundo : M.serie(id));
    const des = E.des && M.total;
    const det = des ? (ids.includes(E.dp) ? E.dp : E.p[0] || 'WLD') : null;
    let SA, SB, refA, refB;
    if (des) {
      SA = FAMS.map((f) => ({ id: f, nombre: cap(IRP_CORTO[f]), color: HEX.claro[f], pts: ptsA(M.famSerie(f, det), det) }));
      SB = FAMS.map((f) => ({ id: f, nombre: cap(IRP_CORTO[f]), color: HEX.claro[f], pts: ptsB(M.famSerie(f, det), det) }));
      if (det !== 'WLD') { refA = { nombre: 'Mundo (total)', pts: ptsA(M.mundo, 'WLD') }; refB = { nombre: 'Mundo (total)', pts: ptsB(M.mundo, 'WLD') }; }
    } else {
      SA = ids.map((id) => ({ id, nombre: nombre(id), color: col(id), pts: ptsA(serieDe(id), id) }));
      SB = ids.map((id) => ({ id, nombre: nombre(id), color: col(id), pts: ptsB(serieDe(id), id) }));
    }
    const maxDe = (S, ref) => Math.max(d3.max(S.flatMap((s) => s.pts.filter(Boolean).map((p) => p.v))) || 0, d3.max((ref?.pts || []).filter(Boolean), (p) => p.v) || 0,
      des ? d3.max(anios.map((_, i) => d3.sum(S, (s) => Math.max(0, s.pts[i]?.v || 0)))) || 0 : 0);
    const eA = conIdh ? escalaDe(maxDe(SA, refA), M.unidad, 'hab') : escalaDe(maxDe(SA, refA), M.unidad, 'int');
    const eB = escalaDe(maxDe(SB, refB), M.unidad, 'hab');
    const uA = conIdh ? `${eA.u} ÷ ${denNom()}` : eA.u;
    // lectura: el primer país con cifra en el último año común, frente al mundo
    let txt = '';
    const wA = ptsA(M.mundo, 'WLD'), wB = ptsB(M.mundo, 'WLD');
    const yo = des ? (det !== 'WLD' ? det : null) : E.p.find((id) => ptsA(serieDe(id), id).some(Boolean));
    if (yo) {
      const pa = ptsA(serieDe(yo), yo), pb = ptsB(serieDe(yo), yo), j = [...anios.keys()].reverse().find((k) => pa[k] && wA[k]);
      if (j != null) {
        const verbo = { consumir: 'consumía', extraer: 'extraía', producir: 'producía' }[M.verbo];
        txt = `${cap(esc(M.nom))}. En ${anios[j]}, ${esc(nombre(yo))} ${verbo} ${num(pa[j].v * eA.k, decS(pa[j].v * eA.k))} ${conIdh ? `${eA.u} por punto de ${denNom()}` : eA.u.replace('por dólar', 'por dólar de PIB')} (${num(pa[j].v / wA[j].v, 2)} veces el mundo)`
          + (pb[j] && wB[j] ? ` y ${num(pb[j].v * eB.k, decS(pb[j].v * eB.k))} ${eB.u} (${num(pb[j].v / wB[j].v, 2)} veces el mundo).` : '.');
      }
    }
    titular(`<b>${esc(cap(`${M.flCorto} de ${M.mat}`))}</b> ${conIdh ? `por habitante, frente al ${denNom()}` : 'por dólar de PIB y por habitante'}${des ? `: ${esc(nombre(det))}, por familias` : ''}, ${E.a0}–${E.a1}`,
      txt || `${cap(esc(M.nom))}: ${conIdh ? `por habitante y unidad de ${denNom()}` : 'por dólar de PIB (PPA de 2011)'} y por habitante.`);
    const muestra = (c, dash) => `<svg class="mues" viewBox="0 0 30 12"><line x1="1" x2="29" y1="6" y2="6" stroke="${c}" stroke-width="2.4" ${dash ? 'stroke-dasharray="6 4"' : ''}/></svg>`;
    const items = des ? [...SA.map((s) => cuad(s.color, s.nombre)), ...(refA ? [`<span>${muestra(TINTA, true)}Mundo (todos los materiales)</span>`] : [])]
      : SA.map((s) => `<span>${muestra(s.color, s.id === 'WLD')}${esc(s.nombre)}</span>`);
    if (E.est && !des) items.push('<span><svg class="mues" viewBox="0 0 30 12"><line x1="1" x2="29" y1="6" y2="6" stroke="#5f6873" stroke-width="3"/><line x1="1" x2="29" y1="6" y2="6" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 3"/></svg>tramo con alguna cifra estimada</span>');
    P.abajo.innerHTML = ley(items, [
      des ? `Desglose de ${esc(nombre(det))} en las cuatro familias del IRP; una familia negativa (más exportación que extracción e importación) se apila a cero.` : '',
      `Mundo: ${esc(M.mundoNota)} ÷ ${conIdh ? `${denNom()} mundial, por habitante` : 'PIB mundial'}; por habitante, con la población que lleva la base del PIB.`,
      E.est && !des ? 'Se señala lo estimado del material (y del IDH aumentado); el PIB total y el IDH de la base curada, enteros estimados, no.' : '']);
    const W = P.plot.clientWidth, dos = W > 760;
    P.plot.innerHTML = `<div class="facetas" style="grid-template-columns:${dos ? 'repeat(2,minmax(0,1fr))' : '1fr'};grid-template-rows:${dos ? '1fr' : 'repeat(2,minmax(0,1fr))'}">`
      + `<div class="faceta"><h4>${conIdh ? `Por habitante y unidad de ${denNom()}` : 'Por unidad de PIB'}<small>${esc(uA)}${conIdh ? '' : ' (dólares de 2011, PPA)'}</small></h4><div class="lienzo"></div></div>`
      + `<div class="faceta"><h4>Por habitante<small>${esc(eB.u)}</small></h4><div class="lienzo"></div></div></div>`;
    const [l1, l2] = P.plot.querySelectorAll('.lienzo');
    if (des) {
      apiladoDz(l1, SA, refA, { ...eA, u: uA });
      apiladoDz(l2, SB, refB, eB);
      return;
    }
    lineasDz(l1, SA, { ...eA, u: uA, log: E.log, estTxt: (p, a) => `material ${estMat(p.em, a)}${p.av ? ` (${p.av})` : ''}; ${denNom().replace(' por habitante', '')} ${estDen(p.eg)}` });
    lineasDz(l2, SB, { ...eB, log: E.log, estTxt: (p, a) => `material ${estMat(p.em, a)}${p.av ? ` (${p.av})` : ''}` });
  }

  // ───────── dibujar la vista ─────────
  async function dibujar() {
    if (!vivo || !M) return;
    const tok = ++DIB;
    const P = partes();
    if (!P.plot) return;
    if (!reloj) tip(null);
    pintarPie();
    P.plot.innerHTML = '';
    if (E.v === 'cuad') vistaCuad(P);
    else if (E.v === 'mapa') await vistaMapa(P, tok);
    else if (E.v === 'tapio') vistaTapio(P);
    else vistaInt(P);
    if (tok === DIB) tamDib = tamGrafica();
  }
  function tamGrafica() { const r = ctx.grafica.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; }
  // pie corto (las fórmulas y de dónde sale cada serie); lo largo, en la ventana. Se pinta antes que la gráfica para que
  // el alto de la gráfica ya cuente con él.
  function pintarPie() {
    const el = ctx.pie.querySelector('.dz-pie');
    el.innerHTML = `<p><span class="formula">g = (X₁ ÷ X₀)<sup>1/n</sup> − 1 · b = g(material) ÷ g(${denNom()})</span> · umbrales de Tapio 0,8 y 1,2 (Infante-Amate, Travieso y Aguilera, 2025)${E.v === 'mapa' && E.mv === 'ventana' ? ` · ventana móvil de ${E.vn} años` : ''} · <button type="button" class="an-info-txt" data-info="1">cómo se calcula y referencias</button></p>`
      + `<p>Material: ${esc(M.fuente)}. ${E.den.startsWith('idh') ? `${denNom()}: base del IDH (${E.den === 'idha' ? 'IDH aumentado histórico' : 'IDH de la base curada'}); población: su base` : 'PIB: base del PIB (la de CHE), dólares de 2011 (PPA)'}. Nada se rellena ni se interpola.</p>`;
    el.querySelector('[data-info]').addEventListener('click', abrirInfo);
  }

  // ───────── ventana: cómo se calcula ─────────
  function abrirInfo() {
    dlg.querySelector('h2').textContent = 'Cómo se calcula';
    dlg.querySelector('.an-ventana-cuerpo').innerHTML = `
      <p>Desacoplar es que la economía crezca sin que crezca, o creciendo menos, la presión sobre el medio. Haberl y otros (2020) lo definen así: hay desacoplamiento absoluto cuando el PIB crece y el uso de recursos o las emisiones bajan en términos absolutos, y relativo cuando el uso de recursos o las emisiones crecen menos que el PIB.</p>
      <h3>El material: todos los materiales</h3>
      <p>Por defecto, todo lo que extrae (DE) o consume (DMC) cada país según las cuentas de flujos de materiales del IRP (ONU, edición 2021, 1970-2019): la suma, en toneladas, de sus cuatro familias (biomasa, minerales metálicos, minerales no metálicos y combustibles fósiles), solo en los años en que las cuatro tienen cifra. Las familias se pueden ver una a una o como desglose. El IRP da cifra propia a los países salidos de la URSS y de Yugoslavia desde 1992 (antes, ceros) y a Chequia, Eslovaquia y Etiopía desde 1993.</p>
      <p>Las series de las bases de VETA (biomasa agraria, fósiles o un producto) quedan como comparación parcial: una sola familia frente a todo el PIB mide solo una parte de lo que la economía usa.</p>
      <h3>El denominador: PIB o IDH</h3>
      <p>Con <b>PIB</b>, el material total frente al PIB total; con <b>PIB por habitante</b> o con el <b>IDH</b>, el material por habitante (población de cada año). Frente al IDH se mira si el bienestar crece sin que crezca el material por persona, como hace CHE con las emisiones. El IDH es un índice de 0 a 1 y sus tasas son pequeñas: una misma subida del material da una b mayor que frente al PIB.</p>
      <p class="nota">IDH: el de la base curada (la base lo da entero como estimación) o el IDH aumentado histórico, que según la nota de la base sigue la fórmula de Prados de la Escosura y trae cifras de fuente en unos años y estimadas en otros.</p>
      <h3>Las tasas</h3>
      <p>Para cada país y tramo, la tasa media anual compuesta del denominador y la del material entre el primer y el último año, solo si hay cifra positiva de las dos variables en los dos años; lo que pasa entre medias no cuenta:</p>
      <span class="formula">g = (X₁ ÷ X₀)<sup>1/n</sup> − 1, con n = años del tramo</span>
      <h3>Las seis clases</h3>
      <p>Siguen el modelo de Tapio (2005) en la adaptación de seis clases de Infante-Amate, Travieso y Aguilera (2025, Métodos, «Tapio model», p. 7), que lo aplican al PIB y a las emisiones; aquí la presión es el material. La elasticidad es</p>
      <span class="formula">b = g(material) ÷ g(denominador)</span>
      <ul class="clases">${ORDEN.map((k) => `<li><i style="background:${CLASES[k].col}"></i><span><b>${CLASES[k].es}</b>: ${CLASES[k].exp}.</span></li>`).join('')}</ul>
      <p class="nota">Los nombres son los del artículo, pensado para emisiones. El artículo calcula b con el cambio de un año al siguiente; aquí eso es la opción «año a año», y en tramos más largos b es el cociente de las tasas medias anuales. Si el denominador no cambia, el tramo cuenta como de denominador que no crece.</p>
      <h3>El mapa en el tiempo</h3>
      <p>Cada año del recorrido pinta la clase de cada país con las tasas medias de los N años que acaban en ese año (ventana móvil de 5, 10 o 20 años): una ventana más larga suaviza los vaivenes de un año a otro. El recorrido acaba en el último año con cifras.</p>
      <h3>Los tramos</h3>
      <p>Los tramos rápidos son cortes con un hito a un lado; la barra de dos tiradores deja elegir cualquier otro. Lo que pasa entre el primer y el último año del tramo no cuenta en la tasa.</p>
      <h3>Intensidad y por habitante</h3>
      <span class="formula">intensidad = material ÷ PIB total · por habitante = material ÷ población · con IDH: (material ÷ población) ÷ IDH</span>
      <p>El mundo es el total mundial del material (${esc(M.mundoNota)}) frente al PIB o el IDH mundial de sus bases; su población es la que lleva la base del PIB (PIB mundial ÷ PIB mundial por habitante).</p>
      <h3>Lo que el visor no hace</h3>
      <p>No estima, no rellena huecos ni interpola. Las entidades históricas (URSS, Yugoslavia, India británica…) no tienen PIB ni IDH en sus bases, que son por país de hoy, y quedan fuera. Con «señalar lo estimado» se marca lo estimado del material y, con PIB por habitante o IDH aumentado, del denominador; el PIB total y el IDH de la base curada sus bases los dan enteros como estimados y no se marcan. El estado de cada cifra sale siempre al pasar el ratón.</p>
      <h3>Para leerlo</h3>
      <p>Krausmann y otros (2009) observan que el consumo mundial de materiales solo bajó en algunos años de la I Guerra Mundial, de la crisis de 1930-1932, de la II Guerra Mundial y en 1992, todos de recesión: la «reducción recesiva» de este análisis.</p>
      <p>El DMC es territorial: un país que importa productos en lugar de materias primas mejora su PIB por tonelada sin que baje lo que su economía mueve en el mundo. Wiedmann y otros (2015) encuentran que en la UE, la OCDE, Estados Unidos, Japón y el Reino Unido el PIB por unidad de DMC mejoró entre 1990 y 2008, pero la huella material creció al ritmo del PIB.</p>
      <p>Para las emisiones, Infante-Amate, Travieso y Aguilera (2024) estudian a la vez el bienestar, el crecimiento y las emisiones en los últimos 150 años.</p>
      <h3>Referencias</h3>
      <ol class="refs">
        <li>Haberl, H., Wiedenhofer, D., Virág, D., Kalt, G., Plank, B., Brockway, P., Fishman, T., Hausknost, D., Krausmann, F., Leon-Gruchalski, B., Mayer, A., Pichler, M., Schaffartzik, A., Sousa, T., Streeck, J. y Creutzig, F. (2020). A systematic review of the evidence on decoupling of GDP, resource use and GHG emissions, part II: synthesizing the insights. <i>Environmental Research Letters</i> 15(6): 065003. doi:10.1088/1748-9326/ab842a (resumen, p. 1).</li>
        <li>Infante-Amate, J., Travieso, E. y Aguilera, E. (2025). Green growth in the mirror of history. <i>Nature Communications</i> 16: 3766. doi:10.1038/s41467-025-58777-4 (Métodos, «Tapio model», p. 7).</li>
        <li>Infante-Amate, J., Travieso, E. y Aguilera, E. (2024). Unsustainable prosperity? Decoupling wellbeing, economic growth, and greenhouse gas emissions over the past 150 years. <i>World Development</i> 184: 106754. doi:10.1016/j.worlddev.2024.106754.</li>
        <li>Tapio, P. (2005). Towards a theory of decoupling: degrees of decoupling in the EU and the case of road traffic in Finland between 1970 and 2001. <i>Transport Policy</i> 12: 137-151 (citado por Infante-Amate y otros, 2025, ref. 28).</li>
        <li>Krausmann, F., Gingrich, S., Eisenmenger, N., Erb, K.-H., Haberl, H. y Fischer-Kowalski, M. (2009). Growth in global materials use, GDP and population during the 20th century. <i>Ecological Economics</i> 68(10): 2696-2705. doi:10.1016/j.ecolecon.2009.05.007 (§3.1, p. 2699).</li>
        <li>Wiedmann, T. O., Schandl, H., Lenzen, M., Moran, D., Suh, S., West, J. y Kanemoto, K. (2015). The material footprint of nations. <i>Proceedings of the National Academy of Sciences</i> 112(20): 6271-6276. doi:10.1073/pnas.1220362110 (§1.2, p. 3).</li>
      </ol>`;
    if (!dlg.open) dlg.showModal();
  }

  // ───────── tramos rápidos, cada uno con lo que es ─────────
  function tramos() {
    const [lo, hi] = rango();
    const L = M.irp ? [
      [1970, hi, 'todos los años de las cuentas del IRP'],
      [1970, 1990, 'hasta 1990, antes de que se disolvieran la URSS y Yugoslavia'],
      [1992, hi, 'desde 1992, cuando el IRP empieza a dar cifra propia a los países salidos de la URSS y de Yugoslavia'],
      [2000, hi, 'lo que va de siglo, hasta el último año del IRP'],
      [2008, hi, 'desde la crisis financiera de 2008'],
    ] : [
      [lo, 1913, 'desde el primer año con cifras hasta la I Guerra Mundial'],
      [1913, 1950, 'las dos guerras mundiales y la crisis de 1929'],
      [1950, 1973, 'de la posguerra a la primera crisis del petróleo'],
      [1973, 2000, 'de la crisis del petróleo al cambio de siglo'],
      [2000, hi, 'lo que va de siglo'],
      [lo, hi, 'todos los años con cifras'],
    ];
    return L.map(([a, b, t]) => [Math.max(a, lo), Math.min(b, hi), t]).filter(([a, b]) => b - a >= 3)
      .filter(([a, b], i, arr) => arr.findIndex(([c, d]) => c === a && d === b) === i);
  }

  // ───────── opciones ─────────
  function montarOpciones() {
    let n = 0;
    const paso = (t, info) => `<h3><span class="paso-n">${++n}</span><span>${t}</span>${info ? '<button type="button" class="ayuda-btn" data-info="1" aria-label="Cómo se calcula">?</button>' : ''}</h3>`;
    const grupo = (g, ops, sel) => `<div class="pastillas" data-g="${g}">${ops.map(([k, l, dis, tit]) => `<button type="button" class="btn" data-k="${k}" aria-pressed="${String(k) === String(sel)}"${dis ? ' disabled' : ''}${tit ? ` title="${esc(tit)}"` : ''}>${l}</button>`).join('')}</div>`;
    const selIrp = E.fu === 'irp' ? E.ma : '';
    let h = paso('Material') + grupo('irp', [['total', 'Todos los materiales'], ...FAMS.map((f) => [f, cap(IRP_CAT[f])])], selIrp)
      + '<p class="nota">Cuentas de flujos de materiales del IRP (ONU), 1970-2019, en toneladas. «Todos» es la suma de las cuatro familias; cada familia, por separado, es un desglose.</p>';
    const tipo = E.fu === 'base' ? (E.ma === 'fam:biomasa' ? 'bio' : E.ma === 'fam:fosiles' ? 'fos' : 'prod') : '';
    h += `<details class="an-mas"${E.fu === 'base' ? ' open' : ''}><summary>Otras series (comparación parcial)</summary>`
      + '<p class="nota aviso">Una sola familia o un producto frente a todo el PIB es una comparación parcial: el PIB lo produce toda la economía, no solo esa parte.</p>'
      + grupo('tipo', [['bio', 'Biomasa agraria (VETA)'], ['fos', 'Combustibles fósiles (VETA, PJ)'], ['prod', 'Un producto (VETA)']], tipo);
    if (tipo === 'prod') {
      h += `<div class="an-elegido"><b>${esc(M.p.nombre)}</b><small>${esc([M.p.detalle, M.p.categoria].filter(Boolean).join(' · '))}</small></div>`
        + '<div class="an-buscar"><input id="dz-pb" type="search" placeholder="buscar otro producto…" autocomplete="off" aria-label="buscar producto"></div><div class="an-sug" id="dz-ps"></div>';
    }
    h += '</details>';
    h += paso('Flujo') + grupo('fl', [['produccion', E.fu === 'irp' ? 'Extracción (DE)' : M.p?.extraccion === false ? 'Producción' : 'Extracción', !M.flujos.includes('produccion')],
      ['consumo', E.fu === 'irp' ? 'Consumo (DMC)' : 'Consumo aparente', !M.flujos.includes('consumo')]], M.fl);
    h += paso('Frente a') + grupo('den', [['pib', 'PIB'], ['pibpc', 'PIB por habitante'], ['idh', 'IDH', !HAY_IDH], ['idha', 'IDH aumentado', !HAY_IDH]], E.den)
      + `<p class="nota">${E.den === 'pib' ? 'Material total frente al PIB total, en dólares internacionales de 2011 (PPA).'
        : E.den === 'pibpc' ? 'Material por habitante frente al PIB por habitante.'
          : 'Material por habitante frente al IDH: ¿crece el bienestar sin que crezca el material por persona?'}${E.v === 'int' ? ' En intensidad se ven a la vez el cociente y la cifra por habitante.' : ''}</p>`;
    h += paso('Vista', true) + grupo('v', VISTAS, E.v);
    if (E.v === 'cuad') {
      h += `<label class="an-campo"><span>Resaltar una región</span><select id="dz-reg"${E.fac ? ' disabled' : ''}><option value="">todas</option>${REGIONES.map((r) => `<option value="${r}"${r === E.reg ? ' selected' : ''}>${REGION_ES[r]}</option>`).join('')}</select></label>`
        + `<label class="an-fila"><input type="checkbox" id="dz-fac"${E.fac ? ' checked' : ''}> una gráfica por región (misma escala)</label>`;
    }
    if (E.v === 'mapa') {
      h += `<div class="an-sub"><span>Mapa</span>${grupo('mv', [['ventana', 'en el tiempo (▶)'], ['tramo', 'un tramo fijo']], E.mv)}</div>`
        + (E.mv === 'ventana' ? `<div class="an-sub"><span>Ventana móvil</span>${grupo('vn', VENTANAS, E.vn)}</div>`
          + `<p class="nota">Cada año del mapa pinta la clase de los ${E.vn} años que acaban en él.</p>` : '');
    }
    if (E.v === 'tapio') h += `<div class="an-sub"><span>Periodos</span>${grupo('per', PERIODOS, E.per)}</div>`;
    if (E.v === 'int') {
      h += `<label class="an-fila"><input type="checkbox" id="dz-log"${E.log ? ' checked' : ''}${E.des && M.total ? ' disabled' : ''}> escala logarítmica</label>`
        + `<label class="an-fila"><input type="checkbox" id="dz-des"${E.des ? ' checked' : ''}${M.total ? '' : ' disabled'}> desglosar por familias (un territorio)</label>`;
      if (E.des && M.total) {
        const ops = [['WLD', 'Mundo'], ...E.p.map((id) => [id, nombre(id)])];
        h += `<div class="an-sub"><span>Desglose de</span>${grupo('dp', ops, ops.some(([k]) => k === E.dp) ? E.dp : (E.p[0] || 'WLD'))}</div>`;
      }
    }
    h += `<p class="nota">${E.v === 'int' ? 'Intensidad = material ÷ PIB; por habitante = material ÷ población.' : 'Seis clases según las tasas medias anuales.'} <button type="button" class="an-info-txt" data-info="1">¿Cómo se calcula?</button></p>`;
    if (!enVentana()) {
      const T = tramos(), act = T.find(([a, b]) => a === E.a0 && b === E.a1);
      h += paso('Tramo') + grupo('tramo', T.map(([a, b, t]) => [`${a}-${b}`, `${a}–${b}`, false, t]), act ? `${act[0]}-${act[1]}` : '')
        + `<p class="nota">${act ? `<b>${act[0]}–${act[1]}</b>: ${esc(act[2])}.` : `<b>Tramo libre ${E.a0}–${E.a1}</b>.`} Cualquier otro, con los dos tiradores de la barra de debajo de la gráfica.</p>`;
    }
    h += paso('Países')
      + '<div class="an-buscar"><input id="dz-cb" type="search" placeholder="añadir país…" autocomplete="off" aria-label="añadir país"></div><div class="an-sug" id="dz-cs"></div>'
      + `<div class="chips">${E.p.map((id) => `<span class="chip">${E.v === 'int' && !(E.des && M.total) ? `<i style="background:${PAL[E.p.indexOf(id)]}"></i>` : ''}${esc(nombre(id))}<button type="button" data-q="${id}" aria-label="quitar ${esc(nombre(id))}">×</button></span>`).join('')}</div>`
      + `<div class="preajustes">${Object.keys(PRE).map((k) => `<button type="button" class="btn" data-p="${k}">${k}</button>`).join('')}<button type="button" class="btn" data-p="">vaciar</button></div>`
      + `<p class="nota">${E.v === 'tapio' ? 'Cada país es una fila; el mundo va siempre arriba.' : E.v === 'int' ? 'Cada país es una línea; el mundo, la discontinua.' : 'Pulsa un país en la gráfica o en el mapa para seguirlo.'} Hasta ocho.</p>`;
    h += paso('Presentación') + `<label class="an-fila"><input type="checkbox" id="dz-est"${E.est ? ' checked' : ''}> señalar lo estimado</label>`
      + '<p class="nota">Lo estimado sale hueco, rayado o con trazo blanco; el estado de cada cifra, al pasar el ratón.</p>';
    ctx.opciones.innerHTML = `<div class="an-opc">${h}</div>`;
    const O = ctx.opciones;
    O.querySelectorAll('.pastillas button').forEach((b) => b.addEventListener('click', () => {
      const g = b.parentElement.dataset.g, k = b.dataset.k;
      if (g === 'irp') { E.fu = 'irp'; E.ma = k; if (k !== 'total') E.des = false; }
      else if (g === 'tipo') {
        E.fu = 'base';
        E.ma = k === 'bio' ? 'fam:biomasa' : k === 'fos' ? 'fam:fosiles' : (I.prod.has(E.ma) && !E.ma.startsWith('fam:') ? E.ma : (I.prod.has('min:copper__mine_content') ? 'min:copper__mine_content' : 'agg:fao:cereales'));
        E.des = false;
      } else if (g === 'fl') E.fl = k;
      else if (g === 'den') E.den = k;
      else if (g === 'v') E.v = k;
      else if (g === 'per') E.per = +k;
      else if (g === 'mv') E.mv = k;
      else if (g === 'vn') E.vn = +k;
      else if (g === 'dp') E.dp = k;
      else if (g === 'tramo') { const [a, c] = k.split('-').map(Number); E.a0 = a; E.a1 = c; }
      pintarTodo();
    }));
    O.querySelectorAll('[data-info]').forEach((b) => b.addEventListener('click', abrirInfo));
    O.querySelector('#dz-reg')?.addEventListener('change', (ev) => { E.reg = ev.target.value; guardar(); dibujar(); });
    O.querySelector('#dz-fac')?.addEventListener('change', (ev) => { E.fac = ev.target.checked; guardar(); montarOpciones(); dibujar(); });
    O.querySelector('#dz-log')?.addEventListener('change', (ev) => { E.log = ev.target.checked; guardar(); dibujar(); });
    O.querySelector('#dz-des')?.addEventListener('change', (ev) => { E.des = ev.target.checked; pintarTodo(); });
    O.querySelector('#dz-est').addEventListener('change', (ev) => { E.est = ev.target.checked; guardar(); dibujar(); });
    // buscador de productos (los que tienen extracción, producción o consumo)
    const pb = O.querySelector('#dz-pb'), ps = O.querySelector('#dz-ps');
    if (pb) {
      const lista = I.productos.filter((p) => p.flujos.includes('produccion') || p.flujos.includes('consumo'));
      pb.addEventListener('input', () => {
        const t = sinT(pb.value.trim());
        ps.innerHTML = t.length < 2 ? '' : lista.filter((p) => sinT(`${p.nombre} ${p.detalle} ${p.categoria}`).includes(t)).slice(0, 12)
          .map((p) => `<button type="button" data-id="${esc(p.id)}">${esc(p.nombre)}<small>${esc([p.detalle, p.categoria].filter(Boolean).join(' · '))}</small></button>`).join('');
      });
      pb.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') ps.querySelector('button')?.click(); });
      ps.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) { E.fu = 'base'; E.ma = b.dataset.id; pintarTodo(); } });
    }
    // países
    const cb = O.querySelector('#dz-cb'), cs = O.querySelector('#dz-cs');
    cb.addEventListener('input', () => {
      const t = sinT(cb.value.trim());
      cs.innerHTML = t ? PAISES.filter((p) => !E.p.includes(p.id) && sinT(p.nombre).includes(t)).slice(0, 8)
        .map((p) => `<button type="button" data-id="${p.id}">${esc(p.nombre)}</button>`).join('') : '';
    });
    cb.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') cs.querySelector('button')?.click(); });
    cs.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b && E.p.length < 8) { E.p = [...E.p, b.dataset.id]; pintarTodo(); } });
    O.querySelectorAll('.chip button').forEach((b) => b.addEventListener('click', () => { E.p = E.p.filter((x) => x !== b.dataset.q); pintarTodo(); }));
    O.querySelectorAll('.preajustes button').forEach((b) => b.addEventListener('click', () => { E.p = (PRE[b.dataset.p] || []).filter((x) => PAIS.has(x)); pintarTodo(); }));
  }

  // ───────── carga y pintado completo (tras cualquier cambio de opciones) ─────────
  async function pintarTodo() {
    const tok = ++TOK;
    parar();
    tip(null);
    if (!ctx.grafica.querySelector('.an-graf')) ctx.grafica.innerHTML = '<div class="an-graf"><div class="g-plot"><div class="vacio-an"><b>Cargando…</b></div></div></div>';
    try {
      const m = await cargarMaterial();
      if (tok !== TOK || !vivo) return;
      M = m;
      E.fl = M.fl;
      const [lo, hi] = rango();
      E.a1 = Math.min(Math.max(E.a1, lo + 1), hi);
      E.a0 = Math.max(Math.min(E.a0, E.a1 - 1), lo);
      if (!E.ta || E.ta > hi || E.ta < lo + E.vn) E.ta = hi;
      if (E.dp && E.dp !== 'WLD' && !E.p.includes(E.dp)) E.dp = '';
      if (!M.total) E.des = false;
      const ids = necesitaPob();
      if (ids.length) {
        if (ids.length > 20) vacioCargando('Cargando la población de cada país…');
        await cargarPob(ids);
        if (tok !== TOK || !vivo) return;
      }
      guardar();
      montarOpciones();
      marco();
      await dibujar();
    } catch (err) {
      console.error(err);
      ctx.grafica.innerHTML = `<div class="an-graf"><div class="g-plot"><div class="vacio-an"><b>No se pudieron leer las series</b>${esc(err.message)}</div></div></div>`;
    }
  }
  function vacioCargando(t) { const p = ctx.grafica.querySelector('.g-plot'); if (p) p.innerHTML = `<div class="vacio-an"><b>${t}</b></div>`; }

  await pintarTodo();
  // si cambia el tamaño de la gráfica respecto al del último dibujo (al cargar las tipografías, al cambiar de alto el
  // título o la ventana), se vuelve a dibujar
  const ro = new ResizeObserver(() => {
    if (tamGrafica() !== tamDib) { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => dibujar()); }
  });
  ro.observe(ctx.grafica);
  ctx.listo();
  return {
    redibujar: () => { if (vivo && M) dibujar(); },
    destruir: () => { vivo = false; parar(); ro.disconnect(); cancelAnimationFrame(raf); tip(null); dlg.remove(); },
  };
}

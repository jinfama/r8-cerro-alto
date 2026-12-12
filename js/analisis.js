// Armazón de la página de análisis de VETA. Cada análisis es un módulo en js/analisis/<id>.js con esta interfaz:
//
//   export const meta = { id, titulo, resumen, grupo };
//   export async function montar(ctx) → { redibujar?(), destruir?() }
//
//   ctx = { grafica, opciones, titulo, pie,      // elementos del armazón (gráfica ocupa el alto disponible)
//           I,                                   // índice de comun.js > idx()
//           param(k, d), ponerParam(k, v),       // estado en la URL (cada módulo usa sus propias claves)
//           listo() }                            // llamar cuando esté pintado (para las capturas)
//
// El armazón pinta el menú, carga el módulo de ?a=<id>, vuelve a llamar a redibujar() al cambiar el tamaño de la ventana
// y no deja scroll de página en escritorio. Los módulos no tocan nada fuera de sus tres elementos.
import { cabecera, idx, param, ponerParam } from './comun.js';

cabecera('analisis.html');
const I = await idx();
const MODULOS = [
  ['extractivismo', 'Focos y países extractivistas', 'criterios de Gudynas y otros: volumen, destino exportador y procesado', 'Extractivismo'],
  ['criticos', 'Materiales críticos', 'qué es crítico, según quién, y siglo y medio de concentración del suministro', 'Materiales críticos'],
  ['desacoplamiento', 'Desacoplamiento', 'extracción y consumo frente al PIB: intensidad, clases de Tapio y periodos', 'Economía'],
  // Juan, 6-dic-2026: «lo de la comparativa, en modo como teníamos Gapminder, eso yo creo que lo metería en análisis»
  ['comparar', 'Comparar países', 'burbujas en el tiempo, como Gapminder: dos indicadores y la población', 'Comparar'],
  ['conflictos', 'Conflictos ambientales', 'propuesta: series históricas de conflictos (EJAtlas y otras), estudio aparte', 'Pendiente'],
];
// Las fronteras de la mercancía viven en el estudio de cada producto (Juan, 6-dic: «cuando se pincha en cada producto,
// no ahí»); los enlaces viejos van allí.
if (param('a') === 'fronteras') location.replace('producto.html?p=copper&v=fronteras');
const menu = document.getElementById('menu');
const actual = MODULOS.some(([k]) => k === param('a')) ? param('a') : 'extractivismo';
// sin rótulos de grupo: repetían el nombre del análisis (Juan, 6-dic-2026: «ponen minerales críticos, eso lo repites … más
// pequeño y que no haya esas reiteraciones»); la frase de cada uno se ve en el escritorio y, en el móvil, al pasar el dedo
// pictograma pequeño de cada análisis, para las pestañas del móvil (Juan, 6-dic-2026: «le pondría como algún pequeño logo a
// cada encabezamiento. En el móvil»)
const ICO = {
  extractivismo: '<path d="M4 20l7-7M9 6l9 9M13 3l8 8-3 3-8-8z"/>',
  focos: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 4-6 14 0 18M12 3c6 4 6 14 0 18"/>',
  criticos: '<path d="M12 3l8 5v8l-8 5-8-5V8z"/><path d="M12 8l4 2.5v3L12 16l-4-2.5v-3z"/>',
  desacoplamiento: '<path d="M3 18c5-1 8-5 18-12M3 18c6 0 10-1 18-3"/>',
  comparar: '<circle cx="8" cy="15" r="4"/><circle cx="16" cy="8" r="3"/><circle cx="18" cy="17" r="2"/>',
  conflictos: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
};
const ico = (id) => `<svg class="ap-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICO[id] || ''}</svg>`;
menu.innerHTML = MODULOS.map(([id, t, r]) =>
  `<a href="analisis.html?a=${id}" class="${id === actual ? 'activo' : ''}" title="${r}"><b>${ico(id)}${t}</b><span>${r}</span></a>`).join('');
menu.insertAdjacentHTML('afterbegin','<a href="focos.html"><b>'+ico('focos')+'Extracción y consumo ↗</b><span>mapa, venas y Sankey por año, en total o por habitante</span></a>');
if (window.matchMedia('(max-width: 860px)').matches) menu.querySelector('.activo')?.scrollIntoView({ block: 'nearest', inline: 'center' });

const ctx = {
  grafica: document.getElementById('grafica'), opciones: document.getElementById('opciones'),
  titulo: document.getElementById('titulo'), pie: document.getElementById('pie-grafica'),
  I, param, ponerParam, listo: () => { window.__veta.listo = true; },
};
let mod = null;
try {
  const m = await import(`./analisis/${actual}.js`);
  mod = (await m.montar(ctx)) || {};
} catch (e) {
  console.error(e);
  ctx.titulo.innerHTML = `<p class="antetitulo">Análisis</p><h1>${MODULOS.find((x) => x[0] === actual)?.[1] || actual}</h1>`;
  ctx.grafica.innerHTML = `<p class="nota" style="padding:20px">Este análisis está en preparación.</p>`;
  ctx.listo();
}
// móvil: la gráfica ocupa la pantalla y las opciones salen en una hoja que sube desde abajo, como en Series (Juan, 6-dic-2026:
// «quiero que la gráfica y los mapas … ocupen bien la pantalla completa y que ahí haya un botón como de opciones que se ponga
// como en una especie de ventana flotante»)
const ESTRECHA = window.matchMedia('(max-width: 860px)');
if (ctx.opciones.innerHTML.trim()) {
  const bt = document.createElement('button');
  bt.type = 'button'; bt.className = 'ap-opc-boton'; bt.setAttribute('aria-controls', 'opciones'); bt.setAttribute('aria-expanded', 'false');
  bt.innerHTML = '<span>Opciones</span><i aria-hidden="true"></i>';
  ctx.grafica.before(bt);
  const ok = document.createElement('button');
  ok.type = 'button'; ok.className = 'ap-hoja-ok'; ok.textContent = 'Ver la gráfica';
  const velo = document.createElement('div');
  velo.className = 'ap-velo';
  document.body.append(velo, ok);
  const hoja = (si) => {
    document.body.classList.toggle('ap-opc-abierta', si);
    bt.setAttribute('aria-expanded', String(si));
    if (!si && ESTRECHA.matches) bt.scrollIntoView({ block: 'start' });
  };
  bt.addEventListener('click', () => hoja(!document.body.classList.contains('ap-opc-abierta')));
  ok.addEventListener('click', () => hoja(false));
  velo.addEventListener('click', () => hoja(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('ap-opc-abierta')) hoja(false); });
  ESTRECHA.addEventListener('change', () => hoja(false));
}
let t;
window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => mod?.redibujar?.(), 180); });

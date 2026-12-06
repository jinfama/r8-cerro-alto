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
  ['conflictos', 'Conflictos ambientales', 'propuesta: series históricas de conflictos (EJAtlas y otras), estudio aparte', 'Pendiente'],
];
// Las fronteras de la mercancía viven en el estudio de cada producto (Juan, 6-dic: «cuando se pincha en cada producto,
// no ahí»); los enlaces viejos van allí.
if (param('a') === 'fronteras') location.replace('producto.html?p=copper&v=fronteras');
const menu = document.getElementById('menu');
const actual = param('a', 'extractivismo');
let grupo = '';
menu.innerHTML = MODULOS.map(([id, t, r, g]) => {
  const cab = g !== grupo ? `<div class="grupo">${g}</div>` : '';
  grupo = g;
  return `${cab}<a href="analisis.html?a=${id}" class="${id === actual ? 'activo' : ''}"><b>${t}</b><span>${r}</span></a>`;
}).join('');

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
let t;
window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => mod?.redibujar?.(), 180); });

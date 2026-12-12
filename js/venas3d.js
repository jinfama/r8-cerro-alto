// «Las venas abiertas»: motor 3D de la portada de VETA, con tres estéticas (temas) para elegir.
// Dibuja un organismo industrial: bajo el suelo, raíces de sangre (una por exportador neto) entre estratos de tierra;
// sobre el suelo, tuberías (una por importador neto) que bajan a alimentar una fábrica; en medio, un corazón bajo tierra
// y un tronco que sale por una boca de pozo y sube como columna de acero. Solo dibuja: las cifras le llegan ya
// calculadas por la portada. Lo único que hace con ellas es convertirlas en grosor: el ÁREA de la sección de cada vena es
// proporcional a su cifra (radio ∝ √cifra), y el tronco suma las raíces por debajo del suelo y las tuberías por encima.
// Las gotas corren a velocidad fija y su densidad por unidad de longitud es proporcional a la cifra.
// Lo demás es decorado: forma, longitud, profundidad, curva, codos, bridas, el pulso y los nudos de las raíces (unos
// pocos por ciento del radio, alrededor de la cifra), sus puntas afiladas y raicillas, el latido, la boca de pozo, las
// fábricas y su humo (crecen con la tubería que las alimenta), los estratos, el suelo y el sombreado.
// Juan, 7-dic-2026: «que parezcan más venas, el suelo que se marque más, que sea como una cosa más industrial de
// extracción, y que arriba esté nutriendo algo … como una tubería más industrial, y que abajo sea como unas raíces de sangre».
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const MAXV = 512;             // venas como máximo (anchura de la textura de valores)
const S = 72, RAD = 12;       // tramos a lo largo de cada vena y lados de su sección (los codos piden tramos cortos)
const Y_CORAZON = -0.55;      // el corazón, justo bajo el suelo
const Y_COPA = 2.75;          // donde acaba el tronco
const R_MAX = 0.66;           // radio del tronco en la cifra de referencia
const VEL = 1.35;             // velocidad de las gotas (unidades por segundo), la misma en todas las venas
const C_PART = 42;           // gotas por (cuota 1 × unidad de longitud)
const POOL_MAX = 1200;
const R_TIERRA = 7.0, P_TIERRA = 5.3;   // el corte de tierra (sin caja: se deshace hacia los bordes y el fondo)

// Cuatro estéticas. Validación histórica de las paletas A, B y C con el comprobador de paletas de la skill
// dataviz sobre su fondo: banda de luminosidad, croma, separación para daltonismo (≥ 10) y contraste (≥ 3:1).
// modo: 0 grabado (rayado y contorno en tinta) · 1 mate (modelado suave) · 2 plano (dos tintas y trama de puntos).
export const TEMAS = {
  d: { nombre: 'Cobre', modo: 1, papel: '#111210', raiz: '#e91d2e', raizT: '#50020a', raizC: '#ff7761',
    rama: '#df7c32', ramaT: '#481a06', ramaC: '#ffe5ae', gotaR: '#ffb2a1', gotaM: '#fff7de',
    estratos: ['#302722','#39271f','#2a211e','#33231f','#211f1a','#201914'], trama: '#b7936b', tramaF: 0.17,
    lineas: 0.17, mezcla: 0.1, alfa: 0.85, lavado: '#39342b', lavadoA: 0.77, anillo: '#957e5d', puntaT: '#110c08',
    metal: ['#ded1ad','#9c907b','#483e37'], fab: ['#af9681','#846753','#46392e'], humo: '#cdc2b7', surcos: 0.3, trazoFab: 0.85, canto: '#e2bb8a' },
  // A sigue el sistema común de VETA: papel blanco hueso, tinta negra, raíces en rojo sangre (--sangre) y la copa en
  // el naranja de la casa (--naranja); validadas sobre #fbfaf6 (separación para daltonismo 20, contraste ≥ 3:1)
// metal (boca de pozo), fab (fábricas: luz, media, sombra), humo, surcos (fuerza de la superficie labrada del suelo) y
// trazoFab (contorno de tinta de las fábricas) y canto (borde del suelo) son decorado y no llevan dato.
  a: { nombre: 'Tinta y hueso', modo: 0, papel: '#fbfaf6', raiz: '#9e1b22', raizT: '#1d0405', raizC: '#f1c9c6',
    rama: '#e8590c', ramaT: '#3d1402', ramaC: '#f7a46a', gotaR: '#2a0306', gotaM: '#fff1df',
    estratos: ['#bfb7aa', '#ebe6dc', '#d9d4ca', '#f1ede5', '#cbc8c1', '#ddd8cf'], trama: '#111111', tramaF: 0.3,
    lineas: 0.5, mezcla: 0.15, alfa: 0.9, lavado: '#d9d3c7', lavadoA: 0.34, anillo: '#4a4a4a', puntaT: '#111111',
    metal: ['#d6d2ca', '#8f8b84', '#4b4844'], fab: ['#f4efe5', '#cbc3b4', '#8b8377'], humo: '#8f897f', surcos: 0.55, trazoFab: 0.75, canto: '#111111' },
  b: { nombre: 'Nocturno sobrio', modo: 1, papel: '#161b27', raiz: '#c4505a', raizT: '#2a0c10', raizC: '#f2c0bf',
    rama: '#2fa5a2', ramaT: '#0a2524', ramaC: '#cdeee9', gotaR: '#3d0c12', gotaM: '#e6fffb',
    estratos: ['#3a3e4c', '#333644', '#2b3242', '#383b49', '#293243', '#31313d'], trama: '#a3abbd', tramaF: 0.15,
    lineas: 0.3, mezcla: 0.0, alfa: 0.95, lavado: '#2c3445', lavadoA: 0.46, anillo: '#8d95a8', puntaT: '#0d1018',
    metal: ['#aeb6c6', '#5f6878', '#2a303c'], fab: ['#4a5266', '#353c4d', '#222733'], humo: '#7f879a', surcos: 0.4, trazoFab: 0.35, canto: '#c9cfdb' },
  c: { nombre: 'Grabado contemporáneo', modo: 2, papel: '#f5f1e8', raiz: '#e2474e', raizT: '#4e0f14', raizC: '#ffd3cf',
    rama: '#2f5aa8', ramaT: '#0c1b3d', ramaC: '#cddbf6', gotaR: '#6a0d14', gotaM: '#e6eeff',
    estratos: ['#e0a93a', '#f6dfa0', '#a9d6cc', '#f2d9c4', '#b8c7da', '#e8b48c'], trama: '#1d1d1b', tramaF: 0.22,
    lineas: 0.0, mezcla: 0.28, alfa: 0.92, lavado: '#e8dcc2', lavadoA: 0.36, anillo: '#1d1d1b', puntaT: '#1d1d1b',
    metal: ['#d9dde6', '#8e9ab0', '#3c4a63'], fab: ['#f6dfa0', '#e8b48c', '#b07a5c'], humo: '#9a9384', surcos: 0.5, trazoFab: 0.8, canto: '#1d1d1b' },
};

function azar(str, sal = 0) {
  let h = 2166136261 ^ sal;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h += h << 13; h ^= h >>> 7; h += h << 3; h ^= h >>> 17; h += h << 5;
  return ((h >>> 0) % 100000) / 100000;
}
const col = (h) => new THREE.Color(h);

// ───────── sombreadores ─────────
// Venas grabadas: relleno sombreado a media luz, trazo de contorno en tinta, rayado transversal (anillos) en la sombra
// y rayado longitudinal en la sombra más honda; las estimadas se apagan hacia el papel; las de una sola cifra, a trazos.
const VS_VENA = /* glsl */`
uniform sampler2D uVal;
uniform float uMinR, uTime;
attribute vec3 aDir;
attribute float aIdx, aU, aMix, aAng, aLado, aEsc;
varying vec3 vN, vW;
varying float vU, vAng, vEst, vUna, vHov, vK, vLado;
void main() {
  int i = int(aIdx + 0.5);
  vec4 a = texelFetch(uVal, ivec2(i, 0), 0);
  vec4 b = texelFetch(uVal, ivec2(i + 1, 0), 0);
  // aEsc: punta afilada de la raíz y raicillas (decorado); en las raíces, nudos suaves y un pulso que sube hacia el
  // corazón al ritmo del latido, de unos pocos por ciento del radio
  float org = 1.0 - smoothstep(0.3, 0.7, aLado);
  float pul = 1.0 + org * (0.05 * sin(aU * 4.3 + aIdx * 1.7) + 0.09 * pow(max(0.0, sin(aU * 1.7 - uTime * 5.4636)), 6.0));
  float r = mix(a.r, b.r, aMix) * aEsc * pul;
  float rr = r > 0.0 ? max(r, uMinR) : 0.0;
  vK = r > 0.0 ? r / rr : 0.0;
  vec4 wp = modelMatrix * vec4(position + aDir * rr, 1.0);
  vN = aDir; vW = wp.xyz; vU = aU; vAng = aAng; vLado = aLado;
  vEst = mix(a.g, b.g, aMix); vUna = mix(a.b, b.b, aMix); vHov = a.a;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS_VENA = /* glsl */`
uniform vec3 uLuz, uPapel, uRojo, uRojoT, uRojoC, uOro, uOroT, uOroC;
uniform float uHay, uModo, uPr;
varying vec3 vN, vW;
varying float vU, vAng, vEst, vUna, vHov, vK, vLado;
float raya(float x, float w) {          // trazo de grabado con antialias; w = grosor (0-1)
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.6;
  float m = 1.0 - smoothstep(w - aa, w + aa, d);
  return mix(m, w, smoothstep(0.35, 0.9, aa));   // si el rayado es más fino que el píxel, su tono medio
}
void main() {
  if (vK <= 0.0) discard;
  if (vUna > 0.01 && fract(vU * 1.25) < 0.42 * vUna) discard;     // a trazos: una sola cifra
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
  float fres = 1.0 - abs(dot(N, V));
  float luz = clamp(dot(N, uLuz) * 0.5 + 0.5, 0.0, 1.0);
  float tubo = smoothstep(0.35, 0.65, vLado);                    // 0: vena de sangre · 1: tubería de acero
  vec3 relleno = mix(uRojo, uOro, vLado), tinta = mix(uRojoT, uOroT, vLado), claro = mix(uRojoC, uOroC, vLado);
  vec3 c;
  float borde;
  if (uModo < 0.5) {                       // grabado: rayado en la sombra y contorno en tinta
    c = mix(mix(relleno, tinta, 0.3 - 0.06 * tubo), mix(relleno, claro, 0.42), smoothstep(0.2, 0.95, luz));
    float sombra = 1.0 - luz;
    // a lo largo de la vena (fibras en la sangre, torneado en el acero); anillos solo en la sombra honda de la sangre
    float h1 = raya(vAng * 24.0, clamp((sombra - 0.46) * 1.3, 0.0, 0.45));
    float h2 = raya(vU * 16.0, clamp((sombra - 0.76) * 1.5, 0.0, 0.4)) * (1.0 - tubo);
    c = mix(c, tinta, max(h1 * 0.72, h2 * 0.55));
    borde = smoothstep(0.62, 0.9, fres);
  } else if (uModo < 1.5) {                // mate: modelado suave, sin trazo
    c = mix(mix(relleno, tinta, 0.93), mix(relleno, claro, 0.24), smoothstep(0.28, 1.0, luz));
    c *= 0.60 + 0.4 * smoothstep(0.3, 0.88, luz);
    c += claro * (0.32 * pow(fres, 3.0) + 0.37 * pow(max(0.0, dot(reflect(-V, N), vec3(0., 1., 0.))), 9.) * tubo);
    borde = smoothstep(0.72, 0.98, fres) * 0.55;
  } else {                                 // plano: dos tintas y trama de puntos, como una risografía
    c = mix(mix(relleno, tinta, 0.2), relleno, step(0.52, luz));
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.2 * uPr);
    float d = length(fract(q) - 0.5);
    float rad = clamp((0.62 - luz) * 0.95, 0.0, 0.5);
    c = mix(c, tinta, (1.0 - smoothstep(rad - 0.07, rad + 0.07, d)) * 0.55);
    borde = smoothstep(0.8, 0.95, fres) * 0.8;
  }
  // brillo: húmedo y ancho en la sangre, estrecho y frío en el acero
  vec3 Hm = normalize(uLuz + V);
  float brillo = pow(max(dot(N, Hm), 0.0), mix(22.0, 64.0, tubo));
  c = mix(c, mix(claro, vec3(1.0), 0.3 + 0.45 * tubo), brillo * mix(0.5, 0.75, tubo));
  // bridas de la tubería cada 1,3 unidades: aro claro con canto de tinta y ocho pernos
  if (tubo > 0.01) {
    float d = abs(fract(vU / 1.3) - 0.5) * 1.3, aa = fwidth(vU) * 1.2;
    float aro = 1.0 - smoothstep(0.05, 0.05 + aa, d);
    float canto = (1.0 - smoothstep(0.085, 0.085 + aa, d)) - aro;
    float perno = aro * (1.0 - smoothstep(0.12, 0.22, abs(fract(vAng * 8.0) - 0.5)));
    c = mix(c, mix(claro, uPapel, 0.25), aro * tubo * 0.85);
    c = mix(c, tinta, max(canto * 0.9, perno * 0.75) * tubo);
  }
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, vec3(g) * 1.08, vEst * 0.48);                         // estimada: apagada, con su contorno
  c = mix(c, mix(tinta, vec3(0.32, 0.28, 0.24), vEst * 0.6), borde);
  if (uHay > 0.5 && vHov < 0.5) c = mix(c, uPapel, 0.65);
  gl_FragColor = vec4(c, vK);
  #include <colorspace_fragment>
}`;
const VS_PUNTO = /* glsl */`
uniform float uPx;
attribute float aSize, aAlpha;
attribute vec3 aColor;
varying vec3 vC;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(1.5, aSize * uPx / max(0.1, -mv.z));
  gl_Position = projectionMatrix * mv;
  vC = aColor; vA = aAlpha;
}`;
const FS_GOTA = /* glsl */`
varying vec3 vC;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = 1.0 - smoothstep(0.32, 0.5, d);
  if (vA <= 0.0 || a <= 0.01) discard;
  gl_FragColor = vec4(vC, vA * a);
  #include <colorspace_fragment>
}`;
// puntas: un círculo de color con anillo de tinta
const FS_PUNTA = /* glsl */`
uniform vec3 uTinta;
varying vec3 vC;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (vA <= 0.0 || d > 0.5) discard;
  float anillo = smoothstep(0.36, 0.41, d);
  gl_FragColor = vec4(mix(vC, uTinta, anillo), vA * (1.0 - smoothstep(0.44, 0.5, d)));
  #include <colorspace_fragment>
}`;
const VS_CORAZON = /* glsl */`
uniform float uTime, uLatido;
varying vec3 vN, vW;
float ruido(vec3 p) { return sin(p.x * 3.1 + uTime * 0.7) * sin(p.y * 2.7 - uTime * 0.5) * sin(p.z * 3.3 + uTime * 0.4); }
void main() {
  vec3 p = position * (1.0 + 0.14 * ruido(position * 1.3) + 0.08 * uLatido);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vN = normalize(mat3(modelMatrix) * normal); vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS_CORAZON = /* glsl */`
uniform vec3 uLuz, uPapel, uRojo, uRojoT, uRojoC;
uniform float uHov, uEsc, uModo, uPr;
varying vec3 vN, vW;
float raya(float x, float w) {
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.6;
  return mix(1.0 - smoothstep(w - aa, w + aa, d), w, smoothstep(0.35, 0.9, aa));
}
void main() {
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
  float luz = clamp(dot(N, uLuz) * 0.5 + 0.5, 0.0, 1.0);
  float fres = 1.0 - abs(dot(N, V));
  vec3 c;
  if (uModo < 0.5) {
    c = mix(mix(uRojo, uRojoT, 0.38), mix(uRojo, uRojoC, 0.28), smoothstep(0.2, 0.95, luz));
    c = mix(c, uRojoT, raya(vW.y * 14.0 / max(0.3, uEsc), clamp((0.62 - luz) * 1.1, 0.0, 0.55)) * 0.7);
    c = mix(c, uRojoT, smoothstep(0.55, 0.9, fres));
  } else if (uModo < 1.5) {
    c = mix(mix(uRojo, uRojoT, 0.48), mix(uRojo, uRojoC, 0.28), smoothstep(0.05, 0.95, luz));
    c = mix(c, uRojoT, smoothstep(0.7, 0.98, fres) * 0.5);
  } else {
    c = mix(mix(uRojo, uRojoT, 0.2), uRojo, step(0.52, luz));
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.2 * uPr);
    float d = length(fract(q) - 0.5);
    float rad = clamp((0.62 - luz) * 0.95, 0.0, 0.5);
    c = mix(c, uRojoT, (1.0 - smoothstep(rad - 0.07, rad + 0.07, d)) * 0.55);
    c = mix(c, uRojoT, smoothstep(0.8, 0.95, fres) * 0.8);
  }
  gl_FragColor = vec4(mix(c, uRojoT, uHov * 0.25), 1.0);
  #include <colorspace_fragment>
}`;
// tierra: la cara interior de la mitad del fondo de un cilindro, con estratos; se deshace hacia los bordes y el fondo
const VS_TIERRA = /* glsl */`
varying vec3 vW, vN;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS_TIERRA = /* glsl */`
uniform vec3 uPapel, uTrama, uEstr[6];
uniform float uR, uP, uModo, uPr, uTramaF, uLineas, uMezcla, uAlfa;
varying vec3 vW, vN;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float raya(float x, float w) {
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.5;
  return mix(1.0 - smoothstep(w - aa, w + aa, d), w, smoothstep(0.35, 0.9, aa));
}
float punteado(vec2 p, float dens, float tam) {
  vec2 c = floor(p), f = fract(p) - 0.5;
  vec2 o = vec2(h21(c), h21(c + 7.1)) - 0.5;
  float d = length(f - o * 0.6);
  float aa = fwidth(p.x) * 0.8;
  return step(h21(c + 3.3), dens) * (1.0 - smoothstep(tam - aa, tam + aa, d));
}
void main() {
  float ang = atan(vW.z, vW.x);
  vec2 uv = vec2(ang * uR, vW.y);
  float y = vW.y + 0.09 * sin(ang * 3.0 + 1.3) + 0.05 * sin(ang * 7.0 + 0.4) + 0.03 * sin(ang * 13.0);
  float yb[5] = float[5](-0.4, -1.15, -2.05, -3.05, -4.05);
  vec3 cs[6] = vec3[6](uEstr[0], uEstr[1], uEstr[2], uEstr[3], uEstr[4], uEstr[5]);
  int k = 0;
  for (int j = 0; j < 5; j++) if (y < yb[j]) k = j + 1;
  vec3 c = cs[k];
  float t = 0.0;
  if (uModo > 1.5) {                                                                // trama de puntos de imprenta
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (5.0 * uPr);
    float d = length(fract(q) - 0.5), rad = 0.1 + 0.06 * float(k - (k / 3) * 3);
    t = 1.0 - smoothstep(rad - 0.08, rad + 0.08, d);
  } else if (k == 0) t = punteado(uv * 16.0, 0.5, 0.14);                             // humus: punteado denso
  else if (k == 1) t = punteado(uv * 13.0, 0.2, 0.12);                               // arena: punteado ralo
  else if (k == 2) t = raya(uv.y * 7.0, 0.1) * step(0.4, fract(uv.x * 1.6 + floor(uv.y * 7.0) * 0.5));   // arcilla
  else if (k == 3) {                                                                  // caliza: sillares
    float fila = floor(uv.y * 2.6);
    t = max(raya(uv.y * 2.6, 0.05), raya(uv.x * 0.9 + fila * 0.5, 0.04) * 0.8);
  } else if (k == 4) t = raya((uv.x + uv.y) * 4.5, 0.1);                              // pizarra: rayado oblicuo
  else t = max(raya((uv.x + uv.y) * 4.5, 0.1), raya((uv.x - uv.y) * 4.5, 0.1));      // roca madre: cruzado
  c = mix(c, uTrama, t * uTramaF);
  for (int j = 0; j < 5; j++) {
    float d = abs(y - yb[j]);
    c = mix(c, uTrama, (1.0 - smoothstep(0.0, fwidth(y) * 1.4 + 0.003, d)) * uLineas);
  }
  c = mix(c, uPapel, uMezcla);
  // el corte del suelo: una raya gruesa de tinta arriba y la capa de tierra vegetal, más oscura
  c = mix(c, uTrama, (1.0 - smoothstep(0.035, 0.035 + fwidth(vW.y) * 1.5, -vW.y)) * 0.92);
  c = mix(c, uTrama, (1.0 - smoothstep(0.0, 0.4, -vW.y)) * 0.12);
  vec3 V = normalize(cameraPosition - vW);
  float frente = abs(dot(normalize(vN), V));
  float a = uAlfa * smoothstep(0.1, 0.6, frente) * (1.0 - smoothstep(uP * 0.4, uP, -vW.y));
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;
// el suelo: una aguada con borde nítido de tinta, superficie labrada (surcos y grava, como la tierra removida de una
// explotación), anillos y los radios que separan las regiones
const VS_SUELO = /* glsl */`
varying vec2 vP;
void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS_SUELO = /* glsl */`
uniform float uNs, uA0, uR, uLavadoA, uSurcos;
uniform vec3 uAnillo, uLavado, uTinta;
varying vec2 vP;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float raya(float x, float w) {
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.5;
  return mix(1.0 - smoothstep(w - aa, w + aa, d), w, smoothstep(0.35, 0.9, aa));
}
void main() {
  float r = length(vP);
  float RS = uR * 0.992, aa = fwidth(r) * 1.4;
  float dentro = 1.0 - smoothstep(RS - aa, RS + aa, r);
  float canto = 1.0 - smoothstep(aa * 0.5, aa * 0.5 + 0.018, abs(r - RS));
  float fr = abs(fract(r / 2.0 + 0.5) - 0.5) * 2.0;
  float anillo = (1.0 - smoothstep(0.0, fwidth(r / 2.0) * 2.0, fr)) * step(1.5, r);
  float ang = atan(-vP.y, vP.x) - uA0;
  float sec = 6.2831853 / uNs;
  float q = abs(fract(ang / sec + 0.5) - 0.5) * sec * r;
  float radio = (1.0 - smoothstep(0.0, fwidth(q) * 1.6, q)) * step(1.2, r) * step(fract(r * 1.6), 0.6);
  float surco = raya(vP.x * 3.6 + 0.3 * sin(vP.y * 1.1), 0.1) * uSurcos * smoothstep(0.9, 1.6, r);
  float punto = step(0.92, h21(floor(vP * 26.0))) * 0.6;
  float linea = max(max(anillo * 0.5, radio * 0.75), max(punto, surco));
  vec3 c = mix(mix(uLavado, uAnillo, linea), uTinta, canto);
  gl_FragColor = vec4(c, (uLavadoA + 0.45 * linea) * dentro + canto * 0.7);
  #include <colorspace_fragment>
}`;
// sólidos de decorado (boca de pozo y fábricas): tres tonos como un grabado, rayado en la sombra y canto de tinta.
// Las fábricas crecen con el radio de la tubería que las alimenta (de la textura de valores) y se apagan con ella.
const VS_SOLIDO = /* glsl */`
varying vec3 vN, vW;
varying float vTono, vHov, vEst;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal); vW = wp.xyz; vTono = 0.0; vHov = 0.0; vEst = 0.0;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const TAM_FAB = /* glsl */`
float tamFab(float r) { return r > 0.0 ? clamp(0.16 + 3.4 * r, 0.16, 1.3) : 0.0; }`;
const VS_FAB = /* glsl */`
uniform sampler2D uVal;
attribute vec3 aCentro;
attribute float aIdx, aTono;
varying vec3 vN, vW;
varying float vTono, vHov, vEst;
${TAM_FAB}
void main() {
  vec4 t = texelFetch(uVal, ivec2(int(aIdx + 0.5), 0), 0);
  vec4 wp = modelMatrix * vec4(aCentro + position * tamFab(t.r), 1.0);
  vN = normal; vW = wp.xyz; vTono = aTono; vHov = t.a; vEst = t.g;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS_SOLIDO = /* glsl */`
uniform vec3 uLuz, uPapel, uC0, uC1, uC2, uTinta, uBanda;
uniform float uHay, uHov, uModo, uPr, uCanto;
varying vec3 vN, vW;
varying float vTono, vHov, vEst;
float raya(float x, float w) {
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.5;
  return mix(1.0 - smoothstep(w - aa, w + aa, d), w, smoothstep(0.35, 0.9, aa));
}
void main() {
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
  if (dot(N, V) < 0.0) N = -N;
  float luz = clamp(dot(N, uLuz) * 0.5 + 0.5, 0.0, 1.0);
  vec3 c = mix(uC2, uC1, smoothstep(0.36, 0.42, luz));
  c = mix(c, uC0, smoothstep(0.62, 0.68, luz));
  if (vTono > 1.5 && vTono < 2.5) c = mix(uTinta, uC1, 0.3 + 0.25 * luz);        // cristales de los dientes de sierra
  else if (vTono > 2.5 && vTono < 3.5) c = mix(c, uTinta, 0.12);                 // chimenea
  else if (vTono > 3.5) c = mix(uBanda, uTinta, 0.15 * (1.0 - luz));             // la franja de la chimenea
  if (uModo < 0.5) c = mix(c, uTinta, raya((gl_FragCoord.x - gl_FragCoord.y) / (3.4 * uPr), clamp((0.56 - luz) * 1.2, 0.0, 0.42)) * 0.6);
  else if (uModo > 1.5) {
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.2 * uPr);
    float rad = clamp((0.62 - luz) * 0.95, 0.0, 0.5);
    c = mix(c, uTinta, (1.0 - smoothstep(rad - 0.07, rad + 0.07, length(fract(q) - 0.5))) * 0.5);
  }
  c = mix(c, uTinta, smoothstep(0.72, 0.96, 1.0 - abs(dot(N, V))) * uCanto);
  c = mix(c, vec3(dot(c, vec3(0.299, 0.587, 0.114))) * 1.05, vEst * 0.6);
  if (uHay > 0.5 && max(vHov, uHov) < 0.5) c = mix(c, uPapel, 0.65);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
// contorno de tinta de las fábricas (aristas)
const VS_ARISTA = /* glsl */`
uniform sampler2D uVal;
attribute vec3 aCentro;
attribute float aIdx;
varying float vHov;
${TAM_FAB}
void main() {
  vec4 t = texelFetch(uVal, ivec2(int(aIdx + 0.5), 0), 0);
  vHov = t.a;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(aCentro + position * tamFab(t.r), 1.0);
}`;
const FS_ARISTA = /* glsl */`
uniform vec3 uTinta, uPapel;
uniform float uHay, uA;
varying float vHov;
void main() {
  gl_FragColor = vec4(uHay > 0.5 && vHov < 0.5 ? mix(uTinta, uPapel, 0.65) : uTinta, uA);
  #include <colorspace_fragment>
}`;
// humo de las chimeneas: bocanadas que suben, crecen y se deshacen; más con fábricas mayores
const VS_HUMO = /* glsl */`
uniform sampler2D uVal;
uniform float uTime, uPx, uHay;
attribute vec3 aCentro, aDeriva;
attribute float aIdx, aFase;
varying float vA;
${TAM_FAB}
void main() {
  vec4 t = texelFetch(uVal, ivec2(int(aIdx + 0.5), 0), 0);
  float s = tamFab(t.r), u = fract(aFase + uTime * 0.11);
  vec3 p = aCentro + position * s + vec3(0.0, u * (0.5 + 1.5 * s), 0.0) + aDeriva * u * (0.25 + 0.9 * s);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = max(1.0, (0.06 + 0.3 * s) * (0.45 + 1.6 * u) * uPx / max(0.1, -mv.z));
  vA = s > 0.0 ? (1.0 - u) * smoothstep(0.0, 0.1, u) * 0.42 * (uHay > 0.5 && t.a < 0.5 ? 0.25 : 1.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}`;
const FS_HUMO = /* glsl */`
uniform vec3 uHumo;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.25, 0.5, d)) * vA;
  if (a <= 0.01) discard;
  gl_FragColor = vec4(uHumo, a);
  #include <colorspace_fragment>
}`;

export function crearVenas(contenedor, { alPasar, alPulsar, tema = TEMAS.a } = {}) {
  const T = tema;
  const ancho = () => contenedor.clientWidth, alto = () => contenedor.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const pr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  renderer.setSize(ancho(), alto());
  renderer.setClearColor(0x000000, 0);    // el fondo lo pone la página
  contenedor.appendChild(renderer.domElement);

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(34, ancho() / alto(), 0.1, 300);
  const comunes = { uPx: { value: 1 }, uTime: { value: 0 } };
  const uLuz = { value: new THREE.Vector3(-0.5, 0.75, 0.4).normalize() };
  const uPapel = { value: col(T.papel) }, uModo = { value: T.modo }, uPr = { value: pr };

  // ── la tierra: estratos en la pared del fondo, sin caja
  const uTierra = { uPapel, uModo, uPr, uTrama: { value: col(T.trama) }, uEstr: { value: T.estratos.map(col) },
    uR: { value: R_TIERRA }, uP: { value: P_TIERRA }, uTramaF: { value: T.tramaF }, uLineas: { value: T.lineas },
    uMezcla: { value: T.mezcla }, uAlfa: { value: T.alfa } };
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(R_TIERRA, R_TIERRA, P_TIERRA, 160, 1, true),
    new THREE.ShaderMaterial({ vertexShader: VS_TIERRA, fragmentShader: FS_TIERRA, uniforms: uTierra, side: THREE.BackSide,
      transparent: true, depthWrite: false }));
  pared.position.y = -P_TIERRA / 2;
  pared.renderOrder = -2;
  escena.add(pared);

  // ── valores por vena: textura de una fila (r = radio, g = estimado, b = una sola cifra, a = señalada)
  const valData = new Float32Array((MAXV + 2) * 4);
  const valTex = new THREE.DataTexture(valData, MAXV + 2, 1, THREE.RGBAFormat, THREE.FloatType);
  valTex.minFilter = valTex.magFilter = THREE.NearestFilter;
  valTex.needsUpdate = true;
  const tintas = { uRojo: { value: col(T.raiz) }, uRojoT: { value: col(T.raizT) }, uRojoC: { value: col(T.raizC) },
    uOro: { value: col(T.rama) }, uOroT: { value: col(T.ramaT) }, uOroC: { value: col(T.ramaC) } };
  const uVena = { uVal: { value: valTex }, uMinR: { value: 0.01 }, uHay: { value: 0 }, uTime: comunes.uTime, uLuz, uPapel, uModo, uPr, ...tintas };
  const matVena = new THREE.ShaderMaterial({ vertexShader: VS_VENA, fragmentShader: FS_VENA, uniforms: uVena,
    transparent: true, depthWrite: true });
  const venasMesh = new THREE.Mesh(new THREE.BufferGeometry(), matVena);
  venasMesh.frustumCulled = false;
  venasMesh.renderOrder = 1;
  escena.add(venasMesh);

  // ── corazón
  const uCor = { uTime: comunes.uTime, uLatido: { value: 0 }, uHov: { value: 0 }, uEsc: { value: 1 }, uLuz, uPapel, uModo, uPr,
    uRojo: tintas.uRojo, uRojoT: tintas.uRojoT, uRojoC: tintas.uRojoC };
  const corazon = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 5), new THREE.ShaderMaterial({
    vertexShader: VS_CORAZON, fragmentShader: FS_CORAZON, uniforms: uCor }));
  corazon.position.set(0, Y_CORAZON, 0);
  corazon.renderOrder = 1;
  escena.add(corazon);

  // ── gotas (flujo) y puntas
  const flujo = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: VS_PUNTO,
    fragmentShader: FS_GOTA, uniforms: comunes, transparent: true, depthWrite: false }));
  flujo.frustumCulled = false;
  flujo.renderOrder = 2;
  escena.add(flujo);
  const puntas = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: VS_PUNTO,
    fragmentShader: FS_PUNTA, uniforms: { ...comunes, uTinta: { value: col(T.puntaT) } }, transparent: true, depthWrite: false }));
  puntas.frustumCulled = false;
  puntas.renderOrder = 3;
  puntas.visible = false;      // las raíces acaban en punta afilada y las tuberías en su fábrica; la punta queda para rotular
  escena.add(puntas);

  // ── decorado industrial: boca de pozo (crece con el tronco), fábricas con su contorno y humo de las chimeneas
  const solido = (vs, extra = {}) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: FS_SOLIDO, side: THREE.DoubleSide,
    uniforms: { uLuz, uPapel, uModo, uPr, uHay: uVena.uHay, uHov: { value: 0 }, uTinta: { value: col(T.puntaT) }, uCanto: { value: 0.8 },
      uC0: { value: col(T.metal[0]) }, uC1: { value: col(T.metal[1]) }, uC2: { value: col(T.metal[2]) }, uBanda: { value: col(T.rama) }, ...extra } });
  // perfil de la boca de pozo, en radios del tronco: brida, cuerpo, brida y collarín
  const perfil = [[1.0, -0.14], [1.7, -0.14], [1.7, 0.0], [1.32, 0.0], [1.32, 0.3], [1.7, 0.3], [1.7, 0.4], [1.2, 0.4], [1.2, 0.5], [1.0, 0.5]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const matPozo = solido(VS_SOLIDO);
  const pozo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 40), matPozo);
  pozo.renderOrder = 1;
  escena.add(pozo);
  const matFab = solido(VS_FAB, { uVal: { value: valTex }, uC0: { value: col(T.fab[0]) }, uC1: { value: col(T.fab[1]) }, uC2: { value: col(T.fab[2]) }, uCanto: { value: 0 } });
  const fabricasMesh = new THREE.Mesh(new THREE.BufferGeometry(), matFab);
  fabricasMesh.frustumCulled = false;
  fabricasMesh.renderOrder = 1;
  escena.add(fabricasMesh);
  const aristas = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: VS_ARISTA, fragmentShader: FS_ARISTA,
    uniforms: { uVal: { value: valTex }, uHay: uVena.uHay, uTinta: { value: col(T.puntaT) }, uPapel, uA: { value: T.trazoFab } }, transparent: true }));
  aristas.frustumCulled = false;
  aristas.renderOrder = 2;
  aristas.visible = T.trazoFab > 0;
  escena.add(aristas);
  const humo = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: VS_HUMO, fragmentShader: FS_HUMO,
    uniforms: { ...comunes, uVal: { value: valTex }, uHay: uVena.uHay, uHumo: { value: col(T.humo) } }, transparent: true, depthWrite: false }));
  humo.frustumCulled = false;
  humo.renderOrder = 4;
  escena.add(humo);

  // ── el suelo: aguada sobre lo que queda debajo (se dibuja al final), con borde nítido y superficie labrada
  const uSuelo = { uNs: { value: 8 }, uA0: { value: 0 }, uR: { value: R_TIERRA }, uAnillo: { value: col(T.anillo) },
    uLavado: { value: col(T.lavado) }, uLavadoA: { value: T.lavadoA }, uSurcos: { value: T.surcos }, uTinta: { value: col(T.canto) } };
  const suelo = new THREE.Mesh(new THREE.CircleGeometry(R_TIERRA, 160), new THREE.ShaderMaterial({
    vertexShader: VS_SUELO, fragmentShader: FS_SUELO, uniforms: uSuelo, transparent: true, depthWrite: false,
    side: THREE.DoubleSide }));
  suelo.rotation.x = -Math.PI / 2;
  suelo.renderOrder = 5;
  escena.add(suelo);

  // ───────── cámara y controles ─────────
  const controles = new OrbitControls(camara, renderer.domElement);
  controles.target.set(0, 0.5, 0);
  controles.enableDamping = true;
  controles.dampingFactor = 0.06;
  controles.enablePan = false;
  controles.minDistance = 7;
  controles.maxDistance = 60;
  controles.minPolarAngle = 0.45;
  controles.maxPolarAngle = 1.5;
  controles.autoRotate = false;
  controles.autoRotateSpeed = 0.45;
  controles.rotateSpeed = 0.6;
  controles.addEventListener('start', () => { controles.autoRotate = false; });

  // ───────── estado del dibujo ─────────
  let V = [];            // venas: {id, lado, idx, pts, nrm, bin, len, punta: Vector3, pool0, pool, nVis}
  let nV = 0, iT = 0;    // número de venas e índice del tronco (abajo iT, arriba iT + 1)
  let datos = null;      // {a0, nA, nTot, val, est, una, refFija, refAnual}
  let tAnio = 0, modoEscala = 'fija';
  let tronco = null;
  let capilares = [];    // raicillas (decorado)
  const radios = new Float32Array(MAXV + 2), vals = new Float32Array(MAXV + 2);
  let pos, alfa, colP, tamP, fase0, angP, radP;   // gotas
  let alfaT, tamT;                                 // puntas
  let hover = -1;
  let secA0 = 0, secAncho = Math.PI / 4;

  function camino(v) {
    // puntos de control: siempre en el sentido del flujo (raíz: de la punta al corazón; rama: del tronco a la punta)
    const th = v.ang, e = new THREE.Vector3(Math.cos(th), 0, Math.sin(th)), p = new THREE.Vector3(-Math.sin(th), 0, Math.cos(th));
    const h1 = azar(v.id, 11), h2 = azar(v.id, 12), w = (k) => (azar(v.id, 20 + k) - 0.5) * 1.1;
    const P = (r, y, ww) => new THREE.Vector3().addScaledVector(e, r).addScaledVector(p, ww).setY(y);
    if (v.lado === 'raiz') {
      // raíz de sangre: serpentea más (puntos intermedios a uno y otro lado)
      const rho = (v.k % 2 ? 5.5 : 4.4) + 1.0 * h1, del = 2.65 + 2.15 * h2;
      const q = [new THREE.Vector3(0, Y_CORAZON, 0), P(0.9, Y_CORAZON - 0.25, 0.1 * w(0)), P(0.3 * rho, -0.38 * del - 0.3, w(1)),
        P(0.5 * rho, -0.58 * del, 0.5 * w(4) - 0.6 * w(1)), P(0.68 * rho, -0.76 * del, w(2)), P(0.85 * rho, -0.9 * del, 0.6 * w(5) - 0.4 * w(2)),
        P(rho, -del, w(3))];
      return q.reverse();
    }
    // tubería: toma en el tronco, codo arriba por una columna junto a él, tendido horizontal y bajada a su fábrica en el suelo
    // por niveles fijos, como el rack de tuberías de una refinería: cuatro tomas, dos anillos de columnas, cinco tendidos
    const y0 = 0.8 + 0.5 * Math.floor(4 * azar(v.id, 13)), a1 = 0.95 + 0.32 * (v.k % 2);
    const yT = 2.75 + 0.55 * Math.floor(5 * h2), rho = (v.k % 2 ? 5.5 : 4.3) + 0.9 * h1;
    v.fab = P(rho, 0, 0);
    v.codo = P(rho - .32, yT, 0);
    return tuberia([new THREE.Vector3(0, y0, 0), P(a1, y0, 0), P(a1, yT, 0), P(rho, yT, 0), P(rho, 0.05, 0)], 0.3);
  }
  // polilínea con codos redondeados (un cuarto de curva en cada esquina)
  function tuberia(Q, rc) {
    const path = new THREE.CurvePath();
    let ini = Q[0].clone();
    for (let i = 1; i < Q.length - 1; i++) {
      const a = Q[i - 1], b = Q[i], c = Q[i + 1];
      const r = Math.min(rc, a.distanceTo(b) * 0.45, b.distanceTo(c) * 0.45);
      const p1 = b.clone().addScaledVector(a.clone().sub(b).normalize(), r), p2 = b.clone().addScaledVector(c.clone().sub(b).normalize(), r);
      path.add(new THREE.LineCurve3(ini, p1));
      path.add(new THREE.QuadraticBezierCurve3(p1, b.clone(), p2));
      ini = p2;
    }
    path.add(new THREE.LineCurve3(ini, Q[Q.length - 1].clone()));
    return path;
  }

  function muestrear(ctrl, recta = false, n = S) {
    const curva = ctrl.isCurve || ctrl.curves ? ctrl : recta ? new THREE.LineCurve3(ctrl[0], ctrl[ctrl.length - 1]) : new THREE.CatmullRomCurve3(ctrl, false, 'centripetal');
    const pts = curva.getSpacedPoints(n);
    const fr = curva.computeFrenetFrames(n, false);
    const S = n;
    const P = new Float32Array((S + 1) * 3), N = new Float32Array((S + 1) * 3), B = new Float32Array((S + 1) * 3);
    for (let s = 0; s <= S; s++) {
      P.set([pts[s].x, pts[s].y, pts[s].z], s * 3);
      N.set([fr.normals[s].x, fr.normals[s].y, fr.normals[s].z], s * 3);
      B.set([fr.binormals[s].x, fr.binormals[s].y, fr.binormals[s].z], s * 3);
    }
    return { pts: P, nrm: N, bin: B, len: curva.getLength() };
  }

  // Monta las venas de un recurso. venas: [{id, lado:'raiz'|'rama', sector, k, n}] (k-ésima de n en su sector y lado);
  // val/est/una: Float32Array/Uint8Array de nA × nV (magnitud ≥ 0, estimado, una sola cifra) por año desde a0.
  function montar(cfg) {
    hover = -1;
    uVena.uHay.value = uCor.uHov.value = 0;
    pendiente = null;
    const { venas, sectores, a0, nA, val, est, una, independientes = false } = cfg;
    nV = Math.min(venas.length, MAXV - 2);
    iT = nV;
    const ns = sectores;
    uSuelo.uNs.value = ns;
    const anchoS = (Math.PI * 2) / ns, a0Ang = Math.PI / 2 - anchoS / 2;   // el sector 0, de cara a la cámara inicial
    secA0 = a0Ang; secAncho = anchoS;
    uSuelo.uA0.value = a0Ang;
    V = venas.slice(0, nV).map((d, i) => {
      const ang = a0Ang + anchoS * (d.sector + 0.12 + 0.76 * (d.k + 0.5) / Math.max(1, d.n));
      const v = { ...d, idx: i, ang };
      Object.assign(v, muestrear(camino(v)));
      // rótulo: en la punta de la raíz; en la tubería, sobre su fábrica
      v.punta = v.lado === 'raiz' ? new THREE.Vector3().fromArray(v.pts, 0) : v.codo;
      // la raíz se afila en su punta (el primer 14 % del camino, que va de la punta al corazón)
      if (v.lado === 'raiz') v.esc = (u) => 0.32 + 0.68 * THREE.MathUtils.smoothstep(u, 0, 0.14);
      return v;
    });
    tronco = { id: '__tronco', lado: 'tronco', idx: iT, ...muestrear([new THREE.Vector3(0, Y_CORAZON, 0), new THREE.Vector3(0, Y_COPA, 0)], true) };
    capilares = V.filter((v) => v.lado === 'raiz').flatMap(raicillas);
    const totR = new Float64Array(nA), totM = new Float64Array(nA);
    for (let y = 0; y < nA; y++) for (let i = 0; i < nV; i++) {
      const lado = V[i].lado === 'raiz' ? totR : totM, x = val[y * venas.length + i];
      // Focos compara dos series independientes. El tronco es un soporte gráfico
      // y la referencia de área es el mayor valor individual, nunca una suma de tasas.
      lado[y] = independientes ? Math.max(lado[y], 4 * x) : lado[y] + x;
    }
    let ref = 0;
    const refA = new Float64Array(nA);
    for (let y = 0; y < nA; y++) { refA[y] = Math.max(totR[y], totM[y]) || 1; ref = Math.max(ref, refA[y]); }
    datos = { a0, nA, nTot: venas.length, val, est, una, independientes, refFija: ref || 1, refAnual: refA };
    const maxCuota = new Float64Array(nV);
    for (let y = 0; y < nA; y++) for (let i = 0; i < nV; i++) maxCuota[i] = Math.max(maxCuota[i], val[y * venas.length + i] / refA[y]);
    construirGeometria();
    construirFabricas();
    construirGotas(maxCuota);
    fijarTiempo(tAnio, true);
  }

  // raicillas de una raíz (decorado): tres hilos que salen del tramo cercano a la punta, hacia fuera y hacia abajo, y se
  // afilan hasta desaparecer; comparten el índice de su raíz (su grosor, su estado y su resalte)
  function raicillas(v) {
    const out = [];
    for (let k = 0; k < 3; k++) {
      const s = Math.round(S * (0.06 + 0.4 * (k + azar(v.id, 40 + k)) / 3));
      const p0 = new THREE.Vector3().fromArray(v.pts, s * 3);
      const tan = new THREE.Vector3().fromArray(v.pts, (s + 1) * 3).sub(p0).normalize();
      const lat = new THREE.Vector3().fromArray(v.bin, s * 3).multiplyScalar(azar(v.id, 50 + k) < 0.5 ? -1 : 1);
      const dir = tan.clone().multiplyScalar(-0.5).addScaledVector(lat, 0.85).add(new THREE.Vector3(0, -0.4, 0)).normalize();
      const L = 0.6 + 0.9 * azar(v.id, 60 + k), tw = (azar(v.id, 70 + k) - 0.5) * 0.5;
      const q1 = p0.clone().addScaledVector(dir, L * 0.5).addScaledVector(lat, tw);
      const q2 = p0.clone().addScaledVector(dir, L).add(new THREE.Vector3(0, -0.25 * L, 0)).addScaledVector(lat, -tw);
      const e0 = 0.34 * (0.32 + 0.68 * THREE.MathUtils.smoothstep(s / S, 0, 0.14));
      out.push({ id: `${v.id}~${k}`, lado: 'raiz', idx: v.idx, rad: 7, esc: (u) => e0 * Math.pow(1 - u, 0.85), ...muestrear([p0, q1, q2], false, 14) });
    }
    return out;
  }

  function construirGeometria() {
    const todas = [...V, tronco, ...capilares];
    const ns = (v) => v.pts.length / 3 - 1, nr = (v) => v.rad || RAD;
    const nVert = todas.reduce((a, v) => a + (ns(v) + 1) * (nr(v) + 1), 0);
    const P = new Float32Array(nVert * 3), D = new Float32Array(nVert * 3), I = new Float32Array(nVert), U = new Float32Array(nVert),
      M = new Float32Array(nVert), A = new Float32Array(nVert), L = new Float32Array(nVert), E = new Float32Array(nVert);
    const idx = new Uint32Array(todas.reduce((a, v) => a + ns(v) * nr(v) * 6, 0));
    let o = 0, q = 0;
    for (const v of todas) {
      const base = o, n = ns(v), R = nr(v);
      for (let s = 0; s <= n; s++) {
        const px = v.pts[s * 3], py = v.pts[s * 3 + 1], pz = v.pts[s * 3 + 2];
        // el tronco es sangre bajo el suelo y acero desde la boca de pozo
        const lado = v.lado === 'raiz' ? 0 : v.lado === 'rama' ? 1 : THREE.MathUtils.smoothstep(py, -0.05, 0.15);
        const mix = v.lado === 'tronco' ? THREE.MathUtils.smoothstep(py, -0.3, 0.45) : 0;
        const esc = v.esc ? v.esc(s / n) : 1;
        for (let j = 0; j <= R; j++) {
          const a = (j / R) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
          P[o * 3] = px; P[o * 3 + 1] = py; P[o * 3 + 2] = pz;
          D[o * 3] = v.nrm[s * 3] * ca + v.bin[s * 3] * sa;
          D[o * 3 + 1] = v.nrm[s * 3 + 1] * ca + v.bin[s * 3 + 1] * sa;
          D[o * 3 + 2] = v.nrm[s * 3 + 2] * ca + v.bin[s * 3 + 2] * sa;
          I[o] = v.idx; U[o] = (s / n) * v.len; M[o] = mix; A[o] = j / R; L[o] = lado; E[o] = esc;
          o++;
        }
      }
      for (let s = 0; s < n; s++) for (let j = 0; j < R; j++) {
        const a = base + s * (R + 1) + j, b = a + R + 1;
        idx[q++] = a; idx[q++] = b; idx[q++] = a + 1; idx[q++] = b; idx[q++] = b + 1; idx[q++] = a + 1;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('aDir', new THREE.BufferAttribute(D, 3));
    g.setAttribute('aIdx', new THREE.BufferAttribute(I, 1));
    g.setAttribute('aU', new THREE.BufferAttribute(U, 1));
    g.setAttribute('aMix', new THREE.BufferAttribute(M, 1));
    g.setAttribute('aAng', new THREE.BufferAttribute(A, 1));
    g.setAttribute('aLado', new THREE.BufferAttribute(L, 1));
    g.setAttribute('aEsc', new THREE.BufferAttribute(E, 1));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    venasMesh.geometry.dispose();
    venasMesh.geometry = g;
  }

  // fábricas (decorado): una nave con tejado de dientes de sierra y chimenea al final de cada tubería, mirando hacia
  // fuera; medidas en unidades de fábrica (el sombreador las escala con el radio de su tubería)
  function construirFabricas() {
    const Pf = [], Nf = [], Cf = [], If = [], Tf = [];        // caras
    const Pa = [], Ca = [], Ia = [];                          // aristas
    const Ph = [], Ch = [], Ih = [], Fh = [], Dh = [];         // humo
    const Y = new THREE.Vector3(0, 1, 0);
    for (const v of V) {
      if (v.lado !== 'rama') continue;
      const e = new THREE.Vector3(Math.cos(v.ang), 0, Math.sin(v.ang)), p = new THREE.Vector3(-Math.sin(v.ang), 0, Math.cos(v.ang));
      const loc = (x, y, z) => new THREE.Vector3().addScaledVector(e, x).addScaledVector(Y, y).addScaledVector(p, z);
      const C = v.fab;
      const cara = (vs, n, tono) => {                         // polígono convexo en abanico, con su normal
        const nn = loc(n[0], n[1], n[2]).normalize();
        for (let i = 1; i < vs.length - 1; i++) for (const w of [vs[0], vs[i], vs[i + 1]]) {
          const l = loc(...w);
          Pf.push(l.x, l.y, l.z); Nf.push(nn.x, nn.y, nn.z); Cf.push(C.x, C.y, C.z); If.push(v.idx); Tf.push(tono);
        }
      };
      const arista = (a, b) => { for (const w of [a, b]) { const l = loc(...w); Pa.push(l.x, l.y, l.z); Ca.push(C.x, C.y, C.z); Ia.push(v.idx); } };
      const hx = 0.38, hz = 0.5, yb = 0.42, yt = 0.68;
      // nave
      cara([[hx, 0, -hz], [hx, 0, hz], [hx, yb, hz], [hx, yb, -hz]], [1, 0, 0], 0);
      cara([[-hx, 0, hz], [-hx, 0, -hz], [-hx, yb, -hz], [-hx, yb, hz]], [-1, 0, 0], 0);
      cara([[-hx, 0, hz], [hx, 0, hz], [hx, yb, hz], [-hx, yb, hz]], [0, 0, 1], 0);
      cara([[hx, 0, -hz], [-hx, 0, -hz], [-hx, yb, -hz], [hx, yb, -hz]], [0, 0, -1], 0);
      for (const [a, b] of [[[hx, 0, -hz], [hx, 0, hz]], [[-hx, 0, -hz], [-hx, 0, hz]], [[hx, 0, hz], [-hx, 0, hz]], [[hx, 0, -hz], [-hx, 0, -hz]],
        [[hx, 0, hz], [hx, yb, hz]], [[hx, 0, -hz], [hx, yb, -hz]], [[-hx, 0, hz], [-hx, yb, hz]], [[-hx, 0, -hz], [-hx, yb, -hz]],
        [[hx, yb, -hz], [-hx, yb, -hz]]]) arista(a, b);
      // Ventanas de la nave, cuatro crujías por fachada.
      for (const signo of [-1, 1]) for (let i=0; i<4; i++) {
        const a = signo * (hx + .004), z = -.44 + .23*i;
        const b = signo * (hz + .004), x = -.32 + .17*i;
        const luz = azar(v.id, 120+i) < .42 ? 2 : 4;
        cara([[a,.12,z],[a,.12,z+.14],[a,.32,z+.14],[a,.32,z]], [signo,0,0], luz);
        cara([[x,.12,b],[x+.10,.12,b],[x+.10,.32,b],[x,.32,b]], [0,0,signo], luz);
      }
      // tres dientes de sierra: faldón inclinado y cristal vertical
      for (let i = 0; i < 3; i++) {
        const z0 = -hz + (2 * hz * i) / 3, z1 = z0 + (2 * hz) / 3;
        cara([[-hx, yb, z0], [hx, yb, z0], [hx, yt, z1], [-hx, yt, z1]], [0, z1 - z0, -(yt - yb)], 1);
        cara([[hx, yb, z1], [-hx, yb, z1], [-hx, yt, z1], [hx, yt, z1]], [0, 0, 1], 2);
        cara([[hx, yb, z0], [hx, yb, z1], [hx, yt, z1]], [1, 0, 0], 1);
        cara([[-hx, yb, z1], [-hx, yb, z0], [-hx, yt, z1]], [-1, 0, 0], 1);
        arista([hx, yt, z1], [-hx, yt, z1]); arista([hx, yb, z0], [hx, yt, z1]); arista([-hx, yb, z0], [-hx, yt, z1]);
        arista([hx, yt, z1], [hx, yb, z1]); arista([-hx, yt, z1], [-hx, yb, z1]); arista([hx, yb, z1], [-hx, yb, z1]);
      }
      // chimenea octogonal con una franja del color de la tubería
      const cx = 0.2, cz = 0.33, rc = 0.07, y0 = 0.3, y1 = 1.08 + .48 * azar(v.id, 112), yb1 = y1 - .25, yb2 = y1 - .15;
      for (let j = 0; j < 8; j++) {
        const a0 = (j / 8) * Math.PI * 2, a1 = ((j + 1) / 8) * Math.PI * 2, am = (a0 + a1) / 2;
        const P0 = [cx + rc * Math.cos(a0), 0, cz + rc * Math.sin(a0)], P1 = [cx + rc * Math.cos(a1), 0, cz + rc * Math.sin(a1)];
        const n = [Math.cos(am), 0, Math.sin(am)];
        for (const [ya, yb_, t] of [[y0, yb1, 3], [yb1, yb2, 4], [yb2, y1, 3]]) {
          cara([[P0[0], ya, P0[2]], [P1[0], ya, P1[2]], [P1[0], yb_, P1[2]], [P0[0], yb_, P0[2]]], n, t);
        }
        cara([[cx, y1, cz], [P1[0], y1, P1[2]], [P0[0], y1, P0[2]]], [0, 1, 0], 2);
      }
      // humo: seis bocanadas por chimenea, empujadas por un mismo viento suave
      const boca = loc(cx, y1, cz);
      for (let k = 0; k < 6; k++) {
        Ph.push(boca.x, boca.y, boca.z); Ch.push(C.x, C.y, C.z); Ih.push(v.idx); Fh.push((k + azar(v.id, 80 + k)) / 6);
        Dh.push(0.55 + 0.3 * azar(v.id, 90 + k), 0, 0.25 * (azar(v.id, 95 + k) - 0.5));
      }
    }
    const ga = (arr, n) => new THREE.BufferAttribute(new Float32Array(arr), n);
    const gf = new THREE.BufferGeometry();
    gf.setAttribute('position', ga(Pf, 3)); gf.setAttribute('normal', ga(Nf, 3)); gf.setAttribute('aCentro', ga(Cf, 3));
    gf.setAttribute('aIdx', ga(If, 1)); gf.setAttribute('aTono', ga(Tf, 1));
    fabricasMesh.geometry.dispose(); fabricasMesh.geometry = gf;
    const gl = new THREE.BufferGeometry();
    gl.setAttribute('position', ga(Pa, 3)); gl.setAttribute('aCentro', ga(Ca, 3)); gl.setAttribute('aIdx', ga(Ia, 1));
    aristas.geometry.dispose(); aristas.geometry = gl;
    const gh = new THREE.BufferGeometry();
    gh.setAttribute('position', ga(Ph, 3)); gh.setAttribute('aCentro', ga(Ch, 3)); gh.setAttribute('aIdx', ga(Ih, 1));
    gh.setAttribute('aFase', ga(Fh, 1)); gh.setAttribute('aDeriva', ga(Dh, 3));
    humo.geometry.dispose(); humo.geometry = gh;
  }

  let cGR = col('#000'), cGM = col('#000');
  function construirGotas(maxCuota) {
    cGR = col(T.gotaR); cGM = col(T.gotaM);
    const todas = [...V, tronco];
    let total = 0;
    for (const v of todas) {
      const cuota = v === tronco ? 0.45 : maxCuota[v.idx];   // en el tronco, menos gotas por unidad (si no, se emborrona)
      v.pool = Math.min(POOL_MAX, Math.ceil(C_PART * cuota * v.len)) + (cuota > 0 ? 1 : 0);
      v.pool0 = total; v.nVis = 0;
      total += v.pool;
    }
    pos = new Float32Array(total * 3); alfa = new Float32Array(total); colP = new Float32Array(total * 3); tamP = new Float32Array(total);
    fase0 = new Float32Array(total); angP = new Float32Array(total); radP = new Float32Array(total);
    const c = new THREE.Color();
    for (const v of todas) {
      for (let k = 0; k < v.pool; k++) {
        const q = v.pool0 + k;
        fase0[q] = (k * 0.6180339887) % 1;
        angP[q] = azar(v.id + k, 31) * Math.PI * 2;
        radP[q] = 0.85 + 0.23 * azar(v.id + k, 32);
        c.copy(v.lado === 'rama' ? cGM : cGR);
        colP[q * 3] = c.r; colP[q * 3 + 1] = c.g; colP[q * 3 + 2] = c.b;
        // en las tuberías, brillos claros que corren por el acero; en la sangre, gotas oscuras
        tamP[q] = (v.lado === 'rama' ? 0.048 : 0.059) * (0.75 + 0.5 * azar(v.id + k, 34));
        pos[q * 3 + 1] = -999;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(alfa, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(colP, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(tamP, 1));
    flujo.geometry.dispose();
    flujo.geometry = g;
    const posT = new Float32Array(nV * 3), colT = new Float32Array(nV * 3);
    alfaT = new Float32Array(nV); tamT = new Float32Array(nV);
    const cR = col(T.raiz), cM = col(T.rama);
    for (const v of V) {
      posT.set([v.punta.x, v.punta.y, v.punta.z], v.idx * 3);
      const cc = v.lado === 'raiz' ? cR : cM;
      colT.set([cc.r, cc.g, cc.b], v.idx * 3);
    }
    const gt = new THREE.BufferGeometry();
    gt.setAttribute('position', new THREE.BufferAttribute(posT, 3));
    gt.setAttribute('aAlpha', new THREE.BufferAttribute(alfaT, 1).setUsage(THREE.DynamicDrawUsage));
    gt.setAttribute('aColor', new THREE.BufferAttribute(colT, 3));
    gt.setAttribute('aSize', new THREE.BufferAttribute(tamT, 1).setUsage(THREE.DynamicDrawUsage));
    puntas.geometry.dispose();
    puntas.geometry = gt;
  }

  // Valores del año t (con decimales: se interpola entre dos años para que el crecimiento sea continuo).
  function fijarTiempo(t, forzar = false) {
    if (!datos) return;
    if (!forzar && t === tAnio) return;
    tAnio = t;
    const { a0, nA, nTot, val, est, una } = datos;
    const f = Math.min(nA - 1, Math.max(0, t - a0));
    const y0 = Math.floor(f), y1 = Math.min(nA - 1, y0 + 1), w = f - y0;
    const ref = modoEscala === 'fija' ? datos.refFija : datos.refAnual[y0] * (1 - w) + datos.refAnual[y1] * w;
    const K = R_MAX / Math.sqrt(ref || 1);
    let tr = 0, tm = 0;
    for (let i = 0; i < nV; i++) {
      const x = val[y0 * nTot + i] * (1 - w) + val[y1 * nTot + i] * w;
      vals[i] = x;
      radios[i] = x > 0 ? K * Math.sqrt(x) : 0;
      if (V[i].lado === 'raiz') tr = datos.independientes ? Math.max(tr,x) : tr + x;
      else tm = datos.independientes ? Math.max(tm,x) : tm + x;
      valData[i * 4] = radios[i];
      valData[i * 4 + 1] = est[y0 * nTot + i] * (1 - w) + est[y1 * nTot + i] * w;
      valData[i * 4 + 2] = una[y0 * nTot + i] * (1 - w) + una[y1 * nTot + i] * w;
      valData[i * 4 + 3] = i === hover ? 1 : 0;
    }
    vals[iT] = tr; vals[iT + 1] = tm;
    radios[iT] = tr > 0 ? K * Math.sqrt(tr) : 0;
    radios[iT + 1] = tm > 0 ? K * Math.sqrt(tm) : 0;
    for (const j of [iT, iT + 1]) { valData[j * 4] = radios[j]; valData[j * 4 + 1] = 0; valData[j * 4 + 2] = 0; valData[j * 4 + 3] = hover === iT ? 1 : 0; }
    valTex.needsUpdate = true;
    for (const v of [...V, tronco]) {
      const x = v === tronco ? 0.45 * Math.max(tr, tm) : vals[v.idx];
      const n = Math.min(v.pool, Math.floor((C_PART * x * v.len) / ref));
      if (n < v.nVis) for (let k = n; k < v.nVis; k++) alfa[v.pool0 + k] = 0;
      v.nVis = n;
    }
    for (const v of V) {
      const r = radios[v.idx];
      alfaT[v.idx] = r > 0 ? Math.min(1, 0.3 + r / 0.03) * (hover >= 0 && hover !== v.idx ? 0.35 : 1) : 0;
      tamT[v.idx] = r > 0 ? 0.045 + 2.1 * r : 0;
    }
    if (puntas.geometry.attributes.aAlpha) { puntas.geometry.attributes.aAlpha.needsUpdate = true; puntas.geometry.attributes.aSize.needsUpdate = true; }
    const rc = Math.max(radios[iT], radios[iT + 1]);
    corazon.userData.r = rc > 0 ? rc * 1.25 + 0.06 : 0;
  }

  function moverGotas(tiempo) {
    if (!pos) return;
    for (const v of [...V, tronco]) {
      if (!v.nVis) continue;
      const ri = v === tronco ? -1 : radios[v.idx];
      const L = v.len, P = v.pts, N = v.nrm, B = v.bin;
      const apagada = hover >= 0 && hover !== (v === tronco ? iT : v.idx) ? 0.25 : 1;
      for (let k = 0; k < v.nVis; k++) {
        const q = v.pool0 + k;
        const u = (fase0[q] + (tiempo * VEL) / L) % 1;
        const fs = u * S, s0 = Math.min(S - 1, Math.floor(fs)), w = fs - s0;
        const o0 = s0 * 3, o1 = o0 + 3;
        const cx = P[o0] + (P[o1] - P[o0]) * w, cy = P[o0 + 1] + (P[o1 + 1] - P[o0 + 1]) * w, cz = P[o0 + 2] + (P[o1 + 2] - P[o0 + 2]) * w;
        let r = ri;
        if (v === tronco) r = radios[iT] + (radios[iT + 1] - radios[iT]) * THREE.MathUtils.smoothstep(cy, -0.3, 0.45);
        r = Math.max(r, uVena.uMinR.value);
        const ca = Math.cos(angP[q]) * radP[q] * r, sa = Math.sin(angP[q]) * radP[q] * r;
        pos[q * 3] = cx + N[o0] * ca + B[o0] * sa;
        pos[q * 3 + 1] = cy + N[o0 + 1] * ca + B[o0 + 1] * sa;
        pos[q * 3 + 2] = cz + N[o0 + 2] * ca + B[o0 + 2] * sa;
        alfa[q] = Math.min(1, u * 10, (1 - u) * 10) * 0.85 * apagada;
        if (v === tronco) {
          const m = THREE.MathUtils.smoothstep(cy, -0.05, 0.15);
          colP[q * 3] = cGR.r + (cGM.r - cGR.r) * m; colP[q * 3 + 1] = cGR.g + (cGM.g - cGR.g) * m; colP[q * 3 + 2] = cGR.b + (cGM.b - cGR.b) * m;
        }
      }
    }
    const g = flujo.geometry.attributes;
    g.position.needsUpdate = true; g.aAlpha.needsUpdate = true; g.aColor.needsUpdate = true;
  }

  // ───────── recogida del puntero (en pantalla: distancia a cada vena proyectada) ─────────
  const v3 = new THREE.Vector3();
  const pxPorUnidad = (d) => (alto() / 2) / (Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)) * Math.max(0.1, d));
  function recoger(cx, cy) {
    const rect = renderer.domElement.getBoundingClientRect();
    const mx = cx - rect.left, my = cy - rect.top;
    let mejor = -1, md = Infinity;
    const W = ancho(), H = alto();
    const prueba = (v, r) => {
      let ax = null, ay = 0;
      for (let s = 0; s <= S; s += 2) {
        v3.fromArray(v.pts, s * 3);
        const d = v3.distanceTo(camara.position);
        v3.project(camara);
        if (v3.z > 1) { ax = null; continue; }
        const bx = (v3.x + 1) / 2 * W, by = (1 - v3.y) / 2 * H;
        if (ax != null) {
          const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
          const tt = Math.max(0, Math.min(1, ((mx - ax) * dx + (my - ay) * dy) / l2));
          const ex = ax + tt * dx - mx, ey = ay + tt * dy - my;
          const dist = Math.sqrt(ex * ex + ey * ey), rp = r * pxPorUnidad(d);
          const score = dist - rp;
          if (dist <= Math.max(5, rp + 3) && score < md) { md = score; mejor = v.idx; }
        }
        ax = bx; ay = by;
      }
    };
    for (const v of V) if (radios[v.idx] > 0) prueba(v, radios[v.idx]);
    if (tronco && (radios[iT] > 0 || radios[iT + 1] > 0)) prueba(tronco, Math.max(radios[iT], radios[iT + 1], corazon.userData.r * 0.6));
    return mejor;
  }
  function info(i) {
    if (i < 0) return null;
    if (i === iT) return { tipo: 'tronco', sale: vals[iT], llega: vals[iT + 1] };
    const v = V[i];
    return { tipo: v.lado, id: v.id, i, valor: vals[i] };
  }
  let abajo = null, arrastre = false, pendiente = null;
  renderer.domElement.addEventListener('pointermove', (ev) => {
    if (abajo && Math.hypot(ev.clientX - abajo[0], ev.clientY - abajo[1]) > 4) arrastre = true;
    pendiente = arrastre ? null : ev;
  });
  renderer.domElement.addEventListener('pointerleave', () => { pendiente = null; ponerHover(-1); alPasar && alPasar(null); });
  renderer.domElement.addEventListener('pointerdown', (ev) => { abajo = [ev.clientX, ev.clientY]; arrastre = false; });
  renderer.domElement.addEventListener('pointerup', (ev) => {
    const fue = arrastre || !abajo; abajo = null; arrastre = false;
    if (fue || !alPulsar) return;
    const i = recoger(ev.clientX, ev.clientY);
    alPulsar(info(i));
  });
  renderer.domElement.addEventListener('pointercancel', () => { abajo = null; arrastre = false; pendiente = null; });
  function ponerHover(i) {
    if (i === hover) return;
    hover = i;
    uVena.uHay.value = i >= 0 ? 1 : 0;
    uCor.uHov.value = i === iT ? 1 : 0;
    fijarTiempo(tAnio, true);
  }

  // ───────── proyección y encuadre ─────────
  function aPantalla(x, y, z) {
    v3.set(x, y, z).project(camara);
    return { x: (v3.x + 1) / 2 * ancho(), y: (1 - v3.y) / 2 * alto(), delante: v3.z < 1 };
  }
  let desplaza = { x: 0, y: -0.035 };
  function encuadre() {
    const W = ancho(), H = alto();
    if (!W || !H) return;
    camara.aspect = W / H;
    // en pantallas bajas, un poco más lejos para que la copa no toque el marco
    const dist = Math.max(25.5, 26.8 / (W / H));
    controles.maxDistance = Math.max(60, dist * 1.5);
    const dir = camara.position.clone().sub(controles.target);
    if (dir.lengthSq() < 1e-6) dir.set(0, 0.2, 1);
    camara.position.copy(controles.target).add(dir.normalize().multiplyScalar(dist));
    if (desplaza.x || desplaza.y) camara.setViewOffset(W, H, -desplaza.x * W, -desplaza.y * H, W, H);
    else camara.clearViewOffset();
    camara.updateProjectionMatrix();
    renderer.setSize(W, H);
    comunes.uPx.value = (H * pr) / (2 * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)));
  }
  // vista inicial de tres cuartos, algo más alta que el suelo: se ve el tambor de tierra y la copa
  const inicial = () => camara.position.set(30 * Math.sin(0.44), 0.5 + 30 * 0.19, 30 * Math.cos(0.44));
  inicial();

  // ───────── bucle ─────────
  let alCuadro = null, activo = true;
  let anterior = performance.now(), tiempo = 0;
  let animado = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const derecha = new THREE.Vector3(), arriba = new THREE.Vector3(), atras = new THREE.Vector3();
  function bucle(ahora) {
    if (!activo) return;
    // El primer fotograma puede tener una marca anterior al montaje. Una fase
    // negativa haría que las gotas leyeran posiciones fuera de la curva.
    const dt = Math.max(0, Math.min(.1, (ahora - anterior) / 1000));
    anterior = ahora;
    if (animado) tiempo += dt;
    controles.update(dt);
    comunes.uTime.value = tiempo;
    camara.matrixWorld.extractBasis(derecha, arriba, atras);
    uLuz.value.set(0, 0, 0).addScaledVector(derecha, -0.55).addScaledVector(arriba, 0.75).addScaledVector(atras, 0.4).normalize();
    uVena.uMinR.value = 0.6 / pxPorUnidad(camara.position.distanceTo(controles.target));
    // latido (decorado): dos golpes por ciclo
    const ciclo = tiempo % 1.15;
    uCor.uLatido.value = Math.exp(-((ciclo / 0.07) ** 2)) + 0.6 * Math.exp(-(((ciclo - 0.26) / 0.08) ** 2));
    const rc = corazon.userData.r || 0;
    corazon.visible = rc > 0;
    corazon.scale.setScalar(Math.max(0.001, rc));
    // la boca de pozo abraza el tronco donde sale del suelo
    const rt = Math.max(radios[iT] || 0, radios[iT + 1] || 0);
    pozo.visible = rt > 0;
    pozo.scale.set(Math.max(0.001, rt), THREE.MathUtils.clamp(0.4 + rt * 1.8, 0.5, 1.5), Math.max(0.001, rt));
    matPozo.uniforms.uHov.value = hover === iT ? 1 : 0;
    uCor.uEsc.value = Math.max(0.3, rc);
    if (pendiente) {
      const ev = pendiente; pendiente = null;
      const i = recoger(ev.clientX, ev.clientY);
      ponerHover(i);
      renderer.domElement.style.cursor = i >= 0 ? 'pointer' : 'grab';
      if (alPasar) alPasar(info(i), ev);
    }
    moverGotas(tiempo);
    renderer.render(escena, camara);
    if (alCuadro) alCuadro();
    requestAnimationFrame(bucle);
  }
  window.addEventListener('resize', encuadre);
  new ResizeObserver(encuadre).observe(contenedor);
  encuadre();
  requestAnimationFrame(bucle);
  // no gastar cuando la portada no se ve
  new IntersectionObserver(([e]) => {
    const antes = activo;
    activo = e.isIntersecting;
    if (activo && !antes) requestAnimationFrame(bucle);
  }).observe(contenedor);

  return {
    montar,
    animar(si) { animado = si; },
    mover(factor, a = 0, b = 0) {
      const d = new THREE.Spherical().setFromVector3(camara.position.clone().sub(controles.target));
      d.radius *= factor; d.theta += a; d.phi += b;
      camara.position.setFromSpherical(d).add(controles.target);
      controles.update();
    },
    centrar() { inicial(); encuadre(); controles.update(); },
    tiempo: (t) => fijarTiempo(t),
    escala(m) { modoEscala = m; fijarTiempo(tAnio, true); },
    desplazar(x, y) { desplaza = { x, y }; encuadre(); },
    aPantalla,
    punta: (i) => V[i]?.punta,
    radio: (i) => radios[i] || 0,
    valor: (i) => vals[i] || 0,
    alCuadro: (f) => { alCuadro = f; },
    señalar(i) { ponerHover(i == null ? -1 : i); },
    indiceTronco: () => iT,
    centroSector(k, r) { const a = secA0 + secAncho * (k + 0.5); return { x: Math.cos(a) * r, z: Math.sin(a) * r }; },
    camara, controles, renderer,
  };
}

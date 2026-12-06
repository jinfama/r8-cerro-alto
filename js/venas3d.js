// «Las venas abiertas»: motor 3D de la portada de VETA, con tres estéticas (temas) para elegir.
// Dibuja un organismo: bajo el suelo, raíces (una por exportador neto) entre estratos de tierra que se deshacen en los
// bordes; sobre el suelo, ramas (una por importador neto); en medio, un tronco y un corazón. Solo dibuja: las cifras le
// llegan ya calculadas por la portada. Lo único que hace con ellas es convertirlas en grosor: el ÁREA de la sección de
// cada vena es proporcional a su cifra (radio ∝ √cifra), y el tronco suma las raíces por debajo del suelo y las ramas por
// encima. Las gotas corren a velocidad fija y su densidad por unidad de longitud es proporcional a la cifra.
// Lo demás (forma, longitud, profundidad, curva, latido, estratos, suelo, sombreado) es decorado.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const MAXV = 512;             // venas como máximo (anchura de la textura de valores)
const S = 44, RAD = 12;       // tramos a lo largo de cada vena y lados de su sección
const Y_CORAZON = -0.55;      // el corazón, justo bajo el suelo
const Y_COPA = 2.75;          // donde acaba el tronco
const R_MAX = 0.62;           // radio del tronco en la cifra de referencia
const VEL = 1.35;             // velocidad de las gotas (unidades por segundo), la misma en todas las venas
const C_PART = 160;           // gotas por (cuota 1 × unidad de longitud)
const POOL_MAX = 1200;
const R_TIERRA = 7.0, P_TIERRA = 4.9;   // el corte de tierra (sin caja: se deshace hacia los bordes y el fondo)

// Tres estéticas. Las tintas de los datos (raíz y rama) están validadas con el comprobador de paletas de la skill
// dataviz sobre su fondo: banda de luminosidad, croma, separación para daltonismo (≥ 10) y contraste (≥ 3:1).
// modo: 0 grabado (rayado y contorno en tinta) · 1 mate (modelado suave) · 2 plano (dos tintas y trama de puntos).
export const TEMAS = {
  // A sigue el sistema común de VETA: papel blanco hueso, tinta negra, raíces en rojo sangre (--sangre) y la copa en
  // el naranja de la casa (--naranja); validadas sobre #fbfaf6 (separación para daltonismo 20, contraste ≥ 3:1)
  a: { nombre: 'Tinta y hueso', modo: 0, papel: '#fbfaf6', raiz: '#9e1b22', raizT: '#1d0405', raizC: '#f1c9c6',
    rama: '#e8590c', ramaT: '#3d1402', ramaC: '#f7a46a', gotaR: '#2a0306', gotaM: '#4a1903',
    estratos: ['#cfc9bf', '#ebe6dc', '#d9d4ca', '#f1ede5', '#cbc8c1', '#ddd8cf'], trama: '#111111', tramaF: 0.3,
    lineas: 0.5, mezcla: 0.15, alfa: 0.9, lavado: '#e2ded5', lavadoA: 0.2, anillo: '#5d5d5d', puntaT: '#111111' },
  b: { nombre: 'Nocturno sobrio', modo: 1, papel: '#161b27', raiz: '#c4505a', raizT: '#2a0c10', raizC: '#f2c0bf',
    rama: '#2fa5a2', ramaT: '#0a2524', ramaC: '#cdeee9', gotaR: '#3d0c12', gotaM: '#0b3432',
    estratos: ['#272b37', '#333644', '#2b3242', '#383b49', '#293243', '#31313d'], trama: '#a3abbd', tramaF: 0.15,
    lineas: 0.3, mezcla: 0.0, alfa: 0.95, lavado: '#2c3445', lavadoA: 0.32, anillo: '#7f879a', puntaT: '#0d1018' },
  c: { nombre: 'Grabado contemporáneo', modo: 2, papel: '#f5f1e8', raiz: '#e2474e', raizT: '#4e0f14', raizC: '#ffd3cf',
    rama: '#2f5aa8', ramaT: '#0c1b3d', ramaC: '#cddbf6', gotaR: '#6a0d14', gotaM: '#0b2059',
    estratos: ['#f0c24d', '#f6dfa0', '#a9d6cc', '#f2d9c4', '#b8c7da', '#e8b48c'], trama: '#1d1d1b', tramaF: 0.22,
    lineas: 0.0, mezcla: 0.28, alfa: 0.92, lavado: '#e8e0cf', lavadoA: 0.25, anillo: '#1d1d1b', puntaT: '#1d1d1b' },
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
uniform float uMinR;
attribute vec3 aDir;
attribute float aIdx, aU, aMix, aAng, aLado;
varying vec3 vN, vW;
varying float vU, vAng, vEst, vUna, vHov, vK, vLado;
void main() {
  int i = int(aIdx + 0.5);
  vec4 a = texelFetch(uVal, ivec2(i, 0), 0);
  vec4 b = texelFetch(uVal, ivec2(i + 1, 0), 0);
  float r = mix(a.r, b.r, aMix);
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
  vec3 relleno = mix(uRojo, uOro, vLado), tinta = mix(uRojoT, uOroT, vLado), claro = mix(uRojoC, uOroC, vLado);
  vec3 c;
  float borde;
  if (uModo < 0.5) {                       // grabado: rayado en la sombra y contorno en tinta
    c = mix(mix(relleno, tinta, 0.26), mix(relleno, claro, 0.42), smoothstep(0.2, 0.95, luz));
    float sombra = 1.0 - luz;
    float h1 = raya(vU * 16.0, clamp((sombra - 0.5) * 1.3, 0.0, 0.45));
    float h2 = raya(vAng * 24.0, clamp((sombra - 0.74) * 1.5, 0.0, 0.4));
    c = mix(c, tinta, max(h1 * 0.75, h2 * 0.6));
    borde = smoothstep(0.62, 0.9, fres);
  } else if (uModo < 1.5) {                // mate: modelado suave, sin trazo
    c = mix(mix(relleno, tinta, 0.42), mix(relleno, claro, 0.28), smoothstep(0.05, 0.95, luz));
    borde = smoothstep(0.72, 0.98, fres) * 0.55;
  } else {                                 // plano: dos tintas y trama de puntos, como una risografía
    c = mix(mix(relleno, tinta, 0.2), relleno, step(0.52, luz));
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.2 * uPr);
    float d = length(fract(q) - 0.5);
    float rad = clamp((0.62 - luz) * 0.95, 0.0, 0.5);
    c = mix(c, tinta, (1.0 - smoothstep(rad - 0.07, rad + 0.07, d)) * 0.55);
    borde = smoothstep(0.8, 0.95, fres) * 0.8;
  }
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, vec3(g) * 1.08, vEst * 0.72);                         // estimada: apagada, con su contorno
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
  vec3 V = normalize(cameraPosition - vW);
  float frente = abs(dot(normalize(vN), V));
  float a = uAlfa * smoothstep(0.1, 0.6, frente) * (1.0 - smoothstep(-uP * 0.4, -uP, vW.y));
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;
// el suelo: una aguada translúcida con anillos y los radios que separan las regiones
const VS_SUELO = /* glsl */`
varying vec2 vP;
void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS_SUELO = /* glsl */`
uniform float uNs, uA0, uR, uLavadoA;
uniform vec3 uAnillo, uLavado;
varying vec2 vP;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  float r = length(vP);
  float fr = abs(fract(r / 2.0 + 0.5) - 0.5) * 2.0;
  float anillo = (1.0 - smoothstep(0.0, fwidth(r / 2.0) * 2.0, fr)) * step(1.5, r);
  float ang = atan(-vP.y, vP.x) - uA0;
  float sec = 6.2831853 / uNs;
  float q = abs(fract(ang / sec + 0.5) - 0.5) * sec * r;
  float radio = (1.0 - smoothstep(0.0, fwidth(q) * 1.6, q)) * step(1.2, r) * step(fract(r * 1.6), 0.6);
  float punto = step(0.94, h21(floor(vP * 26.0))) * 0.5;
  float linea = max(max(anillo * 0.5, radio * 0.7), punto);
  vec3 c = mix(uLavado, uAnillo, linea);
  gl_FragColor = vec4(c, (uLavadoA + 0.5 * linea) * (1.0 - smoothstep(uR * 0.7, uR, r)));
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
  const uVena = { uVal: { value: valTex }, uMinR: { value: 0.01 }, uHay: { value: 0 }, uLuz, uPapel, uModo, uPr, ...tintas };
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
  escena.add(puntas);

  // ── el suelo: aguada translúcida sobre lo que queda debajo (se dibuja al final), fundida en el borde
  const uSuelo = { uNs: { value: 8 }, uA0: { value: 0 }, uR: { value: R_TIERRA }, uAnillo: { value: col(T.anillo) },
    uLavado: { value: col(T.lavado) }, uLavadoA: { value: T.lavadoA } };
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
  controles.autoRotate = true;
  controles.autoRotateSpeed = 0.3;
  controles.rotateSpeed = 0.6;
  let pausaGiro;
  controles.addEventListener('start', () => { controles.autoRotate = false; clearTimeout(pausaGiro); });
  controles.addEventListener('end', () => { pausaGiro = setTimeout(() => { controles.autoRotate = true; }, 9000); });

  // ───────── estado del dibujo ─────────
  let V = [];            // venas: {id, lado, idx, pts, nrm, bin, len, punta: Vector3, pool0, pool, nVis}
  let nV = 0, iT = 0;    // número de venas e índice del tronco (abajo iT, arriba iT + 1)
  let datos = null;      // {a0, nA, nTot, val, est, una, refFija, refAnual}
  let tAnio = 0, modoEscala = 'fija';
  let tronco = null;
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
      const rho = (v.k % 2 ? 5.3 : 4.1) + 0.9 * h1, del = 1.8 + 2.3 * h2;
      const q = [new THREE.Vector3(0, Y_CORAZON, 0), P(1.0, Y_CORAZON - 0.3, 0), P(0.4 * rho, -0.45 * del - 0.35, w(1)),
        P(0.72 * rho, -0.8 * del, w(2)), P(rho, -del, w(3))];
      return q.reverse();
    }
    const y0 = 0.7 + 1.9 * azar(v.id, 13), rho = (v.k % 2 ? 6.0 : 4.6) + 1.0 * h1, H = 2.0 + 2.3 * h2;
    return [new THREE.Vector3(0, y0, 0), P(0.75, y0 + 0.4, 0), P(0.42 * rho, y0 + 0.55 * H, w(1)),
      P(0.76 * rho, y0 + 0.9 * H, w(2)), P(rho, y0 + H - 0.35, w(3))];
  }

  function muestrear(ctrl, recta = false) {
    const curva = recta ? new THREE.LineCurve3(ctrl[0], ctrl[ctrl.length - 1]) : new THREE.CatmullRomCurve3(ctrl, false, 'centripetal');
    const pts = curva.getSpacedPoints(S);
    const fr = curva.computeFrenetFrames(S, false);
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
    const { venas, sectores, a0, nA, val, est, una } = cfg;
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
      v.punta = new THREE.Vector3().fromArray(v.pts, (v.lado === 'raiz' ? 0 : S) * 3);
      return v;
    });
    tronco = { id: '__tronco', lado: 'tronco', idx: iT, ...muestrear([new THREE.Vector3(0, Y_CORAZON, 0), new THREE.Vector3(0, Y_COPA, 0)], true) };
    const totR = new Float64Array(nA), totM = new Float64Array(nA);
    for (let y = 0; y < nA; y++) for (let i = 0; i < nV; i++) (V[i].lado === 'raiz' ? totR : totM)[y] += val[y * venas.length + i];
    let ref = 0;
    const refA = new Float64Array(nA);
    for (let y = 0; y < nA; y++) { refA[y] = Math.max(totR[y], totM[y]) || 1; ref = Math.max(ref, refA[y]); }
    datos = { a0, nA, nTot: venas.length, val, est, una, refFija: ref || 1, refAnual: refA };
    const maxCuota = new Float64Array(nV);
    for (let y = 0; y < nA; y++) for (let i = 0; i < nV; i++) maxCuota[i] = Math.max(maxCuota[i], val[y * venas.length + i] / refA[y]);
    construirGeometria();
    construirGotas(maxCuota);
    fijarTiempo(tAnio, true);
  }

  function construirGeometria() {
    const todas = [...V, tronco];
    const nVert = todas.length * (S + 1) * (RAD + 1);
    const P = new Float32Array(nVert * 3), D = new Float32Array(nVert * 3), I = new Float32Array(nVert), U = new Float32Array(nVert),
      M = new Float32Array(nVert), A = new Float32Array(nVert), L = new Float32Array(nVert);
    const idx = new Uint32Array(todas.length * S * RAD * 6);
    let o = 0, q = 0;
    for (const v of todas) {
      const base = o;
      for (let s = 0; s <= S; s++) {
        const px = v.pts[s * 3], py = v.pts[s * 3 + 1], pz = v.pts[s * 3 + 2];
        const lado = v.lado === 'raiz' ? 0 : v.lado === 'rama' ? 1 : THREE.MathUtils.smoothstep(py, -0.1, 1.6);
        const mix = v.lado === 'tronco' ? THREE.MathUtils.smoothstep(py, -0.3, 0.45) : 0;
        for (let j = 0; j <= RAD; j++) {
          const a = (j / RAD) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
          P[o * 3] = px; P[o * 3 + 1] = py; P[o * 3 + 2] = pz;
          D[o * 3] = v.nrm[s * 3] * ca + v.bin[s * 3] * sa;
          D[o * 3 + 1] = v.nrm[s * 3 + 1] * ca + v.bin[s * 3 + 1] * sa;
          D[o * 3 + 2] = v.nrm[s * 3 + 2] * ca + v.bin[s * 3 + 2] * sa;
          I[o] = v.idx; U[o] = (s / S) * v.len; M[o] = mix; A[o] = j / RAD; L[o] = lado;
          o++;
        }
      }
      for (let s = 0; s < S; s++) for (let j = 0; j < RAD; j++) {
        const a = base + s * (RAD + 1) + j, b = a + RAD + 1;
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
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    venasMesh.geometry.dispose();
    venasMesh.geometry = g;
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
        radP[q] = 0.55 + 0.55 * azar(v.id + k, 32);    // sobre la pared de la vena (las de detrás las tapa la propia vena)
        c.copy(v.lado === 'rama' ? cGM : cGR);
        colP[q * 3] = c.r; colP[q * 3 + 1] = c.g; colP[q * 3 + 2] = c.b;
        tamP[q] = (v.lado === 'rama' ? 0.045 : 0.055) * (0.75 + 0.5 * azar(v.id + k, 34));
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
      if (V[i].lado === 'raiz') tr += x; else tm += x;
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
        alfa[q] = Math.min(1, u * 10, (1 - u) * 10) * 0.9 * apagada;
        if (v === tronco) {
          const m = THREE.MathUtils.smoothstep(cy, -0.1, 1.6);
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
    pendiente = ev;
  });
  renderer.domElement.addEventListener('pointerleave', () => { pendiente = null; ponerHover(-1); alPasar && alPasar(null); });
  renderer.domElement.addEventListener('pointerdown', (ev) => { abajo = [ev.clientX, ev.clientY]; arrastre = false; });
  renderer.domElement.addEventListener('pointerup', (ev) => {
    const fue = arrastre; abajo = null; arrastre = false;
    if (fue || !alPulsar) return;
    const i = recoger(ev.clientX, ev.clientY);
    if (i >= 0) alPulsar(info(i));
  });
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
  let desplaza = { x: 0, y: 0 };
  function encuadre() {
    const W = ancho(), H = alto();
    camara.aspect = W / H;
    // en pantallas bajas, un poco más lejos para que la copa no toque el marco
    const dist = (W / H >= 1.15 ? 30 : Math.min(54, 30 * Math.pow(1.15 / (W / H), 0.6))) * (W > 760 && H < 860 ? 1.07 : 1);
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
  camara.position.set(30 * Math.sin(0.85), 0.5 + 30 * 0.17, 30 * Math.cos(0.85));

  // ───────── bucle ─────────
  let alCuadro = null, activo = true;
  const t0 = performance.now();
  const derecha = new THREE.Vector3(), arriba = new THREE.Vector3(), atras = new THREE.Vector3();
  function bucle(ahora) {
    if (!activo) return;
    const tiempo = (ahora - t0) / 1000;
    controles.update();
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

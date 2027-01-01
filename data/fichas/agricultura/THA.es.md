# Tailandia (THA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,0 % de las toneladas es observado, el 0,1 % convertido y el 43,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: arroz (90,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 16,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 2. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 47,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1949-1960 | cultivos | 130 | entra; además candidata en 35 casillas donde gana otra o que alimentan una madre |
| Mitchell IHS (xls edition) | 1906-1960 | cultivos | 83 | entra; además candidata en 119 casillas donde gana otra o que alimentan una madre |
| IIA | 1939-1944 | cultivos | 38 | entra; además candidata en 6 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre |
| ICAC World Cotton Statistics | 1924-1948 | cultivos | 4 | entra; además candidata en 34 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook · Siam | 1946-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 39 casillas (gana otra fuente o alimenta una madre) |
| IIA · Siam | 1922-1938 | cultivos | 0 | no gana en ninguna casilla: candidata en 98 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook | 1945-1959 | ganado | 58 | entra |
| IIA | 1913-1944 | ganado | 71 | entra |
| Mitchell IHS (xls edition) | 1913-1959 | ganado | 40 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 221 | entra |
| IIA | 1909-1938 | comercio | 104 | entra |
| Mitchell IHS (xls edition) | 1857-1959 | comercio | 64 | entra |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1948-1949 | usos del suelo | 2 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 618 filas en 411 casillas; ganan 271 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 130 casillas, 1949-1960.
  - Gana Mitchell IHS (xls edition): 83 casillas, 1906-1960.
  - Gana IIA: 38 casillas, 1939-1944.
  - Gana USDA Statistics Cotton: 16 casillas, 1945-1960.
  - Gana ICAC World Cotton Statistics: 4 casillas, 1925-1938.
- Casillas de producción con más de una fuente (1850-1960): 201 de 411. Conflictos de más del 10 % con la ganadora: 18 casillas.
  - mandioca 1959: gana FAO Production Yearbook (597.000 t); Mitchell IHS (xls edition) da 1.083.000 t.
  - mandioca 1957: gana FAO Production Yearbook (277.000 t); Mitchell IHS (xls edition) da 418.000 t.
  - caucho natural 1941: gana IIA (13.230 t); Mitchell IHS (xls edition) da 62.000 t.
- Casillas marcadas para revisar en la página: 17.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 300 | 43,0 | O (300) | arroz 1956: 8.297.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 39 | 0,1 | P_FIBRA (39) | algodón bruto 1960: 44.927 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 26 | 1,3 | I_LIN (18), P_PROXY (6) | caña de azúcar 1958: 4.147.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 715 | 11,7 | P_BC_TREND (322), P_BC_POP (241) | arroz 1905: 2.614.000 t; anclas: después 1906 (Mitchell IHS (C2 BI72)) |
| T5 | a más de 10 años, indicador probado | 483 | 17,4 | P_BC_TREND (169), I_FORMA (98) | arroz 1895: 2.317.710 t; anclas: después 1906 (Mitchell IHS (C2 BI72)) |
| T6 | sin ancla o solo la población | 6.360 | 26,5 | P_BC_POP (5.609), P_NV (409) | caña de azúcar 1935: 1.123.437 t; anclas: después 1946 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 18,7 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 78,7 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 51,3 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 47,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 51,7 % |
| 1900-09 | 23,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 36,9 % |
| 1910-19 | 57,2 % (0,0 %) | 9,5 % | 0,0 % (0,0 %) | 52,4 % |
| 1920-29 | 61,0 % (0,0 %) | 16,2 % | 0,0 % (0,0 %) | 50,0 % |
| 1930-39 | 55,9 % (0,0 %) | 17,8 % | 0,0 % (0,0 %) | 57,2 % |
| 1940-49 | 58,0 % (0,2 %) | 15,1 % | 0,0 % (20,0 %) | 29,9 % |
| 1950-59 | 67,5 % (0,2 %) | 53,1 % | 0,0 % (0,0 %) | 47,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 376,2 | 69,4 % | 0,0 % | P_BC_POP |
| caña de azúcar | 99,1 | 24,4 % | 0,0 % | P_BC_POP |
| coco con cáscara | 50,6 | 0,0 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 24,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 18,5 | 7,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 43,8 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

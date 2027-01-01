# Eritrea (ERI) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 7,8 % de las toneladas es observado, el 0,1 % convertido y el 81,9 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mijo (5,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 17,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 13,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1946-1957 | cultivos | 141 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre |
| IIA | 1922-1945 | cultivos | 140 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1938-1957 | ganado | 84 | entra |
| IIA | 1913-1939 | ganado | 88 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1913-1917 | comercio | 12 | entra |
| FAO Trade Yearbook | 1946-1957 | comercio | 38 | entra |
| IIA | 1909-1935 | comercio | 151 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Madre «Ethiopia (former, incl. Eritrea)»: cifra impresa de producción en 81 años (1909-1992) y 51 productos; sucesores: ETH; ERI.
- Reparto de una madre impresa (T2): 53 casillas, 0,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: maíz 1954, 20.599 t (I_LIN), reparto de Ethiopia (former, incl. Eritrea) 1954: 150.000 t.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 299 filas en 299 casillas; ganan 281 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 141 casillas, 1946-1957.
  - Gana IIA: 140 casillas, 1922-1945.
- Casillas de producción con más de una fuente (1850-1960): 0 de 299. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 36.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 238 | 7,2 | O (238) | sorgo 1953: 129.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 18 | 0,1 | P_FIBRA (18) | algodón bruto 1957: 6.006 t |
| T2 | reparto de un país impreso de su época | 53 | 0,6 | P_ID (22), P_BC_ENTITY (17) | maíz 1954: 20.599 t; anclas: antes 1953 (FAO Production Yearbook (fao_1955)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T3 | entre dos anclas | 102 | 3,0 | I_GAP_LIN (29), I_WAR (25) | sorgo 1954: 74.250 t; anclas: antes 1953 (FAO Production Yearbook (fao_1955)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 240 | 7,2 | P_BC_ENTITY (147), P_ID (82) | mijo 1945: 78.818 t; anclas: madre impresa a 8 años, después 1946 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 2.434 | 81,7 | P_BC_ENTITY (2.086), P_ID (343) | mijo 1852: 72.037 t; anclas: madre impresa a 101 años, después 1946 (FAO Production Yearbook (fao_1949)) |
| T6 | sin ancla o solo la población | 131 | 0,2 | P_ID (105), I_GAP_LIN (10) | algodón bruto 1960: 6.357 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 4,1 % |
| 1910-19 | 0,0 % (0,0 %) | 6,8 % | 0,0 % (0,0 %) | 31,7 % |
| 1920-29 | 6,2 % (0,4 %) | 27,5 % | 0,0 % (0,0 %) | 41,4 % |
| 1930-39 | 8,9 % (0,2 %) | 51,5 % | 0,0 % (0,0 %) | 23,2 % |
| 1940-49 | 19,0 % (0,0 %) | 34,2 % | 0,0 % (0,0 %) | 16,1 % |
| 1950-59 | 43,9 % (0,5 %) | 43,0 % | 0,0 % (0,0 %) | 19,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mijo | 6,8 | 6,1 % | 0,0 % | P_BC_ENTITY |
| sorgo | 4,4 | 9,3 % | 0,0 % | P_BC_ENTITY |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 3,3 | 0,0 % | 0,0 % | P_BC_ENTITY |
| cebada | 1,7 | 22,8 % | 0,0 % | P_BC_ENTITY |
| otras legumbres n.c.o.p. | 1,7 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 81,9 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

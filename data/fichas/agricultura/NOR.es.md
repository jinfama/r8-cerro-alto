# Noruega (NOR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 59,5 % de las toneladas es observado, el 0,0 % convertido y el 9,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: repollo (3,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 52,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 60,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| IIA | 1909-1945 | cultivos | 182 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1960 | cultivos | 147 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre |
| Europe Historical | 1835-1960 | cultivos | 143 | entra; además candidata en 415 casillas donde gana otra o que alimentan una madre |
| Mitchell IHS (xls edition) | 1835-1960 | cultivos | 82 | entra; además candidata en 280 casillas donde gana otra o que alimentan una madre |
| UK Statistical Abstract Foreign Countries | 1855-1875 | cultivos | 6 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1939-1959 | ganado | 82 | entra |
| IIA | 1910-1945 | ganado | 180 | entra |
| Mitchell IHS (xls edition) | 1855-1955 | ganado | 45 | entra |
| Europe Historical Trade | 1900-1959 | comercio | 673 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 156 | entra |
| IIA | 1909-1938 | comercio | 270 | entra |
| SSB Statbank (Norway) | 1886-1959 | comercio | 37 | entra |
| UK StatAb Foreign | 1860-1896 | comercio | 136 | entra |
| UK StatAb Foreign v2 | 1860-1896 | comercio | 109 | entra |
| Statistics Norway (SSB) — comercio exterior historico por grupo de mer | — | sin módulo | 0 | no entra: Es la descarga original; la base lee su tabla extraída, que se cuenta aparte. |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.266 filas en 572 casillas; ganan 560 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 182 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 147 casillas, 1946-1960.
  - Gana Europe Historical: 143 casillas, 1855-1960.
  - Gana Mitchell IHS (xls edition): 82 casillas, 1855-1960.
  - Gana UK Statistical Abstract Foreign Countries: 6 casillas, 1855-1875.
- Casillas de producción con más de una fuente (1850-1960): 413 de 572. Conflictos de más del 10 % con la ganadora: 74 casillas.
  - patata 1917: gana IIA (1.080.470 t); Mitchell IHS (xls edition) da 846.000 t.
  - patata 1944: gana IIA (787.000 t); Mitchell IHS (xls edition) da 938.000 t.
  - patata 1942: gana IIA (1.038.300 t); Mitchell IHS (xls edition) da 1.182.000 t.
- Casillas marcadas para revisar en la página: 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 560 | 59,5 | O (560) | patata 1948: 1.454.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 274 | 24,1 | P_PROXY (168), I_BRIDGE (36) | patata 1895: 782.153 t; anclas: antes 1889 (Mitchell IHS (C2 G2069)), después 1900 (Mitchell IHS (C2 G2070)) |
| T4 | un ancla a 10 años o menos | 276 | 7,3 | P_ID (145), P_BC_POP (82) | patata 1861: 527.748 t; anclas: antes 1855 (Mitchell IHS (C2 G2066)), después 1865 (Mitchell IHS (C2 G2067)) |
| T5 | a más de 10 años, indicador probado | 200 | 1,6 | P_ID (89), P_BC_POP (73) | manzana 1937: 31.935 t; anclas: después 1948 (FAO Production Yearbook (fao_1955)) |
| T6 | sin ancla o solo la población | 2.020 | 7,4 | P_BC_POP (1.019), P_ID (1.001) | repollo 1950: 48.633 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 9,1 % (0,0 %) | 7,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 9,0 % (0,0 %) | 7,7 % | 0,0 % (0,0 %) | 98,1 % |
| 1870-79 | 9,8 % (0,0 %) | 7,6 % | 0,0 % (0,0 %) | 62,3 % |
| 1880-89 | 8,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 83,1 % |
| 1890-99 | 0,0 % (0,0 %) | 9,0 % | 0,0 % (0,0 %) | 73,1 % |
| 1900-09 | 85,6 % (0,0 %) | 18,6 % | 0,0 % (0,0 %) | 3,5 % |
| 1910-19 | 87,3 % (0,0 %) | 52,7 % | 0,0 % (0,0 %) | 34,9 % |
| 1920-29 | 86,1 % (0,0 %) | 73,9 % | 0,0 % (0,0 %) | 58,5 % |
| 1930-39 | 87,2 % (0,0 %) | 89,5 % | 0,0 % (0,0 %) | 62,0 % |
| 1940-49 | 86,3 % (0,0 %) | 82,1 % | 0,0 % (0,0 %) | 27,2 % |
| 1950-59 | 93,6 % (0,0 %) | 99,5 % | 0,0 % (0,0 %) | 28,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 82,0 | 68,4 % | 0,0 % | P_PROXY |
| avena | 17,6 | 61,2 % | 0,0 % | P_PROXY |
| cebada | 11,1 | 66,0 % | 0,0 % | P_PROXY |
| repollo | 3,6 | 0,0 % | 0,0 % | P_ID |
| manzana | 2,9 | 23,7 % | 0,0 % | P_ID |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 9,0 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

# El Salvador (SLV) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 28,9 % de las toneladas es observado, el 1,5 % convertido y el 50,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (9,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 30,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 74,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| Mitchell IHS (xls edition) | 1914-1960 | cultivos | 94 | entra; además candidata en 49 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1960 | cultivos | 81 | entra; además candidata en 65 casillas donde gana otra o que alimentan una madre |
| IIA | 1922-1945 | cultivos | 68 | entra; además candidata en 53 casillas donde gana otra o que alimentan una madre |
| LatAm Historical | 1899-1960 | cultivos | 46 | entra; además candidata en 248 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1945-1960 | cultivos | 15 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre |
| ICAC World Cotton Statistics | 1937-1938 | cultivos | 2 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1945-1959 | ganado | 75 | entra |
| IIA | 1913-1944 | ganado | 82 | entra |
| Mitchell IHS (xls edition) | 1905-1959 | ganado | 8 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 143 | entra |
| IIA | 1922-1938 | comercio | 61 | entra |
| LatAm Historical Trade | 1932-1959 | comercio | 135 | entra |
| Mitchell IHS (xls edition) | 1926-1941 | comercio | 2 | entra |
| Samper & Fernando (2003) | 1870-1945 | comercio | 68 | entra |
| Anuario FAO 1961 | 1950-1950 | usos del suelo | 1 | entra |
| Anuario Estadístico de la República de El Salvador | 1912-1932 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 740 filas en 348 casillas; ganan 306 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 94 casillas, 1914-1960.
  - Gana FAO Production Yearbook: 81 casillas, 1946-1960.
  - Gana IIA: 68 casillas, 1922-1944.
  - Gana LatAm Historical: 46 casillas, 1899-1959.
  - Gana USDA Statistics Cotton: 15 casillas, 1945-1959.
- Casillas de producción con más de una fuente (1850-1960): 240 de 348. Conflictos de más del 10 % con la ganadora: 26 casillas.
  - caña de azúcar 1954: gana FAO Production Yearbook (1.435.000 t); LatAm Historical da 435.000 t.
  - caña de azúcar 1959: gana FAO Production Yearbook (829.000 t); LatAm Historical da 415.000 t.
  - maíz 1932: gana IIA (271.220 t); Mitchell IHS (xls edition) da 107.000 t.
- Casillas marcadas para revisar en la página: 16.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 241 | 28,9 | O (241) | caña de azúcar 1954: 1.435.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 37 | 1,5 | P_FIBRA (37) | algodón bruto 1960: 110.574 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 49 | 5,5 | I_LIN (23), P_PROXY (20) | caña de azúcar 1953: 1.049.500 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1954 (FAO Production Yearbook (fao_1955)) |
| T4 | un ancla a 10 años o menos | 424 | 13,7 | P_BC_POP (180), P_BC_TREND (139) | caña de azúcar 1958: 415.558 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1959 (FAO Production Yearbook (fao_1961)) |
| T5 | a más de 10 años, indicador probado | 279 | 9,2 | P_ID (160), P_BC_TREND (70) | sorgo 1936: 104.441 t; anclas: después 1947 (FAO Production Yearbook ()) |
| T6 | sin ancla o solo la población | 4.167 | 41,3 | P_BC_POP (3.457), P_ID (593) | caña de azúcar 1927: 320.998 t; anclas: después 1948 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 15,3 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 62,0 % |
| 1890-99 | 0,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 58,3 % |
| 1900-09 | 6,8 % (0,0 %) | 5,6 % | 0,0 % (0,0 %) | 76,9 % |
| 1910-19 | 9,3 % (0,0 %) | 5,1 % | 0,0 % (0,0 %) | 69,6 % |
| 1920-29 | 22,1 % (0,1 %) | 4,4 % | 0,0 % (0,0 %) | 75,4 % |
| 1930-39 | 36,7 % (0,2 %) | 41,4 % | 0,0 % (0,0 %) | 79,7 % |
| 1940-49 | 40,5 % (1,1 %) | 55,7 % | 0,0 % (0,0 %) | 74,0 % |
| 1950-59 | 55,8 % (4,8 %) | 73,6 % | 10,0 % (0,0 %) | 80,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 18,4 | 23,2 % | 0,0 % | P_ID |
| maíz | 13,0 | 53,7 % | 0,0 % | P_BC_POP |
| sorgo | 7,1 | 21,4 % | 0,0 % | P_ID |
| café verde | 3,5 | 88,8 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 1,6 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 50,5 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

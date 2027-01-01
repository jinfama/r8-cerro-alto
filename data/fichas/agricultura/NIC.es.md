# Nicaragua (NIC) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 28,5 % de las toneladas es observado, el 2,9 % convertido y el 39,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1960. Lo más débil: caña de azúcar (4,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 12,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 58,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 150 | entra; además candidata en 23 casillas donde gana otra o que alimentan una madre |
| IIA | 1909-1945 | cultivos | 81 | entra; además candidata en 35 casillas donde gana otra o que alimentan una madre |
| Mitchell IHS (xls edition) | 1919-1960 | cultivos | 36 | entra; además candidata en 84 casillas donde gana otra o que alimentan una madre |
| LatAm Historical | 1899-1960 | cultivos | 34 | entra; además candidata en 275 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1945-1960 | cultivos | 13 | entra; además candidata en 19 casillas donde gana otra o que alimentan una madre |
| ICAC World Cotton Statistics | 1937-1946 | cultivos | 2 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1929-1957 | ganado | 18 | entra |
| IIA | 1913-1939 | ganado | 37 | entra |
| Mitchell IHS (xls edition) | 1930-1959 | ganado | 4 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 172 | entra |
| IIA | 1911-1937 | comercio | 96 | entra |
| LatAm Historical Trade | 1900-1959 | comercio | 139 | entra |
| Mitchell IHS (xls edition) | 1895-1959 | comercio | 10 | entra |
| Samper & Fernando (2003) | 1864-1945 | comercio | 64 | entra |
| Anuario Estadístico de la República de Nicaragua, año 1947 | 1947 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 756 filas en 359 casillas; ganan 316 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 150 casillas, 1946-1960.
  - Gana IIA: 81 casillas, 1912-1945.
  - Gana Mitchell IHS (xls edition): 36 casillas, 1919-1954.
  - Gana LatAm Historical: 34 casillas, 1899-1948.
  - Gana USDA Statistics Cotton: 13 casillas, 1945-1960.
- Casillas de producción con más de una fuente (1850-1960): 285 de 359. Conflictos de más del 10 % con la ganadora: 25 casillas.
  - caña de azúcar 1934: gana IIA (300.000 t); LatAm Historical da 30.000 t.
  - maíz 1952: gana FAO Production Yearbook (96.000 t); Mitchell IHS (xls edition) da 123.000 t.
  - sorgo 1957: gana FAO Production Yearbook (20.000 t); LatAm Historical da 43.000 t.
- Casillas marcadas para revisar en la página: 27.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 263 | 28,5 | O (263) | caña de azúcar 1960: 1.038.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 38 | 2,9 | P_FIBRA (32), P_EXPMIN (6) | algodón bruto 1957: 143.045 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 87 | 21,1 | I_LIN (38), I_GAP_LIN (18) | caña de azúcar 1959: 883.500 t; anclas: antes 1958 (FAO Production Yearbook (fao_1958)), después 1960 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 327 | 7,7 | P_BC_POP (112), P_BC_TREND (100) | caña de azúcar 1947: 303.000 t; anclas: antes 1934 (IIA (iia_1938)), después 1948 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 283 | 9,9 | P_BC_POP (126), P_BC_ANALOG (77) | caña de azúcar 1910: 108.988 t; anclas: después 1931 (IIA (iia_1933)) |
| T6 | sin ancla o solo la población | 2.968 | 29,9 | P_BC_POP (2.497), P_ID (267) | caña de azúcar 1901: 74.326 t; anclas: después 1931 (IIA (iia_1933)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,6 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,1 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 17,8 % |
| 1890-99 | 0,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 11,1 % |
| 1900-09 | 3,4 % (1,0 %) | 0,0 % | 0,0 % (0,0 %) | 28,2 % |
| 1910-19 | 2,3 % (1,6 %) | 1,8 % | 0,0 % (0,0 %) | 26,6 % |
| 1920-29 | 27,5 % (0,0 %) | 9,8 % | 0,0 % (0,0 %) | 45,6 % |
| 1930-39 | 30,1 % (0,4 %) | 30,0 % | 0,0 % (0,0 %) | 83,8 % |
| 1940-49 | 29,7 % (0,6 %) | 21,6 % | 0,0 % (0,0 %) | 61,8 % |
| 1950-59 | 45,4 % (7,3 %) | 21,1 % | 0,0 % (0,0 %) | 83,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 17,9 | 31,5 % | 0,0 % | P_BC_POP |
| maíz | 3,1 | 53,7 % | 0,0 % | P_BC_ANALOG |
| plátano macho | 2,7 | 0,0 % | 0,0 % | P_BC_POP |
| banana | 2,0 | 65,3 % | 0,0 % | P_BC_POP |
| taro | 1,7 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 39,8 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

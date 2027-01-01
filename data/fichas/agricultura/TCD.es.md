# Chad (TCD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 7,4 % de las toneladas es observado, el 0,5 % convertido y el 69,3 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: sorgo (5,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 4,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 8,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| Mitchell IHS (xls edition) | 1930-1960 | cultivos | 12 | entra; además candidata en 31 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1960 | cultivos | 5 | entra; además candidata en 63 casillas donde gana otra o que alimentan una madre |
| IIA | 1916-1945 | cultivos | 3 | entra; además candidata en 87 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1960-1960 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook · French Equatorial Africa | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 101 casillas (gana otra fuente o alimenta una madre) |
| IIA · French Equatorial Africa | 1916-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 120 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook | 1956-1956 | ganado | 2 | entra |
| IIA | 1921-1931 | ganado | 29 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1932-1932 | comercio | 1 | entra |
| FAO Trade Yearbook | 1957-1959 | comercio | 10 | entra |
| IIA | 1933-1938 | comercio | 22 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Madre «French Equatorial Africa»: cifra impresa de producción en 41 años (1916-1960) y 33 productos; sucesores: TCD; CAF; COG; GAB.
- Reparto de una madre impresa (T2): 92 casillas, 4,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1950, 334.286 t (P_AGREGADO), reparto de French Equatorial Africa 1950: 390.000 t. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 424 filas en 226 casillas; ganan 21 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 12 casillas, 1946-1960.
  - Gana FAO Production Yearbook: 5 casillas, 1958-1960.
  - Gana IIA: 3 casillas, 1922-1924.
  - Gana USDA Statistics Cotton: 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 166 de 226. Conflictos de más del 10 % con la ganadora: 10 casillas.
  - cacahuete con cáscara 1949: gana Mitchell IHS (xls edition) (15.000 t); FAO Production Yearbook · French Equatorial Africa da 1.115.000 t.
  - cacahuete con cáscara 1958: gana Mitchell IHS (xls edition) (110.000 t); FAO Production Yearbook · French Equatorial Africa da 190.000 t.
  - cacahuete con cáscara 1959: gana Mitchell IHS (xls edition) (100.000 t); FAO Production Yearbook · French Equatorial Africa da 180.000 t.
- Casillas marcadas para revisar en la página: 5.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 15 | 2,9 | O (15) | cacahuete con cáscara 1956: 180.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 3 | 0,5 | P_FIBRA (3) | algodón bruto 1960: 94.732 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 92 | 4,6 | P_AGREGADO (92) | boniato 1950: 334.286 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 13 | 1,2 | I_GAP_LIN (7), I_LIN (4) | cacahuete con cáscara 1955: 143.000 t; anclas: antes 1954 (Mitchell IHS (C4 G86)), después 1956 (Mitchell IHS (C4 G88)) |
| T4 | un ancla a 10 años o menos | 219 | 21,6 | P_ID (80), P_BC_TREND (70) | sorgo 1960: 357.716 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 151 | 3,3 | I_FORMA (52), P_BC_TREND (35) | sorgo 1950: 296.899 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.171 | 66,1 | P_BC_POP (1.142), P_ID (628) | sorgo 1949: 209.398 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 12,1 % (0,0 %) | 29,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 5,4 % (0,0 %) | 11,8 % | 0,0 % (0,0 %) | 4,5 % |
| 1940-49 | 12,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 15,9 % |
| 1950-59 | 18,3 % (0,9 %) | 4,4 % | 0,0 % (0,0 %) | 32,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| sorgo | 8,1 | 0,0 % | 0,0 % | P_NV |
| mijo | 6,5 | 0,0 % | 0,0 % | P_NV |
| cacahuete con cáscara | 6,3 | 23,5 % | 0,0 % | P_ID |
| boniato | 4,2 | 14,5 % | 0,0 % | P_BC_POP |
| ñame | 3,3 | 0,0 % | 0,0 % | P_NV |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 69,3 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

# Tanzania (TZA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 8,2 % de las toneladas es observado, el 0,3 % convertido y el 75,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1960. Lo más débil: banana (93,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 26,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| Mitchell IHS (xls edition) | 1904-1960 | cultivos | 50 | entra; además candidata en 80 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1946-1960 | cultivos | 14 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre |
| ICAC World Cotton Statistics | 1925-1960 | cultivos | 1 | entra; además candidata en 71 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1955 | cultivos | 0 | no gana en ninguna casilla: candidata en 18 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook · Tanganyika | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 256 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook · Zanzibar | 1947-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 67 casillas (gana otra fuente o alimenta una madre) |
| IIA | 1919-1919 | cultivos | 0 | no gana en ninguna casilla: candidata en 4 casillas (gana otra fuente o alimenta una madre) |
| IIA · Tanganyika | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 166 casillas (gana otra fuente o alimenta una madre) |
| Mitchell IHS (xls edition) · Tanganyika | 1897-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 55 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook | 1946-1959 | ganado | 52 | entra |
| IIA | 1913-1945 | ganado | 120 | entra |
| Mitchell IHS (xls edition) | 1921-1947 | ganado | 12 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1918-1949 | comercio | 47 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 318 | entra |
| IIA | 1909-1938 | comercio | 302 | entra |
| Samper & Fernando (2003) | 1904-1945 | comercio | 27 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 22 casillas, 0,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1952, 506.215 t (P_AGREGADO), reparto de un agregado impreso. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 798 filas en 518 casillas; ganan 65 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 50 casillas, 1930-1960.
  - Gana USDA Statistics Cotton: 14 casillas, 1946-1960.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1947-1947.
- Casillas de producción con más de una fuente (1850-1960): 202 de 518. Conflictos de más del 10 % con la ganadora: 21 casillas.
  - banana 1949: gana Mitchell IHS (xls edition) (1.263.000 t); FAO Production Yearbook · Tanganyika da 15.000 t.
  - mandioca 1960: gana Mitchell IHS (xls edition) (1.061.000 t); FAO Production Yearbook · Zanzibar da 61.000 t.
  - mandioca 1959: gana Mitchell IHS (xls edition) (813.000 t); FAO Production Yearbook · Zanzibar da 91.000 t.
- Casillas marcadas para revisar en la página: 27.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 339 | 7,3 | O (339) | banana 1948: 2.012.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 43 | 0,3 | P_FIBRA (43) | algodón bruto 1960: 109.545 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 22 | 0,9 | P_AGREGADO (22) | sorgo 1952: 506.215 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 77 | 4,2 | P_PROXY (32), I_LIN (18) | mandioca 1954: 1.861.000 t; anclas: antes 1953 ([sin medir]), después 1958 (Mitchell IHS (C2 CO125)) |
| T4 | un ancla a 10 años o menos | 581 | 12,2 | P_BC_TREND (196), P_ID (180) | banana 1941: 1.260.769 t; anclas: después 1946 (Mitchell IHS (C6 K27)) |
| T5 | a más de 10 años, indicador probado | 821 | 14,2 | P_ID (243), P_BC_ANALOG (172) | otras hortalizas frescas n.c.o.p. 1950: 534.376 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.978 | 60,9 | P_BC_POP (4.902), P_ID (1.073) | banana 1935: 1.227.936 t; anclas: después 1946 (Mitchell IHS (C6 K27)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,3 % |
| 1910-19 | 0,1 % (0,1 %) | 2,4 % | 0,0 % (0,0 %) | 6,7 % |
| 1920-29 | 0,6 % (0,2 %) | 55,7 % | 0,0 % (0,0 %) | 73,1 % |
| 1930-39 | 1,3 % (0,5 %) | 66,5 % | 0,0 % (0,0 %) | 80,2 % |
| 1940-49 | 31,2 % (0,5 %) | 68,4 % | 0,0 % (0,0 %) | 63,0 % |
| 1950-59 | 30,8 % (1,0 %) | 68,4 % | 0,0 % (0,0 %) | 79,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| banana | 114,7 | 5,5 % | 0,0 % | P_ID |
| mandioca | 83,4 | 10,8 % | 0,0 % | P_ID |
| boniato | 48,5 | 6,5 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 37,8 | 0,0 % | 0,0 % | P_ID |
| plátano macho | 22,3 | 0,0 % | 0,0 % | P_BC_CESTA |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 75,1 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

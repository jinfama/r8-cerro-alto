# Nigeria (NGA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,0 % de las toneladas es observado, el 0,1 % convertido y el 71,2 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: fruto de palma (349,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 77,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 130 | entra; además candidata en 30 casillas donde gana otra o que alimentan una madre |
| Mitchell IHS (xls edition) | 1889-1960 | cultivos | 111 | entra; además candidata en 141 casillas donde gana otra o que alimentan una madre |
| IIA | 1909-1945 | cultivos | 97 | entra; además candidata en 63 casillas donde gana otra o que alimentan una madre |
| USDA Statistics Cotton | 1945-1960 | cultivos | 12 | entra; además candidata en 18 casillas donde gana otra o que alimentan una madre |
| ICAC World Cotton Statistics | 1937-1945 | cultivos | 2 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1937-1957 | ganado | 13 | entra |
| IIA | 1921-1939 | ganado | 80 | entra |
| Mitchell IHS (xls edition) | 1920-1957 | ganado | 31 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1906-1947 | comercio | 98 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 219 | entra |
| IIA | 1909-1938 | comercio | 275 | entra |
| Mitchell IHS (xls edition) | 1895-1916 | comercio | 18 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Madre «British Cameroons»: cifra impresa de producción en 27 años (1922-1959) y 4 productos; sucesores: CMR; NGA.
- Reparto de una madre impresa (T2): 4 casillas, 0,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1949, 1.695.175 t (P_AGREGADO), reparto de un agregado impreso. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 608 filas en 418 casillas; ganan 352 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 130 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 111 casillas, 1892-1960.
  - Gana IIA: 97 casillas, 1909-1945.
  - Gana USDA Statistics Cotton: 12 casillas, 1945-1960.
  - Gana ICAC World Cotton Statistics: 2 casillas, 1937-1938.
- Casillas de producción con más de una fuente (1850-1960): 176 de 418. Conflictos de más del 10 % con la ganadora: 41 casillas.
  - cacahuete con cáscara 1948: gana FAO Production Yearbook (560.000 t); Mitchell IHS (xls edition) da 650.000 t.
  - cacahuete con cáscara 1949: gana FAO Production Yearbook (463.000 t); Mitchell IHS (xls edition) da 552.000 t.
  - cacao en grano 1948: gana FAO Production Yearbook (90.700 t); Mitchell IHS (xls edition) da 111.000 t.
- Casillas marcadas para revisar en la página: 26.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 265 | 4,7 | O (265) | mandioca 1950: 10.750.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 48 | 0,1 | P_FIBRA (48) | algodón bruto 1960: 161.736 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 4 | 0,3 | P_AGREGADO (4) | sorgo 1949: 1.695.175 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T3 | entre dos anclas | 40 | 8,1 | P_PROXY (34), I_LIN (5) | mandioca 1952: 11.179.802 t; anclas: antes 1950 (FAO Production Yearbook (fao_1953)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 476 | 15,6 | P_BC_TREND (200), P_BC_POP (153) | fruto de palma 1960: 6.750.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 786 | 13,5 | P_BC_CESTA (293), P_BC_POP (180) | fruto de palma 1950: 6.014.154 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.932 | 57,6 | P_BC_POP (3.155), P_ID (479) | fruto de palma 1945: 5.637.179 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 41,2 % |
| 1910-19 | 0,1 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 83,7 % |
| 1920-29 | 0,9 % (0,1 %) | 29,8 % | 0,0 % (0,0 %) | 82,9 % |
| 1930-39 | 2,4 % (0,1 %) | 21,7 % | 0,0 % (0,0 %) | 80,4 % |
| 1940-49 | 8,7 % (0,1 %) | 7,9 % | 0,0 % (0,0 %) | 60,0 % |
| 1950-59 | 11,4 % (0,3 %) | 5,8 % | 0,0 % (0,0 %) | 91,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| fruto de palma | 413,4 | 0,0 % | 0,0 % | P_BC_POP |
| mandioca | 288,7 | 11,2 % | 0,0 % | P_BC_POP |
| ñame | 123,8 | 0,0 % | 0,0 % | P_NV |
| sorgo | 122,4 | 6,4 % | 0,0 % | P_BC_POP |
| mijo | 68,8 | 7,8 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- Boniato, 1950: la superficie (1.305.000 ha) parece la del ñame, y la producción sale alta por eso.
- Mandioca: pasa de 3,0 a 10,8 millones de toneladas de 1949 a 1950. Puede ser un cambio en lo que cuenta la fuente.
- A más de 10 años de una cifra (T5-T6): 71,2 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

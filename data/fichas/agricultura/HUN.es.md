# Hungría (HUN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 74,9 % de las toneladas es observado, el 3,1 % convertido y el 10,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: otras hortalizas frescas n.c.o.p. (8,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 18,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 42. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 48,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| KSH Hungary agricultural time series | 1921-1960 | cultivos | 561 | entra; además candidata en 249 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/europe/hungary/agriculture/ksh_hungary_agriculture_time_series` |
| FAO Production Yearbook | 1946-1960 | cultivos | 201 | entra; además candidata en 61 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1851-1960 | cultivos | 160 | entra; además candidata en 403 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 94 | entra; además candidata en 316 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical | 1851-1960 | cultivos | 61 | entra; además candidata en 1084 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Anderson-Pinilla | 1860-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 55 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1939-1959 | ganado | 60 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1945 | ganado | 180 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| KSH Hungary agricultural time series | 1851-1959 | ganado | 85 | entra | `02_sources_extracted/europe/hungary/agriculture/ksh_hungary_agriculture_time_series` |
| Mitchell IHS (xls edition) | 1938-1959 | ganado | 18 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1860-1949 | comercio | 67 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1919-1959 | comercio | 699 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 283 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1938 | comercio | 196 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| KSH, Hungría (tabla 3.1) | 1853-1959 | usos del suelo | 42 | entra | `02_sources_extracted/europe/hungary/land_use/ksh_hungary_land_use_1853` |

## 3. Fronteras

- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Reparto de una madre impresa (T2): 421 casillas, 29,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1918, 2.057.340 t (P_BC_ENTITY), reparto de Hungary (Kingdom, pre-Trianon) 1918: 3.122.000 t. Traza: «backcast:P_BC_ENTITY».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 3.245 filas en 1.634 casillas; ganan 1.077 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana KSH Hungary agricultural time series: 561 casillas, 1921-1960.
  - Gana FAO Production Yearbook: 201 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 160 casillas, 1920-1960.
  - Gana IIA: 94 casillas, 1920-1945.
  - Gana Europe Historical: 61 casillas, 1919-1958.
- Casillas de producción con más de una fuente (1850-1960): 937 de 1.634. Conflictos de más del 10 % con la ganadora: 80 casillas.
  - uva 1925: gana KSH Hungary agricultural time series (487.988 t); IIA da 2.127.562 t.
  - uva 1928: gana KSH Hungary agricultural time series (437.178 t); IIA da 2.068.925 t.
  - maíz 1949: gana KSH Hungary agricultural time series (1.668.316 t); Europe Historical da 2.860.000 t.
- Casillas marcadas para revisar en la página (manual_review): 72.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.068 | 45,6 | O (1.068) | maíz 1959: 3.558.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 62 | 3,1 | P_WINE (58), P_FIBRA (4) | uva 1926: 1.785.948 t; anclas: antes 1925 (NATIONAL_OFFICIAL:HUN:KSH), después 1927 (NATIONAL_OFFICIAL:HUN:KSH) |
| T2 | reparto de un país impreso de su época | 421 | 29,3 | P_BC_ENTITY (421) | patata 1918: 2.057.340 t; anclas: madre impresa a 0 años, después 1919 (Mitchell IHS ( )) |
| T3 | entre dos anclas | 60 | 0,0 | I_FORMA (32), I_LIN (14) | manzana 1952: 67.000 t; anclas: antes 1951 (FAO Production Yearbook (fao_1958)), después 1954 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 829 | 11,6 | P_BC_ENTITY (686), P_ID (102) | patata 1868: 1.526.551 t; anclas: madre impresa a 1 años, después 1919 (Mitchell IHS ( )) |
| T5 | a más de 10 años, indicador probado | 6.656 | 10,0 | P_BC_ENTITY (6.400), P_ID (256) | uva 1859: 686.492 t; anclas: madre impresa a 50 años, después 1921 (NATIONAL_OFFICIAL:HUN:KSH) |
| T6 | sin ancla o solo la población | 622 | 0,4 | P_NV (523), P_BC_ENTITY (99) | algodón bruto 1960: 31.545 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 27,0 % (0,0 %) | 6,1 % | 0,0 % (10,0 %) | 0,0 % |
| 1860-69 | 8,1 % (8,0 %) | 0,0 % | 0,0 % (10,0 %) | 32,3 % |
| 1870-79 | 67,8 % (8,9 %) | 3,6 % | 0,0 % (0,0 %) | 26,0 % |
| 1880-89 | 59,1 % (8,2 %) | 3,2 % | 0,0 % (10,0 %) | 24,4 % |
| 1890-99 | 75,2 % (3,4 %) | 2,9 % | 0,0 % (10,0 %) | 8,6 % |
| 1900-09 | 78,5 % (5,0 %) | 0,0 % | 0,0 % (0,0 %) | 47,7 % |
| 1910-19 | 80,8 % (2,7 %) | 2,6 % | 0,0 % (30,0 %) | 51,2 % |
| 1920-29 | 87,6 % (4,2 %) | 34,5 % | 0,0 % (70,0 %) | 70,2 % |
| 1930-39 | 92,4 % (0,0 %) | 51,8 % | 0,0 % (100,0 %) | 82,7 % |
| 1940-49 | 90,6 % (0,6 %) | 33,2 % | 0,0 % (80,0 %) | 37,8 % |
| 1950-59 | 93,7 % (0,0 %) | 65,2 % | 0,0 % (100,0 %) | 52,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 197,6 | 89,0 % | 0,0 % | P_BC_ENTITY |
| maíz | 157,3 | 82,1 % | 0,0 % | P_BC_ENTITY |
| trigo | 138,7 | 90,2 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 91,2 | 90,8 % | 0,0 % | P_BC_ENTITY |
| uva | 55,4 | 33,5 % | 50,5 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `fao1955-girasol-hungria-fila-2010` (OPEN): Anuario FAO de 1955: el girasol de Hungría repite en «cultivo puro» la cifra del «asociado» (56.000 t)
- A más de 10 años de una cifra (T5-T6): 10,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

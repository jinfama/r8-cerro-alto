# Canadá (CAN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 83,8 % de las toneladas es observado, el 0,0 % convertido y el 4,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: tomate (15,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 54,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 89,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 408 | entra; además candidata en 13 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 326 | entra; además candidata en 10 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1827-1960 | cultivos | 200 | entra; además candidata en 467 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1900-1960 | cultivos | 49 | entra; además candidata en 867 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| mulhall_dictionary_statistics_1899 | 1836-1888 | cultivos | 3 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| Anderson-Pinilla | 1861-1925 | cultivos | 0 | no gana en ninguna casilla: candidata en 64 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook · Newfoundland | 1946-1947 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Newfoundland | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 29 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 115 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1941 | ganado | 190 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1851-1954 | ganado | 71 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1929-1945 | comercio | 16 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 454 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Historical Statistics of Canada | 1868-1958 | comercio | 59 | entra | `02_sources_extracted/north_america/canada/general/historical_statistics_canada` |
| IIA | 1909-1938 | comercio | 572 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1900-1959 | comercio | 453 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1870-1945 | comercio | 93 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1867-1869 | comercio | 15 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1872-1907 | comercio | 115 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Anuario FAO 1949 | 1941-1941 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1909-21 | 1911-1911 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.439 filas en 1.084 casillas; ganan 986 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 408 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 326 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 200 casillas, 1850-1960.
  - Gana LatAm Historical: 49 casillas, 1900-1960.
  - Gana mulhall_dictionary_statistics_1899: 3 casillas, 1856-1888.
- Casillas de producción con más de una fuente (1850-1960): 876 de 1.084. Conflictos de más del 10 % con la ganadora: 167 casillas.
  - avena 1942: gana IIA (10.054.400 t); IIA · Newfoundland da 100 t.
  - avena 1944: gana IIA (7.705.500 t); IIA · Newfoundland da 100 t.
  - avena 1943: gana IIA (7.433.700 t); IIA · Newfoundland da 100 t.
- Casillas marcadas para revisar en la página (manual_review): 35.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 986 | 83,8 | O (986) | trigo 1952: 18.722.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 6 | 0,0 | P_WINE (6) | uva 1926: 18.522 t; anclas: después 1927 (IIA (iia_1929)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 291 | 9,6 | P_PROXY (156), I_BRIDGE (112) | avena 1899: 2.336.000 t; anclas: antes 1891 (Mitchell IHS (C2 D19)), después 1900 (Mitchell IHS (C2 D20)) |
| T4 | un ancla a 10 años o menos | 527 | 1,6 | P_BC_TREND (230), P_BC_POP (122) | patata 1880: 1.507.000 t; anclas: antes 1871 (Mitchell IHS (C2 H17)), después 1881 (Mitchell IHS (C2 H18)) |
| T5 | a más de 10 años, indicador probado | 561 | 1,0 | P_BC_POP (234), P_BC_TREND (114) | tomate 1941: 339.814 t; anclas: después 1952 (FAO Production Yearbook ()) |
| T6 | sin ancla o solo la población | 4.588 | 3,9 | P_BC_POP (3.543), P_ID (608) | tomate 1936: 324.440 t; anclas: después 1952 (FAO Production Yearbook ()) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 7,9 % (0,0 %) | 2,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 4,7 % (0,0 %) | 3,2 % | 0,0 % (0,0 %) | 21,8 % |
| 1870-79 | 8,8 % (0,0 %) | 3,3 % | 0,0 % (0,0 %) | 53,2 % |
| 1880-89 | 10,1 % (0,0 %) | 3,2 % | 0,0 % (0,0 %) | 55,5 % |
| 1890-99 | 7,2 % (0,0 %) | 3,2 % | 0,0 % (0,0 %) | 49,3 % |
| 1900-09 | 83,8 % (0,0 %) | 16,6 % | 0,0 % (0,0 %) | 79,1 % |
| 1910-19 | 94,5 % (0,0 %) | 39,9 % | 0,0 % (10,0 %) | 88,9 % |
| 1920-29 | 96,0 % (0,0 %) | 69,1 % | 0,0 % (0,0 %) | 91,4 % |
| 1930-39 | 94,8 % (0,0 %) | 92,2 % | 0,0 % (0,0 %) | 91,8 % |
| 1940-49 | 95,5 % (0,0 %) | 61,7 % | 10,0 % (0,0 %) | 92,3 % |
| 1950-59 | 97,3 % (0,0 %) | 99,4 % | 0,0 % (0,0 %) | 95,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 576,0 | 94,4 % | 0,0 % | P_PROXY |
| avena | 393,3 | 89,0 % | 0,0 % | P_PROXY |
| patata | 176,1 | 70,8 % | 0,0 % | P_PROXY |
| cebada | 161,1 | 92,7 % | 0,0 % | P_PROXY |
| cereales mezclados | 44,6 | 82,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 4,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

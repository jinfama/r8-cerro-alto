# Sudáfrica (ZAF) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 51,1 % de las toneladas es observado, el 7,0 % convertido y el 19,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: maíz (16,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 48,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 49,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1917-1960 | cultivos | 103 | entra; además candidata en 70 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1925-1960 | cultivos | 2 | entra; además candidata en 48 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1947-1947 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Anderson-Pinilla | 1850-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 111 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 30 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Union of South Africa | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 339 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1930-1930 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Union of South Africa | 1910-1946 | cultivos | 0 | no gana en ninguna casilla: candidata en 405 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) · Cape Province | 1849-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 183 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) · Cape of Good Hope | 1865-1904 | cultivos | 0 | no gana en ninguna casilla: candidata en 10 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) · Natal | 1859-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 125 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Statistical Abstract British Commonwealth · Cape of Good Hope | 1854-1898 | cultivos | 0 | no gana en ninguna casilla: candidata en 61 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| FAO Production Yearbook | 1936-1958 | ganado | 70 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1943 | ganado | 144 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1852-1959 | ganado | 58 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1900-1957 | comercio | 96 | entra | `01_sources_digital/actd_african_commodity_trade` |
| Anderson-Pinilla Wine | 1850-1945 | comercio | 96 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 489 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 717 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1862-1899 | comercio | 37 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade v2 | 1910-1917 | comercio | 55 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 32 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: otros cítricos n.c.o.p. 1951, 78.543 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.491 filas en 1.090 casillas; ganan 106 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 103 casillas, 1917-1960.
  - Gana ICAC World Cotton Statistics: 2 casillas, 1939-1950.
  - Gana USDA Statistics Cotton (tabla_v2): 1 casillas, 1947-1947.
- Casillas de producción con más de una fuente (1850-1960): 381 de 1.090. Conflictos de más del 10 % con la ganadora: 31 casillas.
  - cacahuete con cáscara 1953: gana Mitchell IHS (xls edition) (196.000 t); FAO Production Yearbook · Union of South Africa da 135.000 t.
  - cacahuete con cáscara 1958: gana Mitchell IHS (xls edition) (195.000 t); FAO Production Yearbook · Union of South Africa da 138.000 t.
  - cacahuete con cáscara 1947: gana Mitchell IHS (xls edition) (76.000 t); FAO Production Yearbook · Union of South Africa da 28.000 t.
- Casillas marcadas para revisar en la página (manual_review): 144.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 617 | 51,1 | O (617) | caña de azúcar 1957: 7.797.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 178 | 7,0 | P_WINE (88), P_FIBRA (48) | caña de azúcar 1914: 1.457.316 t; anclas: después 1915 ([sin medir]) |
| T2 | reparto de un país impreso de su época | 32 | 0,1 | P_AGREGADO (32) | otros cítricos n.c.o.p. 1951: 78.543 t; anclas: antes 1932 ([sin medir]), después 1980 (FAOSTAT) |
| T3 | entre dos anclas | 185 | 13,0 | I_LIN (68), I_WAR (35) | caña de azúcar 1960: 8.513.000 t; anclas: antes 1957 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 722 | 9,2 | P_BC_POP (265), P_BC_TREND (251) | caña de azúcar 1948: 4.496.978 t; anclas: antes 1947 ([sin medir]), después 1949 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 1.090 | 8,5 | P_BC_POP (369), P_ID (360) | caña de azúcar 1889: 732.385 t; anclas: después 1915 ([sin medir]) |
| T6 | sin ancla o solo la población | 5.149 | 11,2 | P_BC_POP (4.027), P_ID (1.121) | caña de azúcar 1890: 835.698 t; anclas: después 1915 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (2,2 %) | 9,6 % | 0,0 % (0,0 %) | 5,1 % |
| 1860-69 | 0,0 % (14,6 %) | 0,0 % | 0,0 % (0,0 %) | 4,5 % |
| 1870-79 | 0,0 % (17,9 %) | 0,0 % | 0,0 % (0,0 %) | 5,8 % |
| 1880-89 | 0,0 % (21,8 %) | 5,1 % | 0,0 % (0,0 %) | 5,7 % |
| 1890-99 | 0,0 % (23,4 %) | 8,1 % | 0,0 % (0,0 %) | 2,3 % |
| 1900-09 | 0,0 % (32,8 %) | 1,9 % | 0,0 % (0,0 %) | 20,6 % |
| 1910-19 | 46,1 % (18,9 %) | 55,4 % | 0,0 % (0,0 %) | 51,3 % |
| 1920-29 | 56,3 % (2,0 %) | 84,6 % | 0,0 % (0,0 %) | 65,6 % |
| 1930-39 | 62,0 % (2,6 %) | 84,8 % | 0,0 % (0,0 %) | 61,4 % |
| 1940-49 | 54,0 % (3,1 %) | 47,8 % | 0,0 % (0,0 %) | 32,1 % |
| 1950-59 | 78,9 % (1,1 %) | 81,4 % | 0,0 % (0,0 %) | 66,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 205,8 | 58,9 % | 12,0 % | P_BC_POP |
| maíz | 119,1 | 63,6 % | 0,0 % | P_BC_ANALOG |
| trigo | 26,4 | 64,8 % | 0,0 % | P_BC_ANALOG |
| uva | 14,1 | 33,4 % | 62,5 % | I_SRC |
| patata | 12,3 | 64,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 19,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

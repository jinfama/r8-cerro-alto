# Turquía (TUR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,6 % de las toneladas es observado, el 0,8 % convertido y el 45,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: cebada (67,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 39,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 25,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| TUIK Turkey Statistical Indicators | 1925-1960 | cultivos | 434 | entra; además candidata en 390 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/asia/turkey/agriculture/tuik_turkey_statistical_indicators_1923_2011` |
| FAO Production Yearbook | 1946-1960 | cultivos | 419 | entra; además candidata en 133 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1880-1960 | cultivos | 250 | entra; además candidata en 100 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1924-1945 | cultivos | 154 | entra; además candidata en 199 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1928-1929 | cultivos | 2 | entra | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 1 | entra; además candidata en 31 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Anderson-Pinilla | 1860-1932 | cultivos | 0 | no gana en ninguna casilla: candidata en 73 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1945-1959 | ganado | 155 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 180 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1948-1948 | ganado | 1 | entra | `02_sources_extracted/multidomain/mitchell` |
| TUIK Turkey Statistical Indicators | 1929-1944 | ganado | 16 | entra | `02_sources_extracted/asia/turkey/agriculture/tuik_turkey_statistical_indicators_1923_2011` |
| Anderson-Pinilla Wine | 1929-1943 | comercio | 12 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 324 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 391 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1952 | 1949-1949 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.186 filas en 1.366 casillas; ganan 1.260 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana TUIK Turkey Statistical Indicators: 434 casillas, 1925-1960.
  - Gana FAO Production Yearbook: 419 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 250 casillas, 1880-1960.
  - Gana IIA: 154 casillas, 1924-1945.
  - Gana ICAC World Cotton Statistics: 2 casillas, 1928-1929.
- Casillas de producción con más de una fuente (1850-1960): 569 de 1.366. Conflictos de más del 10 % con la ganadora: 73 casillas.
  - uva 1945: gana TUIK Turkey Statistical Indicators (1.461.227 t); IIA da 42.134 t.
  - remolacha azucarera 1933: gana IIA (348.000 t); TUIK Turkey Statistical Indicators da 182.798 t.
  - maíz 1932: gana Mitchell IHS (xls edition) (344.000 t); TUIK Turkey Statistical Indicators da 426.354 t.
- Casillas marcadas para revisar en la página (manual_review): 31.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.189 | 43,6 | O (1.189) | trigo 1958: 8.671.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 49 | 0,8 | P_FIBRA (29), P_WINE (20) | algodón bruto 1959: 526.500 t; anclas: antes 1932 (NATIONAL_OFFICIAL:TUR:TUIK), después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 35 | 0,2 | I_LIN (19), P_PROXY (12) | centeno 1929: 309.581 t; anclas: antes 1927 (IIA (iia_1929)), después 1930 (IIA (iia_1933)) |
| T4 | un ancla a 10 años o menos | 919 | 10,3 | P_BC_TREND (478), P_BC_POP (224) | sandía 1960: 1.700.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 1.574 | 24,8 | P_BC_POP (504), P_BC_ANALOG (285) | melón 1937: 1.630.160 t; anclas: después 1948 (NATIONAL_OFFICIAL:TUR:TUIK) |
| T6 | sin ancla o solo la población | 6.428 | 20,3 | P_BC_POP (5.256), P_ID (1.071) | melón 1910: 598.745 t; anclas: después 1948 (NATIONAL_OFFICIAL:TUR:TUIK) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,2 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,5 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,6 % (0,3 %) | 7,8 % | 0,0 % (0,0 %) | 13,8 % |
| 1910-19 | 0,5 % (0,1 %) | 27,6 % | 0,0 % (0,0 %) | 9,0 % |
| 1920-29 | 28,6 % (0,1 %) | 41,5 % | 0,0 % (0,0 %) | 18,6 % |
| 1930-39 | 61,1 % (0,8 %) | 85,0 % | 0,0 % (0,0 %) | 55,2 % |
| 1940-49 | 66,6 % (1,1 %) | 99,5 % | 10,0 % (0,0 %) | 16,2 % |
| 1950-59 | 80,9 % (1,6 %) | 100,0 % | 30,0 % (0,0 %) | 67,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 215,9 | 70,3 % | 0,0 % | P_BC_ANALOG |
| cebada | 155,3 | 48,1 % | 0,0 % | P_ID |
| melón | 97,6 | 27,6 % | 0,0 % | P_BC_POP |
| sandía | 49,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| uva | 47,9 | 89,4 % | 1,1 % | I_SRC |

## 7. Limitaciones y pendientes

- `IIA-ALTAS-ENTIDAD-SIN-RESOLVER` (OPEN): IIA: 17 filas de alta que ya están en la entrega con entidad sin resolver (Turquía de Europa y de Asia 1910, Libia 1909, Rusia asiática 1909-15)
- `CULTIVOS-ACEITUNA-ES-ACEITE` (OPEN): Cultivos: la aceituna de Túnez 1911-1959 (y algunos años de Argelia, Turquía, Siria e Israel) es la cifra del aceite
- A más de 10 años de una cifra (T5-T6): 45,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

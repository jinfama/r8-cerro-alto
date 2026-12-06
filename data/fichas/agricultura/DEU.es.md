# Alemania (DEU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 90,3 % de las toneladas es observado, el 0,5 % convertido y el 6,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1850. Lo más débil: otras hortalizas frescas n.c.o.p. (90,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 47,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 34 de 110; con cifra convertida: 11. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 52,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1846-1949 | cultivos | 372 | entra; además candidata en 216 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 341 | entra; además candidata en 35 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 180 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1846-1948 | cultivos | 66 | entra; además candidata en 733 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Anderson-Pinilla | 1850-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 79 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical · Germany (East) | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 219 casillas (gana otra fuente o alimenta una madre) | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Europe Historical · Germany (West) | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 319 casillas (gana otra fuente o alimenta una madre) | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| FAO Production Yearbook · Germany (East) | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 197 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Germany (West) | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 317 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) · Germany (East) | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 105 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) · Germany (West) | 1949-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 84 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| mulhall_dictionary_statistics_1899 | 1836-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 11 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1945-1953 | ganado | 52 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1912-1944 | ganado | 237 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1852-1938 | ganado | 60 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1850-1959 | comercio | 97 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1894-1940 | comercio | 967 | entra | — |
| FAO Trade Yearbook | 1947-1948 | comercio | 3 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 202 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1872-1896 | comercio | 97 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1872-1912 | comercio | 356 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Gingrich et al. (2015), nueve países europeos | 1883-1938 | usos del suelo | 34 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1949-1959 | usos del suelo | 11 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Germany (East)»: cifra impresa de producción en 46 años (1945-1990) y 46 productos; sucesores: DEU.
- Madre «Germany (West)»: cifra impresa de producción en 65 años (1946-2010) y 66 productos; sucesores: DEU.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 3.274 filas en 1.263 casillas; ganan 959 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 372 casillas, 1850-1949.
  - Gana IIA: 341 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 180 casillas, 1946-1960.
  - Gana Europe Historical: 66 casillas, 1901-1948.
- Casillas de producción con más de una fuente (1850-1960): 1.036 de 1.263. Conflictos de más del 10 % con la ganadora: 260 casillas.
  - patata 1954: gana FAO Production Yearbook (43.538.000 t); Mitchell IHS (xls edition) · Germany (East) da 15.520.000 t.
  - patata 1950: gana FAO Production Yearbook (42.624.000 t); FAO Production Yearbook · Germany (East) da 14.645.000 t.
  - patata 1956: gana FAO Production Yearbook (40.578.000 t); FAO Production Yearbook · Germany (East) da 13.565.000 t.
- Casillas marcadas para revisar en la página (manual_review): 116.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 958 | 90,3 | O (958) | patata 1937: 55.309.700 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 110 | 0,5 | P_WINE (110) | uva 1960: 1.177.387 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 123 | 2,1 | I_LIN (54), I_WAR (30) | patata 1952: 36.923.000 t; anclas: antes 1951 (FAO Production Yearbook (fao_1953)), después 1953 (FAO Production Yearbook (fao_1955)) |
| T4 | un ancla a 10 años o menos | 535 | 1,0 | P_BC_POP (194), P_ID (192) | manzana 1949: 1.596.044 t; anclas: después 1952 (FAO Production Yearbook (fao_1958)) |
| T5 | a más de 10 años, indicador probado | 180 | 0,1 | P_ID (126), P_BC_TREND (50) | uva 1900: 205.920 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.308 | 6,0 | P_ID (2.791), P_BC_POP (2.077) | manzana 1941: 1.564.590 t; anclas: después 1952 (FAO Production Yearbook (fao_1958)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 88,7 % (1,0 %) | 6,5 % | 0,0 % (0,0 %) | 1,6 % |
| 1860-69 | 90,6 % (1,0 %) | 6,7 % | 0,0 % (0,0 %) | 1,4 % |
| 1870-79 | 91,6 % (0,5 %) | 7,6 % | 0,0 % (0,0 %) | 76,0 % |
| 1880-89 | 92,7 % (0,4 %) | 7,3 % | 10,0 % (0,0 %) | 62,7 % |
| 1890-99 | 93,3 % (0,4 %) | 4,6 % | 50,0 % (0,0 %) | 52,4 % |
| 1900-09 | 93,9 % (0,3 %) | 19,8 % | 60,0 % (0,0 %) | 50,9 % |
| 1910-19 | 92,5 % (0,4 %) | 54,6 % | 100,0 % (0,0 %) | 51,6 % |
| 1920-29 | 91,2 % (0,4 %) | 93,8 % | 70,0 % (0,0 %) | 72,2 % |
| 1930-39 | 92,9 % (0,5 %) | 98,3 % | 50,0 % (0,0 %) | 70,8 % |
| 1940-49 | 85,1 % (0,4 %) | 94,3 % | 0,0 % (10,0 %) | 6,2 % |
| 1950-59 | 79,1 % (0,6 %) | 91,0 % | 0,0 % (100,0 %) | 67,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 3.585,7 | 98,3 % | 0,0 % | I_WAR |
| remolacha azucarera | 1.029,3 | 99,2 % | 0,0 % | I_WAR |
| centeno | 777,2 | 97,2 % | 0,0 % | I_LIN |
| avena | 575,9 | 96,3 % | 0,0 % | I_LIN |
| trigo | 380,5 | 95,8 % | 0,0 % | I_LIN |

## 7. Limitaciones y pendientes

- `CULTIVOS-ALEMANIA-1950S-DOS-ALEMANIAS` (IN_PROGRESS): Cultivos: Alemania 1950-59, años en recta (I_LIN) aunque las dos Alemanias imprimen cifras
- `L-PARTS-SUM` (IN_PROGRESS): PROPOSE-L-PARTS-SUM — partes complementarias declaradas (FRG+GDR->DEU) se SUMAN en vez de competir
- A más de 10 años de una cifra (T5-T6): 6,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

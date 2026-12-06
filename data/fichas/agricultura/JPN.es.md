# Japón (JPN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 60,3 % de las toneladas es observado, el 0,0 % convertido y el 30,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1880. Lo más débil: otras hortalizas frescas n.c.o.p. (129,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 52,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 399 | entra; además candidata en 190 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 378 | entra; además candidata en 100 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1873-1960 | cultivos | 355 | entra; además candidata en 277 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Japan Prefectural Dataset (aggregated) | 1883-1960 | cultivos | 214 | entra; además candidata en 254 casillas donde gana otra o que alimentan una madre | `01_sources_digital/japan_prefectural_crop_production_1883_2022` |
| Anderson-Pinilla | 1860-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 61 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook · Ryukyu Islands | 1949-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 80 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 89 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1939 | ganado | 171 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1952 | ganado | 117 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1925-1959 | comercio | 12 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 269 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 429 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Nihon Tokei Nenkan (Japan) | 1930-1945 | comercio | 38 | entra | `02_sources_extracted/asia/japan/trade/nippon_teikoku_tokei_nenkan` |
| UK StatAb Foreign | 1882-1896 | comercio | 44 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1882-1896 | comercio | 41 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.308 filas en 1.452 casillas; ganan 1.346 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 399 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 378 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 355 casillas, 1873-1960.
  - Gana Japan Prefectural Dataset (aggregated): 214 casillas, 1883-1960.
- Casillas de producción con más de una fuente (1850-1960): 559 de 1.452. Conflictos de más del 10 % con la ganadora: 220 casillas.
  - arroz 1960: gana FAO Production Yearbook (16.073.000 t); FAO Production Yearbook · Ryukyu Islands da 41.000 t.
  - arroz 1959: gana FAO Production Yearbook (15.626.000 t); FAO Production Yearbook · Ryukyu Islands da 32.000 t.
  - arroz 1955: gana FAO Production Yearbook (15.481.000 t); FAO Production Yearbook · Ryukyu Islands da 21.000 t.
- Casillas marcadas para revisar en la página (manual_review): 42.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.277 | 60,3 | O (1.277) | arroz 1960: 16.073.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 46 | 0,0 | P_FIBRA (29), P_WINE (17) | algodón bruto 1909: 3.849 t |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 147 | 0,9 | I_LIN (50), P_PROXY (45) | caña de azúcar 1941: 1.151.813 t; anclas: antes 1936 (IIA (iia_1938)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 840 | 8,4 | P_BC_POP (401), P_ID (171) | arroz 1875: 3.835.416 t; anclas: antes 1874 (Mitchell IHS (C2 H35)), después 1876 (Mitchell IHS (C2 H37)) |
| T5 | a más de 10 años, indicador probado | 461 | 8,8 | P_BC_ANALOG (163), P_BC_CESTA (91) | arroz 1862: 3.432.875 t; anclas: después 1873 (Mitchell IHS (C2 H34)) |
| T6 | sin ancla o solo la población | 6.643 | 21,5 | P_BC_POP (5.061), P_ID (1.460) | repollo 1950: 1.505.692 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 4,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 4,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 26,2 % (0,0 %) | 5,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 56,3 % (0,0 %) | 15,1 % | 0,0 % (0,0 %) | 74,8 % |
| 1890-99 | 61,1 % (0,0 %) | 14,5 % | 0,0 % (0,0 %) | 50,6 % |
| 1900-09 | 65,0 % (0,0 %) | 14,5 % | 0,0 % (0,0 %) | 3,0 % |
| 1910-19 | 70,5 % (0,0 %) | 21,4 % | 0,0 % (0,0 %) | 29,7 % |
| 1920-29 | 68,7 % (0,0 %) | 61,2 % | 0,0 % (0,0 %) | 55,6 % |
| 1930-39 | 69,8 % (0,0 %) | 99,6 % | 0,0 % (0,0 %) | 86,7 % |
| 1940-49 | 64,3 % (0,0 %) | 43,4 % | 10,0 % (0,0 %) | 25,4 % |
| 1950-59 | 73,3 % (0,0 %) | 99,6 % | 10,0 % (0,0 %) | 66,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 822,3 | 90,0 % | 0,0 % | P_BC_POP |
| boniato | 302,5 | 93,0 % | 0,0 % | P_BC_ANALOG |
| otras hortalizas frescas n.c.o.p. | 159,0 | 0,0 % | 0,0 % | P_BC_CESTA |
| repollo | 104,5 | 0,0 % | 0,0 % | P_BC_POP |
| patata | 92,3 | 99,1 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- `SUBNAC-JAPON-COPIA-RAW-RETIRAR` (OPEN): Subnacional: retirar la copia local de Japón por prefecturas en data/raw (ya se lee del zip de 01)
- `CULTIVOS-RC9K-SIGUIENTE` (OPEN): Cultivos: la versión siguiente a la rc9m (correcciones v5, centeno de Japón, Rusia 1872 y saltos de fuente)
- `TD-R5-FUENTES-PENDIENTES` (OPEN): Comercio directo R5: incorporar al espejo las fuentes bilaterales pendientes (Italia con lista revisada, EE. UU. FCN-01, Statistical Abstract UKSAF-D01, Bélgica
- A más de 10 años de una cifra (T5-T6): 30,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

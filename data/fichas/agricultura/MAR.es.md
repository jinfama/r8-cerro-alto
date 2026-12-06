# Marruecos (MAR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 51,5 % de las toneladas es observado, el 0,6 % convertido y el 43,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: cebada (32,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 35,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 6,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 143 | entra; además candidata en 288 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1915-1945 | cultivos | 20 | entra; además candidata en 250 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1940-1957 | cultivos | 4 | entra; además candidata en 26 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| Mitchell IHS (xls edition) | 1915-1960 | cultivos | 3 | entra; además candidata en 157 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1956-1960 | cultivos | 1 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Anderson-Pinilla | 1860-1957 | cultivos | 0 | no gana en ninguna casilla: candidata en 98 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook · Spanish Morocco | 1946-1955 | cultivos | 0 | no gana en ninguna casilla: candidata en 55 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Spanish Morocco | 1939-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 21 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1955-1958 | ganado | 21 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1915-1956 | ganado | 280 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1909-1909 | comercio | 11 | entra | `01_sources_digital/actd_african_commodity_trade` |
| Anderson-Pinilla Wine | 1875-1957 | comercio | 82 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1956-1959 | comercio | 76 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 525 casillas, 31,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 489.
- Ejemplo: cebada 1956, 1.776.340 t (F_ERA), reparto de [sin medir]. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.069 filas en 831 casillas; ganan 171 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 143 casillas, 1946-1960.
  - Gana IIA: 20 casillas, 1939-1945.
  - Gana ICAC World Cotton Statistics: 4 casillas, 1946-1949.
  - Gana Mitchell IHS (xls edition): 3 casillas, 1958-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 236 de 831. Conflictos de más del 10 % con la ganadora: 74 casillas.
  - cebada 1939: gana IIA (2.229.700 t); IIA · Spanish Morocco da 101.700 t.
  - cebada 1953: gana FAO Production Yearbook (2.010.000 t); FAO Production Yearbook · Spanish Morocco da 204.000 t.
  - cebada 1954: gana FAO Production Yearbook (1.953.000 t); FAO Production Yearbook · Spanish Morocco da 216.000 t.
- Casillas marcadas para revisar en la página (manual_review): 32.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 161 | 19,7 | O (161) | cebada 1939: 2.229.700 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 84 | 0,6 | P_WINE (76), P_FIBRA (8) | uva 1938: 123.774 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |
| T2 | reparto de un país impreso de su época | 525 | 31,9 | F_ERA (489), P_AGREGADO (36) | cebada 1956: 1.776.340 t; anclas: antes 1954 (FAO Production Yearbook (fao_1955)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T3 | entre dos anclas | 7 | 0,2 | I_LIN (7) | tomate 1956: 159.914 t; anclas: antes 1953 (FAO Production Yearbook (fao_1955)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 676 | 4,0 | P_BC_TREND (370), P_BC_POP (135) | maíz 1939: 263.879 t; anclas: después 1940 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 1.140 | 28,4 | P_ID (378), P_BC_POP (231) | cebada 1914: 686.420 t; anclas: después 1939 (IIA (iia_1945)) |
| T6 | sin ancla o solo la población | 7.649 | 15,2 | P_BC_POP (6.155), P_ID (897) | tomate 1942: 106.432 t; anclas: después 1953 (FAO Production Yearbook (fao_1955)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1890-99 | 0,0 % (0,5 %) | 0,0 % | 0,0 % (0,0 %) | 0,3 % |
| 1900-09 | 0,0 % (0,7 %) | 0,0 % | 0,0 % (0,0 %) | 11,5 % |
| 1910-19 | 37,6 % (0,7 %) | 22,4 % | 0,0 % (0,0 %) | 0,2 % |
| 1920-29 | 74,8 % (0,2 %) | 62,9 % | 0,0 % (0,0 %) | 0,2 % |
| 1930-39 | 75,5 % (1,9 %) | 65,5 % | 0,0 % (0,0 %) | 1,1 % |
| 1940-49 | 76,6 % (1,4 %) | 66,3 % | 0,0 % (0,0 %) | 0,6 % |
| 1950-59 | 84,7 % (0,0 %) | 50,4 % | 0,0 % (0,0 %) | 17,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| cebada | 85,8 | 62,5 % | 0,0 % | P_BC_POP |
| trigo | 50,4 | 68,4 % | 0,0 % | P_ID |
| maíz | 14,2 | 65,1 % | 0,0 % | P_BC_ANALOG |
| tomate | 8,5 | 9,0 % | 0,0 % | P_BC_POP |
| aceituna | 6,3 | 33,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-MARRUECOS-ZONA-FRANCESA-1711` (OPEN): Cultivos: cifras de Marruecos de la zona francesa sin pasar por la frontera de época (F_ERA)
- A más de 10 años de una cifra (T5-T6): 43,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

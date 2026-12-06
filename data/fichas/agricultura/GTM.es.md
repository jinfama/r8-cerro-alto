# Guatemala (GTM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 31,0 % de las toneladas es observado, el 0,4 % convertido y el 41,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (10,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 44,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 60,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1911-1945 | cultivos | 187 | entra; además candidata en 90 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 139 | entra; además candidata en 52 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1884-1960 | cultivos | 135 | entra; además candidata en 114 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1899-1960 | cultivos | 66 | entra; además candidata en 412 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 10 | entra; además candidata en 22 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1938-1945 | cultivos | 2 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1937-1959 | ganado | 93 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1943 | ganado | 143 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1923-1938 | ganado | 7 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 114 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 64 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1939-1959 | comercio | 25 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1871-1872 | comercio | 2 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1860-1945 | comercio | 76 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.231 filas en 577 casillas; ganan 539 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 187 casillas, 1911-1945.
  - Gana FAO Production Yearbook: 139 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 135 casillas, 1884-1960.
  - Gana LatAm Historical: 66 casillas, 1904-1959.
  - Gana USDA Statistics Cotton (tabla_v2): 10 casillas, 1951-1960.
- Casillas de producción con más de una fuente (1850-1960): 440 de 577. Conflictos de más del 10 % con la ganadora: 63 casillas.
  - maíz 1915: gana LatAm Historical (242.509 t); Mitchell IHS (xls edition) da 500.000 t.
  - maíz 1914: gana LatAm Historical (212.119 t); Mitchell IHS (xls edition) da 461.000 t.
  - maíz 1917: gana LatAm Historical (263.770 t); Mitchell IHS (xls edition) da 512.000 t.
- Casillas marcadas para revisar en la página (manual_review): 18.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 469 | 31,0 | O (469) | caña de azúcar 1958: 739.000 t; fuente: LatAm Historical |
| T1b | convertido de otra partida impresa | 34 | 0,4 | P_FIBRA (34) | algodón bruto 1960: 59.097 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 92 | 6,2 | I_LIN (49), I_BRIDGE (26) | caña de azúcar 1960: 1.533.000 t; anclas: antes 1958 (FAO Production Yearbook ()), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 577 | 20,7 | P_BC_TREND (178), P_BC_POP (154) | caña de azúcar 1941: 494.577 t; anclas: antes 1923 (IIA (iia_1925)), después 1950 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 152 | 7,0 | P_BC_TREND (90), P_BC_ANALOG (31) | caña de azúcar 1938: 438.880 t; anclas: antes 1923 (IIA (iia_1925)), después 1950 (FAO Production Yearbook (fao_1952)) |
| T6 | sin ancla o solo la población | 5.517 | 34,7 | P_BC_POP (4.490), P_ID (607) | caña de azúcar 1907: 158.202 t; anclas: después 1923 (IIA (iia_1925)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,4 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 15,5 % |
| 1880-89 | 1,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 23,4 % |
| 1890-99 | 12,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 30,8 % |
| 1900-09 | 4,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 33,0 % |
| 1910-19 | 32,3 % (0,0 %) | 26,7 % | 0,0 % (0,0 %) | 31,3 % |
| 1920-29 | 38,3 % (0,0 %) | 49,3 % | 0,0 % (0,0 %) | 55,2 % |
| 1930-39 | 42,9 % (0,0 %) | 78,6 % | 0,0 % (0,0 %) | 94,0 % |
| 1940-49 | 46,2 % (0,1 %) | 42,9 % | 0,0 % (0,0 %) | 76,7 % |
| 1950-59 | 58,4 % (1,4 %) | 84,8 % | 0,0 % (0,0 %) | 85,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 27,1 | 12,4 % | 0,0 % | P_BC_POP |
| maíz | 25,5 | 55,2 % | 0,0 % | P_BC_ANALOG |
| banana | 10,0 | 61,4 % | 0,0 % | P_BC_POP |
| café verde | 3,8 | 90,0 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 3,4 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 41,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

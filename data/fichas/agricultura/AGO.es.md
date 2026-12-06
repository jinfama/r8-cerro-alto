# Angola (AGO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 9,6 % de las toneladas es observado, el 0,2 % convertido y el 72,6 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (75,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 13,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 78,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1922-1946 | cultivos | 188 | entra; además candidata en 13 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 112 | entra; además candidata en 20 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1898-1960 | cultivos | 29 | entra; además candidata en 49 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1925-1938 | cultivos | 4 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1946-1956 | cultivos | 1 | entra; además candidata en 9 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1948-1958 | ganado | 40 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1916-1945 | ganado | 106 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1945-1959 | ganado | 16 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1910-1959 | comercio | 71 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 261 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1937 | comercio | 248 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1870-1945 | comercio | 73 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1952, 25.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 429 filas en 369 casillas; ganan 334 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 188 casillas, 1926-1946.
  - Gana FAO Production Yearbook: 112 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 29 casillas, 1898-1958.
  - Gana ICAC World Cotton Statistics: 4 casillas, 1925-1938.
  - Gana USDA Statistics Cotton (tabla_v2): 1 casillas, 1956-1956.
- Casillas de producción con más de una fuente (1850-1960): 60 de 369. Conflictos de más del 10 % con la ganadora: 12 casillas.
  - maíz 1929: gana IIA (130.427 t); Mitchell IHS (xls edition) da 454.000 t.
  - maíz 1937: gana IIA (199.600 t); Mitchell IHS (xls edition) da 395.000 t.
  - maíz 1948: gana FAO Production Yearbook (106.000 t); Mitchell IHS (xls edition) da 300.000 t.
- Casillas marcadas para revisar en la página (manual_review): 26.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 270 | 9,5 | O (270) | mandioca 1956: 1.250.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 31 | 0,2 | P_FIBRA (31) | algodón bruto 1958: 24.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 4 | 0,0 | P_AGREGADO (4) | sisal 1952: 25.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 102 | 3,8 | I_LIN (37), I_BRIDGE (24) | caña de azúcar 1938: 677.750 t; anclas: antes 1937 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 346 | 13,9 | P_BC_POP (97), P_BC_TREND (96) | mandioca 1960: 1.250.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 461 | 5,7 | P_ID (141), P_BC_POP (88) | fruto de palma 1950: 192.167 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.873 | 66,9 | P_BC_POP (2.214), P_ID (659) | mandioca 1945: 1.069.633 t; anclas: después 1956 (FAO Production Yearbook (fao_1958)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 16,6 % |
| 1890-99 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 39,7 % |
| 1900-09 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 31,5 % |
| 1910-19 | 0,2 % (0,0 %) | 3,2 % | 0,0 % (0,0 %) | 28,5 % |
| 1920-29 | 6,4 % (0,0 %) | 24,1 % | 0,0 % (0,0 %) | 66,5 % |
| 1930-39 | 26,3 % (0,1 %) | 19,5 % | 0,0 % (0,0 %) | 88,0 % |
| 1940-49 | 24,6 % (0,5 %) | 35,1 % | 0,0 % (0,0 %) | 87,3 % |
| 1950-59 | 18,5 % (0,6 %) | 35,3 % | 0,0 % (0,0 %) | 84,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 93,9 | 2,7 % | 0,0 % | P_BC_POP |
| caña de azúcar | 19,2 | 36,0 % | 0,0 % | P_ID |
| fruto de palma | 15,9 | 0,0 % | 0,0 % | P_BC_POP |
| maíz | 15,1 | 44,4 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 11,4 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 72,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

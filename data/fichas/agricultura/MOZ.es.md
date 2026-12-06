# Mozambique (MOZ) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 6,5 % de las toneladas es observado, el 6,9 % convertido y el 61,5 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (24,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 9,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 48,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 117 | entra; además candidata en 36 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1945 | cultivos | 55 | entra; además candidata en 30 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1922-1960 | cultivos | 25 | entra; además candidata en 36 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1925-1945 | cultivos | 14 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1946-1960 | cultivos | 10 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1938-1957 | ganado | 63 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1944 | ganado | 77 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1926-1959 | ganado | 61 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1911-1959 | comercio | 102 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 320 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 87 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1952, 19.200 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 353 filas en 304 casillas; ganan 221 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 117 casillas, 1946-1960.
  - Gana IIA: 55 casillas, 1911-1945.
  - Gana Mitchell IHS (xls edition): 25 casillas, 1922-1960.
  - Gana ICAC World Cotton Statistics: 14 casillas, 1925-1945.
  - Gana USDA Statistics Cotton (tabla_v2): 10 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 49 de 304. Conflictos de más del 10 % con la ganadora: 7 casillas.
  - cacahuete con cáscara 1948: gana FAO Production Yearbook (35.000 t); Mitchell IHS (xls edition) da 26.000 t.
  - cacahuete con cáscara 1958: gana FAO Production Yearbook (26.000 t); Mitchell IHS (xls edition) da 34.000 t.
  - cacahuete con cáscara 1956: gana FAO Production Yearbook (23.000 t); Mitchell IHS (xls edition) da 30.000 t.
- Casillas marcadas para revisar en la página (manual_review): 16.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 164 | 6,4 | O (164) | caña de azúcar 1958: 1.505.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 58 | 6,9 | P_FIBRA (36), P_BC_AZUCAR (22) | caña de azúcar 1935: 1.000.018 t; anclas: después 1939 (IIA (iia_1945)) |
| T2 | reparto de un país impreso de su época | 4 | 0,0 | P_AGREGADO (4) | sisal 1952: 19.200 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 110 | 7,3 | I_BRIDGE (50), I_NV (32) | caña de azúcar 1956: 1.428.340 t; anclas: antes 1949 (FAO Production Yearbook (fao_1952)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 456 | 17,8 | P_BC_POP (167), P_BC_TREND (110) | mandioca 1960: 2.476.045 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 461 | 5,9 | P_BC_POP (311), P_BC_TREND (55) | caña de azúcar 1928: 943.366 t; anclas: después 1939 (IIA (iia_1945)) |
| T6 | sin ancla o solo la población | 3.471 | 55,6 | P_BC_POP (2.216), P_ID (916) | coco con cáscara 1950: 363.726 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (3,9 %) | 0,0 % | 0,0 % (0,0 %) | 1,2 % |
| 1910-19 | 0,0 % (19,9 %) | 2,8 % | 0,0 % (0,0 %) | 11,9 % |
| 1920-29 | 1,6 % (21,9 %) | 9,7 % | 0,0 % (0,0 %) | 15,6 % |
| 1930-39 | 6,3 % (18,9 %) | 25,2 % | 0,0 % (0,0 %) | 68,7 % |
| 1940-49 | 26,3 % (1,7 %) | 22,0 % | 0,0 % (0,0 %) | 66,2 % |
| 1950-59 | 10,3 % (3,2 %) | 25,6 % | 0,0 % (0,0 %) | 87,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 40,8 | 17,0 % | 22,7 % | P_BC_POP |
| coco con cáscara | 28,6 | 0,0 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 11,2 | 0,0 % | 0,0 % | P_ID |
| otras frutas n.c.o.p. | 10,9 | 0,0 % | 0,0 % | P_BC_POP |
| sorgo | 10,8 | 1,3 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 61,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

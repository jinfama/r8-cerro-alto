# Zimbabue (ZWE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 22,2 % de las toneladas es observado, el 0,0 % convertido y el 60,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: mijo (10,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 34,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 5. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 41,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1908-1960 | cultivos | 40 | entra; además candidata en 105 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1949-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 5 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · British South Rhodesia | 1946-1953 | cultivos | 0 | no gana en ninguna casilla: candidata en 56 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Southern Rhodesia | 1953-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 57 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British South Rhodesia | 1910-1946 | cultivos | 0 | no gana en ninguna casilla: candidata en 219 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1938-1959 | ganado | 114 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1939 | ganado | 187 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1901-1954 | ganado | 43 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1909-1959 | comercio | 69 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 133 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 398 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| SA Colonies Trade v2 | 1909-1917 | comercio | 30 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1947-1955 | usos del suelo | 5 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,5 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1949, 108.970 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 482 filas en 384 casillas; ganan 40 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 40 casillas, 1908-1960.
- Casillas de producción con más de una fuente (1850-1960): 98 de 384. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 26.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 289 | 21,6 | O (289) | maíz 1960: 540.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 19 | 0,0 | P_FIBRA (19) | algodón bruto 1952: 5.882 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 4 | 0,5 | P_AGREGADO (4) | mijo 1949: 108.970 t; anclas: después 1953 ([sin medir]) |
| T3 | entre dos anclas | 123 | 6,5 | I_FORMA (37), P_PROXY (25) | caña de azúcar 1960: 296.692 t; anclas: antes 1959 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 428 | 10,6 | P_BC_POP (118), P_ID (104) | mijo 1948: 254.641 t; anclas: después 1953 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 368 | 32,4 | P_ID (188), P_BC_POP (80) | mijo 1942: 228.058 t; anclas: después 1953 ([sin medir]) |
| T6 | sin ancla o solo la población | 6.660 | 28,3 | P_BC_POP (5.311), P_ID (772) | maíz 1904: 69.599 t; anclas: después 1915 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 10,5 % | 0,0 % (0,0 %) | 1,7 % |
| 1910-19 | 7,5 % (0,0 %) | 40,3 % | 0,0 % (0,0 %) | 56,3 % |
| 1920-29 | 25,2 % (0,0 %) | 51,7 % | 0,0 % (0,0 %) | 79,0 % |
| 1930-39 | 25,6 % (0,1 %) | 49,9 % | 0,0 % (0,0 %) | 83,1 % |
| 1940-49 | 22,3 % (0,1 %) | 42,4 % | 0,0 % (10,0 %) | 40,3 % |
| 1950-59 | 53,1 % (0,2 %) | 41,4 % | 0,0 % (40,0 %) | 22,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mijo | 13,5 | 4,4 % | 0,0 % | P_ID |
| maíz | 11,4 | 59,0 % | 0,0 % | P_NV |
| sorgo | 4,6 | 3,2 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 3,4 | 0,0 % | 0,0 % | P_BC_POP |
| calabaza y calabacín | 2,0 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 60,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

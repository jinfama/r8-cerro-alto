# Madagascar (MDG) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 31,3 % de las toneladas es observado, el 0,0 % convertido y el 54,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: arroz (32,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 41,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 46,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1910-1946 | cultivos | 234 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 158 | entra; además candidata en 5 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1910-1960 | cultivos | 44 | entra; además candidata en 230 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1938-1959 | ganado | 67 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 199 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1923-1956 | ganado | 14 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1931-1959 | comercio | 32 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 242 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 355 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1913-1945 | comercio | 32 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1954-1954 | usos del suelo | 1 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 5 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1950, 75.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 688 filas en 453 casillas; ganan 436 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 234 casillas, 1910-1946.
  - Gana FAO Production Yearbook: 158 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 44 casillas, 1911-1960.
- Casillas de producción con más de una fuente (1850-1960): 235 de 453. Conflictos de más del 10 % con la ganadora: 30 casillas.
  - mandioca 1948: gana FAO Production Yearbook (2.500.000 t); Mitchell IHS (xls edition) da 738.000 t.
  - arroz 1949: gana FAO Production Yearbook (950.000 t); Mitchell IHS (xls edition) da 754.000 t.
  - mandioca 1947: gana FAO Production Yearbook (750.000 t); Mitchell IHS (xls edition) da 638.000 t.
- Casillas marcadas para revisar en la página (manual_review): 36.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 427 | 31,3 | O (427) | mandioca 1948: 2.500.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 12 | 0,0 | P_WINE (10), P_FIBRA (2) | uva 1931: 546 t; anclas: después 1933 (IIA (iia_1938)) |
| T2 | reparto de un país impreso de su época | 5 | 0,1 | P_AGREGADO (5) | sorgo 1950: 75.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 80 | 4,3 | I_LIN (34), P_PROXY (24) | arroz 1923: 893.000 t; anclas: antes 1922 (Mitchell IHS (C2 S81)), después 1924 (IIA (iia_1925)) |
| T4 | un ancla a 10 años o menos | 691 | 10,2 | P_BC_TREND (291), P_BC_POP (165) | arroz 1921: 833.043 t; anclas: antes 1920 (Mitchell IHS (C2 S79)), después 1922 (Mitchell IHS (C2 S81)) |
| T5 | a más de 10 años, indicador probado | 650 | 36,9 | P_ID (293), P_BC_TREND (145) | arroz 1888: 665.807 t; anclas: después 1912 (Mitchell IHS (C2 S71)) |
| T6 | sin ancla o solo la población | 5.840 | 17,3 | P_BC_POP (4.537), P_ID (991) | otras hortalizas frescas n.c.o.p. 1945: 154.274 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 5,9 % | 0,0 % (0,0 %) | 1,2 % |
| 1910-19 | 39,0 % (0,0 %) | 70,7 % | 0,0 % (0,0 %) | 22,1 % |
| 1920-29 | 44,3 % (0,0 %) | 77,4 % | 0,0 % (0,0 %) | 44,5 % |
| 1930-39 | 49,5 % (0,0 %) | 95,6 % | 0,0 % (0,0 %) | 59,0 % |
| 1940-49 | 68,1 % (0,0 %) | 45,6 % | 0,0 % (0,0 %) | 32,0 % |
| 1950-59 | 66,9 % (0,0 %) | 59,0 % | 0,0 % (10,0 %) | 65,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 77,0 | 48,1 % | 0,0 % | P_ID |
| mandioca | 47,9 | 28,5 % | 0,0 % | P_ID |
| boniato | 20,7 | 11,7 % | 0,0 % | P_ID |
| caña de azúcar | 16,2 | 53,7 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 13,5 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 54,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

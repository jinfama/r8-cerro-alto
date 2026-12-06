# Camboya (KHM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 48,9 % de las toneladas es observado, el 0,0 % convertido y el 43,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: arroz (22,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 23,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 37,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 62 | entra; además candidata en 20 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1880-1960 | cultivos | 9 | entra; además candidata en 65 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · French Cambodia | 1949-1953 | cultivos | 0 | no gana en ninguna casilla: candidata en 57 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1942 | cultivos | 0 | no gana en ninguna casilla: candidata en 74 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Cambodia | 1922-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 124 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1948-1959 | ganado | 52 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1945 | ganado | 61 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1953-1954 | ganado | 2 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1955-1959 | comercio | 52 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French Indochina»: cifra impresa de producción en 52 años (1880-1951) y 23 productos; sucesores: VNM; KHM; LAO.
- Reparto de una madre impresa (T2): 79 casillas, 23,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: arroz 1914, 2.389.908 t (P_AGREGADO), reparto de French Indochina 1914: 6.996.000 t. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 411 filas en 342 casillas; ganan 71 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 62 casillas, 1954-1960.
  - Gana Mitchell IHS (xls edition): 9 casillas, 1949-1953.
- Casillas de producción con más de una fuente (1850-1960): 69 de 342. Conflictos de más del 10 % con la ganadora: 5 casillas.
  - arroz 1958: gana FAO Production Yearbook (1.183.000 t); Mitchell IHS (xls edition) da 2.123.000 t.
  - arroz 1960: gana FAO Production Yearbook (1.544.000 t); Mitchell IHS (xls edition) da 2.335.000 t.
  - arroz 1957: gana FAO Production Yearbook (1.200.000 t); Mitchell IHS (xls edition) da 1.986.000 t.
- Casillas marcadas para revisar en la página (manual_review): 11.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 187 | 25,7 | O (187) | arroz 1960: 1.544.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 20 | 0,0 | P_FIBRA (20) | algodón bruto 1960: 3.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 79 | 23,2 | P_AGREGADO (79) | arroz 1914: 2.389.908 t; anclas: después 1926 ([sin medir]) |
| T3 | entre dos anclas | 88 | 1,9 | I_WAR (32), I_LIN (13) | maíz 1954: 160.000 t; anclas: antes 1952 ([sin medir]), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 317 | 6,0 | P_ID (114), P_BC_TREND (100) | otras hortalizas frescas n.c.o.p. 1960: 360.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 389 | 21,7 | P_BC_CESTA (91), P_BC_TIERRA (89) | arroz 1911: 1.391.428 t; anclas: después 1926 ([sin medir]) |
| T6 | sin ancla o solo la población | 2.471 | 21,5 | P_BC_POP (1.302), P_ID (1.169) | arroz 1902: 878.350 t; anclas: después 1926 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,3 % |
| 1910-19 | 67,1 % (0,0 %) | 6,4 % | 0,0 % (0,0 %) | 16,0 % |
| 1920-29 | 76,1 % (0,0 %) | 39,9 % | 0,0 % (0,0 %) | 81,2 % |
| 1930-39 | 72,3 % (0,1 %) | 70,9 % | 0,0 % (0,0 %) | 89,7 % |
| 1940-49 | 69,5 % (0,1 %) | 10,4 % | 0,0 % (0,0 %) | 12,0 % |
| 1950-59 | 66,4 % (0,0 %) | 83,0 % | 20,0 % (0,0 %) | 26,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 82,9 | 72,8 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 17,3 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 6,6 | 5,3 % | 0,0 % | P_BC_TIERRA |
| maíz | 5,8 | 71,8 % | 0,0 % | P_ID |
| caña de azúcar | 5,1 | 4,4 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 43,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

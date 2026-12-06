# Jamaica (JAM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 34,7 % de las toneladas es observado, el 5,5 % convertido y el 23,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: caña de azúcar (11,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 31,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 55,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 163 | entra; además candidata en 6 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 117 | entra; además candidata en 7 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1887-1960 | cultivos | 61 | entra; además candidata en 11 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · British West Indies | 1946-1957 | cultivos | 0 | no gana en ninguna casilla: candidata en 34 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British West Indies | 1939-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 21 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 97 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1943 | ganado | 118 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1869-1954 | ganado | 68 | entra | `02_sources_extracted/multidomain/mitchell` |
| Statistical Abstract British Commonwealth | 1869-1898 | ganado | 26 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| FAO Trade Yearbook | 1946-1959 | comercio | 203 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 170 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 32 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1854-1898 | comercio | 43 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1854-1908 | comercio | 189 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Samper & Fernando (2003) | 1863-1945 | comercio | 83 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1954-1954 | usos del suelo | 1 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 420 filas en 406 casillas; ganan 341 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 163 casillas, 1946-1960.
  - Gana IIA: 117 casillas, 1909-1945.
  - Gana Mitchell IHS (xls edition): 61 casillas, 1887-1954.
- Casillas de producción con más de una fuente (1850-1960): 14 de 406. Conflictos de más del 10 % con la ganadora: 5 casillas.
  - banana 1957: gana FAO Production Yearbook (288.000 t); Mitchell IHS (xls edition) da 254.000 t.
  - banana 1952: gana FAO Production Yearbook (85.000 t); Mitchell IHS (xls edition) da 103.000 t.
  - mandioca 1951: gana FAO Production Yearbook (17.000 t); FAO Production Yearbook · British West Indies da 3.000 t.
- Casillas marcadas para revisar en la página (manual_review): 44.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 334 | 34,7 | O (334) | caña de azúcar 1959: 4.413.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 28 | 5,5 | P_BC_AZUCAR (21), P_FIBRA (7) | caña de azúcar 1850: 415.880 t; anclas: después 1922 (IIA (iia_1925)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 107 | 29,7 | I_LIN (33), I_FORMA (27) | caña de azúcar 1960: 4.425.546 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 543 | 6,1 | P_BC_TREND (208), P_BC_POP (183) | caña de azúcar 1920: 534.255 t; anclas: después 1922 (IIA (iia_1925)) |
| T5 | a más de 10 años, indicador probado | 324 | 8,7 | P_ID (149), P_BC_TREND (105) | caña de azúcar 1851: 416.550 t; anclas: después 1922 (IIA (iia_1925)) |
| T6 | sin ancla o solo la población | 4.768 | 15,2 | P_BC_POP (3.492), P_ID (1.209) | coco con cáscara 1950: 127.403 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (57,4 %) | 0,0 % | 0,0 % (0,0 %) | 49,0 % |
| 1860-69 | 0,0 % (49,8 %) | 4,2 % | 0,0 % (0,0 %) | 53,0 % |
| 1870-79 | 0,0 % (42,3 %) | 0,0 % | 0,0 % (0,0 %) | 23,0 % |
| 1880-89 | 2,3 % (0,0 %) | 27,1 % | 0,0 % (0,0 %) | 35,4 % |
| 1890-99 | 13,3 % (0,0 %) | 28,3 % | 0,0 % (0,0 %) | 33,4 % |
| 1900-09 | 29,8 % (0,0 %) | 23,0 % | 0,0 % (0,0 %) | 26,7 % |
| 1910-19 | 21,5 % (0,0 %) | 26,6 % | 0,0 % (0,0 %) | 20,3 % |
| 1920-29 | 24,5 % (0,0 %) | 17,5 % | 0,0 % (0,0 %) | 41,1 % |
| 1930-39 | 21,4 % (0,0 %) | 13,4 % | 0,0 % (0,0 %) | 72,8 % |
| 1940-49 | 51,9 % (0,0 %) | 8,5 % | 0,0 % (0,0 %) | 51,5 % |
| 1950-59 | 57,1 % (0,0 %) | 81,8 % | 0,0 % (10,0 %) | 74,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 92,0 | 34,0 % | 8,0 % | P_ID |
| banana | 12,6 | 97,1 % | 0,0 % | P_BC_POP |
| coco con cáscara | 8,5 | 0,0 % | 0,0 % | P_BC_POP |
| boniato | 4,8 | 20,2 % | 0,0 % | P_BC_POP |
| otras frutas tropicales n.c.o.p. | 4,4 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 23,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

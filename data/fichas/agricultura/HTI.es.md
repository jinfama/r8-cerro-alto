# Haití (HTI) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,8 % de las toneladas es observado, el 6,2 % convertido y el 69,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: remolacha azucarera (16,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 42,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 87 | entra; además candidata en 28 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 74 | entra; además candidata en 62 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical | 1899-1959 | cultivos | 50 | entra; además candidata en 196 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 14 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Mitchell IHS (xls edition) | 1937-1960 | cultivos | 11 | entra; además candidata en 23 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1938-1958 | ganado | 10 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1939 | ganado | 97 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 110 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1938 | comercio | 105 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1916-1956 | comercio | 101 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1910-1910 | comercio | 1 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1866-1945 | comercio | 58 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1952, 22.900 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 561 filas en 297 casillas; ganan 236 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 87 casillas, 1946-1960.
  - Gana IIA: 74 casillas, 1909-1945.
  - Gana LatAm Historical: 50 casillas, 1908-1959.
  - Gana USDA Statistics Cotton (tabla_v2): 14 casillas, 1945-1960.
  - Gana Mitchell IHS (xls edition): 11 casillas, 1937-1950.
- Casillas de producción con más de una fuente (1850-1960): 208 de 297. Conflictos de más del 10 % con la ganadora: 37 casillas.
  - café verde 1939: gana Mitchell IHS (xls edition) (41.000 t); IIA da 16.200 t.
  - café verde 1959: gana FAO Production Yearbook (21.800 t); Mitchell IHS (xls edition) da 39.000 t.
  - café verde 1933: gana LatAm Historical (18.000 t); IIA da 34.000 t.
- Casillas marcadas para revisar en la página (manual_review): 29.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 166 | 3,8 | O (166) | caña de azúcar 1951: 534.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 68 | 6,2 | P_FIBRA (43), P_BC_AZUCAR (16) | caña de azúcar 1943: 840.461 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | sisal 1952: 22.900 t; anclas: antes 1951 (FAO Production Yearbook ()), después 1953 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 77 | 7,4 | I_FORMA (22), I_LIN (19) | caña de azúcar 1960: 2.850.000 t; anclas: antes 1954 (FAO Production Yearbook (fao_1955)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 426 | 12,9 | P_BC_POP (177), P_BC_TREND (160) | caña de azúcar 1947: 589.061 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 193 | 7,5 | P_BC_TREND (80), P_BC_TIERRA (63) | caña de azúcar 1930: 601.832 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T6 | sin ancla o solo la población | 4.175 | 62,2 | P_BC_POP (3.514), P_ID (651) | remolacha azucarera 1939: 300.927 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 4,5 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,9 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 10,6 % |
| 1890-99 | 0,0 % (0,4 %) | 0,0 % | 0,0 % (0,0 %) | 38,7 % |
| 1900-09 | 0,2 % (2,3 %) | 0,0 % | 0,0 % (0,0 %) | 41,8 % |
| 1910-19 | 1,4 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 39,3 % |
| 1920-29 | 1,9 % (11,7 %) | 12,6 % | 0,0 % (0,0 %) | 46,6 % |
| 1930-39 | 2,1 % (12,0 %) | 51,8 % | 0,0 % (0,0 %) | 64,4 % |
| 1940-49 | 6,0 % (20,6 %) | 0,0 % | 0,0 % (0,0 %) | 64,1 % |
| 1950-59 | 13,2 % (0,2 %) | 7,7 % | 0,0 % (0,0 %) | 69,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 34,7 | 5,7 % | 24,2 % | P_BC_POP |
| remolacha azucarera | 16,5 | 0,0 % | 0,0 % | P_ID |
| mango, guayaba y mangostán | 11,1 | 0,0 % | 0,0 % | P_BC_POP |
| plátano macho | 11,1 | 0,0 % | 0,0 % | P_BC_POP |
| sorgo | 10,2 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 69,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

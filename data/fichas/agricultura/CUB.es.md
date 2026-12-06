# Cuba (CUB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 76,2 % de las toneladas es observado, el 12,4 % convertido y el 1,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: mandioca (8,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 25,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 75,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 171 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 116 | entra; además candidata en 11 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical | 1902-1960 | cultivos | 61 | entra; además candidata en 284 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Mitchell IHS (xls edition) | 1902-1960 | cultivos | 24 | entra; además candidata en 113 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1960-1960 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1939-1957 | ganado | 32 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 103 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1862-1959 | ganado | 85 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 141 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 112 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1903-1959 | comercio | 132 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1890-1949 | comercio | 87 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1863-1945 | comercio | 31 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Comercio exterior (Secretaria de Hacienda, Seccion de Estadistica) | 1920 | sin módulo | 0 | no entra: Solo aparece nombrada en un fichero de control; ningún programa la abre. | `02_sources_extracted/latam/cuba/trade/comercio_exterior` |
| Anuario Estadistico de la Republica de Cuba (dir. Orestes Ferrara; pri | 1914-1915 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/cuba/general/anuario_estadistico_republica_cuba` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 9 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1935, 6.791 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 783 filas en 383 casillas; ganan 373 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 171 casillas, 1946-1960.
  - Gana IIA: 116 casillas, 1909-1945.
  - Gana LatAm Historical: 61 casillas, 1902-1959.
  - Gana Mitchell IHS (xls edition): 24 casillas, 1902-1957.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 287 de 383. Conflictos de más del 10 % con la ganadora: 28 casillas.
  - caña de azúcar 1943: gana IIA (22.479.400 t); LatAm Historical da 34.663.800 t.
  - caña de azúcar 1945: gana IIA (27.432.300 t); LatAm Historical da 36.859.000 t.
  - caña de azúcar 1941: gana IIA (19.838.500 t); LatAm Historical da 28.055.200 t.
- Casillas marcadas para revisar en la página (manual_review): 4.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 372 | 76,2 | O (372) | caña de azúcar 1952: 59.548.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 53 | 12,4 | P_BC_AZUCAR (52), P_FIBRA (1) | caña de azúcar 1893: 10.065.423 t; anclas: después 1902 (PI_COMPILATION:LATAM_HISTORICAL) |
| T2 | reparto de un país impreso de su época | 9 | 0,0 | P_AGREGADO (9) | naranja 1935: 6.791 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 100 | 4,9 | I_LIN (30), I_FORMA (26) | caña de azúcar 1957: 47.937.000 t; anclas: antes 1955 (FAO Production Yearbook ()), después 1958 (FAO Production Yearbook ()) |
| T4 | un ancla a 10 años o menos | 423 | 4,7 | P_BC_POP (150), P_BC_TREND (130) | caña de azúcar 1949: 47.718.926 t; anclas: antes 1948 (FAO Production Yearbook (fao_1949)), después 1950 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 234 | 0,1 | P_BC_POP (73), P_BC_TREND (65) | tomate 1950: 78.134 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.976 | 1,8 | P_BC_POP (3.342), P_ID (634) | mandioca 1939: 189.196 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (92,6 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (95,0 %) | 1,7 % | 0,0 % (0,0 %) | 0,1 % |
| 1870-79 | 0,0 % (94,9 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (94,1 %) | 0,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (94,3 %) | 10,8 % | 0,0 % (0,0 %) | 78,0 % |
| 1900-09 | 82,8 % (13,7 %) | 26,4 % | 0,0 % (0,0 %) | 77,1 % |
| 1910-19 | 92,3 % (0,0 %) | 27,5 % | 0,0 % (0,0 %) | 85,0 % |
| 1920-29 | 98,3 % (0,0 %) | 37,2 % | 0,0 % (0,0 %) | 87,8 % |
| 1930-39 | 97,0 % (0,0 %) | 55,6 % | 0,0 % (0,0 %) | 79,2 % |
| 1940-49 | 72,2 % (0,0 %) | 23,8 % | 0,0 % (0,0 %) | 87,1 % |
| 1950-59 | 79,8 % (0,0 %) | 31,2 % | 0,0 % (0,0 %) | 89,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 2.104,4 | 78,1 % | 12,8 % | I_LIN |
| mandioca | 12,5 | 1,4 % | 0,0 % | P_BC_POP |
| boniato | 9,5 | 26,4 % | 0,0 % | P_BC_POP |
| piña | 6,8 | 18,8 % | 0,0 % | P_ID |
| maíz | 6,6 | 47,9 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 1,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

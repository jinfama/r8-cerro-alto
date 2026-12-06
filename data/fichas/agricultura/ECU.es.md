# Ecuador (ECU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 27,5 % de las toneladas es observado, el 0,2 % convertido y el 51,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (21,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 18,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 79,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 208 | entra; además candidata en 44 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1840-1960 | cultivos | 121 | entra; además candidata en 138 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1899-1960 | cultivos | 99 | entra; además candidata en 337 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| IIA | 1909-1946 | cultivos | 70 | entra; además candidata en 52 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1924-1938 | cultivos | 14 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 14 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1938-1959 | ganado | 41 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1943 | ganado | 38 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1939-1957 | ganado | 5 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 104 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 227 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1914-1959 | comercio | 175 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1859-1945 | comercio | 94 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1906-1945 | comercio | 37 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Comercio exterior de la Republica del Ecuador (DGE) | 1916-1925 | sin módulo | 0 | no entra: Solo aparece nombrada en un fichero de control; ningún programa la abre. | `02_sources_extracted/latam/ecuador/trade/comercio_exterior` |
| Espac encuesta de superficie y produccion agropecuaria continua (Ecuad | 2016-2023 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/ecuador/agriculture/espac_encuesta_de_superficie_y_produccion_agropecuaria_continua` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 10 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1939, 9.702 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.125 filas en 583 casillas; ganan 526 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 208 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 121 casillas, 1850-1960.
  - Gana LatAm Historical: 99 casillas, 1899-1960.
  - Gana IIA: 70 casillas, 1922-1946.
  - Gana ICAC World Cotton Statistics: 14 casillas, 1924-1938.
- Casillas de producción con más de una fuente (1850-1960): 357 de 583. Conflictos de más del 10 % con la ganadora: 89 casillas.
  - banana 1959: gana Mitchell IHS (xls edition) (1.340.000 t); FAO Production Yearbook da 2.024.000 t.
  - banana 1960: gana Mitchell IHS (xls edition) (2.304.000 t); LatAm Historical da 1.790.000 t.
  - banana 1958: gana FAO Production Yearbook (669.000 t); Mitchell IHS (xls edition) da 1.160.000 t.
- Casillas marcadas para revisar en la página (manual_review): 52.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 465 | 27,5 | O (465) | caña de azúcar 1960: 4.748.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 35 | 0,2 | P_FIBRA (35) | algodón bruto 1957: 9.911 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 10 | 0,0 | P_AGREGADO (10) | naranja 1939: 9.702 t; anclas: antes 1937 (PI_COMPILATION:LATAM_HISTORICAL), después 1942 (PI_COMPILATION:LATAM_HISTORICAL) |
| T3 | entre dos anclas | 92 | 6,4 | I_LIN (27), I_BRIDGE (19) | caña de azúcar 1958: 3.288.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1959 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 730 | 14,7 | P_BC_TREND (261), P_BC_POP (236) | caña de azúcar 1946: 644.012 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 747 | 5,0 | P_BC_POP (339), P_ID (174) | fruto de palma 1950: 97.970 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.931 | 46,2 | P_BC_POP (3.954), P_ID (1.775) | caña de azúcar 1939: 500.199 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 1,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,3 % |
| 1860-69 | 1,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 51,3 % |
| 1870-79 | 1,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 55,8 % |
| 1880-89 | 2,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 46,4 % |
| 1890-99 | 2,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 48,6 % |
| 1900-09 | 3,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 56,1 % |
| 1910-19 | 4,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 65,0 % |
| 1920-29 | 3,5 % (0,2 %) | 7,6 % | 0,0 % (0,0 %) | 67,9 % |
| 1930-39 | 5,6 % (0,3 %) | 38,2 % | 0,0 % (0,0 %) | 70,9 % |
| 1940-49 | 20,5 % (0,3 %) | 28,6 % | 0,0 % (0,0 %) | 66,7 % |
| 1950-59 | 55,7 % (0,2 %) | 39,9 % | 0,0 % (0,0 %) | 92,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 48,6 | 29,8 % | 0,0 % | P_ID |
| plátano macho | 12,8 | 0,0 % | 0,0 % | P_ID |
| banana | 9,7 | 79,7 % | 0,0 % | P_BC_POP |
| patata | 6,3 | 43,0 % | 0,0 % | P_BC_POP |
| maíz | 5,6 | 28,6 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 51,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

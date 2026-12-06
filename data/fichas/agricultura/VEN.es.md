# Venezuela (VEN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 21,3 % de las toneladas es observado, el 26,8 % convertido y el 31,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: plátano macho (10,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 9,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 71,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 167 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1875-1960 | cultivos | 97 | entra; además candidata en 81 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 60 | entra; además candidata en 45 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical | 1899-1960 | cultivos | 55 | entra; además candidata en 295 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 10 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1924-1938 | cultivos | 9 | entra; además candidata en 9 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1950-1956 | ganado | 16 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 55 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1873-1937 | ganado | 33 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 58 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1937 | comercio | 142 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1905-1957 | comercio | 137 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Samper & Fernando (2003) | 1864-1945 | comercio | 77 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario Estadistico de Venezuela 1957-1963 | 1938-1970 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. | `02_sources_extracted/latam/venezuela/general/anuario_estadistico` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1952, 9.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 908 filas en 434 casillas; ganan 398 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 167 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 97 casillas, 1875-1960.
  - Gana IIA: 60 casillas, 1909-1945.
  - Gana LatAm Historical: 55 casillas, 1899-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 10 casillas, 1947-1960.
- Casillas de producción con más de una fuente (1850-1960): 307 de 434. Conflictos de más del 10 % con la ganadora: 58 casillas.
  - maíz 1937: gana Mitchell IHS (xls edition) (361.000 t); LatAm Historical da 164.000 t.
  - maíz 1948: gana Mitchell IHS (xls edition) (300.000 t); LatAm Historical da 387.000 t.
  - maíz 1956: gana Mitchell IHS (xls edition) (350.000 t); FAO Production Yearbook da 392.000 t.
- Casillas marcadas para revisar en la página (manual_review): 17.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 338 | 21,3 | O (338) | caña de azúcar 1956: 3.700.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 72 | 26,8 | P_BC_AZUCAR (37), P_FIBRA (35) | caña de azúcar 1943: 3.016.980 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | sisal 1952: 9.000 t; anclas: antes 1951 (FAO Production Yearbook ()), después 1953 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 157 | 9,4 | I_WAR (33), I_BRIDGE (33) | caña de azúcar 1950: 3.332.000 t; anclas: antes 1949 (FAO Production Yearbook (fao_1952)), después 1953 (FAO Production Yearbook (fao_1955)) |
| T4 | un ancla a 10 años o menos | 609 | 11,5 | P_BC_TREND (230), P_BC_POP (190) | caña de azúcar 1948: 3.332.000 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 374 | 6,7 | P_BC_POP (232), P_BC_TREND (115) | plátano macho 1950: 210.394 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.220 | 24,3 | P_BC_POP (4.153), P_NV (705) | plátano macho 1948: 196.778 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 43,6 % |
| 1870-79 | 1,7 % (0,0 %) | 3,3 % | 0,0 % (0,0 %) | 48,5 % |
| 1880-89 | 3,5 % (0,0 %) | 7,7 % | 0,0 % (0,0 %) | 68,4 % |
| 1890-99 | 2,1 % (1,6 %) | 7,9 % | 0,0 % (0,0 %) | 55,2 % |
| 1900-09 | 6,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 73,2 % |
| 1910-19 | 5,2 % (39,8 %) | 11,8 % | 0,0 % (0,0 %) | 87,2 % |
| 1920-29 | 4,2 % (56,5 %) | 24,0 % | 0,0 % (0,0 %) | 93,1 % |
| 1930-39 | 5,2 % (56,2 %) | 15,9 % | 0,0 % (0,0 %) | 89,5 % |
| 1940-49 | 15,2 % (50,3 %) | 0,0 % | 0,0 % (0,0 %) | 72,8 % |
| 1950-59 | 60,0 % (0,3 %) | 17,0 % | 10,0 % (0,0 %) | 65,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 90,0 | 22,2 % | 56,4 % | P_BC_POP |
| maíz | 19,9 | 31,2 % | 0,0 % | P_ID |
| plátano macho | 13,4 | 0,0 % | 0,0 % | P_NV |
| banana | 8,4 | 51,2 % | 0,0 % | P_BC_POP |
| coco con cáscara | 7,5 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 31,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

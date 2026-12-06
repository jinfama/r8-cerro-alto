# República Democrática del Congo (COD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 18,7 % de las toneladas es observado, el 0,6 % convertido y el 68,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: mandioca (118,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 12,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 4. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 77,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1898-1960 | cultivos | 169 | entra; además candidata en 75 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1946-1960 | cultivos | 15 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1925-1960 | cultivos | 2 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1947-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 20 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Belgian Congo | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 265 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Belgian Congo | 1915-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 190 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1959 | ganado | 52 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 77 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1919-1959 | ganado | 13 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1887-1945 | comercio | 99 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 315 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 329 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1906-1945 | comercio | 32 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| UK StatAb Foreign v2 | 1908-1908 | comercio | 1 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1948-1959 | usos del suelo | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 20 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1947, 72.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 815 filas en 570 casillas; ganan 186 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 169 casillas, 1898-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 15 casillas, 1946-1960.
  - Gana ICAC World Cotton Statistics: 2 casillas, 1925-1929.
- Casillas de producción con más de una fuente (1850-1960): 190 de 570. Conflictos de más del 10 % con la ganadora: 13 casillas.
  - fibra de algodón 1960: gana USDA Statistics Cotton (tabla_v2) (59.874 t); FAO Production Yearbook · Belgian Congo da 38.000 t.
  - café verde 1948: gana Mitchell IHS (xls edition) (19.000 t); FAO Production Yearbook · Belgian Congo da 30.500 t.
  - fibra de algodón 1959: gana USDA Statistics Cotton (tabla_v2) (54.431 t); ICAC World Cotton Statistics da 65.317 t.
- Casillas marcadas para revisar en la página (manual_review): 67.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 420 | 18,6 | O (420) | mandioca 1957: 7.794.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 44 | 0,6 | P_FIBRA (44) | algodón bruto 1960: 181.431 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 20 | 0,1 | P_AGREGADO (20) | mijo 1947: 72.000 t; anclas: antes 1946 ([sin medir]), después 1948 ([sin medir]) |
| T3 | entre dos anclas | 119 | 2,0 | I_GAP_LIN (46), I_LIN (35) | mandioca 1960: 7.946.000 t; anclas: antes 1959 (Mitchell IHS (C2 DA126)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 580 | 10,4 | P_BC_POP (216), P_BC_TREND (191) | mandioca 1945: 3.441.408 t; anclas: después 1946 (Mitchell IHS (C2 DA112)) |
| T5 | a más de 10 años, indicador probado | 513 | 24,8 | P_ID (285), P_BC_TREND (95) | mandioca 1935: 1.665.264 t; anclas: después 1946 (Mitchell IHS (C2 DA112)) |
| T6 | sin ancla o solo la población | 4.632 | 43,5 | P_BC_POP (3.554), P_ID (977) | fruto de palma 1945: 1.426.361 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 29,5 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 67,9 % |
| 1900-09 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 50,8 % |
| 1910-19 | 2,9 % (0,0 %) | 2,1 % | 0,0 % (0,0 %) | 32,5 % |
| 1920-29 | 5,4 % (0,3 %) | 22,0 % | 0,0 % (0,0 %) | 76,5 % |
| 1930-39 | 4,7 % (1,6 %) | 53,2 % | 0,0 % (0,0 %) | 71,8 % |
| 1940-49 | 32,4 % (1,6 %) | 5,6 % | 0,0 % (10,0 %) | 70,0 % |
| 1950-59 | 69,7 % (1,3 %) | 35,1 % | 0,0 % (30,0 %) | 91,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 233,7 | 37,6 % | 0,0 % | P_ID |
| fruto de palma | 133,4 | 0,0 % | 0,0 % | P_BC_POP |
| plátano macho | 65,8 | 0,0 % | 0,0 % | P_NV |
| maíz | 26,3 | 36,0 % | 0,0 % | P_ID |
| boniato | 26,0 | 18,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `FAO-CONGO-LABEL` (OPEN): Anuarios FAO ya cargados: 524 filas con el rótulo «Congo» sin más van a Brazzaville (COG) y podrían ser el Congo belga (COD)
- A más de 10 años de una cifra (T5-T6): 68,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

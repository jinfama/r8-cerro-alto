# Côte d’Ivoire (CIV) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,3 % de las toneladas es observado, el 0,0 % convertido y el 69,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: ñame (38,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 16,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1914-1960 | cultivos | 119 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 52 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French Ivory Coast | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 37 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ICAC World Cotton Statistics | 1960-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| IIA | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 38 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Ivory Coast | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 118 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1955-1955 | ganado | 3 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1944 | ganado | 86 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1948-1959 | ganado | 20 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1891-1956 | comercio | 144 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1954-1959 | comercio | 38 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 208 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1913-1928 | comercio | 15 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 45 casillas, 0,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1952, 150.503 t (P_AGREGADO), reparto de French West Africa 1952: 2.078.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 430 filas en 354 casillas; ganan 119 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 119 casillas, 1914-1960.
- Casillas de producción con más de una fuente (1850-1960): 75 de 354. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 23.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 234 | 16,8 | O (234) | ñame 1960: 1.900.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 9 | 0,0 | P_FIBRA (9) | algodón bruto 1959: 4.796 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 45 | 0,6 | P_AGREGADO (45) | boniato 1952: 150.503 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 46 | 0,7 | I_WAR (18), I_BRIDGE (16) | maíz 1937: 182.916 t; anclas: antes 1936 ([sin medir]), después 1946 (Mitchell IHS (C2 AF112)) |
| T4 | un ancla a 10 años o menos | 473 | 12,7 | P_BC_TREND (240), P_ID (122) | ñame 1949: 761.723 t; anclas: después 1950 (Mitchell IHS (C2 AH116)) |
| T5 | a más de 10 años, indicador probado | 541 | 46,3 | P_BC_POP (162), P_BC_TREND (128) | ñame 1939: 642.705 t; anclas: después 1950 (Mitchell IHS (C2 AH116)) |
| T6 | sin ancla o solo la población | 4.980 | 22,9 | P_BC_POP (4.375), P_ID (502) | fruto de palma 1945: 163.007 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 12,7 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 49,4 % |
| 1910-19 | 0,0 % (0,0 %) | 8,0 % | 0,0 % (0,0 %) | 31,7 % |
| 1920-29 | 0,4 % (0,1 %) | 61,4 % | 0,0 % (0,0 %) | 48,4 % |
| 1930-39 | 8,9 % (0,0 %) | 44,4 % | 0,0 % (0,0 %) | 67,5 % |
| 1940-49 | 17,9 % (0,0 %) | 11,4 % | 0,0 % (0,0 %) | 48,2 % |
| 1950-59 | 65,6 % (0,0 %) | 11,9 % | 0,0 % (0,0 %) | 66,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| ñame | 60,0 | 24,7 % | 0,0 % | P_BC_POP |
| mandioca | 39,3 | 21,6 % | 0,0 % | P_ID |
| plátano macho | 23,3 | 0,0 % | 0,0 % | P_BC_CESTA |
| fruto de palma | 12,9 | 0,0 % | 0,0 % | P_BC_POP |
| taro | 6,1 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 69,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

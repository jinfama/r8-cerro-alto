# Benín (BEN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 6,2 % de las toneladas es observado, el 0,0 % convertido y el 74,4 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: ñame (25,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 79,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1929-1960 | cultivos | 31 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1960-1960 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1946-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 50 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French Dahomey | 1956-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 11 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 38 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Dahomey | 1926-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 101 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1952-1955 | ganado | 4 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 102 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1943-1959 | ganado | 15 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1884-1956 | comercio | 142 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1957-1959 | comercio | 25 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 251 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 41 casillas, 1,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1952, 255.705 t (P_AGREGADO), reparto de French West Africa 1952: 2.078.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 235 filas en 215 casillas; ganan 32 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 31 casillas, 1929-1960.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 20 de 215. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 104 | 4,7 | O (104) | mandioca 1952: 693.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 7 | 0,0 | P_FIBRA (7) | algodón bruto 1929: 4.813 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 41 | 1,4 | P_AGREGADO (41) | boniato 1952: 255.705 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 50 | 0,9 | P_PROXY (31), I_LIN (11) | maíz 1951: 181.000 t; anclas: antes 1947 (Mitchell IHS (C2 G113)), después 1952 (Mitchell IHS (C2 G119)) |
| T4 | un ancla a 10 años o menos | 405 | 18,5 | P_BC_TREND (167), P_BC_POP (107) | mandioca 1953: 693.000 t; anclas: antes 1952 (Mitchell IHS (C2 H119)), después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 360 | 27,1 | P_BC_POP (144), P_BC_CESTA (97) | ñame 1950: 444.616 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.473 | 47,3 | P_BC_POP (2.822), P_ID (444) | fruto de palma 1945: 247.944 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 13,5 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 87,8 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 89,1 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 96,2 % |
| 1920-29 | 1,8 % (0,1 %) | 7,7 % | 0,0 % (0,0 %) | 95,6 % |
| 1930-39 | 13,9 % (0,1 %) | 12,8 % | 0,0 % (0,0 %) | 96,8 % |
| 1940-49 | 10,9 % (0,0 %) | 3,8 % | 0,0 % (0,0 %) | 88,1 % |
| 1950-59 | 15,7 % (0,0 %) | 6,9 % | 0,0 % (0,0 %) | 94,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| ñame | 30,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| mandioca | 18,8 | 3,7 % | 0,0 % | P_BC_POP |
| fruto de palma | 18,4 | 0,0 % | 0,0 % | P_BC_POP |
| maíz | 12,2 | 32,4 % | 0,0 % | P_ID |
| boniato | 9,4 | 13,3 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 74,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

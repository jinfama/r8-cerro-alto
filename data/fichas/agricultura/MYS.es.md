# Malasia (MYS) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,7 % de las toneladas es observado, el 0,0 % convertido y el 70,8 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (34,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 5,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1950-1960 | cultivos | 16 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · British Malaya | 1946-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 29 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · British North Borneo | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 65 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · British Sarawak | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 22 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Federation of Malaya | 1947-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 73 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Federated Malay States | 1909-1928 | cultivos | 0 | no gana en ninguna casilla: candidata en 27 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · British Malaya | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 23 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · British North Borneo | 1914-1938 | cultivos | 0 | no gana en ninguna casilla: candidata en 43 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · British Sarawak | 1930-1938 | cultivos | 0 | no gana en ninguna casilla: candidata en 14 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1950-1958 | ganado | 24 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Samper & Fernando (2003) | 1888-1910 | comercio | 20 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British Straits Settlements»: cifra impresa de producción en 7 años (1922-1929) y 1 productos; sucesores: SGP; MYS.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 312 filas en 201 casillas; ganan 16 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 16 casillas, 1950-1960.
- Casillas de producción con más de una fuente (1850-1960): 69 de 201. Conflictos de más del 10 % con la ganadora: 10 casillas.
  - arroz 1960: gana Mitchell IHS (xls edition) (975.000 t); FAO Production Yearbook · British Sarawak da 109.000 t.
  - arroz 1959: gana Mitchell IHS (xls edition) (903.000 t); FAO Production Yearbook · British North Borneo da 66.000 t.
  - arroz 1950: gana Mitchell IHS (xls edition) (714.000 t); FAO Production Yearbook · British North Borneo da 47.000 t.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 16 | 5,7 | O (16) | arroz 1960: 975.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 5 | 0,9 | I_LIN (5) | banana 1960: 361.500 t; anclas: antes 1959 (Mitchell IHS (C6 R63)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 421 | 22,6 | P_BC_TREND (250), P_BC_POP (130) | coco con cáscara 1960: 1.220.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 217 | 17,7 | P_BC_TREND (125), P_BC_POP (90) | arroz 1939: 644.573 t; anclas: después 1950 (Mitchell IHS (C2 BB135)) |
| T6 | sin ancla o solo la población | 5.138 | 53,1 | P_BC_POP (3.996), P_ID (1.142) | coco con cáscara 1950: 914.130 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 17,2 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 31,7 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 23,3 % |
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 21,4 % (0,0 %) | 3,3 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| coco con cáscara | 45,0 | 0,0 % | 0,0 % | P_ID |
| arroz | 39,7 | 20,5 % | 0,0 % | P_BC_POP |
| caucho natural | 20,3 | 0,0 % | 0,0 % | P_ID |
| banana | 9,7 | 12,4 % | 0,0 % | P_BC_POP |
| fruto de palma | 9,6 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 70,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Sri Lanka (LKA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,2 % de las toneladas es observado, el 0,0 % convertido y el 67,0 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (101,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 55,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 71,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1850-1960 | cultivos | 220 | entra; además candidata en 20 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| mulhall_dictionary_statistics_1899 | 1855-1885 | cultivos | 3 | entra | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook · Ceylon | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 175 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Ceylon | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 160 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 102 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 146 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1890-1952 | ganado | 108 | entra | `02_sources_extracted/multidomain/mitchell` |
| Statistical Abstract British Commonwealth | 1867-1898 | ganado | 73 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| FAO Trade Yearbook | 1946-1959 | comercio | 158 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 267 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 19 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1854-1898 | comercio | 86 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1854-1917 | comercio | 395 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Samper & Fernando (2003) | 1883-1902 | comercio | 17 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 578 filas en 478 casillas; ganan 223 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 220 casillas, 1850-1960.
  - Gana mulhall_dictionary_statistics_1899: 3 casillas, 1855-1885.
- Casillas de producción con más de una fuente (1850-1960): 100 de 478. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 26.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 430 | 17,2 | O (430) | arroz 1960: 876.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 12 | 0,0 | P_FIBRA (12) | algodón bruto 1960: 3.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 82 | 1,4 | I_LIN (24), I_FORMA (22) | arroz 1949: 358.000 t; anclas: antes 1948 ([sin medir]), después 1950 (Mitchell IHS (C2 BV135)) |
| T4 | un ancla a 10 años o menos | 522 | 14,5 | P_BC_TREND (221), P_BC_POP (134) | coco con cáscara 1960: 1.948.950 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 666 | 10,2 | P_BC_POP (237), P_ID (204) | coco con cáscara 1950: 1.880.427 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.186 | 56,8 | P_BC_POP (3.227), P_ID (881) | coco con cáscara 1945: 1.811.461 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 13,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 58,8 % |
| 1860-69 | 11,4 % (0,0 %) | 5,6 % | 0,0 % (0,0 %) | 69,1 % |
| 1870-79 | 8,4 % (0,0 %) | 44,3 % | 0,0 % (0,0 %) | 66,3 % |
| 1880-89 | 11,8 % (0,0 %) | 55,0 % | 0,0 % (0,0 %) | 73,4 % |
| 1890-99 | 16,2 % (0,0 %) | 56,9 % | 0,0 % (0,0 %) | 80,1 % |
| 1900-09 | 16,8 % (0,0 %) | 66,7 % | 0,0 % (0,0 %) | 84,4 % |
| 1910-19 | 15,5 % (0,0 %) | 56,5 % | 0,0 % (0,0 %) | 68,7 % |
| 1920-29 | 15,9 % (0,0 %) | 47,3 % | 0,0 % (0,0 %) | 72,4 % |
| 1930-39 | 6,9 % (0,0 %) | 52,1 % | 0,0 % (0,0 %) | 72,6 % |
| 1940-49 | 13,7 % (0,0 %) | 59,0 % | 10,0 % (0,0 %) | 51,2 % |
| 1950-59 | 33,6 % (0,0 %) | 92,4 % | 30,0 % (0,0 %) | 83,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| coco con cáscara | 120,8 | 0,0 % | 0,0 % | P_ID |
| arroz | 29,2 | 80,5 % | 0,0 % | P_ID |
| copra | 13,4 | 20,1 % | 0,0 % | P_BC_POP |
| mandioca | 12,9 | 18,7 % | 0,0 % | P_ID |
| plátano macho | 12,3 | 0,0 % | 0,0 % | I_NV |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 67,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Bolivia (BOL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 15,9 % de las toneladas es observado, el 0,3 % convertido y el 59,3 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: patata (11,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 17,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 12,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 84 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| LatAm Historical | 1922-1960 | cultivos | 74 | entra; además candidata en 152 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Mitchell IHS (xls edition) | 1923-1960 | cultivos | 52 | entra; además candidata en 33 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1926-1945 | cultivos | 43 | entra; además candidata en 7 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1953 | ganado | 17 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1939 | ganado | 70 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1928-1959 | ganado | 16 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 19 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 68 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1914-1952 | comercio | 35 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| UK StatAb Foreign v2 | 1910-1912 | comercio | 7 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| I Censo Agropecuario 1950 (MACA-INE-FAO) | 1950 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Está en la capa original de América Latina, pero aún sin ninguna cifra aceptada. | `02_sources_extracted/latam/bolivia/agriculture/censo_agropecuario_1950` |
| INE (Bolivia): estadísticas agrícolas por departamento, superficie, pr | 1983-2025 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 61.702 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/bolivia/agriculture/estadisticas_agricolas_ine` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1947, 50.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 457 filas en 261 casillas; ganan 253 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 84 casillas, 1946-1960.
  - Gana LatAm Historical: 74 casillas, 1922-1959.
  - Gana Mitchell IHS (xls edition): 52 casillas, 1923-1960.
  - Gana IIA: 43 casillas, 1926-1945.
- Casillas de producción con más de una fuente (1850-1960): 155 de 261. Conflictos de más del 10 % con la ganadora: 20 casillas.
  - patata 1945: gana IIA (402.500 t); Mitchell IHS (xls edition) da 82.000 t.
  - patata 1960: gana Mitchell IHS (xls edition) (500.000 t); FAO Production Yearbook da 189.000 t.
  - maíz 1959: gana FAO Production Yearbook (100.000 t); Mitchell IHS (xls edition) da 200.000 t.
- Casillas marcadas para revisar en la página (manual_review): 23.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 247 | 15,9 | O (247) | maíz 1931: 710.000 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 5 | 0,3 | P_FIBRA (5) | algodón bruto 1935: 193.976 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | limón y lima 1947: 50.000 t; anclas: después 1948 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 205 | 4,6 | P_PROXY (69), I_LIN (49) | caña de azúcar 1960: 551.000 t; anclas: antes 1959 (FAO Production Yearbook ()), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 713 | 19,9 | P_BC_TREND (210), P_BC_POP (201) | maíz 1933: 660.000 t; anclas: antes 1932 (IIA (iia_1933)), después 1944 (Mitchell IHS (C2 L79)) |
| T5 | a más de 10 años, indicador probado | 401 | 5,6 | P_BC_ANALOG (113), P_ID (107) | algodón bruto 1937: 196.574 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.865 | 53,7 | P_BC_POP (4.467), P_ID (791) | patata 1912: 244.112 t; anclas: después 1923 (Mitchell IHS (C2 N58)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,4 % |
| 1910-19 | 0,0 % (0,0 %) | 7,8 % | 0,0 % (0,0 %) | 47,0 % |
| 1920-29 | 38,8 % (0,0 %) | 33,4 % | 0,0 % (0,0 %) | 39,5 % |
| 1930-39 | 20,8 % (1,8 %) | 40,9 % | 0,0 % (0,0 %) | 33,5 % |
| 1940-49 | 29,2 % (0,0 %) | 20,2 % | 0,0 % (0,0 %) | 5,2 % |
| 1950-59 | 35,4 % (0,0 %) | 20,9 % | 0,0 % (0,0 %) | 17,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 25,6 | 28,6 % | 0,0 % | P_BC_POP |
| maíz | 24,0 | 27,6 % | 0,0 % | P_BC_POP |
| banana | 8,1 | 2,5 % | 0,0 % | P_ID |
| cebada | 7,5 | 14,6 % | 0,0 % | P_BC_TIERRA |
| caña de azúcar | 5,9 | 18,6 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 59,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Portugal (PRT) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 42,9 % de las toneladas es observado, el 13,0 % convertido y el 30,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: otras hortalizas frescas n.c.o.p. (23,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 12,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 72,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1845-1960 | cultivos | 316 | entra; además candidata en 487 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1911-1960 | cultivos | 266 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 157 | entra; además candidata en 94 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1945 | cultivos | 87 | entra; además candidata en 191 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| mulhall_dictionary_statistics_1899 | 1836-1888 | cultivos | 3 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| Anderson-Pinilla | 1850-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 66 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1933-1959 | ganado | 40 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1940 | ganado | 44 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1934-1934 | ganado | 1 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1851-1924 | comercio | 71 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1903-1959 | comercio | 1.108 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 272 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 169 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1871-1896 | comercio | 65 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1871-1912 | comercio | 201 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1960, 8.926 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.723 filas en 942 casillas; ganan 829 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 316 casillas, 1850-1960.
  - Gana Mitchell IHS (xls edition): 266 casillas, 1911-1960.
  - Gana FAO Production Yearbook: 157 casillas, 1946-1960.
  - Gana IIA: 87 casillas, 1915-1945.
  - Gana mulhall_dictionary_statistics_1899: 3 casillas, 1876-1888.
- Casillas de producción con más de una fuente (1850-1960): 470 de 942. Conflictos de más del 10 % con la ganadora: 49 casillas.
  - trigo 1932: gana IIA (647.502 t); Mitchell IHS (xls edition) da 151.000 t.
  - uva 1951: gana FAO Production Yearbook (1.390.000 t); Europe Historical da 910.000 t.
  - maíz 1950: gana FAO Production Yearbook (430.000 t); Mitchell IHS (xls edition) da 688.000 t.
- Casillas marcadas para revisar en la página (manual_review): 143.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 828 | 42,9 | O (828) | uva 1954: 1.792.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 77 | 13,0 | P_WINE (77) | uva 1944: 2.175.983 t; anclas: antes 1939 (IIA (iia_1945)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 4 | 0,0 | P_AGREGADO (4) | limón y lima 1960: 8.926 t; anclas: antes 1959 (FAO Production Yearbook ()), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 125 | 5,9 | I_LIN (59), I_GAP_LIN (23) | aceituna 1938: 802.700 t; anclas: antes 1937 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 778 | 8,0 | P_BC_POP (254), P_ID (206) | aceituna 1948: 694.000 t; anclas: antes 1945 (PI_COMPILATION:EUROPE_HISTORICAL), después 1949 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 699 | 11,6 | P_BC_POP (258), P_ID (148) | uva 1909: 990.724 t; anclas: después 1930 (IIA (iia_1933)) |
| T6 | sin ancla o solo la población | 6.449 | 18,6 | P_BC_POP (3.890), P_ID (1.953) | aceituna 1918: 362.425 t; anclas: después 1931 (PI_COMPILATION:EUROPE_HISTORICAL) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 38,0 % (18,1 %) | 0,0 % | 0,0 % (0,0 %) | 26,2 % |
| 1860-69 | 24,1 % (13,3 %) | 0,0 % | 0,0 % (0,0 %) | 36,4 % |
| 1870-79 | 5,2 % (16,7 %) | 0,0 % | 0,0 % (0,0 %) | 80,8 % |
| 1880-89 | 16,0 % (20,6 %) | 0,0 % | 0,0 % (0,0 %) | 84,7 % |
| 1890-99 | 7,8 % (9,4 %) | 0,0 % | 0,0 % (0,0 %) | 76,7 % |
| 1900-09 | 21,8 % (15,3 %) | 0,0 % | 0,0 % (0,0 %) | 67,2 % |
| 1910-19 | 22,3 % (23,0 %) | 0,0 % | 0,0 % (0,0 %) | 71,9 % |
| 1920-29 | 36,5 % (25,7 %) | 22,4 % | 0,0 % (0,0 %) | 77,4 % |
| 1930-39 | 69,5 % (3,6 %) | 19,8 % | 0,0 % (0,0 %) | 74,6 % |
| 1940-49 | 52,5 % (19,5 %) | 17,6 % | 0,0 % (0,0 %) | 68,0 % |
| 1950-59 | 77,9 % (0,0 %) | 48,9 % | 0,0 % (0,0 %) | 77,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| uva | 85,0 | 35,2 % | 56,1 % | I_SRC |
| maíz | 43,4 | 65,8 % | 0,0 % | I_LIN |
| patata | 36,3 | 86,3 % | 0,0 % | P_ID |
| aceituna | 34,1 | 36,1 % | 0,0 % | P_BC_POP |
| trigo | 31,2 | 88,5 % | 0,0 % | I_LIN |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 30,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

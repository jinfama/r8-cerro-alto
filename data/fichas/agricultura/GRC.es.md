# Grecia (GRC) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 35,5 % de las toneladas es observado, el 7,6 % convertido y el 47,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: tomate (17,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 50,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 3 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 51,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 353 | entra; además candidata en 112 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1911-1960 | cultivos | 246 | entra; además candidata en 135 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1911-1945 | cultivos | 245 | entra; además candidata en 201 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical | 1911-1960 | cultivos | 72 | entra; además candidata en 779 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Anderson-Pinilla | 1860-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 59 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| IIA · Italian Dodecanese Islands | 1928-1939 | cultivos | 0 | no gana en ninguna casilla: candidata en 78 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 119 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1944 | ganado | 188 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1860-1959 | ganado | 44 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1857-1924 | comercio | 68 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1892-1959 | comercio | 447 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 151 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 109 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1858-1959 | comercio | 67 | entra | `02_sources_extracted/multidomain/mitchell` |
| UK StatAb Foreign | 1860-1875 | comercio | 81 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1860-1875 | comercio | 63 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Autoridad Estadística Helénica (ELSTAT): tablas de olivar consultadas  | — | sin módulo | 0 | no entra: Tenemos la fuente y la base la tiene anotada, pero falta el programa que la lea. | `01_sources_digital/elstat` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 6 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1960, 79.635 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.312 filas en 1.074 casillas; ganan 932 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 353 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 246 casillas, 1911-1960.
  - Gana IIA: 245 casillas, 1911-1945.
  - Gana Europe Historical: 72 casillas, 1911-1959.
  - Gana USDA Statistics Cotton (tabla_v2): 16 casillas, 1945-1960.
- Casillas de producción con más de una fuente (1850-1960): 788 de 1.074. Conflictos de más del 10 % con la ganadora: 129 casillas.
  - uva 1949: gana FAO Production Yearbook (233.000 t); Europe Historical da 1.233.000 t.
  - trigo 1937: gana Mitchell IHS (xls edition) (818.000 t); IIA · Italian Dodecanese Islands da 2.100 t.
  - trigo 1933: gana Mitchell IHS (xls edition) (773.000 t); IIA · Italian Dodecanese Islands da 3.600 t.
- Casillas marcadas para revisar en la página (manual_review): 59.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 845 | 35,4 | O (845) | trigo 1958: 1.786.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 96 | 7,6 | P_FIBRA (48), P_WINE (48) | uva 1927: 1.963.219 t; anclas: antes 1923 (PI_COMPILATION:EUROPE_HISTORICAL), después 1946 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 6 | 0,0 | P_AGREGADO (6) | limón y lima 1960: 79.635 t; anclas: antes 1959 (FAO Production Yearbook ()), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 112 | 1,6 | I_WAR (52), I_LIN (23) | trigo 1944: 476.442 t; anclas: antes 1943 (IIA (iia_1945)), después 1945 (Mitchell IHS (C2 B1230)) |
| T4 | un ancla a 10 años o menos | 891 | 8,2 | P_BC_TREND (288), P_BC_POP (262) | trigo 1908: 356.441 t; anclas: después 1911 (Mitchell IHS (C2 B1201)) |
| T5 | a más de 10 años, indicador probado | 1.138 | 14,5 | P_BC_ANALOG (432), P_BC_POP (380) | trigo 1899: 365.065 t; anclas: después 1911 (Mitchell IHS (C2 B1201)) |
| T6 | sin ancla o solo la población | 7.155 | 32,6 | P_BC_POP (4.521), P_ID (1.991) | tomate 1937: 273.157 t; anclas: después 1953 (FAO Production Yearbook (fao_1955)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 9,3 % |
| 1860-69 | 0,0 % (1,3 %) | 5,4 % | 0,0 % (0,0 %) | 24,6 % |
| 1870-79 | 0,0 % (1,2 %) | 0,0 % | 0,0 % (0,0 %) | 26,0 % |
| 1880-89 | 0,0 % (1,9 %) | 0,0 % | 0,0 % (0,0 %) | 5,4 % |
| 1890-99 | 0,0 % (6,3 %) | 6,2 % | 0,0 % (0,0 %) | 38,4 % |
| 1900-09 | 0,0 % (5,5 %) | 0,0 % | 0,0 % (0,0 %) | 67,5 % |
| 1910-19 | 23,4 % (19,3 %) | 49,3 % | 0,0 % (0,0 %) | 63,0 % |
| 1920-29 | 34,9 % (16,2 %) | 100,0 % | 0,0 % (0,0 %) | 84,9 % |
| 1930-39 | 46,7 % (15,0 %) | 100,0 % | 0,0 % (0,0 %) | 84,2 % |
| 1940-49 | 42,5 % (8,4 %) | 44,5 % | 0,0 % (0,0 %) | 23,8 % |
| 1950-59 | 78,8 % (2,1 %) | 100,0 % | 30,0 % (0,0 %) | 69,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 49,4 | 64,8 % | 0,0 % | P_BC_ANALOG |
| uva | 44,1 | 31,4 % | 47,1 % | I_SRC |
| tomate | 24,0 | 13,5 % | 0,0 % | P_BC_POP |
| sandía | 17,7 | 0,0 % | 0,0 % | P_BC_POP |
| maíz | 15,2 | 64,8 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- `CULTIVOS-FRONTERA-EPOCA-1511` (IN_PROGRESS): Cultivos: cifras en la frontera de cada época (Rumanía, Serbia, Polonia, Bulgaria, Grecia antes de 1913) a frontera de hoy; primer bloque de la versión siguient
- `CULTIVOS-ACEITUNA-GRECIA` (OPEN): Cultivos: la aceituna de Grecia 1911-1949 queda entre la mitad y la octava parte de su aceite (baja)
- A más de 10 años de una cifra (T5-T6): 47,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

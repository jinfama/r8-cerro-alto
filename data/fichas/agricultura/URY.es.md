# Uruguay (URY) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 65,5 % de las toneladas es observado, el 1,1 % convertido y el 20,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: boniato (1,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 34,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 48,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1946 | cultivos | 283 | entra; además candidata en 81 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 215 | entra; además candidata en 32 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1892-1960 | cultivos | 112 | entra; además candidata en 229 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Anuario Estadistico de Uruguay | 1892-1930 | cultivos | 103 | entra; además candidata en 52 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/uruguay/general/anuario_estadistico` |
| LatAm Historical | 1898-1960 | cultivos | 60 | entra; además candidata en 632 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Anderson-Pinilla | 1860-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 48 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1937-1959 | ganado | 39 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1943 | ganado | 75 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1860-1957 | ganado | 43 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 185 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 308 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1903-1956 | comercio | 233 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| UK StatAb Foreign v2 | 1901-1912 | comercio | 65 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Censo General Agropecuario 2011, resultados definitivos, vol. 1 | 2011 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/uruguay/agriculture/censo_general_agropecuario_2011` |
| DIEA-MGAP, Censo General Agropecuario 2011 resumido por área de enumer | 2011 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/uruguay/agriculture/censo_general_agropecuario_2011_areas_enumeracion` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 7 casillas, 0,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1943, 26.266 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.847 filas en 829 casillas; ganan 773 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 283 casillas, 1909-1946.
  - Gana FAO Production Yearbook: 215 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 112 casillas, 1892-1960.
  - Gana Anuario Estadistico de Uruguay: 103 casillas, 1892-1930.
  - Gana LatAm Historical: 60 casillas, 1898-1959.
- Casillas de producción con más de una fuente (1850-1960): 639 de 829. Conflictos de más del 10 % con la ganadora: 88 casillas.
  - maíz 1916: gana IIA (116.943 t); Anuario Estadistico de Uruguay da 289.108 t. → `CULTIVOS-CAMPANA-ANUARIOS-ARG-URY`, `CULTIVOS-CAMPANA-D6-GLOBAL`
  - maíz 1930: gana IIA (52.895 t); Mitchell IHS (xls edition) da 182.000 t.
  - maíz 1958: gana FAO Production Yearbook (170.000 t); Mitchell IHS (xls edition) da 276.000 t.
- Casillas marcadas para revisar en la página (manual_review): 41.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 766 | 65,3 | O (766) | trigo 1954: 854.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 13 | 1,1 | P_WINE (13) | uva 1953: 154.352 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1954 (FAO Production Yearbook (fao_1955)) |
| T2 | reparto de un país impreso de su época | 7 | 0,2 | P_AGREGADO (7) | naranja 1943: 26.266 t; anclas: antes 1942 (PI_COMPILATION:LATAM_HISTORICAL), después 1944 (PI_COMPILATION:LATAM_HISTORICAL) |
| T3 | entre dos anclas | 156 | 5,1 | I_LIN (60), P_PROXY (28) | trigo 1895: 245.000 t; anclas: antes 1894 (Mitchell IHS (C2 AQ29)), después 1898 (Mitchell IHS (C2 AQ33)) |
| T4 | un ancla a 10 años o menos | 563 | 7,8 | P_BC_POP (225), P_ID (204) | trigo 1891: 91.000 t; anclas: después 1892 (Mitchell IHS (C2 AQ27)) |
| T5 | a más de 10 años, indicador probado | 724 | 10,1 | P_BC_POP (239), P_ID (234) | trigo 1881: 61.033 t; anclas: después 1892 (Mitchell IHS (C2 AQ27)) |
| T6 | sin ancla o solo la población | 2.964 | 10,4 | P_BC_POP (1.979), P_ID (946) | mandarina 1915: 34.467 t; anclas: después 1926 (IIA (iia_1929)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,3 %) | 4,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 24,3 % (0,4 %) | 29,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 55,8 % (0,7 %) | 61,0 % | 0,0 % (0,0 %) | 54,2 % |
| 1910-19 | 67,8 % (0,0 %) | 18,1 % | 0,0 % (0,0 %) | 33,3 % |
| 1920-29 | 70,0 % (0,0 %) | 25,6 % | 0,0 % (0,0 %) | 59,5 % |
| 1930-39 | 70,5 % (1,0 %) | 40,4 % | 0,0 % (0,0 %) | 77,7 % |
| 1940-49 | 76,0 % (0,9 %) | 39,2 % | 0,0 % (0,0 %) | 46,3 % |
| 1950-59 | 83,2 % (2,8 %) | 64,7 % | 0,0 % (0,0 %) | 65,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 22,5 | 86,8 % | 0,0 % | P_BC_POP |
| maíz | 10,3 | 81,8 % | 0,0 % | P_BC_TIERRA |
| uva | 4,3 | 77,9 % | 17,7 % | I_SRC |
| linaza | 3,3 | 99,9 % | 0,0 % | P_BC_POP |
| naranja | 2,9 | 28,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-CAMPANA-D6-GLOBAL` (OPEN): Cultivos: portar a la global la corrección del año de campaña de LATAM (D6, Argentina y Uruguay)
- `CULTIVOS-CAMPANA-ANUARIOS-ARG-URY` (OPEN): Cultivos: los anuarios nacionales de Argentina y Uruguay, del primer año de la campaña al año de la cosecha
- `GANADO-URUGUAY-1862-1896` (OPEN): Ganado: vacunos y ovinos de Uruguay de 1862 y 1870-1896 (Travieso 2020, Narbondo 2022), que llegaron al paper green_divergence
- A más de 10 años de una cifra (T5-T6): 20,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

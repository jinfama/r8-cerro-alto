# México (MEX) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 71,0 % de las toneladas es observado, el 2,3 % convertido y el 18,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1890. Lo más débil: maíz (45,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 9,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 40,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Estadisticas Historicas de Mexico (INEGI) | 1891-1960 | cultivos | 661 | entra; además candidata en 425 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/mexico/general/estadisticas_historicas_mexico` |
| FAO Production Yearbook | 1946-1960 | cultivos | 360 | entra; además candidata en 124 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| LatAm Historical | 1897-1960 | cultivos | 347 | entra; además candidata en 1444 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Mitchell IHS (xls edition) | 1877-1960 | cultivos | 325 | entra; además candidata en 277 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Anuario Estadistico de los Estados Unidos Mexicanos | 1897-1960 | cultivos | 181 | entra; además candidata en 336 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/mexico/general/anuario_estadistico_estados_unidos_mexicanos` |
| IIA | 1909-1946 | cultivos | 144 | entra; además candidata en 323 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 7 | entra; además candidata en 25 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Anderson-Pinilla | 1860-1924 | cultivos | 0 | no gana en ninguna casilla: candidata en 56 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| DGE, Tercer Censo Agrícola Ganadero y Ejidal 1950 | 1950-1950 | ganado | 7 | entra | — |
| FAO Production Yearbook | 1939-1949 | ganado | 25 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1940 | ganado | 56 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1900-1945 | ganado | 6 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1955-1956 | comercio | 2 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 314 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 246 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1902-1959 | comercio | 380 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1882-1945 | comercio | 37 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1852-1945 | comercio | 64 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| UK StatAb Foreign v2 | 1901-1912 | comercio | 86 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario Estadistico de la Republica Mexicana (DGE/Penafiel) | 1893-1903 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 10 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/mexico/general/anuario_estadistico_republica_mexicana` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 5.035 filas en 2.153 casillas; ganan 2.025 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Estadisticas Historicas de Mexico (INEGI): 661 casillas, 1891-1960.
  - Gana FAO Production Yearbook: 360 casillas, 1946-1960.
  - Gana LatAm Historical: 347 casillas, 1897-1960.
  - Gana Mitchell IHS (xls edition): 325 casillas, 1877-1960.
  - Gana Anuario Estadistico de los Estados Unidos Mexicanos: 181 casillas, 1899-1960.
- Casillas de producción con más de una fuente (1850-1960): 1.482 de 2.153. Conflictos de más del 10 % con la ganadora: 227 casillas.
  - maíz 1907: gana Mitchell IHS (xls edition) (1.572.000 t); LatAm Historical da 5.075.085 t. → `SUBNAC-CUADRE-MEX-1959`
  - caña de azúcar 1953: gana FAO Production Yearbook (8.552.000 t); LatAm Historical da 11.681.569 t.
  - maíz 1910: gana Estadisticas Historicas de Mexico (INEGI) (4.705.789 t); Mitchell IHS (xls edition) da 2.059.000 t. → `SUBNAC-CUADRE-MEX-1959`
- Casillas marcadas para revisar en la página (manual_review): 78.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.924 | 71,0 | O (1.924) | caña de azúcar 1960: 17.863.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 82 | 2,3 | P_FIBRA (62), P_WINE (20) | algodón bruto 1958: 1.503.449 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 358 | 1,5 | P_PROXY (102), I_FORMA (86) | maíz 1909: 3.692.394 t; anclas: antes 1908 (Mitchell IHS (C2 Y93)), después 1910 (NATIONAL_OFFICIAL:MEX:INEGI_EHM) |
| T4 | un ancla a 10 años o menos | 1.051 | 7,0 | P_ID (304), P_BC_POP (287) | caña de azúcar 1899: 2.342.635 t; anclas: antes 1898 (PI_COMPILATION:LATAM_HISTORICAL), después 1900 (NATIONAL_OFFICIAL:MEX:INEGI_EHM) |
| T5 | a más de 10 años, indicador probado | 978 | 7,9 | P_BC_ANALOG (305), P_ID (218) | maíz 1882: 1.600.501 t; anclas: después 1893 (NATIONAL_OFFICIAL:MEX:INEGI_EHM) |
| T6 | sin ancla o solo la población | 7.364 | 10,3 | P_BC_POP (5.825), P_ID (1.336) | caña de azúcar 1881: 970.135 t; anclas: después 1892 (NATIONAL_OFFICIAL:MEX:INEGI_EHM) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,3 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,6 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,4 % |
| 1890-99 | 57,1 % (0,5 %) | 0,0 % | 0,0 % (0,0 %) | 5,9 % |
| 1900-09 | 78,7 % (2,1 %) | 1,7 % | 0,0 % (0,0 %) | 35,2 % |
| 1910-19 | 75,2 % (1,5 %) | 0,0 % | 0,0 % (0,0 %) | 31,9 % |
| 1920-29 | 82,8 % (1,8 %) | 15,7 % | 0,0 % (0,0 %) | 28,8 % |
| 1930-39 | 89,6 % (1,9 %) | 20,1 % | 0,0 % (0,0 %) | 52,0 % |
| 1940-49 | 90,3 % (2,2 %) | 25,6 % | 0,0 % (0,0 %) | 44,3 % |
| 1950-59 | 89,7 % (4,4 %) | 4,4 % | 10,0 % (0,0 %) | 61,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 366,0 | 87,8 % | 0,0 % | P_ID |
| maíz | 237,3 | 72,1 % | 0,0 % | P_BC_POP |
| trigo | 37,0 | 77,9 % | 0,0 % | P_BC_ANALOG |
| algodón bruto | 24,0 | 0,0 % | 85,0 % | P_BC_POP |
| cebada | 22,0 | 41,5 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- `SUBNAC-CUADRE-MEX-1959` (OPEN): Subnacional: el maíz de México de 1959 suma 7,05 Mt en los estados frente a 5,56 Mt del nacional (+26,7 %)
- `GANADO-CENSOS-BRA-MEX` (IN_PROGRESS): Ganado: Brasil y México de los años 50 llevados a sus censos en lugar del Anuario FAO; Tailandia
- `CULTIVOS-MEX-CEBADA-1914-1919` (OPEN): Cultivos: superficie de cebada de México de 1914-1919, unos 3 Mha al año frente a 0,56-0,61 en 1910-1912 (¿×10 en la entrega?)
- `SUB-LATAM-LECTORES-MOTOR` (IN_PROGRESS): Subnacional: lectores de las fuentes LATAM para el motor de sub-v2 (LAT-SUB-MOTOR) y dos huecos de México en la capa original
- A más de 10 años de una cifra (T5-T6): 18,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

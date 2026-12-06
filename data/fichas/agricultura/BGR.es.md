# Bulgaria (BGR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 48,4 % de las toneladas es observado, el 3,3 % convertido y el 33,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: trigo (17,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 30,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 2. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 40,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 664 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 249 | entra; además candidata en 28 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1897-1960 | cultivos | 211 | entra; además candidata en 961 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1899-1960 | cultivos | 69 | entra; además candidata en 256 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 12 | entra; además candidata en 20 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| IIA (own reading v1_1) | 1933-1934 | cultivos | 2 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anderson-Pinilla | 1860-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 54 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| ICAC World Cotton Statistics | 1953-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 4 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1939-1959 | ganado | 64 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 170 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1890-1959 | ganado | 38 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1860-1949 | comercio | 68 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1903-1959 | comercio | 648 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 182 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 181 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign v2 | 1887-1896 | comercio | 40 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1958 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1909-21 | 1920-1920 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA 1938-39 | 1938-1938 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.584 filas en 1.322 casillas; ganan 1.207 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 664 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 249 casillas, 1946-1960.
  - Gana Europe Historical: 211 casillas, 1897-1959.
  - Gana Mitchell IHS (xls edition): 69 casillas, 1899-1954.
  - Gana USDA Statistics Cotton (tabla_v2): 12 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 977 de 1.322. Conflictos de más del 10 % con la ganadora: 84 casillas.
  - remolacha azucarera 1959: gana FAO Production Yearbook (1.450.000 t); Europe Historical da 889.000 t.
  - maíz 1921: gana IIA (873.441 t); Mitchell IHS (xls edition) da 416.000 t.
  - remolacha azucarera 1957: gana FAO Production Yearbook (1.161.000 t); Europe Historical da 1.464.000 t.
- Casillas marcadas para revisar en la página (manual_review): 74.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.110 | 48,4 | O (1.110) | trigo 1959: 2.437.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 110 | 3,3 | P_FIBRA (58), P_WINE (52) | uva 1947: 816.546 t; anclas: antes 1946 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 151 | 3,9 | I_LIN (42), I_FORMA (37) | maíz 1954: 1.477.000 t; anclas: antes 1948 (FAO Production Yearbook (fao_1949)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 891 | 11,5 | P_BC_POP (424), P_ID (358) | trigo 1954: 1.921.000 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T5 | a más de 10 años, indicador probado | 290 | 7,0 | P_BC_ANALOG (99), P_ID (83) | trigo 1883: 644.961 t; anclas: después 1899 (Mitchell IHS (C2 B356)) |
| T6 | sin ancla o solo la población | 7.611 | 25,9 | P_BC_POP (3.869), P_ID (3.631) | trigo 1858: 293.788 t; anclas: después 1899 (Mitchell IHS (C2 B356)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (12,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,7 % |
| 1870-79 | 0,0 % (10,9 %) | 0,0 % | 0,0 % (0,0 %) | 0,4 % |
| 1880-89 | 0,0 % (11,2 %) | 0,0 % | 0,0 % (0,0 %) | 23,9 % |
| 1890-99 | 6,5 % (7,6 %) | 5,2 % | 0,0 % (0,0 %) | 54,3 % |
| 1900-09 | 51,1 % (6,0 %) | 9,9 % | 0,0 % (0,0 %) | 58,2 % |
| 1910-19 | 68,7 % (0,0 %) | 25,1 % | 0,0 % (0,0 %) | 61,2 % |
| 1920-29 | 69,8 % (0,0 %) | 49,5 % | 0,0 % (10,0 %) | 42,9 % |
| 1930-39 | 75,7 % (0,3 %) | 30,9 % | 0,0 % (10,0 %) | 61,8 % |
| 1940-49 | 60,1 % (2,4 %) | 69,5 % | 10,0 % (0,0 %) | 28,4 % |
| 1950-59 | 53,5 % (1,8 %) | 87,8 % | 0,0 % (0,0 %) | 35,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 101,8 | 65,2 % | 0,0 % | P_BC_ANALOG |
| maíz | 62,2 | 63,5 % | 0,0 % | P_BC_ANALOG |
| uva | 32,5 | 52,7 % | 37,8 % | P_BC_POP |
| cebada | 22,3 | 64,9 % | 0,0 % | P_BC_POP |
| remolacha azucarera | 16,7 | 96,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-FRONTERA-EPOCA-1511` (IN_PROGRESS): Cultivos: cifras en la frontera de cada época (Rumanía, Serbia, Polonia, Bulgaria, Grecia antes de 1913) a frontera de hoy; primer bloque de la versión siguient
- A más de 10 años de una cifra (T5-T6): 33,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

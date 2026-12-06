# Rumanía (ROU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 63,7 % de las toneladas es observado, el 2,8 % convertido y el 29,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1890. Lo más débil: maíz (49,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 31,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 14 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 78,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 219 | entra; además candidata en 47 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1867-1960 | cultivos | 83 | entra; además candidata en 445 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical | 1867-1960 | cultivos | 16 | entra; además candidata en 1051 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1909-1945 | cultivos | 14 | entra; además candidata en 512 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1938-1960 | cultivos | 4 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| Anderson-Pinilla | 1860-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 58 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| UK Statistical Abstract Foreign Countries | 1890-1902 | cultivos | 0 | no gana en ninguna casilla: candidata en 16 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| mulhall_dictionary_statistics_1899 | 1888-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 1 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1946-1959 | ganado | 35 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1945 | ganado | 180 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1860-1959 | ganado | 62 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1860-1954 | comercio | 71 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Anuarul Statistic (Romania) | 1878-1920 | comercio | 181 | entra | `02_sources_extracted/europe/romania/general/anuarul_statistic_romaniei` |
| Black Sea Project (Romania) | 1861-1912 | comercio | 28 | entra | `02_sources_extracted/europe/romania/trade/black_sea_project_grain_exports` |
| Europe Historical Trade | 1900-1959 | comercio | 630 | entra | — |
| FAO Trade Yearbook | 1947-1959 | comercio | 130 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 194 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1883-1895 | comercio | 6 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1883-1911 | comercio | 141 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1955 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Gingrich et al. (2015), nueve países europeos | 1945-1959 | usos del suelo | 13 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Reparto de una madre impresa (T2): 779 casillas, 46,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 779.
- Ejemplo: maíz 1944, 5.054.822 t (F_ERA), reparto de [sin medir]. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.470 filas en 1.219 casillas; ganan 336 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 219 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 83 casillas, 1945-1960.
  - Gana Europe Historical: 16 casillas, 1945-1959.
  - Gana IIA: 14 casillas, 1945-1945.
  - Gana ICAC World Cotton Statistics: 4 casillas, 1938-1960.
- Casillas de producción con más de una fuente (1850-1960): 921 de 1.219. Conflictos de más del 10 % con la ganadora: 17 casillas.
  - maíz 1948: gana Mitchell IHS (xls edition) (2.260.000 t); Europe Historical da 5.280.000 t.
  - patata 1948: gana FAO Production Yearbook (1.630.000 t); Mitchell IHS (xls edition) da 717.000 t.
  - remolacha azucarera 1952: gana Mitchell IHS (xls edition) (890.000 t); FAO Production Yearbook da 1.775.000 t.
- Casillas marcadas para revisar en la página (manual_review): 49.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 303 | 17,3 | O (303) | maíz 1957: 6.338.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 76 | 2,8 | P_WINE (59), P_FIBRA (17) | uva 1945: 1.118.379 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 779 | 46,4 | F_ERA (779) | maíz 1944: 5.054.822 t; anclas: después 1945 (Mitchell IHS (C2 F2453)) |
| T3 | entre dos anclas | 82 | 0,4 | I_FORMA (34), I_LIN (19) | trigo 1949: 2.308.000 t; anclas: antes 1948 (Mitchell IHS (C2 B2456)), después 1950 (Mitchell IHS (C2 B2458)) |
| T4 | un ancla a 10 años o menos | 412 | 3,3 | P_BC_TREND (140), P_BC_POP (137) | calabaza y calabacín 1960: 1.768.206 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 450 | 8,8 | P_ID (167), P_BC_CESTA (101) | maíz 1916: 3.245.058 t; anclas: después 1945 (Mitchell IHS (C2 F2453)) |
| T6 | sin ancla o solo la población | 6.613 | 21,0 | P_BC_POP (3.611), P_ID (3.001) | maíz 1866: 1.380.853 t; anclas: después 1945 (Mitchell IHS (C2 F2453)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 20,7 % (9,1 %) | 3,0 % | 0,0 % (0,0 %) | 46,1 % |
| 1870-79 | 40,0 % (6,5 %) | 2,4 % | 0,0 % (0,0 %) | 63,4 % |
| 1880-89 | 28,2 % (7,8 %) | 5,4 % | 0,0 % (0,0 %) | 91,1 % |
| 1890-99 | 67,1 % (6,6 %) | 5,6 % | 0,0 % (0,0 %) | 91,9 % |
| 1900-09 | 73,9 % (3,9 %) | 2,9 % | 0,0 % (0,0 %) | 94,5 % |
| 1910-19 | 69,2 % (1,1 %) | 11,6 % | 0,0 % (0,0 %) | 80,1 % |
| 1920-29 | 72,9 % (1,2 %) | 48,6 % | 0,0 % (0,0 %) | 73,7 % |
| 1930-39 | 76,1 % (0,0 %) | 58,2 % | 0,0 % (0,0 %) | 91,1 % |
| 1940-49 | 69,2 % (1,6 %) | 49,6 % | 50,0 % (0,0 %) | 34,6 % |
| 1950-59 | 78,1 % (1,3 %) | 91,3 % | 90,0 % (0,0 %) | 48,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 309,3 | 84,2 % | 0,0 % | P_BC_POP |
| trigo | 213,0 | 89,2 % | 0,0 % | P_BC_POP |
| patata | 73,3 | 96,6 % | 0,0 % | P_ID |
| uva | 70,1 | 49,7 % | 44,3 % | P_ID |
| cebada | 63,8 | 86,5 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-SUPERFICIE-VECINA-SGP-SLE-ROU` (OPEN): Cultivos: revisar la superficie vecina en SGP 486 1950, SLE 661 1959-60 y ROU 394 (1-14 % sobre cap_xix)
- `CULTIVOS-FRONTERA-EPOCA-1511` (IN_PROGRESS): Cultivos: cifras en la frontera de cada época (Rumanía, Serbia, Polonia, Bulgaria, Grecia antes de 1913) a frontera de hoy; primer bloque de la versión siguient
- `ROMANIA-FRONTERAS-ACTUALES` (OPEN): Cultivos: Rumanía antes de 1919 en fronteras actuales (hoy, territorio de la época) (y la Polonia de entreguerras en cultivos)
- A más de 10 años de una cifra (T5-T6): 29,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

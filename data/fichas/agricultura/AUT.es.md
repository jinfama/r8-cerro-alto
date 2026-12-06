# Austria (AUT) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 69,6 % de las toneladas es observado, el 3,3 % convertido y el 21,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: otras hortalizas frescas n.c.o.p. (21,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 35,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 57 de 110; con cifra convertida: 2. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 62,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 294 | entra; además candidata en 8 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 179 | entra; además candidata en 333 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1917-1960 | cultivos | 172 | entra; además candidata en 136 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical | 1842-1960 | cultivos | 99 | entra; además candidata en 1118 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Anderson-Pinilla | 1850-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 64 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1938-1959 | ganado | 125 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1945 | ganado | 121 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1918-1954 | ganado | 13 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1860-1948 | comercio | 70 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1920-1959 | comercio | 545 | entra | — |
| FAO Trade Yearbook | 1947-1959 | comercio | 153 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1938 | comercio | 217 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1871-1896 | comercio | 115 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1860-1912 | comercio | 543 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Gingrich et al. (2015), nueve países europeos | 1873-1958 | usos del suelo | 52 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |
| IIA 1909-21 | 1920-1920 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA 1938-39 | 1936-1936 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Reparto de una madre impresa (T2): 493 casillas, 18,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1912, 905.872 t (P_BC_ENTITY), reparto de Austria (Cisleithania) 1912: 12.542.000 t. Traza: «backcast:P_BC_ENTITY».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.403 filas en 1.361 casillas; ganan 744 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 294 casillas, 1946-1960.
  - Gana IIA: 179 casillas, 1919-1945.
  - Gana Mitchell IHS (xls edition): 172 casillas, 1917-1952.
  - Gana Europe Historical: 99 casillas, 1921-1959.
- Casillas de producción con más de una fuente (1850-1960): 737 de 1.361. Conflictos de más del 10 % con la ganadora: 44 casillas.
  - patata 1918: gana Mitchell IHS (xls edition) (585.000 t); IIA da 5.620.470 t.
  - patata 1917: gana Mitchell IHS (xls edition) (895.000 t); IIA da 5.785.644 t.
  - remolacha azucarera 1918: gana Mitchell IHS (xls edition) (170.000 t); IIA da 4.736.939 t.
- Casillas marcadas para revisar en la página (manual_review): 142.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 744 | 50,7 | O (744) | patata 1957: 4.034.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 80 | 3,3 | P_WINE (80) | uva 1878: 351.843 t; anclas: después 1945 (IIA (iia_1945)) |
| T2 | reparto de un país impreso de su época | 493 | 18,9 | P_BC_ENTITY (493) | patata 1912: 905.872 t; anclas: madre impresa a 0 años, después 1917 (Mitchell IHS (C2 H142)) |
| T3 | entre dos anclas | 60 | 0,0 | I_FORMA (22), I_BRIDGE (12) | tomate 1960: 8.482 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 619 | 6,1 | P_BC_ENTITY (542), P_ID (77) | patata 1867: 609.566 t; anclas: madre impresa a 1 años, después 1917 (Mitchell IHS (C2 H142)) |
| T5 | a más de 10 años, indicador probado | 5.432 | 20,8 | P_BC_ENTITY (5.031), P_ID (380) | trigo 1869: 888.327 t; anclas: después 1917 (Mitchell IHS (C2 B142)) |
| T6 | sin ancla o solo la población | 6 | 0,2 | I_NV (6) | trigo 1862: 191.543 t; anclas: después 1917 (Mitchell IHS (C2 B142)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 20,7 % (13,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 10,2 % (2,0 %) | 0,0 % | 0,0 % (0,0 %) | 89,1 % |
| 1870-79 | 52,9 % (7,9 %) | 0,0 % | 20,0 % (0,0 %) | 90,3 % |
| 1880-89 | 59,5 % (7,5 %) | 0,0 % | 20,0 % (0,0 %) | 96,9 % |
| 1890-99 | 61,2 % (5,5 %) | 0,0 % | 20,0 % (0,0 %) | 58,6 % |
| 1900-09 | 61,6 % (6,4 %) | 0,0 % | 30,0 % (0,0 %) | 50,1 % |
| 1910-19 | 62,8 % (0,2 %) | 4,7 % | 100,0 % (0,0 %) | 18,6 % |
| 1920-29 | 77,7 % (2,0 %) | 50,3 % | 90,0 % (10,0 %) | 13,2 % |
| 1930-39 | 83,8 % (2,5 %) | 45,0 % | 90,0 % (10,0 %) | 27,6 % |
| 1940-49 | 78,7 % (2,1 %) | 94,8 % | 100,0 % (0,0 %) | 3,5 % |
| 1950-59 | 91,6 % (0,0 %) | 100,0 % | 100,0 % (0,0 %) | 35,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 148,5 | 94,5 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 45,1 | 94,0 % | 0,0 % | P_BC_ENTITY |
| centeno | 32,8 | 92,2 % | 0,0 % | P_BC_ENTITY |
| trigo | 26,5 | 79,8 % | 0,0 % | P_BC_TRADE |
| otras hortalizas frescas n.c.o.p. | 24,3 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `CULTIVOS-AUT-777-1958-REGLA` (OPEN): Cultivos: el cáñamo de Austria de 1958 sale a 6,67 t/ha (cifra estimada imposible conocida); ver qué regla del 14e lo mueve
- `CULTIVOS-PRUEBAS-PREVIAS-1511` (OPEN): Cultivos: dos pruebas que ya fallaban antes del contrato (AUT/336 superficie I_WAR 1949-50; cascada_drift en el gemelo del 10)
- `AUSTRIA-PREGUERRA-FUENTE` (OPEN): Cultivos: comprobar el nivel de Austria en 1913 contra los anuarios de Cisleitania por provincias
- A más de 10 años de una cifra (T5-T6): 21,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

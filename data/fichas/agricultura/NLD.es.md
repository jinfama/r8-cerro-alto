# Países Bajos (NLD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 80,6 % de las toneladas es observado, el 0,0 % convertido y el 14,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1850. Lo más débil: otras hortalizas frescas n.c.o.p. (16,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 60,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 55 de 110; con cifra convertida: 3. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 50,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1842-1960 | cultivos | 340 | entra; además candidata en 704 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1909-1945 | cultivos | 289 | entra; además candidata en 56 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 235 | entra; además candidata en 46 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1842-1960 | cultivos | 132 | entra; además candidata en 254 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| UK Statistical Abstract Foreign Countries | 1873-1892 | cultivos | 40 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| mulhall_dictionary_statistics_1899 | 1856-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 5 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 76 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1944 | ganado | 93 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1851-1955 | ganado | 187 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1900-1949 | comercio | 27 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1869-1959 | comercio | 1.518 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 684 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 283 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1861-1896 | comercio | 178 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1861-1912 | comercio | 453 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Gingrich et al. (2015), nueve países europeos | 1900-1959 | usos del suelo | 52 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |
| IIA 1909-21 | 1911-1920 | usos del suelo | 2 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA 1938-39 | 1937-1937 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.101 filas en 1.072 casillas; ganan 1.036 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 340 casillas, 1850-1960.
  - Gana IIA: 289 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 235 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 132 casillas, 1870-1960.
  - Gana UK Statistical Abstract Foreign Countries: 40 casillas, 1873-1892.
- Casillas de producción con más de una fuente (1850-1960): 800 de 1.072. Conflictos de más del 10 % con la ganadora: 64 casillas.
  - remolacha azucarera 1958: gana Mitchell IHS (xls edition) (2.878.000 t); FAO Production Yearbook da 4.002.000 t.
  - remolacha azucarera 1921: gana Mitchell IHS (xls edition) (2.708.000 t); Europe Historical da 2.341.450 t.
  - avena 1949: gana FAO Production Yearbook (424.000 t); Mitchell IHS (xls edition) da 521.000 t.
- Casillas marcadas para revisar en la página (manual_review): 16.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.035 | 80,6 | O (1.035) | patata 1948: 5.870.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 72 | 0,0 | I_FORMA (44), P_PROXY (15) | uva 1942: 19.320 t; anclas: antes 1939 (IIA (iia_1945)), después 1947 (FAO Production Yearbook (fao_1949)) |
| T4 | un ancla a 10 años o menos | 594 | 4,4 | P_ID (214), P_BC_TREND (154) | patata 1944: 3.565.745 t; anclas: antes 1943 (Mitchell IHS (C2 G1992)), después 1945 (Mitchell IHS (C2 G1994)) |
| T5 | a más de 10 años, indicador probado | 421 | 2,8 | P_BC_POP (166), P_ID (115) | remolacha azucarera 1859: 208.531 t; anclas: después 1870 (Mitchell IHS (C2 H1917)) |
| T6 | sin ancla o solo la población | 4.727 | 12,1 | P_BC_POP (2.160), P_ID (1.995) | otras hortalizas frescas n.c.o.p. 1950: 285.055 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 62,9 % (0,0 %) | 36,1 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 65,2 % (0,0 %) | 40,7 % | 0,0 % (0,0 %) | 59,6 % |
| 1870-79 | 76,2 % (0,0 %) | 38,9 % | 0,0 % (0,0 %) | 38,0 % |
| 1880-89 | 78,1 % (0,0 %) | 35,7 % | 0,0 % (0,0 %) | 31,5 % |
| 1890-99 | 81,1 % (0,0 %) | 33,4 % | 0,0 % (0,0 %) | 42,3 % |
| 1900-09 | 82,6 % (0,0 %) | 31,6 % | 100,0 % (0,0 %) | 59,1 % |
| 1910-19 | 83,4 % (0,0 %) | 28,4 % | 90,0 % (10,0 %) | 63,2 % |
| 1920-29 | 83,6 % (0,0 %) | 32,2 % | 90,0 % (10,0 %) | 52,2 % |
| 1930-39 | 81,1 % (0,0 %) | 97,2 % | 90,0 % (10,0 %) | 58,5 % |
| 1940-49 | 75,1 % (0,0 %) | 49,7 % | 80,0 % (0,0 %) | 30,3 % |
| 1950-59 | 87,7 % (0,0 %) | 90,8 % | 100,0 % (0,0 %) | 61,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 250,4 | 98,6 % | 0,0 % | P_ID |
| remolacha azucarera | 140,1 | 96,2 % | 0,0 % | P_BC_TREND |
| centeno | 37,7 | 98,9 % | 0,0 % | P_ID |
| avena | 29,5 | 99,2 % | 0,0 % | P_ID |
| trigo | 22,1 | 98,6 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `CULTIVOS-VINO-NO-PRODUCCION-1511` (OPEN): Fuentes, después del martes: mirar en la página dos filas «Wine» que el 02c no convierte en uva (IRL 1855 de Anderson-Pinilla; NLD 1946 del FAO Production Yearb
- A más de 10 años de una cifra (T5-T6): 14,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

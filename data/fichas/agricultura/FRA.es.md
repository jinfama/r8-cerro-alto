# Francia (FRA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 70,8 % de las toneladas es observado, el 12,2 % convertido y el 10,4 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1850. Lo más débil: manzana (189,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 29,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 6 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 58,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1815-1960 | cultivos | 1.498 | entra; además candidata en 1555 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1909-1945 | cultivos | 572 | entra; además candidata en 89 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1815-1960 | cultivos | 419 | entra; además candidata en 508 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 361 | entra; además candidata en 19 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| UK Statistical Abstract Foreign Countries | 1873-1898 | cultivos | 37 | entra; además candidata en 31 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anderson-Pinilla | 1850-1908 | cultivos | 0 | no gana en ninguna casilla: candidata en 59 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| mulhall_dictionary_statistics_1899 | 1836-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 8 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1937-1959 | ganado | 103 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 254 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1852-1954 | ganado | 149 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1850-1959 | comercio | 2.185 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 705 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 299 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1861-1896 | comercio | 268 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1861-1896 | comercio | 96 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1953-1953 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1938-39 | 1937-1937 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 5.156 filas en 3.176 casillas; ganan 2.887 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 1498 casillas, 1850-1960.
  - Gana IIA: 572 casillas, 1909-1945.
  - Gana Mitchell IHS (xls edition): 419 casillas, 1850-1960.
  - Gana FAO Production Yearbook: 361 casillas, 1946-1960.
  - Gana UK Statistical Abstract Foreign Countries: 37 casillas, 1873-1893.
- Casillas de producción con más de una fuente (1850-1960): 1.556 de 3.176. Conflictos de más del 10 % con la ganadora: 112 casillas.
  - remolacha azucarera 1950: gana FAO Production Yearbook (10.234.000 t); Europe Historical da 13.580.000 t.
  - remolacha azucarera 1951: gana FAO Production Yearbook (9.000.000 t); Europe Historical da 11.830.000 t.
  - remolacha azucarera 1953: gana FAO Production Yearbook (10.000.000 t); Mitchell IHS (xls edition) da 12.540.000 t.
- Casillas marcadas para revisar en la página (manual_review): 200.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 2.887 | 70,8 | O (2.887) | remolacha azucarera 1960: 18.000.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 95 | 12,2 | P_WINE (95) | uva 1875: 13.105.846 t; anclas: después 1938 (IIA (iia_1938)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 277 | 1,1 | P_PROXY (110), I_LIN (63) | patata 1870: 8.950.000 t; anclas: antes 1869 (Mitchell IHS (C2 H833)), después 1871 (Mitchell IHS (C2 H835)) |
| T4 | un ancla a 10 años o menos | 1.031 | 5,5 | P_ID (506), P_BC_POP (156) | remolacha azucarera 1874: 7.740.000 t; anclas: antes 1873 (Mitchell IHS (C2 I837)), después 1881 (Mitchell IHS (C2 I845)) |
| T5 | a más de 10 años, indicador probado | 1.284 | 6,2 | P_ID (928), P_BC_CULTIVOS (233) | manzana 1907: 2.949.696 t; anclas: después 1929 (NATIONAL_OFFICIAL:FRA) |
| T6 | sin ancla o solo la población | 4.699 | 4,3 | P_ID (2.411), P_BC_POP (1.561) | manzana 1851: 2.474.905 t; anclas: después 1929 (NATIONAL_OFFICIAL:FRA) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 52,9 % (12,8 %) | 4,7 % | 0,0 % (0,0 %) | 49,7 % |
| 1860-69 | 51,0 % (17,2 %) | 4,5 % | 0,0 % (0,0 %) | 47,6 % |
| 1870-79 | 47,0 % (16,8 %) | 0,0 % | 0,0 % (0,0 %) | 69,1 % |
| 1880-89 | 70,8 % (9,8 %) | 32,5 % | 0,0 % (0,0 %) | 73,7 % |
| 1890-99 | 72,7 % (11,1 %) | 40,0 % | 0,0 % (0,0 %) | 52,3 % |
| 1900-09 | 72,0 % (15,5 %) | 39,2 % | 0,0 % (0,0 %) | 48,9 % |
| 1910-19 | 70,0 % (15,4 %) | 34,9 % | 0,0 % (0,0 %) | 30,6 % |
| 1920-29 | 71,2 % (17,8 %) | 33,8 % | 0,0 % (0,0 %) | 51,0 % |
| 1930-39 | 76,6 % (13,7 %) | 48,4 % | 0,0 % (10,0 %) | 70,8 % |
| 1940-49 | 79,9 % (9,2 %) | 36,9 % | 10,0 % (0,0 %) | 47,6 % |
| 1950-59 | 96,8 % (0,0 %) | 47,9 % | 50,0 % (0,0 %) | 80,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 1.225,3 | 99,3 % | 0,0 % | I_LIN |
| trigo | 860,6 | 100,0 % | 0,0 % | – |
| uva | 787,7 | 15,6 % | 84,4 % | – |
| remolacha azucarera | 719,9 | 78,7 % | 0,0 % | P_ID |
| avena | 418,7 | 99,1 % | 0,0 % | I_LIN |

## 7. Limitaciones y pendientes

- `CULTIVOS-CASTANA-FRA-1511` (OPEN): Cultivos: superficie de castañar de Francia en la Statistique agricole decenal (1882 o 1892), para «fuentes» después del martes
- `CROPS-FRA260-MESETA` (OPEN): Olivar de Francia 1870-84: la producción estimada sigue al nivel del pico de 1885 (salto de 1,79 veces entre 1869 y 1870)
- `NACIONAL-TERRITORIO-INVADIDO-1914-1918` (OPEN): Cultivos: Francia 1914-1918 e Italia 1918 sin el territorio invadido en el nacional (IIA 1921, «Non compris le territoire envahi»)
- `CULTIVOS-ERRATA-MAIZ-FRA-1914` (OPEN): Cultivos: superficie de maíz de Francia de 1914 publicada como 156.099 ha; la página del IIA imprime 456.099
- `CROPS-UKEL-RENDIMIENTOS` (OPEN): Rendimientos sospechosos del panel de cultivos de agosto señalados por uk_embodied_land (India trigo 1892-1908, Argentina maíz 1917-20, uva de Francia, algodón 
- A más de 10 años de una cifra (T5-T6): 10,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

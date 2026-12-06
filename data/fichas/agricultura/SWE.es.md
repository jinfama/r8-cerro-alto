# Suecia (SWE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 87,5 % de las toneladas es observado, el 0,0 % convertido y el 8,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1860. Lo más débil: triticale (13,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 49,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 13 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 68,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1802-1960 | cultivos | 498 | entra; además candidata en 352 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 252 | entra; además candidata en 73 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 203 | entra; además candidata en 45 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1802-1960 | cultivos | 37 | entra; además candidata en 1070 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| UK Statistical Abstract Foreign Countries | 1892-1902 | cultivos | 6 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| mulhall_dictionary_statistics_1899 | 1876-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 3 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1937-1959 | ganado | 73 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 161 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1851-1955 | ganado | 214 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1861-1959 | comercio | 1.082 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 341 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 319 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1860-1896 | comercio | 84 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1860-1896 | comercio | 115 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Gingrich et al. (2015), nueve países europeos | 1898-1944 | usos del suelo | 10 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |
| IIA 1938-39 | 1938-1938 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.555 filas en 1.140 casillas; ganan 996 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 498 casillas, 1850-1960.
  - Gana IIA: 252 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 203 casillas, 1946-1960.
  - Gana Europe Historical: 37 casillas, 1901-1959.
  - Gana UK Statistical Abstract Foreign Countries: 6 casillas, 1892-1900.
- Casillas de producción con más de una fuente (1850-1960): 1.064 de 1.140. Conflictos de más del 10 % con la ganadora: 33 casillas.
  - remolacha azucarera 1954: gana Mitchell IHS (xls edition) (1.848.000 t); FAO Production Yearbook da 848.000 t.
  - remolacha azucarera 1953: gana Mitchell IHS (xls edition) (1.997.000 t); FAO Production Yearbook da 997.000 t.
  - avena 1892: gana Mitchell IHS (xls edition) (1.221.000 t); UK Statistical Abstract Foreign Countries da 1.008.009 t.
- Casillas marcadas para revisar en la página (manual_review): 3.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 989 | 87,5 | O (989) | remolacha azucarera 1960: 2.414.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 44 | 2,2 | I_LIN (25), I_BRIDGE (13) | patata 1861: 991.213 t; anclas: antes 1858 (Mitchell IHS (C2 G2955)), después 1866 (Mitchell IHS (C2 G2962)) |
| T4 | un ancla a 10 años o menos | 318 | 2,3 | P_ID (128), P_BC_POP (99) | patata 1859: 1.009.000 t; anclas: antes 1858 (Mitchell IHS (C2 G2955)), después 1866 (Mitchell IHS (C2 G2962)) |
| T5 | a más de 10 años, indicador probado | 330 | 1,9 | P_ID (244), P_BC_TREND (40) | manzana 1937: 146.747 t; anclas: después 1948 (FAO Production Yearbook (fao_1955)) |
| T6 | sin ancla o solo la población | 3.751 | 6,1 | P_BC_POP (2.325), P_ID (1.425) | triticale 1960: 194.504 t; anclas: después 1993 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 26,2 % (0,0 %) | 8,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 66,1 % (0,0 %) | 37,5 % | 0,0 % (0,0 %) | 86,7 % |
| 1870-79 | 89,4 % (0,0 %) | 40,6 % | 0,0 % (0,0 %) | 87,3 % |
| 1880-89 | 89,8 % (0,0 %) | 39,5 % | 0,0 % (0,0 %) | 88,4 % |
| 1890-99 | 90,4 % (0,0 %) | 40,0 % | 10,0 % (0,0 %) | 73,5 % |
| 1900-09 | 91,2 % (0,0 %) | 38,7 % | 20,0 % (0,0 %) | 22,8 % |
| 1910-19 | 91,4 % (0,0 %) | 35,5 % | 20,0 % (0,0 %) | 34,2 % |
| 1920-29 | 90,9 % (0,0 %) | 33,0 % | 20,0 % (0,0 %) | 58,7 % |
| 1930-39 | 91,9 % (0,0 %) | 40,0 % | 20,0 % (10,0 %) | 70,1 % |
| 1940-49 | 91,3 % (0,0 %) | 99,9 % | 20,0 % (0,0 %) | 34,0 % |
| 1950-59 | 93,6 % (0,0 %) | 99,9 % | 20,0 % (0,0 %) | 81,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 158,3 | 92,9 % | 0,0 % | I_LIN |
| avena | 99,5 | 97,8 % | 0,0 % | I_LIN |
| remolacha azucarera | 87,5 | 99,8 % | 0,0 % | P_BC_TREND |
| centeno | 51,1 | 94,2 % | 0,0 % | I_LIN |
| cereales mezclados | 34,2 | 97,7 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 8,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

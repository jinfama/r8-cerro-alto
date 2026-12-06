# Suiza (CHE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 85,6 % de las toneladas es observado, el 2,9 % convertido y el 9,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1850. Lo más débil: uva (4,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 44,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 58,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1837-1960 | cultivos | 1.009 | entra; además candidata en 636 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1909-1960 | cultivos | 206 | entra; además candidata en 104 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 156 | entra; además candidata en 175 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 153 | entra; además candidata en 60 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anderson-Pinilla | 1860-1908 | cultivos | 0 | no gana en ninguna casilla: candidata en 49 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1936-1959 | ganado | 93 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1945 | ganado | 154 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1866-1955 | ganado | 44 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1860-1933 | comercio | 74 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1851-1959 | comercio | 975 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 216 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 265 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1871-1896 | comercio | 202 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1871-1896 | comercio | 134 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.548 filas en 1.743 casillas; ganan 1.524 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 1009 casillas, 1850-1960.
  - Gana Mitchell IHS (xls edition): 206 casillas, 1909-1960.
  - Gana IIA: 156 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 153 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 503 de 1.743. Conflictos de más del 10 % con la ganadora: 62 casillas.
  - remolacha azucarera 1944: gana Mitchell IHS (xls edition) (188.000 t); IIA da 4.525.000 t.
  - remolacha azucarera 1943: gana Mitchell IHS (xls edition) (154.000 t); IIA da 3.981.000 t.
  - remolacha azucarera 1945: gana Mitchell IHS (xls edition) (213.000 t); IIA da 3.318.000 t.
- Casillas marcadas para revisar en la página (manual_review): 109.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.524 | 85,6 | O (1.524) | patata 1944: 1.719.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 56 | 2,9 | P_WINE (56) | uva 1900: 333.115 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 29 | 0,0 | I_WAR (22), I_GAP_LIN (3) | cereales mezclados 1957: 30.000 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 270 | 1,7 | P_BC_TREND (100), P_ID (62) | otros cereales n.c.o.p. 1858: 211.908 t; anclas: antes 1856 (NATIONAL_OFFICIAL:CHE), después 1859 (NATIONAL_OFFICIAL:CHE) |
| T5 | a más de 10 años, indicador probado | 154 | 2,5 | P_BC_TREND (49), P_BC_CULTIVOS (42) | uva 1893: 163.152 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T6 | sin ancla o solo la población | 4.578 | 7,1 | P_BC_POP (2.468), P_ID (1.717) | otras hortalizas frescas n.c.o.p. 1950: 43.202 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 80,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 16,6 % |
| 1860-69 | 85,6 % (0,5 %) | 5,4 % | 0,0 % (0,0 %) | 24,8 % |
| 1870-79 | 86,0 % (0,6 %) | 5,2 % | 0,0 % (0,0 %) | 61,5 % |
| 1880-89 | 84,5 % (1,5 %) | 5,4 % | 0,0 % (0,0 %) | 58,6 % |
| 1890-99 | 81,5 % (5,4 %) | 5,4 % | 0,0 % (0,0 %) | 69,5 % |
| 1900-09 | 79,4 % (9,9 %) | 10,1 % | 0,0 % (0,0 %) | 61,3 % |
| 1910-19 | 85,4 % (4,4 %) | 35,0 % | 0,0 % (0,0 %) | 51,4 % |
| 1920-29 | 84,0 % (5,1 %) | 53,0 % | 0,0 % (0,0 %) | 61,7 % |
| 1930-39 | 84,1 % (4,9 %) | 57,7 % | 0,0 % (0,0 %) | 50,0 % |
| 1940-49 | 90,1 % (2,3 %) | 99,3 % | 10,0 % (0,0 %) | 63,8 % |
| 1950-59 | 91,3 % (0,0 %) | 100,0 % | 30,0 % (0,0 %) | 70,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 90,6 | 100,0 % | 0,0 % | – |
| manzana | 30,6 | 100,0 % | 0,0 % | P_ID |
| pera | 17,1 | 100,0 % | 0,0 % | – |
| trigo | 15,2 | 100,0 % | 0,0 % | – |
| uva | 12,5 | 12,1 % | 52,0 % | I_SRC |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 9,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

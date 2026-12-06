# Myanmar (Birmania) (MMR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 35,5 % de las toneladas es observado, el 0,2 % convertido y el 48,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: arroz (188,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 41,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 39,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1928-1960 | cultivos | 64 | entra; además candidata en 34 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1934-1960 | cultivos | 12 | entra; además candidata en 42 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook · Burma | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 158 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Burma | 1930-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 110 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| USDA Statistics Cotton (tabla_v2) · Burma | 1945-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 32 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1937-1959 | ganado | 95 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1932-1939 | ganado | 39 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1952-1954 | ganado | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 125 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1937-1938 | comercio | 39 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1937-1956 | comercio | 12 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anuario FAO 1949 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1950-1950 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British India»: cifra impresa de producción en 64 años (1885-1948) y 31 productos; sucesores: IND; PAK; BGD; MMR.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 452 filas en 281 casillas; ganan 76 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 64 casillas, 1928-1960.
  - Gana ICAC World Cotton Statistics: 12 casillas, 1934-1951.
- Casillas de producción con más de una fuente (1850-1960): 139 de 281. Conflictos de más del 10 % con la ganadora: 4 casillas.
  - arroz 1957: gana Mitchell IHS (xls edition) (5.231.000 t); FAO Production Yearbook · Burma da 5.828.000 t.
  - fibra de algodón 1939: gana ICAC World Cotton Statistics (18.942 t); IIA · Burma da 1.700 t.
  - fibra de algodón 1943: gana ICAC World Cotton Statistics (19.595 t); IIA · Burma da 5.400 t.
- Casillas marcadas para revisar en la página (manual_review): 5.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 199 | 35,5 | O (199) | arroz 1940: 8.213.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 28 | 0,2 | P_FIBRA (28) | algodón bruto 1937: 81.610 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 45 | 0,8 | I_LIN (26), I_WAR (10) | caña de azúcar 1958: 1.066.000 t; anclas: antes 1956 ([sin medir]), después 1959 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 378 | 14,7 | P_BC_POP (168), P_BC_TREND (101) | arroz 1926: 7.705.454 t; anclas: después 1928 (Mitchell IHS (C2 AW97)) |
| T5 | a más de 10 años, indicador probado | 654 | 38,9 | P_BC_POP (377), P_ID (207) | arroz 1914: 6.486.843 t; anclas: después 1928 (Mitchell IHS (C2 AW97)) |
| T6 | sin ancla o solo la población | 3.449 | 9,9 | P_BC_POP (2.583), P_ID (852) | caña de azúcar 1940: 950.125 t; anclas: después 1953 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1890-99 | 0,0 % (0,0 %) | 36,4 % | 0,0 % (0,0 %) | – |
| 1900-09 | 0,0 % (0,0 %) | 59,1 % | 0,0 % (0,0 %) | – |
| 1910-19 | 0,0 % (0,0 %) | 61,8 % | 0,0 % (0,0 %) | – |
| 1920-29 | 17,1 % (0,0 %) | 61,1 % | 0,0 % (0,0 %) | – |
| 1930-39 | 78,6 % (0,4 %) | 63,0 % | 0,0 % (0,0 %) | 80,6 % |
| 1940-49 | 74,1 % (0,4 %) | 26,4 % | 10,0 % (0,0 %) | 17,8 % |
| 1950-59 | 78,1 % (0,6 %) | 44,7 % | 30,0 % (0,0 %) | 44,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 461,9 | 44,5 % | 0,0 % | P_ID |
| otras frutas n.c.o.p. | 47,0 | 0,0 % | 0,0 % | P_ID |
| caña de azúcar | 38,6 | 14,9 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 16,4 | 0,0 % | 0,0 % | P_BC_POP |
| cacahuete con cáscara | 11,6 | 40,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 48,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Corea del Sur (KOR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 45,0 % de las toneladas es observado, el 0,2 % convertido y el 47,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: otras hortalizas frescas n.c.o.p. (61,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 39,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 3 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 22,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 298 | entra; además candidata en 30 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Mitchell IHS (xls edition) | 1919-1960 | cultivos | 5 | entra; además candidata en 101 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · Korea (undivided) | 1948-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 9 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 374 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Japanese Korea | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 403 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) · Korea (undivided) | 1909-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 201 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1959 | ganado | 84 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Trade Yearbook | 1952-1959 | comercio | 10 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Korea (undivided)»: cifra impresa de producción en 102 años (1909-2010) y 27 productos; sucesores: KOR; PRK.
- Reparto de una madre impresa (T2): 326 casillas, 27,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: arroz 1937, 3.424.659 t (P_AGREGADO), reparto de Korea (undivided) 1937: 5.013.000 t. Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.453 filas en 747 casillas; ganan 319 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 298 casillas, 1946-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 16 casillas, 1945-1960.
  - Gana Mitchell IHS (xls edition): 5 casillas, 1945-1952.
- Casillas de producción con más de una fuente (1850-1960): 546 de 747. Conflictos de más del 10 % con la ganadora: 18 casillas.
  - arroz 1959: gana FAO Production Yearbook (3.255.000 t); Mitchell IHS (xls edition) da 4.256.000 t.
  - arroz 1960: gana FAO Production Yearbook (3.127.000 t); Mitchell IHS (xls edition) da 4.117.000 t.
  - arroz 1954: gana FAO Production Yearbook (3.270.000 t); Mitchell IHS (xls edition) da 2.942.000 t.
- Casillas marcadas para revisar en la página (manual_review): 12.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 288 | 17,4 | O (288) | arroz 1953: 3.516.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 16 | 0,2 | P_FIBRA (16) | algodón bruto 1949: 84.943 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 326 | 27,6 | P_AGREGADO (326) | arroz 1937: 3.424.659 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 10 | 0,2 | I_LIN (9), I_GAP_LIN (1) | cebada 1950: 813.000 t; anclas: antes 1949 (FAO Production Yearbook (fao_1952)), después 1951 (FAO Production Yearbook (fao_1953)) |
| T4 | un ancla a 10 años o menos | 607 | 7,3 | P_BC_TREND (260), P_BC_POP (125) | otras hortalizas frescas n.c.o.p. 1960: 1.623.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 783 | 33,6 | P_BC_POP (231), P_BC_ANALOG (155) | otras hortalizas frescas n.c.o.p. 1937: 1.251.626 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.044 | 13,6 | P_BC_POP (4.000), P_ID (619) | repollo 1945: 282.309 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 5,7 % (0,0 %) | 1,3 % | 0,0 % (0,0 %) | 7,3 % |
| 1910-19 | 65,2 % (0,0 %) | 31,8 % | 0,0 % (0,0 %) | 57,6 % |
| 1920-29 | 66,5 % (0,0 %) | 62,1 % | 0,0 % (0,0 %) | 25,6 % |
| 1930-39 | 71,0 % (0,0 %) | 89,5 % | 0,0 % (0,0 %) | 34,2 % |
| 1940-49 | 61,7 % (0,5 %) | 20,5 % | 0,0 % (0,0 %) | 1,8 % |
| 1950-59 | 69,8 % (0,6 %) | 96,4 % | 30,0 % (0,0 %) | 2,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 170,7 | 69,6 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 74,8 | 0,0 % | 0,0 % | P_BC_CESTA |
| cebada | 53,2 | 64,0 % | 0,0 % | P_ID |
| repollo | 22,1 | 0,0 % | 0,0 % | P_BC_POP |
| soja | 19,8 | 25,7 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `PROPOSE-15` (IN_PROGRESS): PROPOSE-15 — Split de imperios / entidades multi-sucesor (AOF, CMR/NGA, KOR/PRK, SYR…)
- A más de 10 años de una cifra (T5-T6): 47,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

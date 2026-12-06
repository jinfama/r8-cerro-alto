# Sudán (SDN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 12,6 % de las toneladas es observado, el 0,0 % convertido y el 78,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: sorgo (28,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 5,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 43,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1958-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 25 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Anglo-Egyptian Sudan | 1946-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 96 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ICAC World Cotton Statistics | 1924-1957 | cultivos | 0 | no gana en ninguna casilla: candidata en 66 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| IIA · Anglo-Egyptian Sudan | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 162 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1903-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 172 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 32 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Sudan (former, incl. South Sudan)»: cifra impresa de producción en 108 años (1903-2010) y 31 productos; sucesores: SDN; SSD.
- Reparto de una madre impresa (T2): 209 casillas, 12,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1958, 1.009.276 t (P_BC_ENTITY), reparto de Sudan (former, incl. South Sudan) 1958: 1.372.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SDN_FORMER».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 553 filas en 362 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 137 de 362. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 209 | 12,6 | P_BC_ENTITY (209) | sorgo 1958: 1.009.276 t; anclas: madre impresa a 0 años, después 2012 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 242 | 9,1 | P_BC_ENTITY (242) | mijo 1945: 641.904 t; anclas: madre impresa a 1 años, después 2012 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 4.413 | 78,3 | P_BC_ENTITY (4.300), P_ID (108) | sorgo 1931: 364.915 t; anclas: madre impresa a 15 años, después 2012 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1 | 0,0 | I_NV (1) | trigo 1932: 6.904 t; anclas: después 2012 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 8,2 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 44,1 % |
| 1920-29 | 10,1 % (0,0 %) | 0,1 % | 0,0 % (0,0 %) | 45,6 % |
| 1930-39 | 19,4 % (0,0 %) | 0,1 % | 0,0 % (0,0 %) | 53,3 % |
| 1940-49 | 18,0 % (0,0 %) | 25,4 % | 0,0 % (0,0 %) | 47,5 % |
| 1950-59 | 53,3 % (0,0 %) | 21,3 % | 0,0 % (0,0 %) | 59,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| sorgo | 40,1 | 22,0 % | 0,0 % | P_BC_ENTITY |
| mijo | 28,4 | 26,8 % | 0,0 % | P_BC_ENTITY |
| caña de azúcar | 15,1 | 0,0 % | 0,0 % | P_BC_ENTITY |
| otras hortalizas frescas n.c.o.p. | 7,0 | 0,0 % | 0,0 % | P_BC_ENTITY |
| otras frutas n.c.o.p. | 6,8 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `GANADO-SUDAN-FORMER` (OPEN): Ganado: comercio de animales vivos de «Sudan (former)» 1961-2011 entero en SDN, sin repartir con Sudán del Sur
- A más de 10 años de una cifra (T5-T6): 78,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

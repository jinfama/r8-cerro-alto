# Timor-Leste (TLS) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 2,9 % de las toneladas es observado, el 0,0 % convertido y el 81,1 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: maíz (1,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 5,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 47,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · Portuguese Timor | 1949-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 44 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Portuguese Timor | 1909-1916 | cultivos | 0 | no gana en ninguna casilla: candidata en 8 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Portuguese Timor and Kambing | 1926-1940 | cultivos | 0 | no gana en ninguna casilla: candidata en 12 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1926-1956 | ganado | 36 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1939 | ganado | 24 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 31 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1935 | comercio | 37 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1882-1954 | comercio | 39 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 64 filas en 64 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 64. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 64 | 2,9 | O (64) | maíz 1957: 33.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 63 | 1,2 | I_FORMA (42), I_LIN (11) | maíz 1955: 23.000 t; anclas: antes 1954 ([sin medir]), después 1956 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 248 | 14,7 | P_BC_POP (97), P_ID (68) | maíz 1953: 27.612 t; anclas: después 1954 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 651 | 36,4 | P_ID (465), P_BC_CESTA (141) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1931: 16.214 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.557 | 44,7 | P_BC_POP (2.004), P_ID (452) | maíz 1943: 21.052 t; anclas: después 1954 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 66,1 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 75,8 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 71,0 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 49,0 % |
| 1920-29 | 0,5 % (0,0 %) | 14,4 % | 0,0 % (0,0 %) | 44,1 % |
| 1930-39 | 0,9 % (0,0 %) | 9,1 % | 0,0 % (0,0 %) | 60,3 % |
| 1940-49 | 0,2 % (0,0 %) | 1,4 % | 0,0 % (0,0 %) | 19,4 % |
| 1950-59 | 19,1 % (0,0 %) | 24,9 % | 0,0 % (0,0 %) | 89,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 1,8 | 5,7 % | 0,0 % | P_BC_POP |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 1,3 | 0,0 % | 0,0 % | P_ID |
| mandioca | 1,2 | 5,4 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 1,1 | 0,0 % | 0,0 % | P_ID |
| banana | 1,0 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 81,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

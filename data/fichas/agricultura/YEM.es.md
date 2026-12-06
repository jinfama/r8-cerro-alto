# Yemen (YEM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 0,1 % de las toneladas es observado, el 0,0 % convertido y el 86,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: sorgo (41,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 3,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 14 | entra; además candidata en 10 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Aden | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 13 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Aden Protectorate | 1949-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 60 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Aden | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 21 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1952-1957 | comercio | 6 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Samper & Fernando (2003) | 1929-1959 | comercio | 24 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 118 filas en 118 casillas; ganan 14 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 14 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 118. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 14 | 0,1 | O (14) | café verde 1946: 9.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 301 | 13,2 | P_NV (140), P_BC_POP (80) | sorgo 1960: 684.783 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 131 | 2,8 | P_BC_CESTA (101), P_BC_TREND (30) | dátil 1950: 33.460 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.439 | 83,9 | P_NV (1.525), P_BC_POP (1.224) | sorgo 1949: 575.255 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,8 % |
| 1930-39 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 21,0 % |
| 1940-49 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 25,8 % |
| 1950-59 | 0,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 8,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| sorgo | 47,5 | 0,0 % | 0,0 % | P_NV |
| cebada | 9,6 | 0,0 % | 0,0 % | P_BC_POP |
| mijo | 3,5 | 0,0 % | 0,0 % | P_NV |
| otros cultivos estimulantes, especias y aromáticos n.c.o.p. | 2,7 | 0,0 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 2,7 | 0,0 % | 0,0 % | P_BC_CESTA |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 86,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

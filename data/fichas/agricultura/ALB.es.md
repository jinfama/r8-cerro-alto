# Albania (ALB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 16,3 % de las toneladas es observado, el 0,2 % convertido y el 65,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: otras hortalizas frescas n.c.o.p. (3,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 15,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 10 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 7,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1930-1945 | cultivos | 118 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 42 | entra; además candidata en 8 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1929-1960 | cultivos | 41 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical | 1929-1960 | cultivos | 18 | entra; además candidata en 191 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| FAO Production Yearbook | 1937-1959 | ganado | 48 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1929-1939 | ganado | 75 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical Trade | 1926-1959 | comercio | 122 | entra | — |
| FAO Trade Yearbook | 1955-1959 | comercio | 13 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1937 | comercio | 25 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Gingrich et al. (2015), nueve países europeos | 1940-1958 | usos del suelo | 10 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 472 filas en 225 casillas; ganan 219 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 118 casillas, 1930-1945.
  - Gana FAO Production Yearbook: 42 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 41 casillas, 1929-1960.
  - Gana Europe Historical: 18 casillas, 1934-1957.
- Casillas de producción con más de una fuente (1850-1960): 191 de 225. Conflictos de más del 10 % con la ganadora: 9 casillas.
  - avena 1960: gana Mitchell IHS (xls edition) (11.000 t); FAO Production Yearbook da 343.000 t.
  - maíz 1932: gana IIA (82.621 t); Mitchell IHS (xls edition) da 108.000 t.
  - trigo 1938: gana IIA (44.900 t); Mitchell IHS (xls edition) da 38.000 t.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 207 | 16,3 | O (207) | maíz 1957: 223.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 6 | 0,2 | P_FIBRA (6) | algodón bruto 1959: 21.840 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 102 | 5,8 | I_FORMA (36), I_LIN (23) | maíz 1948: 140.000 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1952 (Mitchell IHS (C2 F20)) |
| T4 | un ancla a 10 años o menos | 386 | 12,0 | P_BC_TREND (138), P_ID (110) | otras hortalizas frescas n.c.o.p. 1958: 100.924 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 441 | 22,2 | P_ID (136), P_BC_CESTA (101) | otras hortalizas frescas n.c.o.p. 1950: 67.908 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.690 | 43,5 | P_BC_POP (4.709), P_ID (972) | remolacha azucarera 1947: 54.789 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |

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
| 1920-29 | 3,2 % (0,0 %) | 5,7 % | 0,0 % (0,0 %) | 29,9 % |
| 1930-39 | 45,9 % (0,0 %) | 81,8 % | 0,0 % (0,0 %) | 31,6 % |
| 1940-49 | 18,7 % (0,0 %) | 0,8 % | 30,0 % (0,0 %) | 0,0 % |
| 1950-59 | 39,8 % (0,9 %) | 40,6 % | 70,0 % (0,0 %) | 5,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 7,6 | 41,0 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 4,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| remolacha azucarera | 4,5 | 4,8 % | 0,0 % | P_BC_POP |
| trigo | 3,0 | 55,8 % | 0,0 % | P_BC_ANALOG |
| aceituna | 2,0 | 13,6 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 65,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

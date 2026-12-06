# Brunéi (BRN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 24,3 % de las toneladas es observado, el 0,0 % convertido y el 60,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: otras hortalizas frescas n.c.o.p. (0,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 33,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 56,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 54 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1945 | cultivos | 17 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 68 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1923-1939 | ganado | 82 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 17 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1938 | comercio | 13 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 71 filas en 71 casillas; ganan 71 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 54 casillas, 1946-1960.
  - Gana IIA: 17 casillas, 1922-1945.
- Casillas de producción con más de una fuente (1850-1960): 0 de 71. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 7.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 71 | 24,3 | O (71) | naranja 1947: 71.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 13 | 2,2 | I_LIN (5), I_BRIDGE (3) | mandioca 1953: 7.000 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 165 | 13,0 | P_ID (96), P_BC_POP (28) | otras hortalizas frescas n.c.o.p. 1951: 4.641 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 316 | 25,3 | P_BC_CESTA (158), P_ID (145) | otras hortalizas frescas n.c.o.p. 1948: 18.627 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.624 | 35,2 | P_BC_POP (1.960), P_ID (664) | mandioca 1936: 3.221 t; anclas: después 1947 (FAO Production Yearbook (fao_1949)) |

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
| 1920-29 | 8,1 % (0,0 %) | 1,7 % | 0,0 % (0,0 %) | 57,8 % |
| 1930-39 | 9,8 % (0,0 %) | 81,3 % | 0,0 % (0,0 %) | 93,2 % |
| 1940-49 | 48,9 % (0,0 %) | 31,6 % | 0,0 % (0,0 %) | 55,6 % |
| 1950-59 | 57,9 % (0,0 %) | 98,1 % | 0,0 % (0,0 %) | 56,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| naranja | 0,3 | 41,6 % | 0,0 % | P_ID |
| banana | 0,2 | 21,3 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 0,2 | 0,0 % | 0,0 % | P_ID |
| mandioca | 0,2 | 16,7 % | 0,0 % | P_ID |
| arroz | 0,1 | 62,8 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 60,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

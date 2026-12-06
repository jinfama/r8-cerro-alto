# Nepal (NPL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,6 % de las toneladas es observado, el 0,0 % convertido y el 82,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: arroz (63,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 1,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1922-1944 | cultivos | 22 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 17 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Trade Yearbook | 1946-1959 | comercio | 23 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 17 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1947-1947 | usos del suelo | 1 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 39 filas en 39 casillas; ganan 39 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 22 casillas, 1922-1944.
  - Gana FAO Production Yearbook: 17 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 39. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 39 | 3,6 | O (39) | arroz 1960: 1.360.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 4 | 0,0 | I_LIN (3), I_GAP_LIN (1) | yute 1960: 32.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 232 | 13,7 | P_BC_POP (132), P_BC_TREND (70) | arroz 1954: 1.225.000 t; anclas: después 1955 (FAO Production Yearbook (fao_1958)) |
| T5 | a más de 10 años, indicador probado | 237 | 27,9 | P_BC_CESTA (188), P_BC_TREND (35) | maíz 1950: 690.363 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.321 | 54,7 | P_BC_POP (5.170), P_ID (151) | arroz 1944: 861.442 t; anclas: después 1955 (FAO Production Yearbook (fao_1958)) |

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
| 1920-29 | 0,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,6 % |
| 1930-39 | 0,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,5 % |
| 1940-49 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (10,0 %) | 2,3 % |
| 1950-59 | 19,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 81,4 | 8,6 % | 0,0 % | P_BC_POP |
| maíz | 50,7 | 0,0 % | 0,0 % | P_BC_CESTA |
| patata | 13,8 | 0,0 % | 0,0 % | P_BC_CESTA |
| trigo | 8,1 | 0,0 % | 0,0 % | P_BC_POP |
| caña de azúcar | 6,0 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 82,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

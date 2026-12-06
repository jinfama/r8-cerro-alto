# Afganistán (AFG) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,7 % de las toneladas es observado, el 0,2 % convertido y el 82,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1960. Lo más débil: trigo (137,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 4,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 39 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1954-1960 | cultivos | 21 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1935-1959 | cultivos | 12 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1960-1960 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1948-1959 | ganado | 29 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Trade Yearbook | 1946-1959 | comercio | 44 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 103 filas en 98 casillas; ganan 73 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 39 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 21 casillas, 1954-1960.
  - Gana ICAC World Cotton Statistics: 12 casillas, 1935-1959.
  - Gana USDA Statistics Cotton (tabla_v2): 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 5 de 98. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 2.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 35 | 5,7 | O (35) | trigo 1960: 2.279.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 25 | 0,2 | P_FIBRA (25) | algodón bruto 1957: 61.538 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 15 | 1,0 | I_LIN (8), P_PROXY (5) | trigo 1955: 2.162.000 t; anclas: antes 1954 (Mitchell IHS (C2 B141)), después 1956 (Mitchell IHS (C2 B143)) |
| T4 | un ancla a 10 años o menos | 306 | 10,7 | P_BC_POP (154), P_BC_TREND (105) | trigo 1953: 2.124.000 t; anclas: después 1954 (Mitchell IHS (C2 B141)) |
| T5 | a más de 10 años, indicador probado | 372 | 6,3 | P_ID (171), P_BC_POP (80) | otras hortalizas frescas n.c.o.p. 1920: 320.464 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.143 | 76,2 | P_ID (1.707), P_BC_POP (1.335) | trigo 1920: 2.746.586 t; anclas: después 1954 (Mitchell IHS (C2 B141)) |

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
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 0,0 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 0,0 % (0,3 %) | 8,7 % | 0,0 % (0,0 %) | 0,3 % |
| 1950-59 | 35,6 % (0,9 %) | 17,7 % | 0,0 % (0,0 %) | 47,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 173,0 | 7,6 % | 0,0 % | P_BC_POP |
| maíz | 39,4 | 8,4 % | 0,0 % | P_BC_POP |
| cebolla y chalote secos | 38,0 | 0,0 % | 0,0 % | P_ID |
| cebada | 24,0 | 8,5 % | 0,0 % | P_ID |
| arroz | 22,2 | 8,2 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 82,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

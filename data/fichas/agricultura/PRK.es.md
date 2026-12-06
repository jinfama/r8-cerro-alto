# Corea del Norte (PRK) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 23,6 % de las toneladas es observado, el 0,0 % convertido y el 56,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: otras hortalizas frescas n.c.o.p. (28,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 22,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 7,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · Korea, North | 1958-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 1 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 322 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1919-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 12 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1957-1959 | comercio | 9 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Korea (undivided)»: cifra impresa de producción en 102 años (1909-2010) y 27 productos; sucesores: KOR; PRK.
- Reparto de una madre impresa (T2): 275 casillas, 22,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: arroz 1937, 1.588.141 t (P_AGREGADO), reparto de Korea (undivided) 1937: 5.013.000 t. Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 335 filas en 335 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 335. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 6.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1 | 0,7 | O (1) | arroz 1958: 1.509.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 275 | 22,9 | P_AGREGADO (275) | arroz 1937: 1.588.141 t; anclas: después 1958 ([sin medir]) |
| T3 | entre dos anclas | 2 | 1,5 | I_LIN (2) | arroz 1960: 1.809.000 t; anclas: antes 1958 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 330 | 18,1 | P_BC_TREND (180), P_PROXY (54) | arroz 1957: 1.509.000 t; anclas: después 1958 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 807 | 39,4 | P_BC_POP (315), P_BC_TREND (105) | arroz 1946: 1.232.785 t; anclas: después 1958 ([sin medir]) |
| T6 | sin ancla o solo la población | 2.359 | 17,4 | P_BC_POP (2.217), P_ID (142) | repollo 1945: 132.223 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 4,0 % (0,0 %) | 0,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 53,5 % (0,0 %) | 23,9 % | 0,0 % (0,0 %) | 7,9 % |
| 1920-29 | 54,6 % (0,0 %) | 57,3 % | 0,0 % (0,0 %) | 9,8 % |
| 1930-39 | 61,3 % (0,0 %) | 89,4 % | 0,0 % (0,0 %) | 20,8 % |
| 1940-49 | 26,7 % (0,0 %) | 10,3 % | 0,0 % (0,0 %) | 0,1 % |
| 1950-59 | 3,7 % (0,0 %) | 12,5 % | 0,0 % (0,0 %) | 23,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 77,6 | 46,0 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 34,9 | 0,0 % | 0,0 % | P_BC_CESTA |
| soja | 15,9 | 15,6 % | 0,0 % | P_BC_TIERRA |
| patata | 15,1 | 39,5 % | 0,0 % | P_BC_POP |
| judía seca | 10,0 | 3,5 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `PROPOSE-15` (IN_PROGRESS): PROPOSE-15 — Split de imperios / entidades multi-sucesor (AOF, CMR/NGA, KOR/PRK, SYR…)
- A más de 10 años de una cifra (T5-T6): 56,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

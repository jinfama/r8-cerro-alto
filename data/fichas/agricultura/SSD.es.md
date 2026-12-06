# Sudán del Sur (SSD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 7,9 % de las toneladas es observado, el 0,0 % convertido y el 88,8 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (14,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 6,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Sudan (former, incl. South Sudan)»: cifra impresa de producción en 108 años (1903-2010) y 31 productos; sucesores: SDN; SSD.
- Reparto de una madre impresa (T2): 146 casillas, 7,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1958, 362.724 t (P_BC_ENTITY), reparto de Sudan (former, incl. South Sudan) 1958: 1.372.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SDN_FORMER».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 146 | 7,9 | P_BC_ENTITY (118), P_ID (28) | sorgo 1958: 362.724 t; anclas: madre impresa a 0 años, después 2012 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 106 | 3,2 | P_BC_ENTITY (88), P_ID (18) | sorgo 1936: 131.004 t; anclas: madre impresa a 10 años, después 2012 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 2.250 | 88,5 | P_BC_ENTITY (2.058), P_ID (192) | mandioca 1959: 198.232 t; anclas: después 2012 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1 | 0,3 | I_NV (1) | mandioca 1960: 195.645 t; anclas: después 2012 (FAOSTAT) |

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
| 1920-29 | 2,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 4,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 13,0 % (0,0 %) | 26,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 34,7 % (0,0 %) | 22,8 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 14,6 | 0,0 % | 0,0 % | P_BC_ENTITY |
| sorgo | 14,2 | 23,3 % | 0,0 % | P_BC_ENTITY |
| otras frutas n.c.o.p. | 10,0 | 0,0 % | 0,0 % | P_BC_ENTITY |
| otras hortalizas frescas n.c.o.p. | 9,7 | 0,0 % | 0,0 % | P_BC_ENTITY |
| ñame | 2,2 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `GANADO-SUDAN-FORMER` (OPEN): Ganado: comercio de animales vivos de «Sudan (former)» 1961-2011 entero en SDN, sin repartir con Sudán del Sur
- A más de 10 años de una cifra (T5-T6): 88,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

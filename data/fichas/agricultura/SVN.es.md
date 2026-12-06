# Eslovenia (SVN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 67,1 % de las toneladas es observado, el 0,0 % convertido y el 21,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. (2,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Yugoslavia (SFR/Kingdom)»: cifra impresa de producción en 93 años (1909-2005) y 85 productos; sucesores: SRB; HRV; BIH; SVN; MNE; MKD.
- Reparto de una madre impresa (T2): 1.020 casillas, 67,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1957, 317.914 t (P_BC_ENTITY), reparto de Yugoslavia (SFR/Kingdom) 1957: 3.310.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:YUG|14e:reparto del nivel del primer impreso de un hermano (x1.0663)».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 1.020 | 67,1 | P_BC_ENTITY (942), P_ID (78) | patata 1957: 317.914 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 458 | 11,8 | P_BC_ENTITY (430), P_ID (28) | patata 1941: 146.796 t; anclas: madre impresa a 1 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 6.192 | 21,1 | P_BC_ENTITY (5.724), P_ID (455) | uva 1898: 49.737 t; anclas: madre impresa a 11 años, después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1 | 0,0 | P_NV (1) | kiwi 1960: 13 t; anclas: después 2003 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 24,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 13,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 69,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 69,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 69,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 70,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 72,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 82,0 % (0,0 %) | 52,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 84,3 % (0,0 %) | 1,4 % | 10,0 % (0,0 %) | 0,0 % |
| 1940-49 | 41,5 % (0,0 %) | 2,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 86,4 % (0,0 %) | 14,9 % | 30,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 11,6 | 87,1 % | 0,0 % | P_BC_ENTITY |
| trigo | 9,4 | 86,6 % | 0,0 % | P_BC_ENTITY |
| maíz | 8,7 | 89,5 % | 0,0 % | P_BC_ENTITY |
| uva | 6,0 | 48,9 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 4,1 | 81,3 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 21,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

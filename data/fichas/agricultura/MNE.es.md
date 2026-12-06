# Montenegro (MNE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 15,8 % de las toneladas es observado, el 0,0 % convertido y el 73,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: sandía (2,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 9,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Yugoslavia (SFR/Kingdom)»: cifra impresa de producción en 93 años (1909-2005) y 85 productos; sucesores: SRB; HRV; BIH; SVN; MNE; MKD.
- Reparto de una madre impresa (T2): 420 casillas, 15,8 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: uva 1958, 31.191 t (P_BC_ENTITY), reparto de Yugoslavia (SFR/Kingdom) 1958: 1.190.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:YUG|14e:nivel del primer impreso propio (x0.861)».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 420 | 15,8 | P_BC_ENTITY (414), P_ID (6) | uva 1958: 31.191 t; anclas: madre impresa a 0 años, después 2006 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 338 | 10,6 | P_BC_ENTITY (328), P_ID (10) | uva 1911: 24.981 t; anclas: madre impresa a 1 años, después 2006 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 3.127 | 73,6 | P_BC_ENTITY (2.966), P_ID (151) | sandía 1911: 32.489 t; anclas: después 2006 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1 | 0,0 | P_NV (1) | kiwi 1960: 31 t; anclas: después 2008 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 3,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 5,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 33,6 % (0,0 %) | 62,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 35,8 % (0,0 %) | 14,2 % | 10,0 % (0,0 %) | 0,0 % |
| 1940-49 | 14,1 % (0,0 %) | 6,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 55,7 % (0,0 %) | 3,8 % | 30,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| sandía | 2,7 | 0,0 % | 0,0 % | P_BC_ENTITY |
| uva | 2,1 | 36,8 % | 0,0 % | P_BC_ENTITY |
| repollo | 1,9 | 0,0 % | 0,0 % | P_BC_ENTITY |
| patata | 1,3 | 44,7 % | 0,0 % | P_BC_ENTITY |
| tomate | 1,0 | 7,3 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 73,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

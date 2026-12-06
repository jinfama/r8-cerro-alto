# Bosnia y Herzegovina (BIH) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,1 % de las toneladas es observado, el 0,0 % convertido y el 40,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: maíz (8,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 9,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Yugoslavia (SFR/Kingdom)»: cifra impresa de producción en 93 años (1909-2005) y 85 productos; sucesores: SRB; HRV; BIH; SVN; MNE; MKD.
- Reparto de una madre impresa (T2): 577 casillas, 43,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1960, 607.025 t (P_BC_ENTITY), reparto de Yugoslavia (SFR/Kingdom) 1960: 3.270.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:YUG|14e:reparto del nivel del primer impreso de un hermano (x1.0659)».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 577 | 43,1 | P_BC_ENTITY (556), P_ID (21) | patata 1960: 607.025 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 456 | 16,9 | P_BC_ENTITY (455), P_ID (1) | maíz 1919: 301.338 t; anclas: madre impresa a 1 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 5.083 | 40,0 | P_BC_ENTITY (4.966), P_ID (117) | maíz 1898: 229.194 t; anclas: madre impresa a 11 años, después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 0 | 0 | | |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 8,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 15,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 82,1 % (0,0 %) | 57,1 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 85,7 % (0,0 %) | 9,0 % | 10,0 % (0,0 %) | 0,0 % |
| 1940-49 | 49,4 % (0,0 %) | 4,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 90,0 % (0,0 %) | 10,1 % | 30,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 27,6 | 50,9 % | 0,0 % | P_BC_ENTITY |
| patata | 20,8 | 53,2 % | 0,0 % | P_BC_ENTITY |
| trigo | 18,3 | 50,5 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 7,3 | 52,8 % | 0,0 % | P_BC_ENTITY |
| repollo | 4,2 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 40,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

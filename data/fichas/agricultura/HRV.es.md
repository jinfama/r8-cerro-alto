# Croacia (HRV) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 69,6 % de las toneladas es observado, el 0,0 % convertido y el 19,4 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: maíz verde (25,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 8,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) · Croatia-Slavonia | 1885-1916 | cultivos | 0 | no gana en ninguna casilla: candidata en 200 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Madre «Yugoslavia (SFR/Kingdom)»: cifra impresa de producción en 93 años (1909-2005) y 85 productos; sucesores: SRB; HRV; BIH; SVN; MNE; MKD.
- Reparto de una madre impresa (T2): 1.125 casillas, 69,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: maíz 1936, 1.702.037 t (P_BC_ENTITY), reparto de Yugoslavia (SFR/Kingdom) 1936: 5.180.500 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:YUG|14e:reparto del nivel del primer impreso de un hermano (x1.0003)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 200 filas en 200 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 200. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 1.125 | 69,6 | P_BC_ENTITY (1.011), P_ID (114) | maíz 1936: 1.702.037 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 511 | 10,9 | P_BC_ENTITY (463), P_ID (48) | maíz 1919: 907.472 t; anclas: madre impresa a 1 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 6.392 | 19,4 | P_BC_ENTITY (5.991), P_ID (396) | maíz verde 1960: 351.074 t; anclas: después 2000 (FAOSTAT) |
| T6 | sin ancla o solo la población | 86 | 0,1 | P_ID (86) | mijo 1960: 2.327 t; anclas: después 1992 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 26,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 14,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 74,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 74,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 74,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 75,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 73,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 82,7 % (0,0 %) | 53,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 85,6 % (0,0 %) | 7,3 % | 10,0 % (0,0 %) | 0,0 % |
| 1940-49 | 46,4 % (0,0 %) | 3,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 86,1 % (0,0 %) | 13,6 % | 30,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 85,9 | 89,6 % | 0,0 % | P_BC_ENTITY |
| trigo | 45,1 | 86,7 % | 0,0 % | P_BC_ENTITY |
| patata | 39,6 | 87,1 % | 0,0 % | P_BC_ENTITY |
| maíz verde | 25,1 | 0,0 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 22,3 | 81,3 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 19,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

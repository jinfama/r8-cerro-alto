# Eslovaquia (SVK) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 75,4 % de las toneladas es observado, el 0,0 % convertido y el 12,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: repollo (8,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Czechoslovakia»: cifra impresa de producción en 97 años (1914-2010) y 74 productos; sucesores: CZE; SVK.
- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Reparto de una madre impresa (T2): 1.155 casillas, 75,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1929, 3.057.999 t (P_BC_ENTITY), reparto de Czechoslovakia 1929: 10.695.718 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:CSK».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 1.155 | 75,4 | P_BC_ENTITY (1.034), P_ID (121) | patata 1929: 3.057.999 t; anclas: madre impresa a 0 años, después 1993 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 536 | 12,5 | P_BC_ENTITY (476), P_ID (60) | patata 1868: 1.372.334 t; anclas: después 1993 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 6.473 | 12,2 | P_BC_ENTITY (6.170), P_ID (303) | remolacha azucarera 1858: 712.711 t; anclas: madre impresa a 11 años, después 1993 (FAOSTAT) |
| T6 | sin ancla o solo la población | 0 | 0 | | |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 27,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 9,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 80,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 75,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 83,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 87,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 82,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 90,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 89,5 % (0,0 %) | 5,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 85,9 % (0,0 %) | 46,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 92,1 % (0,0 %) | 21,3 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 172,7 | 88,5 % | 0,0 % | P_ID |
| remolacha azucarera | 85,1 | 84,0 % | 0,0 % | P_BC_ENTITY |
| trigo | 46,0 | 87,8 % | 0,0 % | P_BC_ENTITY |
| cebada | 46,0 | 80,4 % | 0,0 % | P_BC_ENTITY |
| centeno | 24,7 | 79,1 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `USOS-SUCESORES-CSK` (OPEN): Usos del suelo y cultivos: Chequia (y Eslovaquia) antes de 1918, con la guía de Checoslovaquia sin reparto impreso
- A más de 10 años de una cifra (T5-T6): 12,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

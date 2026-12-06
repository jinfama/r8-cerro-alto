# Turkmenistán (TKM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 49,2 % de las toneladas es observado, el 0,0 % convertido y el 40,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: sandía (7,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 54,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 32,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 3 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 519 casillas, 49,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: algodón bruto 1959, 970.834 t (P_BC_ENTITY), reparto de USSR 1959: 4.772.936 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SUN».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 519 | 49,2 | P_BC_ENTITY (518), P_ID (1) | algodón bruto 1959: 970.834 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 293 | 10,0 | P_BC_ENTITY (293) | algodón bruto 1917: 173.563 t; anclas: madre impresa a 2 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 2.074 | 40,6 | P_BC_ENTITY (1.958), P_ID (61) | algodón bruto 1851: 166.718 t; anclas: madre impresa a 58 años, después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 111 | 0,1 | P_ID (111) | avena 1960: 1.663 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 1,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 9,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 11,1 % (0,0 %) | 18,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 15,4 % (0,0 %) | 27,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 28,3 % (0,0 %) | 81,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 44,2 % (0,0 %) | 89,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 35,3 % (0,0 %) | 69,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 53,7 % (0,0 %) | 87,4 % | 0,0 % (0,0 %) | 2,4 % |
| 1930-39 | 73,4 % (0,0 %) | 72,5 % | 0,0 % (0,0 %) | 49,0 % |
| 1940-49 | 56,9 % (0,0 %) | 73,4 % | 0,0 % (0,0 %) | 25,2 % |
| 1950-59 | 82,5 % (0,0 %) | 81,6 % | 0,0 % (0,0 %) | 57,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| algodón bruto | 24,0 | 73,7 % | 0,0 % | I_FORMA |
| sandía | 7,4 | 0,0 % | 0,0 % | P_BC_ENTITY |
| trigo | 7,0 | 59,1 % | 0,0 % | P_BC_ENTITY |
| maíz | 4,3 | 57,3 % | 0,0 % | P_BC_ENTITY |
| tomate | 3,0 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 40,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

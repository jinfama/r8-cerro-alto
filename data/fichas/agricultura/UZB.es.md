# Uzbekistán (UZB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 32,1 % de las toneladas es observado, el 0,0 % convertido y el 60,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: otras hortalizas frescas n.c.o.p. (55,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 52,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 31,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 628 casillas, 32,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: algodón bruto 1959, 2.841.091 t (P_BC_ENTITY), reparto de USSR 1959: 4.772.936 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SUN».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 628 | 32,1 | P_BC_ENTITY (622), P_ID (6) | algodón bruto 1959: 2.841.091 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 487 | 7,2 | P_BC_ENTITY (467), P_ID (20) | algodón bruto 1917: 500.875 t; anclas: madre impresa a 2 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 7.302 | 60,7 | P_BC_ENTITY (7.004), P_ID (243) | otras hortalizas frescas n.c.o.p. 1960: 764.553 t; anclas: después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 0 | 0 | | |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 8,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 3,6 % (0,0 %) | 16,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 5,9 % (0,0 %) | 23,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 13,2 % (0,0 %) | 70,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 22,5 % (0,0 %) | 77,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 18,2 % (0,0 %) | 59,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 29,4 % (0,0 %) | 76,7 % | 0,0 % (0,0 %) | 8,1 % |
| 1930-39 | 50,6 % (0,0 %) | 69,1 % | 0,0 % (0,0 %) | 36,6 % |
| 1940-49 | 39,4 % (0,0 %) | 67,8 % | 0,0 % (0,0 %) | 26,0 % |
| 1950-59 | 64,9 % (0,0 %) | 66,1 % | 0,0 % (0,0 %) | 50,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| algodón bruto | 67,5 | 76,0 % | 0,0 % | I_FORMA |
| otras hortalizas frescas n.c.o.p. | 55,1 | 0,0 % | 0,0 % | P_BC_ENTITY |
| sandía | 33,1 | 0,0 % | 0,0 % | P_BC_ENTITY |
| trigo | 17,7 | 59,0 % | 0,0 % | P_BC_ENTITY |
| tomate | 10,9 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 60,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

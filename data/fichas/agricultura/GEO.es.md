# Georgia (GEO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 4,2 % de las toneladas es observado, el 0,0 % convertido y el 93,8 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: maíz (33,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 36,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 18,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 182 casillas, 4,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: uva 1960, 192.775 t (P_BC_ENTITY), reparto de USSR 1960: 1.871.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SUN|14e:cuadre con la madre (x0.7902, CULTIVOS-SUCESORES-1992 A; coordinador, 13-nov-2026)».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 182 | 4,2 | P_BC_ENTITY (178), P_ID (4) | uva 1960: 192.775 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 143 | 2,0 | P_BC_ENTITY (133), P_ID (10) | manzana 1946: 95.941 t; anclas: madre impresa a 4 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 4.304 | 43,1 | P_BC_ENTITY (3.899), P_ID (405) | mandarina 1960: 190.948 t; anclas: después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.155 | 50,7 | P_NV (1.111), I_NV (44) | maíz 1960: 497.589 t; anclas: después 1992 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 5,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,9 % (0,0 %) | 11,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,9 % (0,0 %) | 16,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 1,0 % (0,0 %) | 48,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 1,4 % (0,0 %) | 53,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 3,5 % (0,0 %) | 39,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 5,7 % (0,0 %) | 61,5 % | 0,0 % (0,0 %) | 26,4 % |
| 1930-39 | 9,1 % (0,0 %) | 55,7 % | 0,0 % (0,0 %) | 56,3 % |
| 1940-49 | 3,2 % (0,0 %) | 41,5 % | 0,0 % (0,0 %) | 7,2 % |
| 1950-59 | 10,2 % (0,0 %) | 35,8 % | 0,0 % (0,0 %) | 44,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 33,1 | 0,0 % | 0,0 % | P_NV |
| patata | 14,6 | 0,0 % | 0,0 % | P_NV |
| mandarina | 11,4 | 0,0 % | 0,0 % | P_ID |
| manzana | 9,0 | 4,8 % | 0,0 % | P_BC_ENTITY |
| trigo | 9,0 | 0,0 % | 0,0 % | P_NV |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 93,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

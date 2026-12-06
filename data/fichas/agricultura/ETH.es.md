# Etiopía (ETH) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,5 % de las toneladas es observado, el 0,0 % convertido y el 88,5 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mijo (123,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 1,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 13,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1947-1960 | cultivos | 48 | entra; además candidata en 208 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1939-1945 | cultivos | 1 | entra; además candidata en 5 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1930-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 16 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| Mitchell IHS (xls edition) | 1909-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 50 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Ethiopia (former, incl. Eritrea)»: cifra impresa de producción en 81 años (1909-1992) y 51 productos; sucesores: ETH; ERI.
- Reparto de una madre impresa (T2): 133 casillas, 1,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: cebada 1953, 625.486 t (P_BC_ENTITY), reparto de Ethiopia (former, incl. Eritrea) 1953: 600.000 t. Traza: «|13_resto_madre:ETH_FORMER|14e:x1.1031 (sin superficie, reparto con la superficie)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 328 filas en 310 casillas; ganan 49 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 48 casillas, 1947-1951.
  - Gana IIA: 1 casillas, 1945-1945.
- Casillas de producción con más de una fuente (1850-1960): 18 de 310. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - café verde 1950: gana FAO Production Yearbook (31.200 t); Mitchell IHS (xls edition) da 47.000 t.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 45 | 2,0 | O (45) | mijo 1948: 1.400.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 2 | 0,0 | P_FIBRA (2) | algodón bruto 1950: 6.067 t; anclas: después 1993 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 133 | 1,6 | P_BC_ENTITY (107), P_ID (17) | cebada 1953: 625.486 t; anclas: madre impresa a 0 años, antes 1951 (FAO Production Yearbook (fao_1953)), después 1993 (FAOSTAT) |
| T3 | entre dos anclas | 64 | 1,8 | I_FORMA (44), I_GAP_LIN (16) | mijo 1952: 1.272.843 t; anclas: antes 1951 (FAO Production Yearbook (fao_1953)), después 1993 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 353 | 6,1 | P_BC_ENTITY (268), P_ID (84) | mijo 1946: 1.400.000 t; anclas: madre impresa a 7 años, después 1947 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 7.290 | 83,2 | P_BC_ENTITY (6.641), P_ID (642) | mijo 1850: 1.470.620 t; anclas: madre impresa a 103 años, después 1947 (FAO Production Yearbook (fao_1949)) |
| T6 | sin ancla o solo la población | 116 | 5,4 | P_BC_POP (89), P_BC_SINPLANO (22) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1960: 372.478 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,7 % |
| 1910-19 | 0,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 4,7 % |
| 1920-29 | 1,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 18,2 % |
| 1930-39 | 2,7 % (0,0 %) | 1,1 % | 0,0 % (0,0 %) | 30,0 % |
| 1940-49 | 14,0 % (0,0 %) | 4,0 % | 0,0 % (0,0 %) | 21,3 % |
| 1950-59 | 21,1 % (0,0 %) | 5,7 % | 20,0 % (0,0 %) | 36,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mijo | 149,3 | 4,6 % | 0,0 % | P_BC_ENTITY |
| otros cereales n.c.o.p. | 102,1 | 0,0 % | 0,0 % | P_BC_ENTITY |
| caña de azúcar | 61,4 | 0,0 % | 0,0 % | P_BC_ENTITY |
| cebada | 48,2 | 11,6 % | 0,0 % | P_BC_ENTITY |
| maíz | 38,1 | 4,5 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `USOS-ETIOPIA-CIFRA-REDONDA-1711` (OPEN): Usos del suelo: Etiopía, ancla de una cifra redonda repetida (regla x1,2 en el umbral)
- `POBLACION-ETIOPIA-PLANA-1511` (BLOCKED): Población de Etiopía plana antes de 1950 (y Bután, Baréin, Nauru y Vaticano): rehacer cultivos, ganado y usos cuando población saque versión nueva
- A más de 10 años de una cifra (T5-T6): 88,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

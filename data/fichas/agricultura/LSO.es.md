# Lesoto (LSO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 19,5 % de las toneladas es observado, el 0,0 % convertido y el 45,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: maíz (1,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 30,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 3 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 26,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · Basutoland | 1946-1949 | cultivos | 0 | no gana en ninguna casilla: candidata en 15 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Basutoland | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 44 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1938-1959 | ganado | 57 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1945 | ganado | 120 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1875-1959 | ganado | 8 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1893-1959 | comercio | 139 | entra | `01_sources_digital/actd_african_commodity_trade` |
| Anuario FAO 1949 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 59 filas en 59 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 59. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 4.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 59 | 19,5 | O (59) | maíz 1937: 103.100 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 38 | 9,1 | I_FORMA (16), P_PROXY (12) | maíz 1960: 101.958 t; anclas: antes 1949 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 157 | 26,3 | P_ID (86), P_BC_POP (31) | trigo 1960: 57.540 t; anclas: antes 1949 ([sin medir]), después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 145 | 23,0 | P_BC_ANALOG (73), P_ID (62) | maíz 1910: 48.343 t; anclas: después 1923 ([sin medir]) |
| T6 | sin ancla o solo la población | 711 | 22,1 | P_BC_POP (467), P_ID (244) | maíz 1857: 16.606 t; anclas: después 1923 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 1,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,7 % |
| 1900-09 | 0,0 % (0,0 %) | 0,8 % | 0,0 % (0,0 %) | 35,5 % |
| 1910-19 | 0,0 % (0,0 %) | 14,4 % | 0,0 % (0,0 %) | 20,0 % |
| 1920-29 | 51,3 % (0,0 %) | 78,4 % | 0,0 % (0,0 %) | 47,4 % |
| 1930-39 | 47,7 % (0,0 %) | 86,6 % | 0,0 % (0,0 %) | 41,5 % |
| 1940-49 | 62,6 % (0,0 %) | 31,2 % | 10,0 % (0,0 %) | 34,8 % |
| 1950-59 | 0,0 % (0,0 %) | 55,4 % | 20,0 % (0,0 %) | 29,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 4,1 | 28,8 % | 0,0 % | P_BC_ANALOG |
| trigo | 1,7 | 28,8 % | 0,0 % | P_ID |
| sorgo | 1,3 | 7,8 % | 0,0 % | P_ID |
| otras frutas n.c.o.p. | 0,8 | 0,0 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 0,6 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 45,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

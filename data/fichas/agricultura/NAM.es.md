# Namibia (NAM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,0 % de las toneladas es observado, el 0,0 % convertido y el 66,5 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. (3,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 66,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 15,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · South-West Africa | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 27 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · South-West Africa | 1922-1939 | cultivos | 0 | no gana en ninguna casilla: candidata en 36 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1903-1959 | ganado | 127 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1924-1954 | comercio | 46 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1954 | comercio | 29 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 60 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 63 filas en 63 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 63. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 9.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 62 | 3,0 | O (62) | judía seca 1946: 46.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 59 | 7,3 | I_FORMA (33), I_LIN (12) | judía seca 1947: 45.887 t; anclas: antes 1946 ([sin medir]), después 2000 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 131 | 23,1 | P_BC_POP (49), P_ID (41) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1955: 184.819 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 198 | 34,4 | P_BC_CESTA (99), P_ID (71) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1950: 115.697 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.325 | 32,1 | P_BC_POP (2.062), P_ID (251) | judía seca 1935: 33.480 t; anclas: después 1946 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 36,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (0,0 %) | 26,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 2,3 % (0,0 %) | 96,0 % | 0,0 % (0,0 %) | 17,7 % |
| 1930-39 | 3,1 % (0,0 %) | 87,8 % | 0,0 % (0,0 %) | 46,3 % |
| 1940-49 | 3,6 % (0,0 %) | 41,7 % | 0,0 % (0,0 %) | 35,2 % |
| 1950-59 | 7,6 % (0,0 %) | 96,9 % | 0,0 % (0,0 %) | 20,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 4,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| judía seca | 2,7 | 1,7 % | 0,0 % | P_ID |
| mijo | 0,7 | 12,0 % | 0,0 % | P_ID |
| maíz | 0,3 | 44,7 % | 0,0 % | P_BC_POP |
| otras frutas n.c.o.p. | 0,2 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 66,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

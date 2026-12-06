# Guinea-Bisáu (GNB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,5 % de las toneladas es observado, el 0,0 % convertido y el 73,1 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: fruto de palma (5,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 5,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 30,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1924-1960 | cultivos | 12 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · Portuguese Guinea | 1949-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 20 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Portuguese Guinea | 1926-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 32 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA | 1925-1943 | ganado | 37 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1911-1915 | comercio | 5 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 49 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 78 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 81 filas en 61 casillas; ganan 12 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 12 casillas, 1924-1960.
- Casillas de producción con más de una fuente (1850-1960): 20 de 61. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 61 | 5,5 | O (61) | cacahuete con cáscara 1960: 64.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 55 | 5,8 | I_FORMA (50), I_LIN (3) | arroz 1960: 50.064 t; anclas: antes 1933 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 202 | 15,6 | P_BC_POP (79), P_BC_TREND (58) | fruto de palma 1960: 150.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 106 | 7,1 | P_BC_POP (59), P_BC_TREND (30) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1950: 37.361 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.988 | 66,0 | P_BC_POP (1.350), P_ID (350) | fruto de palma 1950: 107.127 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,3 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 13,5 % |
| 1920-29 | 7,9 % (0,0 %) | 12,7 % | 0,0 % (0,0 %) | 35,3 % |
| 1930-39 | 14,2 % (0,0 %) | 17,7 % | 0,0 % (0,0 %) | 59,6 % |
| 1940-49 | 9,2 % (0,0 %) | 14,6 % | 0,0 % (0,0 %) | 8,8 % |
| 1950-59 | 8,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 56,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| fruto de palma | 6,8 | 0,0 % | 0,0 % | P_BC_POP |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 2,5 | 0,0 % | 0,0 % | P_NV |
| cacahuete con cáscara | 2,2 | 38,6 % | 0,0 % | P_BC_POP |
| plátano macho | 1,4 | 0,0 % | 0,0 % | P_NV |
| arroz | 1,3 | 8,7 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 73,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

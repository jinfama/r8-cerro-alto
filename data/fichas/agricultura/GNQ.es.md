# Guinea Ecuatorial (GNQ) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 9,4 % de las toneladas es observado, el 0,0 % convertido y el 77,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: fruto de palma (1,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 1,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 29,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1900-1960 | cultivos | 38 | entra; además candidata en 23 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1927-1944 | cultivos | 11 | entra; además candidata en 5 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook · Spanish Fernando Po | 1958-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Spanish Guinea | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 35 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1951-1958 | ganado | 9 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1929-1943 | ganado | 29 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 65 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1916-1919 | comercio | 6 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 114 filas en 85 casillas; ganan 49 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 38 casillas, 1900-1958.
  - Gana IIA: 11 casillas, 1933-1944.
- Casillas de producción con más de una fuente (1850-1960): 29 de 85. Conflictos de más del 10 % con la ganadora: 8 casillas.
  - cacao en grano 1935: gana IIA (14.200 t); Mitchell IHS (xls edition) da 8.000 t.
  - cacao en grano 1943: gana IIA (16.800 t); Mitchell IHS (xls edition) da 13.000 t.
  - cacao en grano 1934: gana IIA (11.800 t); Mitchell IHS (xls edition) da 9.000 t.
- Casillas marcadas para revisar en la página (manual_review): 11.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 81 | 9,4 | O (81) | cacao en grano 1959: 27.500 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 4 | 0,3 | I_LIN (3), P_PROXY (1) | café verde 1959: 6.550 t; anclas: antes 1958 ([sin medir]), después 1960 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 98 | 12,6 | P_BC_POP (35), P_BC_TREND (27) | mandioca 1960: 26.325 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 105 | 4,8 | P_BC_POP (79), P_BC_TREND (15) | fruto de palma 1950: 21.870 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 933 | 72,8 | P_BC_POP (646), P_NV (142) | mandioca 1950: 22.106 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 3,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 8,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 10,5 % |
| 1920-29 | 11,6 % (0,0 %) | 0,1 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 15,9 % (0,0 %) | 0,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 15,5 % (0,0 %) | 15,6 % | 0,0 % (0,0 %) | 28,4 % |
| 1950-59 | 20,5 % (0,0 %) | 13,4 % | 0,0 % (0,0 %) | 91,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| fruto de palma | 1,7 | 0,0 % | 0,0 % | P_BC_POP |
| mandioca | 1,6 | 0,0 % | 0,0 % | P_NV |
| plátano macho | 0,8 | 0,0 % | 0,0 % | P_BC_POP |
| banana | 0,7 | 0,0 % | 0,0 % | P_BC_POP |
| cacao en grano | 0,6 | 97,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 77,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

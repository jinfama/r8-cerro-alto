# Laos (LAO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 38,9 % de las toneladas es observado, el 0,0 % convertido y el 53,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: arroz (9,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 14,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 20 | entra; además candidata en 19 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1880-1960 | cultivos | 7 | entra; además candidata en 43 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · French Laos | 1949-1953 | cultivos | 0 | no gana en ninguna casilla: candidata en 34 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1942 | cultivos | 0 | no gana en ninguna casilla: candidata en 64 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Laos | 1926-1943 | cultivos | 0 | no gana en ninguna casilla: candidata en 85 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1935-1957 | ganado | 17 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1925-1941 | ganado | 68 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1956-1959 | comercio | 4 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1954-1954 | usos del suelo | 1 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French Indochina»: cifra impresa de producción en 52 años (1880-1951) y 23 productos; sucesores: VNM; KHM; LAO.
- Reparto de una madre impresa (T2): 70 casillas, 20,7 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: arroz 1914, 956.282 t (P_AGREGADO), reparto de French Indochina 1914: 6.996.000 t. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 272 filas en 228 casillas; ganan 27 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 20 casillas, 1955-1960.
  - Gana Mitchell IHS (xls edition): 7 casillas, 1949-1960.
- Casillas de producción con más de una fuente (1850-1960): 44 de 228. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 4.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 100 | 18,2 | O (100) | arroz 1950: 570.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 14 | 0,0 | P_FIBRA (14) | algodón bruto 1959: 3.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 70 | 20,7 | P_AGREGADO (70) | arroz 1914: 956.282 t; anclas: después 1926 ([sin medir]) |
| T3 | entre dos anclas | 78 | 3,9 | I_WAR (32), I_LIN (16) | arroz 1944: 428.384 t; anclas: antes 1942 ([sin medir]), después 1949 (Mitchell IHS (C2 U127)) |
| T4 | un ancla a 10 años o menos | 271 | 4,0 | P_BC_TREND (121), P_ID (83) | boniato 1950: 119.000 t; anclas: después 1951 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 230 | 15,1 | P_ID (67), P_BC_TREND (60) | arroz 1911: 556.757 t; anclas: después 1926 ([sin medir]) |
| T6 | sin ancla o solo la población | 2.901 | 38,1 | P_BC_POP (1.977), P_ID (924) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1960: 124.887 t; anclas: después 2009 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1910-19 | 62,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,2 % |
| 1920-29 | 73,2 % (0,0 %) | 47,1 % | 0,0 % (0,0 %) | 0,9 % |
| 1930-39 | 51,3 % (0,0 %) | 76,8 % | 0,0 % (0,0 %) | 0,7 % |
| 1940-49 | 44,3 % (0,0 %) | 1,1 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 61,2 % (0,1 %) | 26,2 % | 0,0 % (10,0 %) | 0,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 33,8 | 67,9 % | 0,0 % | P_ID |
| boniato | 7,6 | 3,3 % | 0,0 % | P_BC_POP |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 7,1 | 0,0 % | 0,0 % | P_BC_POP |
| maíz | 3,0 | 32,0 % | 0,0 % | P_BC_POP |
| taro | 2,4 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 53,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

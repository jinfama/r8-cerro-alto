# Vietnam (VNM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 29,5 % de las toneladas es observado, el 0,0 % convertido y el 56,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: arroz (72,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 26,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 140 | entra; además candidata en 22 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1880-1960 | cultivos | 18 | entra; además candidata en 90 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · French Indochina | 1946-1951 | cultivos | 0 | no gana en ninguna casilla: candidata en 23 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1942 | cultivos | 0 | no gana en ninguna casilla: candidata en 74 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Annam | 1922-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 192 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Cochinchina | 1926-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 154 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Indochina | 1911-1942 | cultivos | 0 | no gana en ninguna casilla: candidata en 110 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Tonkin | 1926-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 141 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) · French Indochina | 1880-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 137 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1948-1959 | ganado | 25 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1947-1949 | ganado | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1955-1959 | comercio | 50 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1953-1953 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French Indochina»: cifra impresa de producción en 52 años (1880-1951) y 23 productos; sucesores: VNM; KHM; LAO.
- Reparto de una madre impresa (T2): 80 casillas, 15,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: arroz 1914, 3.649.810 t (P_AGREGADO), reparto de French Indochina 1914: 6.996.000 t. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.101 filas en 524 casillas; ganan 158 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 140 casillas, 1949-1960.
  - Gana Mitchell IHS (xls edition): 18 casillas, 1948-1960.
- Casillas de producción con más de una fuente (1850-1960): 328 de 524. Conflictos de más del 10 % con la ganadora: 19 casillas.
  - arroz 1955: gana FAO Production Yearbook (2.631.000 t); Mitchell IHS (xls edition) da 3.500.000 t.
  - arroz 1957: gana FAO Production Yearbook (3.192.000 t); Mitchell IHS (xls edition) da 3.950.000 t.
  - arroz 1956: gana FAO Production Yearbook (3.412.000 t); Mitchell IHS (xls edition) da 4.130.000 t.
- Casillas marcadas para revisar en la página (manual_review): 6.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 150 | 14,1 | O (150) | arroz 1959: 5.193.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 3 | 0,0 | P_FIBRA (3) | algodón bruto 1950: 3.003 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 80 | 15,4 | P_AGREGADO (80) | arroz 1914: 3.649.810 t; anclas: después 1949 (Mitchell IHS (C2 V127)) |
| T3 | entre dos anclas | 31 | 0,8 | I_BRIDGE (19), I_LIN (12) | caña de azúcar 1960: 1.353.950 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 388 | 13,7 | P_BC_TREND (189), P_BC_POP (77) | arroz 1942: 3.646.622 t; anclas: después 1949 (Mitchell IHS (C2 V127)) |
| T5 | a más de 10 años, indicador probado | 583 | 31,7 | P_BC_CESTA (186), P_ID (104) | arroz 1938: 3.345.634 t; anclas: después 1949 (Mitchell IHS (C2 V127)) |
| T6 | sin ancla o solo la población | 3.754 | 24,4 | P_BC_POP (3.311), P_ID (440) | arroz 1902: 1.332.154 t; anclas: después 1949 (Mitchell IHS (C2 V127)) |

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
| 1910-19 | 53,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 8,1 % |
| 1920-29 | 38,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 73,7 % |
| 1930-39 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 79,3 % |
| 1940-49 | 30,2 % (0,0 %) | 1,5 % | 0,0 % (0,0 %) | 6,1 % |
| 1950-59 | 63,5 % (0,0 %) | 0,8 % | 20,0 % (0,0 %) | 20,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 181,7 | 48,7 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 39,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| caña de azúcar | 26,5 | 20,0 % | 0,0 % | P_BC_POP |
| otras frutas n.c.o.p. | 20,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 17,7 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 56,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

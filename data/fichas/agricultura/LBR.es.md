# Liberia (LBR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 8,7 % de las toneladas es observado, el 0,0 % convertido y el 66,4 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: almendra de palma (11,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 5,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 56,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1947-1960 | cultivos | 63 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1919-1960 | cultivos | 17 | entra; además candidata en 26 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1939-1945 | cultivos | 11 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1951 | ganado | 13 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1865-1951 | comercio | 59 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 53 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1925 | comercio | 14 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 117 filas en 91 casillas; ganan 91 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 63 casillas, 1947-1960.
  - Gana Mitchell IHS (xls edition): 17 casillas, 1919-1957.
  - Gana IIA: 11 casillas, 1939-1945.
- Casillas de producción con más de una fuente (1850-1960): 26 de 91. Conflictos de más del 10 % con la ganadora: 3 casillas.
  - caucho natural 1960: gana FAO Production Yearbook (42.400 t); Mitchell IHS (xls edition) da 48.000 t.
  - caucho natural 1944: gana IIA (15.768 t); Mitchell IHS (xls edition) da 18.000 t.
  - caucho natural 1939: gana IIA (4.846 t); Mitchell IHS (xls edition) da 5.500 t.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 91 | 8,7 | O (91) | mandioca 1948: 408.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 32 | 3,9 | I_LIN (15), P_PROXY (12) | mandioca 1958: 401.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 306 | 21,0 | P_BC_POP (121), P_ID (77) | mandioca 1950: 408.000 t; anclas: antes 1949 (FAO Production Yearbook (fao_1952)), después 1952 (FAO Production Yearbook (fao_1953)) |
| T5 | a más de 10 años, indicador probado | 526 | 45,5 | P_BC_TIERRA (166), P_BC_CESTA (109) | almendra de palma 1938: 170.928 t; anclas: después 1949 (FAO Production Yearbook (fao_1955)) |
| T6 | sin ancla o solo la población | 1.740 | 20,9 | P_BC_POP (1.587), P_ID (152) | fruto de palma 1945: 88.055 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 9,8 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,2 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,1 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,5 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,6 % |
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 30,3 % |
| 1930-39 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 55,6 % |
| 1940-49 | 26,4 % (0,0 %) | 32,2 % | 0,0 % (0,0 %) | 58,2 % |
| 1950-59 | 24,1 % (0,0 %) | 0,1 % | 0,0 % (0,0 %) | 99,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| almendra de palma | 13,4 | 2,5 % | 0,0 % | P_BC_TIERRA |
| arroz | 10,5 | 11,8 % | 0,0 % | P_BC_POP |
| mandioca | 10,2 | 22,7 % | 0,0 % | P_BC_TIERRA |
| fruto de palma | 6,5 | 0,0 % | 0,0 % | P_BC_POP |
| banana | 2,5 | 0,0 % | 0,0 % | P_BC_CESTA |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 66,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

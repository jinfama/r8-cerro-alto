# Senegal (SEN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 32,7 % de las toneladas es observado, el 0,0 % convertido y el 57,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: mijo (18,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 19,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 81,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1918-1945 | cultivos | 109 | entra; además candidata en 48 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1885-1960 | cultivos | 35 | entra; además candidata en 57 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 24 | entra; además candidata en 50 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French West Africa | 1946-1957 | cultivos | 0 | no gana en ninguna casilla: candidata en 121 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · French West Africa | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 49 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1955-1959 | ganado | 11 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 97 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1920-1957 | ganado | 52 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1850-1953 | comercio | 147 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1954-1959 | comercio | 33 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 161 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 62 casillas, 5,8 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1960, 322.727 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 493 filas en 342 casillas; ganan 168 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 109 casillas, 1920-1945.
  - Gana Mitchell IHS (xls edition): 35 casillas, 1885-1957.
  - Gana FAO Production Yearbook: 24 casillas, 1956-1960.
- Casillas de producción con más de una fuente (1850-1960): 151 de 342. Conflictos de más del 10 % con la ganadora: 33 casillas.
  - arroz 1957: gana Mitchell IHS (xls edition) (70.000 t); FAO Production Yearbook · French West Africa da 700.000 t.
  - maíz 1936: gana IIA (16.400 t); IIA · French West Africa da 554.500 t.
  - arroz 1952: gana Mitchell IHS (xls edition) (54.000 t); FAO Production Yearbook · French West Africa da 577.000 t.
- Casillas marcadas para revisar en la página (manual_review): 6.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 146 | 26,9 | O (146) | cacahuete con cáscara 1957: 900.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 11 | 0,0 | P_FIBRA (11) | algodón bruto 1928: 2.476 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 62 | 5,8 | P_AGREGADO (62) | mijo 1960: 322.727 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 45 | 4,5 | I_FORMA (29), I_LIN (16) | cacahuete con cáscara 1920: 284.744 t; anclas: antes 1890 (Mitchell IHS (C4 C12)), después 1922 (IIA (iia_1925)) |
| T4 | un ancla a 10 años o menos | 324 | 5,6 | P_BC_TREND (119), P_BC_POP (99) | cacahuete con cáscara 1921: 310.842 t; anclas: antes 1890 (Mitchell IHS (C4 C12)), después 1922 (IIA (iia_1925)) |
| T5 | a más de 10 años, indicador probado | 453 | 29,7 | P_BC_POP (191), P_ID (170) | mijo 1941: 361.511 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.510 | 27,5 | P_BC_POP (2.735), P_ID (553) | mandioca 1940: 167.230 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 71,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 51,4 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 72,5 % |
| 1880-89 | 3,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 26,8 % |
| 1890-99 | 0,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 21,6 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 41,6 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 69,9 % |
| 1920-29 | 37,0 % (0,1 %) | 51,4 % | 0,0 % (0,0 %) | 97,5 % |
| 1930-39 | 45,3 % (0,0 %) | 23,8 % | 0,0 % (0,0 %) | 97,2 % |
| 1940-49 | 47,1 % (0,0 %) | 49,6 % | 0,0 % (0,0 %) | 87,4 % |
| 1950-59 | 74,9 % (0,0 %) | 30,5 % | 0,0 % (0,0 %) | 86,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| cacahuete con cáscara | 24,3 | 81,4 % | 0,0 % | P_BC_POP |
| mijo | 21,7 | 15,8 % | 0,0 % | P_ID |
| mandioca | 10,4 | 4,8 % | 0,0 % | P_ID |
| boniato | 5,4 | 14,6 % | 0,0 % | P_ID |
| fruto de palma | 4,5 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 57,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

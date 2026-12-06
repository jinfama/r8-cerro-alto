# República Centroafricana (CAF) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 4,3 % de las toneladas es observado, el 0,1 % convertido y el 83,8 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (51,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 42,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 10 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1946-1960 | cultivos | 9 | entra; además candidata en 86 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1958-1960 | cultivos | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · French Oubangui-Chari | 1956-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 7 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1916-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 140 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Oubangui-Chari | 1922-1931 | cultivos | 0 | no gana en ninguna casilla: candidata en 9 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA | 1921-1932 | ganado | 44 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1923-1932 | comercio | 11 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1957-1959 | comercio | 26 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1938 | comercio | 61 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French Equatorial Africa»: cifra impresa de producción en 41 años (1916-1960) y 33 productos; sucesores: TCD; CAF; COG; GAB.
- Reparto de una madre impresa (T2): 170 casillas, 3,8 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mandioca 1955, 875.077 t (P_AGREGADO), reparto de French Equatorial Africa 1955: 1.659.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 278 filas en 263 casillas; ganan 22 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana USDA Statistics Cotton (tabla_v2): 10 casillas, 1945-1956.
  - Gana FAO Production Yearbook: 9 casillas, 1959-1960.
  - Gana Mitchell IHS (xls edition): 3 casillas, 1958-1960.
- Casillas de producción con más de una fuente (1850-1960): 15 de 263. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - fibra de algodón 1959: gana FAO Production Yearbook (12.000 t); USDA Statistics Cotton (tabla_v2) da 28.304 t.
- Casillas marcadas para revisar en la página (manual_review): 10.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 21 | 0,5 | O (21) | banana 1960: 170.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 2 | 0,1 | P_FIBRA (2) | algodón bruto 1959: 32.542 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 170 | 3,8 | P_AGREGADO (170) | mandioca 1955: 875.077 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 23 | 0,2 | I_GAP_LIN (9), I_LIN (7) | cacahuete con cáscara 1948: 37.797 t; anclas: antes 1924 ([sin medir]), después 1958 (Mitchell IHS (C4 F90)) |
| T4 | un ancla a 10 años o menos | 303 | 11,7 | P_BC_TREND (111), P_ID (77) | mandioca 1956: 875.077 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 147 | 1,1 | P_BC_TREND (53), P_ID (37) | banana 1948: 140.608 t; anclas: después 1959 (FAO Production Yearbook (fao_1961)) |
| T6 | sin ancla o solo la población | 3.048 | 82,6 | P_BC_POP (1.892), P_ID (847) | mandioca 1946: 754.813 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 0,4 % (0,0 %) | 3,6 % | 0,0 % (0,0 %) | 21,2 % |
| 1930-39 | 1,7 % (0,0 %) | 4,9 % | 0,0 % (0,0 %) | 78,3 % |
| 1940-49 | 11,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 34,6 % |
| 1950-59 | 19,2 % (0,3 %) | 0,0 % | 0,0 % (0,0 %) | 82,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 60,0 | 4,6 % | 0,0 % | P_ID |
| banana | 11,2 | 3,0 % | 0,0 % | P_ID |
| ñame | 6,8 | 0,0 % | 0,0 % | P_NV |
| plátano macho | 3,4 | 0,0 % | 0,0 % | P_BC_POP |
| taro | 2,8 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 83,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

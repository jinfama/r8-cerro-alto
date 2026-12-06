# Túnez (TUN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 39,0 % de las toneladas es observado, el 6,1 % convertido y el 41,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: aceituna (5,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 41,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 66,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 283 | entra; además candidata en 33 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 261 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1900-1960 | cultivos | 19 | entra; además candidata en 103 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla | 1860-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 65 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1938-1958 | ganado | 110 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 282 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1895-1959 | ganado | 65 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1907-1948 | comercio | 32 | entra | `01_sources_digital/actd_african_commodity_trade` |
| Anderson-Pinilla Wine | 1875-1945 | comercio | 71 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 231 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 414 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 27 casillas, 0,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1940, 19.192 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 779 filas en 675 casillas; ganan 563 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 283 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 261 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 19 casillas, 1900-1909.
- Casillas de producción con más de una fuente (1850-1960): 104 de 675. Conflictos de más del 10 % con la ganadora: 2 casillas.
  - cebada 1945: gana IIA (47.100 t); Mitchell IHS (xls edition) da 117.000 t.
  - trigo 1928: gana IIA (330.000 t); Mitchell IHS (xls edition) da 373.000 t.
- Casillas marcadas para revisar en la página (manual_review): 65.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 563 | 38,7 | O (563) | trigo 1952: 687.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 82 | 6,1 | P_WINE (82) | uva 1938: 312.840 t; anclas: antes 1921 (IIA (iia_1921)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 27 | 0,3 | P_AGREGADO (27) | naranja 1940: 19.192 t; anclas: antes 1937 (IIA (iia_1938)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 34 | 1,1 | I_LIN (23), P_PROXY (4) | aceituna 1957: 215.909 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1960 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 598 | 12,9 | P_BC_TREND (280), P_ID (130) | aceituna 1959: 550.000 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1960 (FAO Production Yearbook (fao_1961)) |
| T5 | a más de 10 años, indicador probado | 706 | 14,9 | P_BC_ANALOG (240), P_BC_TREND (140) | trigo 1881: 156.110 t; anclas: después 1900 (Mitchell IHS (C2 AL59)) |
| T6 | sin ancla o solo la población | 4.951 | 26,1 | P_BC_POP (4.152), P_ID (659) | cebada 1881: 138.038 t; anclas: después 1900 (Mitchell IHS (C2 AM59)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,3 %) | 0,0 % | 0,0 % (0,0 %) | 0,8 % |
| 1880-89 | 0,0 % (1,3 %) | 0,0 % | 0,0 % (0,0 %) | 5,4 % |
| 1890-99 | 0,0 % (3,1 %) | 13,1 % | 0,0 % (0,0 %) | 8,4 % |
| 1900-09 | 45,8 % (6,8 %) | 18,2 % | 0,0 % (0,0 %) | 18,1 % |
| 1910-19 | 51,9 % (4,2 %) | 30,8 % | 0,0 % (0,0 %) | 86,8 % |
| 1920-29 | 52,0 % (11,4 %) | 50,0 % | 0,0 % (0,0 %) | 87,3 % |
| 1930-39 | 47,4 % (17,5 %) | 90,8 % | 0,0 % (0,0 %) | 85,5 % |
| 1940-49 | 46,1 % (10,8 %) | 62,4 % | 0,0 % (0,0 %) | 47,3 % |
| 1950-59 | 65,9 % (0,0 %) | 65,3 % | 0,0 % (0,0 %) | 80,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 24,7 | 72,9 % | 0,0 % | P_ID |
| cebada | 15,7 | 62,9 % | 0,0 % | P_ID |
| aceituna | 12,3 | 9,4 % | 0,0 % | P_ID |
| uva | 7,9 | 27,6 % | 71,4 % | P_BC_TIERRA |
| sandía | 3,7 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-ACEITUNA-ES-ACEITE` (OPEN): Cultivos: la aceituna de Túnez 1911-1959 (y algunos años de Argelia, Turquía, Siria e Israel) es la cifra del aceite
- A más de 10 años de una cifra (T5-T6): 41,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Togo (TGO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 14,4 % de las toneladas es observado, el 0,2 % convertido y el 69,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1960. Lo más débil: ñame (10,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 27,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 66,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1948-1960 | cultivos | 21 | entra; además candidata en 7 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 11 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French Togoland | 1946-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 148 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · French Togoland | 1915-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 108 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · German Togoland | 1910-1914 | cultivos | 0 | no gana en ninguna casilla: candidata en 10 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1936-1959 | ganado | 71 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1939 | ganado | 60 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1921-1955 | comercio | 70 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 160 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 169 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Togoland (German, then partitioned)»: cifra impresa de producción en 5 años (1910-1914) y 3 productos; sucesores: TGO; GHA.
- Reparto de una madre impresa (T2): 15 casillas, 2,5 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1954, 119.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 319 filas en 298 casillas; ganan 32 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 21 casillas, 1948-1959.
  - Gana FAO Production Yearbook: 11 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 21 de 298. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 29.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 166 | 11,8 | O (166) | mandioca 1959: 596.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 32 | 0,2 | P_FIBRA (32) | algodón bruto 1960: 8.133 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 15 | 2,5 | P_AGREGADO (15) | mijo 1954: 119.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 60 | 2,5 | I_FORMA (26), I_LIN (10) | mandioca 1956: 444.000 t; anclas: antes 1955 (Mitchell IHS (C2 CR122)), después 1957 (Mitchell IHS (C2 CR124)) |
| T4 | un ancla a 10 años o menos | 328 | 13,1 | P_BC_POP (140), P_BC_TREND (76) | ñame 1959: 315.220 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 498 | 31,2 | P_ID (166), P_BC_CESTA (101) | ñame 1950: 184.563 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.149 | 38,7 | P_BC_POP (2.731), P_ID (305) | fruto de palma 1950: 95.909 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,8 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,4 % |
| 1910-19 | 0,0 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 7,0 % |
| 1920-29 | 8,8 % (0,3 %) | 24,1 % | 0,0 % (0,0 %) | 91,9 % |
| 1930-39 | 3,7 % (0,4 %) | 19,8 % | 0,0 % (0,0 %) | 94,6 % |
| 1940-49 | 19,8 % (0,2 %) | 22,9 % | 0,0 % (0,0 %) | 70,6 % |
| 1950-59 | 48,7 % (0,4 %) | 67,7 % | 0,0 % (0,0 %) | 83,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| ñame | 13,0 | 0,0 % | 0,0 % | P_BC_CESTA |
| mandioca | 11,4 | 40,0 % | 0,0 % | P_BC_POP |
| maíz | 7,0 | 22,1 % | 0,0 % | P_BC_POP |
| fruto de palma | 6,6 | 0,0 % | 0,0 % | P_BC_POP |
| mijo | 6,4 | 23,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 69,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Kenia (KEN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,7 % de las toneladas es observado, el 0,2 % convertido y el 71,0 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: banana (8,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 19,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 57,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 169 | entra; además candidata en 42 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1919-1945 | cultivos | 159 | entra; además candidata en 26 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1912-1960 | cultivos | 17 | entra; además candidata en 78 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 3 | entra; además candidata en 13 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1938-1938 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1945-1959 | ganado | 50 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1945 | ganado | 87 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1902-1959 | ganado | 45 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1910-1957 | comercio | 62 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 257 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1929 | comercio | 102 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1905-1913 | comercio | 5 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade v2 | 1905-1917 | comercio | 43 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Samper & Fernando (2003) | 1909-1948 | comercio | 37 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1951, 42.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 509 filas en 414 casillas; ganan 349 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 169 casillas, 1946-1960.
  - Gana IIA: 159 casillas, 1919-1945.
  - Gana Mitchell IHS (xls edition): 17 casillas, 1912-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 3 casillas, 1947-1960.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1938-1938.
- Casillas de producción con más de una fuente (1850-1960): 95 de 414. Conflictos de más del 10 % con la ganadora: 14 casillas.
  - trigo 1948: gana FAO Production Yearbook (68.000 t); Mitchell IHS (xls edition) da 92.000 t.
  - trigo 1956: gana FAO Production Yearbook (105.000 t); Mitchell IHS (xls edition) da 127.000 t.
  - trigo 1954: gana Mitchell IHS (xls edition) (135.000 t); FAO Production Yearbook da 121.000 t.
- Casillas marcadas para revisar en la página (manual_review): 28.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 281 | 5,6 | O (281) | maíz 1960: 1.200.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 32 | 0,2 | P_FIBRA (32) | algodón bruto 1936: 12.729 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 4 | 0,1 | P_AGREGADO (4) | sisal 1951: 42.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 136 | 9,6 | I_WAR (39), I_LIN (32) | maíz 1959: 841.000 t; anclas: antes 1948 (FAO Production Yearbook (fao_1949)), después 1960 (Mitchell IHS (C2 AK127)) |
| T4 | un ancla a 10 años o menos | 556 | 13,6 | P_BC_TREND (190), P_ID (149) | mandioca 1960: 420.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 661 | 14,5 | P_BC_CESTA (187), P_BC_POP (170) | banana 1948: 165.396 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 7.300 | 56,5 | P_BC_POP (5.993), P_ID (842) | sorgo 1950: 118.450 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 9,2 % | 0,0 % (0,0 %) | 5,4 % |
| 1910-19 | 0,5 % (0,0 %) | 29,6 % | 0,0 % (0,0 %) | 58,5 % |
| 1920-29 | 4,2 % (0,0 %) | 66,6 % | 0,0 % (0,0 %) | 77,7 % |
| 1930-39 | 1,8 % (0,5 %) | 4,7 % | 0,0 % (0,0 %) | 49,4 % |
| 1940-49 | 12,4 % (0,3 %) | 19,2 % | 0,0 % (0,0 %) | 50,2 % |
| 1950-59 | 12,1 % (0,3 %) | 52,0 % | 0,0 % (0,0 %) | 68,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 21,2 | 11,5 % | 0,0 % | P_NV |
| banana | 10,7 | 0,0 % | 0,0 % | P_BC_CESTA |
| sorgo | 9,7 | 0,0 % | 0,0 % | P_NV |
| mandioca | 9,6 | 0,0 % | 0,0 % | P_BC_POP |
| boniato | 8,3 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `IIA-RENGLON-DESPLAZADO` (OPEN): IIA: renglones desplazados en la entrega (sésamo de 1933: China como Chipre, Kenia como Nigeria, Nigeria como Uganda)
- A más de 10 años de una cifra (T5-T6): 71,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

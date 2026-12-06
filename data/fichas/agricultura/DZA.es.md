# Argelia (DZA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 63,1 % de las toneladas es observado, el 20,7 % convertido y el 11,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: aceituna (6,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 57,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 6 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 77,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 354 | entra; además candidata en 133 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 315 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1867-1960 | cultivos | 268 | entra; además candidata en 176 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1946-1949 | cultivos | 3 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| Anderson-Pinilla | 1854-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 54 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1938-1959 | ganado | 109 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1944 | ganado | 214 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1860-1947 | ganado | 279 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1882-1949 | comercio | 92 | entra | `01_sources_digital/actd_african_commodity_trade` |
| Anderson-Pinilla Wine | 1860-1945 | comercio | 74 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 429 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 823 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1938-39 | 1936-1936 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 29 casillas, 0,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1945, 85.529 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.360 filas en 1.100 casillas; ganan 940 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 354 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 315 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 268 casillas, 1867-1960.
  - Gana ICAC World Cotton Statistics: 3 casillas, 1946-1949.
- Casillas de producción con más de una fuente (1850-1960): 260 de 1.100. Conflictos de más del 10 % con la ganadora: 18 casillas.
  - cebada 1920: gana IIA (651.700 t); Mitchell IHS (xls edition) da 270.000 t.
  - cebada 1921: gana IIA (1.050.000 t); Mitchell IHS (xls edition) da 725.000 t.
  - trigo 1919: gana Mitchell IHS (xls edition) (572.000 t); IIA da 394.230 t.
- Casillas marcadas para revisar en la página (manual_review): 104.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 869 | 62,9 | O (869) | uva 1954: 2.471.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 129 | 20,7 | P_WINE (90), P_FIBRA (39) | uva 1934: 2.815.112 t; anclas: antes 1921 (IIA (iia_1921)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 29 | 0,2 | P_AGREGADO (29) | naranja 1945: 85.529 t; anclas: antes 1944 (IIA (iia_1945)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 84 | 0,4 | I_NV (28), I_BRIDGE (21) | mandarina 1960: 91.623 t; anclas: antes 1944 (IIA (iia_1945)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 631 | 4,2 | P_BC_POP (221), P_NV (132) | aceituna 1908: 252.175 t; anclas: después 1909 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 584 | 2,4 | P_BC_POP (244), P_ID (118) | trigo 1854: 148.332 t; anclas: después 1867 (Mitchell IHS (C2 B21)) |
| T6 | sin ancla o solo la población | 4.581 | 9,2 | P_BC_POP (2.809), P_NV (1.138) | cebada 1856: 181.238 t; anclas: después 1867 (Mitchell IHS (C2 C21)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,3 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 28,8 % (1,2 %) | 15,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 75,9 % (1,8 %) | 31,1 % | 0,0 % (0,0 %) | 0,1 % |
| 1880-89 | 71,8 % (8,0 %) | 79,5 % | 0,0 % (0,0 %) | 51,7 % |
| 1890-99 | 61,2 % (20,0 %) | 74,2 % | 0,0 % (0,0 %) | 40,5 % |
| 1900-09 | 57,8 % (25,3 %) | 74,0 % | 0,0 % (0,0 %) | 76,9 % |
| 1910-19 | 62,5 % (26,3 %) | 72,3 % | 0,0 % (0,0 %) | 86,4 % |
| 1920-29 | 54,5 % (33,3 %) | 74,7 % | 0,0 % (0,0 %) | 92,2 % |
| 1930-39 | 44,4 % (46,7 %) | 79,1 % | 0,0 % (10,0 %) | 92,2 % |
| 1940-49 | 60,8 % (25,8 %) | 71,2 % | 10,0 % (0,0 %) | 70,0 % |
| 1950-59 | 91,9 % (0,1 %) | 52,7 % | 50,0 % (0,0 %) | 84,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| uva | 95,2 | 28,4 % | 71,5 % | P_ID |
| trigo | 77,1 | 96,5 % | 0,0 % | P_BC_TIERRA |
| cebada | 74,9 | 95,8 % | 0,0 % | P_BC_POP |
| aceituna | 13,7 | 35,2 % | 0,0 % | P_BC_POP |
| avena | 10,5 | 98,2 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-ACEITUNA-ES-ACEITE` (OPEN): Cultivos: la aceituna de Túnez 1911-1959 (y algunos años de Argelia, Turquía, Siria e Israel) es la cifra del aceite
- A más de 10 años de una cifra (T5-T6): 11,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

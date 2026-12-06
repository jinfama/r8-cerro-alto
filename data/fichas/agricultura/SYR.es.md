# Siria (SYR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 35,2 % de las toneladas es observado, el 2,2 % convertido y el 50,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: trigo (10,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 31,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 373 | entra; además candidata en 47 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1920-1960 | cultivos | 45 | entra; además candidata en 69 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1940-1944 | cultivos | 35 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ICAC World Cotton Statistics | 1924-1945 | cultivos | 15 | entra; además candidata en 29 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 14 | entra; además candidata en 18 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook · Syria-Lebanon | 1946-1952 | cultivos | 0 | no gana en ninguna casilla: candidata en 10 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · French Syria | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 115 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Syria and Lebanon | 1922-1938 | cultivos | 0 | no gana en ninguna casilla: candidata en 224 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1938-1959 | ganado | 145 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1939-1945 | ganado | 40 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1922-1953 | ganado | 33 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1950-1959 | comercio | 265 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1950-1950 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French Syria and Lebanon»: cifra impresa de producción en 17 años (1922-1938) y 23 productos; sucesores: SYR; LBN.
- Madre «United Arab Republic»: cifra impresa de producción en 8 años (1953-1960) y 45 productos; sucesores: EGY; SYR.
- Reparto de una madre impresa (T2): 17 casillas, 0,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1952, 106.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 994 filas en 809 casillas; ganan 482 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 373 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 45 casillas, 1920-1952.
  - Gana IIA: 35 casillas, 1940-1944.
  - Gana ICAC World Cotton Statistics: 15 casillas, 1924-1938.
  - Gana USDA Statistics Cotton (tabla_v2): 14 casillas, 1945-1960.
- Casillas de producción con más de una fuente (1850-1960): 167 de 809. Conflictos de más del 10 % con la ganadora: 12 casillas.
  - trigo 1948: gana FAO Production Yearbook (550.000 t); Mitchell IHS (xls edition) da 779.000 t.
  - trigo 1924: gana Mitchell IHS (xls edition) (336.000 t); IIA · French Syria and Lebanon da 180.910 t.
  - cebada 1948: gana FAO Production Yearbook (260.000 t); Mitchell IHS (xls edition) da 357.000 t.
- Casillas marcadas para revisar en la página (manual_review): 37.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 523 | 35,0 | O (523) | trigo 1957: 1.354.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 44 | 2,2 | P_FIBRA (37), P_WINE (7) | algodón bruto 1960: 309.367 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 17 | 0,2 | P_AGREGADO (17) | mijo 1952: 106.000 t; anclas: después 1953 (FAO Production Yearbook (fao_1955)) |
| T3 | entre dos anclas | 36 | 0,3 | I_LIN (14), I_GAP_LIN (10) | aceituna 1948: 100.000 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 654 | 12,1 | P_BC_TREND (258), P_BC_POP (168) | sandía 1957: 294.005 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 769 | 25,6 | P_BC_POP (247), P_BC_CESTA (169) | sandía 1949: 234.545 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 6.091 | 24,5 | P_BC_POP (3.970), P_ID (1.613) | mijo 1942: 61.199 t; anclas: después 1953 (FAO Production Yearbook (fao_1955)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,5 % |
| 1920-29 | 49,5 % (0,3 %) | 43,0 % | 0,0 % (0,0 %) | 21,4 % |
| 1930-39 | 50,4 % (0,8 %) | 51,1 % | 0,0 % (0,0 %) | 39,1 % |
| 1940-49 | 56,7 % (1,2 %) | 78,7 % | 0,0 % (0,0 %) | 9,9 % |
| 1950-59 | 67,2 % (7,4 %) | 79,6 % | 10,0 % (0,0 %) | 79,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 34,5 | 62,5 % | 0,0 % | P_BC_POP |
| cebada | 19,6 | 61,8 % | 0,0 % | P_BC_POP |
| sandía | 10,5 | 0,0 % | 0,0 % | P_BC_CESTA |
| uva | 6,0 | 48,7 % | 1,4 % | P_BC_POP |
| melón | 5,8 | 0,0 % | 0,0 % | P_BC_CESTA |

## 7. Limitaciones y pendientes

- `CULTIVOS-ACEITUNA-ES-ACEITE` (OPEN): Cultivos: la aceituna de Túnez 1911-1959 (y algunos años de Argelia, Turquía, Siria e Israel) es la cifra del aceite
- `PROPOSE-15` (IN_PROGRESS): PROPOSE-15 — Split de imperios / entidades multi-sucesor (AOF, CMR/NGA, KOR/PRK, SYR…)
- A más de 10 años de una cifra (T5-T6): 50,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

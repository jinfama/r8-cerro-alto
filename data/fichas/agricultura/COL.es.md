# Colombia (COL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 25,4 % de las toneladas es observado, el 0,5 % convertido y el 27,2 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (29,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 18,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 84,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1901-1960 | cultivos | 205 | entra; además candidata en 95 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 101 | entra; además candidata en 104 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1915-1946 | cultivos | 93 | entra; además candidata en 62 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Kalmanovitz Colombia 1915-1950 | 1916-1950 | cultivos | 65 | entra; además candidata en 117 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/colombia/agriculture/kalmanovitz_lopez_romero_agropecuaria_1915_1950` |
| LatAm Historical | 1899-1960 | cultivos | 54 | entra; además candidata en 398 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 11 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1929-1932 | cultivos | 0 | no gana en ninguna casilla: candidata en 4 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1937-1956 | ganado | 52 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 73 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Kalmanovitz Colombia 1915-1950 | 1948-1948 | ganado | 1 | entra | `02_sources_extracted/latam/colombia/agriculture/kalmanovitz_lopez_romero_agropecuaria_1915_1950` |
| Mitchell IHS (xls edition) | 1938-1959 | ganado | 9 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 72 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1915-1938 | comercio | 114 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1900-1957 | comercio | 97 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1860-1860 | comercio | 1 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1854-1945 | comercio | 84 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Encuesta agropecuaria nacional 1968: I semestre (DANE) | 1968 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 238 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1968_sem1` |
| Encuesta agropecuaria nacional 1967: I y II semestre (DANE) | 1967 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 214 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1967` |
| Estadísticas básicas departamentales de Colombia 1980-1992 (DANE) | 1980-1992 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 2.947 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/general/estadisticas_basicas_departamentales/1980_1992` |
| Encuesta agropecuaria nacional 1965 (DANE) | 1965 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 337 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1965` |
| Muestra agrícola nacional 1955 (DANE) | 1955 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1955` |
| Encuesta nacional agropecuaria: resultados 2000 (DANE) | 2000 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 82 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/2000` |
| Muestra agropecuaria nacional 1954 (DANE) | 1954 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 229 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1954` |
| Muestra agropecuaria nacional 1964 (DANE) | 1964 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 212 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1964` |
| Encuesta nacional agropecuaria: resultados 2002 (DANE) | 2002 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 335 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/2002` |
| Encuesta nacional agropecuaria: resultados 1997 (DANE) | 1997 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 701 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/1997` |
| Encuesta nacional agropecuaria: resultados 1999 (DANE) | 1999 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 532 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/1999` |
| Encuesta nacional agropecuaria: resultados 1996 (DANE) | 1996 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 280 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/1996` |
| Encuesta nacional agropecuaria: resultados 2001 (DANE) | 2001 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 474 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/2001` |
| Encuesta nacional agropecuaria: resultados ENA 2004 (DANE) | 2004 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 401 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/2004` |
| Encuesta nacional agropecuaria: resultados 1995 (DANE) | 1995 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 656 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/1995` |
| Encuesta nacional agropecuaria: resultados ENA 2003 (DANE) | 2003 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 407 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/encuesta_nacional_agropecuaria/2003` |
| Encuesta agrícola nacional 1966 (DANE) | 1966 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 547 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/muestra_agropecuaria_nacional/1966` |
| MinAgricultura y UPRA (Colombia): Evaluaciones Agropecuarias Municipal | 2006-2025 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 193.331 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/colombia/agriculture/evaluaciones_agropecuarias_municipales_eva` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.324 filas en 552 casillas; ganan 529 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 205 casillas, 1901-1960.
  - Gana FAO Production Yearbook: 101 casillas, 1946-1960.
  - Gana IIA: 93 casillas, 1915-1946.
  - Gana Kalmanovitz Colombia 1915-1950: 65 casillas, 1916-1950.
  - Gana LatAm Historical: 54 casillas, 1899-1958.
- Casillas de producción con más de una fuente (1850-1960): 396 de 552. Conflictos de más del 10 % con la ganadora: 92 casillas.
  - maíz 1952: gana Mitchell IHS (xls edition) (928.000 t); FAO Production Yearbook da 560.000 t.
  - maíz 1925: gana Mitchell IHS (xls edition) (125.000 t); Kalmanovitz Colombia 1915-1950 da 359.871 t.
  - patata 1943: gana Mitchell IHS (xls edition) (131.000 t); Kalmanovitz Colombia 1915-1950 da 345.300 t.
- Casillas marcadas para revisar en la página (manual_review): 14.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 464 | 25,4 | O (464) | caña de azúcar 1956: 11.299.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 17 | 0,5 | P_FIBRA (16), P_BC_AZUCAR (1) | caña de azúcar 1914: 1.463.088 t; anclas: después 1927 (IIA (iia_1929)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 99 | 33,7 | I_LIN (41), P_PROXY (41) | caña de azúcar 1960: 13.399.200 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 614 | 13,2 | P_BC_TREND (230), P_ID (156) | caña de azúcar 1944: 6.154.119 t; anclas: antes 1928 (IIA (iia_1929)), después 1947 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 765 | 18,6 | P_ID (209), P_BC_ANALOG (201) | caña de azúcar 1915: 3.223.078 t; anclas: después 1927 (IIA (iia_1929)) |
| T6 | sin ancla o solo la población | 6.192 | 8,6 | P_BC_POP (5.104), P_ID (1.055) | otros cítricos n.c.o.p. 1960: 249.152 t; anclas: después 1999 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 12,5 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 14,2 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 24,7 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 22,3 % |
| 1890-99 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 44,9 % |
| 1900-09 | 1,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 36,7 % |
| 1910-19 | 2,4 % (5,9 %) | 3,4 % | 0,0 % (0,0 %) | 65,9 % |
| 1920-29 | 28,3 % (0,1 %) | 27,2 % | 0,0 % (0,0 %) | 75,8 % |
| 1930-39 | 12,9 % (0,0 %) | 24,9 % | 0,0 % (0,0 %) | 97,0 % |
| 1940-49 | 24,4 % (0,0 %) | 31,2 % | 0,0 % (0,0 %) | 92,8 % |
| 1950-59 | 45,9 % (0,3 %) | 35,1 % | 0,0 % (0,0 %) | 93,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 266,5 | 19,8 % | 0,5 % | P_BC_POP |
| mandioca | 45,3 | 20,5 % | 0,0 % | P_ID |
| plátano macho | 36,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| maíz | 27,4 | 69,3 % | 0,0 % | P_BC_ANALOG |
| patata | 16,3 | 85,7 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- `GANADO-ASNOS-MULOS-LATAM` (OPEN): Ganado: asnos de Brasil 1939-1940 son la suma de asnos y mulos; tres erratas IIA/FAO de asnos (Brasil, Colombia)
- `SUB-V2-SALTOS-ENTRADA` (OPEN): Subnacional: saltos de cuota al entrar una unidad nueva (Colombia en cultivos grandes, Chile en 1974, tierra de cultivo sin relación con el cultivo)
- A más de 10 años de una cifra (T5-T6): 27,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

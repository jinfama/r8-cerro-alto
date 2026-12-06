# Camerún (CMR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 9,5 % de las toneladas es observado, el 0,0 % convertido y el 82,2 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (42,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 12,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 16,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1900-1960 | cultivos | 20 | entra; además candidata en 167 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 6 | entra; además candidata en 196 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ICAC World Cotton Statistics | 1951-1959 | cultivos | 1 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook · British Cameroon | 1946-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 6 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · British-French Cameroon | 1958-1959 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 157 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · British Cameroon | 1922-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 30 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · British-French Cameroon | 1910-1921 | cultivos | 0 | no gana en ninguna casilla: candidata en 4 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1952-1959 | ganado | 23 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1922-1959 | ganado | 45 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1891-1912 | comercio | 52 | entra | `01_sources_digital/actd_african_commodity_trade` |
| IIA | 1910-1921 | comercio | 4 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1932-1959 | comercio | 28 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British Cameroons»: cifra impresa de producción en 27 años (1922-1959) y 4 productos; sucesores: CMR; NGA.
- Reparto de una madre impresa (T2): 342 casillas, 9,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 340.
- Ejemplo: mandioca 1946, 979.874 t (F_ERA), reparto de [sin medir]. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 606 filas en 419 casillas; ganan 27 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 20 casillas, 1900-1919.
  - Gana FAO Production Yearbook: 6 casillas, 1960-1960.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1954-1954.
- Casillas de producción con más de una fuente (1850-1960): 158 de 419. Conflictos de más del 10 % con la ganadora: 3 casillas.
  - café verde 1960: gana FAO Production Yearbook (38.400 t); Mitchell IHS (xls edition) da 45.039 t.
  - cacao en grano 1911: gana Mitchell IHS (xls edition) (4.800 t); IIA · British-French Cameroon da 3.582 t.
  - cacao en grano 1912: gana Mitchell IHS (xls edition) (5.500 t); IIA · British-French Cameroon da 4.552 t.
- Casillas marcadas para revisar en la página (manual_review): 15.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 26 | 0,1 | O (26) | banana 1959: 105.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 2 | 0,0 | P_FIBRA (2) | algodón bruto 1960: 29.139 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 342 | 9,4 | F_ERA (340), P_AGREGADO (2) | mandioca 1946: 979.874 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 1 | 0,0 | I_LIN (1) | banana 1960: 129.600 t; anclas: antes 1959 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 290 | 8,2 | P_BC_TREND (150), P_ID (51) | plátano macho 1955: 562.003 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 913 | 47,4 | P_ID (516), P_BC_POP (106) | mandioca 1945: 617.935 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.915 | 34,8 | P_BC_POP (3.025), P_ID (788) | mijo 1945: 341.363 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 52,3 % |
| 1900-09 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 70,5 % |
| 1910-19 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 24,4 % |
| 1920-29 | 0,7 % (0,0 %) | 17,2 % | 0,0 % (0,0 %) | 1,3 % |
| 1930-39 | 3,5 % (0,0 %) | 29,1 % | 0,0 % (0,0 %) | 40,4 % |
| 1940-49 | 23,0 % (0,0 %) | 24,2 % | 0,0 % (0,0 %) | 5,0 % |
| 1950-59 | 43,4 % (0,0 %) | 29,1 % | 0,0 % (0,0 %) | 9,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 52,7 | 18,7 % | 0,0 % | P_ID |
| plátano macho | 41,5 | 0,0 % | 0,0 % | P_BC_CESTA |
| mijo | 28,4 | 18,7 % | 0,0 % | P_ID |
| taro | 27,7 | 0,0 % | 0,0 % | P_ID |
| sorgo | 25,0 | 1,2 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `PROPOSE-15` (IN_PROGRESS): PROPOSE-15 — Split de imperios / entidades multi-sucesor (AOF, CMR/NGA, KOR/PRK, SYR…)
- A más de 10 años de una cifra (T5-T6): 82,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

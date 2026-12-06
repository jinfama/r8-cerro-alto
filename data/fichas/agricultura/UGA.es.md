# Uganda (UGA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,8 % de las toneladas es observado, el 1,4 % convertido y el 70,6 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: plátano macho (127,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 31,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 48,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 115 | entra; además candidata en 34 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1946 | cultivos | 103 | entra; además candidata en 36 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1905-1960 | cultivos | 29 | entra; además candidata en 100 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1945-1959 | ganado | 48 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 177 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1907-1959 | ganado | 11 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1905-1949 | comercio | 101 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1948-1959 | comercio | 152 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1929 | comercio | 83 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| SA Colonies Trade v2 | 1904-1916 | comercio | 6 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Samper & Fernando (2003) | 1906-1948 | comercio | 20 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 5 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: maíz 1919, 9.221 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 449 filas en 334 casillas; ganan 263 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 115 casillas, 1946-1960.
  - Gana IIA: 103 casillas, 1909-1945.
  - Gana Mitchell IHS (xls edition): 29 casillas, 1910-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 16 casillas, 1945-1960.
- Casillas de producción con más de una fuente (1850-1960): 100 de 334. Conflictos de más del 10 % con la ganadora: 19 casillas.
  - maíz 1947: gana FAO Production Yearbook (40.000 t); Mitchell IHS (xls edition) da 118.000 t.
  - fibra de algodón 1948: gana USDA Statistics Cotton (tabla_v2) (71.196 t); FAO Production Yearbook da 29.000 t.
  - café verde 1957: gana FAO Production Yearbook (67.800 t); Mitchell IHS (xls edition) da 91.000 t.
- Casillas marcadas para revisar en la página (manual_review): 17.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 174 | 3,8 | O (174) | mandioca 1950: 2.024.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 29 | 1,4 | P_FIBRA (29) | algodón bruto 1958: 235.613 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 5 | 0,0 | P_AGREGADO (5) | maíz 1919: 9.221 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 81 | 2,3 | I_FORMA (35), I_LIN (25) | caña de azúcar 1960: 1.211.000 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 468 | 21,9 | P_ID (214), P_BC_POP (99) | plátano macho 1960: 3.700.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 616 | 43,1 | P_BC_ANALOG (198), P_ID (166) | plátano macho 1950: 2.116.950 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.874 | 27,4 | P_BC_POP (1.820), P_ID (1.042) | mandioca 1939: 498.831 t; anclas: después 1950 (Mitchell IHS (C2 CX116)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 4,5 % | 0,0 % (0,0 %) | 1,5 % |
| 1910-19 | 0,1 % (0,0 %) | 34,2 % | 0,0 % (0,0 %) | 38,2 % |
| 1920-29 | 0,1 % (2,5 %) | 46,3 % | 0,0 % (0,0 %) | 63,4 % |
| 1930-39 | 0,3 % (0,2 %) | 58,9 % | 0,0 % (0,0 %) | 56,3 % |
| 1940-49 | 4,1 % (3,4 %) | 55,3 % | 0,0 % (0,0 %) | 41,7 % |
| 1950-59 | 12,9 % (3,4 %) | 54,1 % | 0,0 % (0,0 %) | 82,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| plátano macho | 153,9 | 0,0 % | 0,0 % | P_BC_CESTA |
| mandioca | 44,8 | 8,1 % | 0,0 % | P_ID |
| mijo | 39,4 | 1,3 % | 0,0 % | P_BC_POP |
| caña de azúcar | 17,7 | 15,5 % | 0,0 % | P_BC_POP |
| sorgo | 14,0 | 1,7 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `IIA-RENGLON-DESPLAZADO` (OPEN): IIA: renglones desplazados en la entrega (sésamo de 1933: China como Chipre, Kenia como Nigeria, Nigeria como Uganda)
- A más de 10 años de una cifra (T5-T6): 70,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

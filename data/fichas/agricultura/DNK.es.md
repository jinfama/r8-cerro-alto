# Dinamarca (DNK) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 83,3 % de las toneladas es observado, el 0,0 % convertido y el 11,4 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1880. Lo más débil: manzana (10,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 62,8 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 57 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1875-1960 | cultivos | 224 | entra; además candidata en 456 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1894-1960 | cultivos | 165 | entra; además candidata en 200 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 158 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 150 | entra; además candidata en 45 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| mulhall_dictionary_statistics_1899 | 1856-1888 | cultivos | 1 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1939-1959 | ganado | 105 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1944 | ganado | 141 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1861-1955 | ganado | 75 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1925-1925 | comercio | 1 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| Europe Historical Trade | 1903-1959 | comercio | 792 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 452 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 243 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1921 | comercio | 49 | entra | `02_sources_extracted/multidomain/mitchell` |
| UK StatAb Foreign | 1864-1896 | comercio | 147 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1865-1896 | comercio | 260 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Gingrich et al. (2015), nueve países europeos | 1862-1959 | usos del suelo | 54 | entra | `02_sources_extracted/europe/regional/land_use/gingrich_land_use_9_european_countries` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.467 filas en 698 casillas; ganan 698 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 224 casillas, 1875-1960.
  - Gana Mitchell IHS (xls edition): 165 casillas, 1894-1960.
  - Gana IIA: 158 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 150 casillas, 1946-1960.
  - Gana mulhall_dictionary_statistics_1899: 1 casillas, 1856-1856.
- Casillas de producción con más de una fuente (1850-1960): 460 de 698. Conflictos de más del 10 % con la ganadora: 26 casillas.
  - patata 1948: gana FAO Production Yearbook (2.937.000 t); Mitchell IHS (xls edition) da 1.500.000 t.
  - remolacha azucarera 1939: gana IIA (2.510.700 t); Mitchell IHS (xls edition) da 1.572.000 t.
  - remolacha azucarera 1940: gana IIA (2.507.600 t); Mitchell IHS (xls edition) da 1.570.000 t.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 698 | 83,3 | O (698) | patata 1948: 2.937.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 8 | 0,1 | I_GAP_LIN (4), I_LIN (4) | trigo 1857: 105.896 t; anclas: antes 1856 (SCHOLAR_COMPILATION:Mulhall-1899), después 1875 (Mitchell IHS ( )) |
| T4 | un ancla a 10 años o menos | 469 | 5,2 | P_ID (247), P_BC_POP (112) | cebada 1870: 494.292 t; anclas: después 1875 (Mitchell IHS ( )) |
| T5 | a más de 10 años, indicador probado | 321 | 4,9 | P_ID (206), P_BC_TREND (44) | cebada 1854: 594.525 t; anclas: después 1875 (Mitchell IHS ( )) |
| T6 | sin ancla o solo la población | 4.388 | 6,4 | P_ID (2.373), P_BC_POP (1.857) | cebada 1850: 577.218 t; anclas: después 1875 (Mitchell IHS ( )) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,5 % |
| 1860-69 | 0,0 % (0,0 %) | 5,7 % | 40,0 % (0,0 %) | 53,5 % |
| 1870-79 | 40,3 % (0,0 %) | 5,8 % | 40,0 % (0,0 %) | 82,1 % |
| 1880-89 | 80,7 % (0,0 %) | 13,2 % | 20,0 % (0,0 %) | 49,8 % |
| 1890-99 | 85,0 % (0,0 %) | 19,7 % | 100,0 % (0,0 %) | 51,3 % |
| 1900-09 | 90,8 % (0,0 %) | 20,5 % | 70,0 % (0,0 %) | 27,7 % |
| 1910-19 | 91,6 % (0,0 %) | 54,5 % | 60,0 % (0,0 %) | 26,7 % |
| 1920-29 | 92,3 % (0,0 %) | 84,0 % | 70,0 % (0,0 %) | 47,5 % |
| 1930-39 | 93,5 % (0,0 %) | 70,3 % | 40,0 % (0,0 %) | 72,3 % |
| 1940-49 | 94,1 % (0,0 %) | 98,9 % | 70,0 % (0,0 %) | 56,5 % |
| 1950-59 | 96,8 % (0,0 %) | 98,6 % | 60,0 % (0,0 %) | 70,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 91,7 | 94,2 % | 0,0 % | P_ID |
| cebada | 89,5 | 86,4 % | 0,0 % | P_ID |
| remolacha azucarera | 86,5 | 97,1 % | 0,0 % | P_ID |
| avena | 74,4 | 86,2 % | 0,0 % | P_ID |
| cereales mezclados | 40,7 | 96,5 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 11,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

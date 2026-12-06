# Egipto (EGY) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 35,5 % de las toneladas es observado, el 7,2 % convertido y el 43,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: maíz (52,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 13,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 3. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 40,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 283 | entra; además candidata en 155 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1957 | cultivos | 231 | entra; además candidata en 79 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1866-1960 | cultivos | 178 | entra; además candidata en 179 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| mulhall_dictionary_statistics_1899 | 1821-1888 | cultivos | 4 | entra; además candidata en 10 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook · United Arab Republic | 1953-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 99 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ICAC World Cotton Statistics | 1958-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 6 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1938-1954 | ganado | 35 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 244 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1900-1959 | ganado | 60 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1860-1945 | comercio | 11 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 294 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 340 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1944 | comercio | 43 | entra | `02_sources_extracted/multidomain/mitchell` |
| UK StatAb Foreign | 1889-1896 | comercio | 32 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1887-1896 | comercio | 42 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1949 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1909-21 | 1912-1920 | usos del suelo | 2 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA 1938-39 | 1937-1937 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «United Arab Republic»: cifra impresa de producción en 8 años (1953-1960) y 45 productos; sucesores: EGY; SYR.
- Reparto de una madre impresa (T2): 24 casillas, 0,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1958, 231.575 t (P_AGREGADO), reparto de United Arab Republic 1958: 303.000 t. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.256 filas en 909 casillas; ganan 712 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 283 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 231 casillas, 1946-1957.
  - Gana Mitchell IHS (xls edition): 178 casillas, 1909-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 16 casillas, 1945-1960.
  - Gana mulhall_dictionary_statistics_1899: 4 casillas, 1850-1888.
- Casillas de producción con más de una fuente (1850-1960): 325 de 909. Conflictos de más del 10 % con la ganadora: 11 casillas.
  - maíz 1954: gana Mitchell IHS (xls edition) (1.568.000 t); FAO Production Yearbook da 1.752.000 t.
  - arroz 1925: gana IIA (130.752 t); Mitchell IHS (xls edition) da 174.000 t.
  - banana 1959: gana Mitchell IHS (xls edition) (61.000 t); FAO Production Yearbook · United Arab Republic da 45.000 t.
- Casillas marcadas para revisar en la página (manual_review): 23.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 620 | 35,3 | O (620) | caña de azúcar 1954: 4.215.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 75 | 7,2 | P_FIBRA (56), P_BC_AZUCAR (19) | algodón bruto 1937: 1.362.343 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 24 | 0,2 | P_AGREGADO (24) | naranja 1958: 231.575 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 82 | 3,9 | I_LIN (56), P_PROXY (13) | caña de azúcar 1960: 4.186.000 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 759 | 10,4 | P_BC_TREND (289), P_ID (175) | caña de azúcar 1916: 2.022.906 t; anclas: antes 1915 (IIA (iia_1921)), después 1918 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 1.276 | 24,8 | P_ID (531), P_BC_POP (355) | maíz 1898: 1.437.999 t; anclas: después 1909 (Mitchell IHS (C2 M68)) |
| T6 | sin ancla o solo la población | 5.488 | 18,1 | P_BC_POP (4.407), P_ID (573) | mijo 1960: 794.082 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 21,3 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 27,8 % |
| 1870-79 | 0,0 % (0,6 %) | 0,0 % | 0,0 % (0,0 %) | 14,9 % |
| 1880-89 | 0,0 % (3,1 %) | 0,0 % | 0,0 % (0,0 %) | 31,1 % |
| 1890-99 | 0,0 % (11,1 %) | 0,0 % | 0,0 % (0,0 %) | 70,1 % |
| 1900-09 | 6,0 % (10,8 %) | 4,7 % | 0,0 % (0,0 %) | 27,4 % |
| 1910-19 | 49,4 % (9,4 %) | 12,2 % | 0,0 % (10,0 %) | 28,8 % |
| 1920-29 | 51,9 % (9,0 %) | 16,9 % | 0,0 % (10,0 %) | 42,8 % |
| 1930-39 | 55,3 % (9,5 %) | 32,2 % | 0,0 % (10,0 %) | 46,5 % |
| 1940-49 | 60,4 % (7,1 %) | 14,5 % | 10,0 % (0,0 %) | 43,1 % |
| 1950-59 | 56,7 % (7,2 %) | 18,3 % | 10,0 % (0,0 %) | 49,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 154,0 | 55,6 % | 0,0 % | P_BC_TIERRA |
| caña de azúcar | 149,0 | 59,0 % | 9,8 % | P_BC_POP |
| trigo | 105,0 | 56,8 % | 0,0 % | P_ID |
| algodón bruto | 64,6 | 0,0 % | 74,1 % | P_PROXY |
| arroz | 45,9 | 73,6 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- A más de 10 años de una cifra (T5-T6): 43,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

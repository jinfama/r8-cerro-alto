# China (CHN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 20,0 % de las toneladas es observado, el 0,5 % convertido y el 61,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: arroz (2.459,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 10,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 32,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 168 | entra; además candidata en 79 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1914-1945 | cultivos | 151 | entra; además candidata en 24 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Asian Historical Statistics China (Hitotsubashi) | 1949-1960 | cultivos | 149 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/asia/china/agriculture/ahs_china_agricultura_tablas` |
| Mitchell IHS (xls edition) | 1914-1960 | cultivos | 18 | entra; además candidata en 230 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1948 | cultivos | 4 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1938-1960 | cultivos | 1 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook · China: Manchuria | 1946-1954 | cultivos | 0 | no gana en ninguna casilla: candidata en 34 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA (own reading v1_1) · Japanese Kwantung | 1935-1936 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · China: Manchuria | 1927-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 12 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Japanese Kwantung | 1909-1936 | cultivos | 0 | no gana en ninguna casilla: candidata en 138 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Japanese Manchukuo | 1932-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 74 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1939-1959 | ganado | 72 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1914-1939 | ganado | 48 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1934-1959 | ganado | 35 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1933-1944 | comercio | 11 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 449 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 580 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1872-1896 | comercio | 149 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1872-1896 | comercio | 61 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1961 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 36 casillas, 0,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1960, 73.000.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.155 filas en 695 casillas; ganan 491 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 168 casillas, 1946-1960.
  - Gana IIA: 151 casillas, 1914-1945.
  - Gana Asian Historical Statistics China (Hitotsubashi): 149 casillas, 1949-1960.
  - Gana Mitchell IHS (xls edition): 18 casillas, 1931-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 4 casillas, 1945-1948.
- Casillas de producción con más de una fuente (1850-1960): 301 de 695. Conflictos de más del 10 % con la ganadora: 154 casillas.
  - arroz 1937: gana Mitchell IHS (xls edition) (52.300.000 t); IIA · Japanese Manchukuo da 648.500 t.
  - arroz 1932: gana Mitchell IHS (xls edition) (49.432.000 t); IIA · Japanese Kwantung da 1.924 t.
  - arroz 1939: gana IIA (50.085.900 t); IIA · Japanese Manchukuo da 791.000 t.
- Casillas marcadas para revisar en la página (manual_review): 10.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 415 | 19,6 | O (415) | arroz 1958: 88.000.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 39 | 0,5 | P_FIBRA (39) | algodón bruto 1958: 5.907.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 36 | 0,4 | P_AGREGADO (36) | boniato 1960: 73.000.000 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 170 | 4,4 | P_PROXY (65), I_FORMA (44) | boniato 1959: 73.000.000 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 1.057 | 14,1 | P_BC_TREND (422), P_ID (230) | arroz 1938: 52.300.000 t; anclas: antes 1937 (Mitchell IHS (C2 F108)), después 1939 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 2.981 | 47,0 | P_BC_CESTA (1.353), P_ID (977) | arroz 1920: 41.202.430 t; anclas: después 1931 (Mitchell IHS (C2 F101)) |
| T6 | sin ancla o solo la población | 8.392 | 14,0 | P_BC_POP (6.736), P_ID (1.250) | boniato 1935: 19.436.168 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 51,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 56,8 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 42,5 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,6 % |
| 1910-19 | 1,2 % (0,0 %) | 8,6 % | 0,0 % (0,0 %) | 14,9 % |
| 1920-29 | 0,0 % (0,6 %) | 0,0 % | 0,0 % (0,0 %) | 43,5 % |
| 1930-39 | 40,3 % (0,9 %) | 30,6 % | 0,0 % (0,0 %) | 52,0 % |
| 1940-49 | 50,0 % (0,7 %) | 28,0 % | 0,0 % (0,0 %) | 4,2 % |
| 1950-59 | 58,4 % (1,4 %) | 32,0 % | 10,0 % (0,0 %) | 48,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 4.566,0 | 35,7 % | 0,0 % | P_BC_POP |
| boniato | 2.177,2 | 10,5 % | 0,0 % | P_BC_POP |
| trigo | 2.036,9 | 27,4 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 757,2 | 0,0 % | 0,0 % | P_ID |
| mijo | 726,1 | 17,4 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `USOS-CHINA-EXCEPCION-CADUCA-1611` (OPEN): Usos del suelo: la excepción de China del paso u03 caduca con la v3.3
- `FUENTES-CHINA-TIERRA` (OPEN): Fuentes por conseguir: Perkins (1969) y Buck (1937) para la tierra de cultivo de China antes de 1950
- `IIA-RENGLON-DESPLAZADO` (OPEN): IIA: renglones desplazados en la entrega (sésamo de 1933: China como Chipre, Kenia como Nigeria, Nigeria como Uganda)
- `OLIVAR-ACEITE-CHN-PAK` (OPEN): Cultivos: publicar el aceite de oliva como producto derivado y añadir China y Pakistán a la aceituna (lo pide el olivar)
- A más de 10 años de una cifra (T5-T6): 61,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Chile (CHL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 56,8 % de las toneladas es observado, el 10,9 % convertido y el 23,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1860. Lo más débil: maíz verde (6,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 24,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 76,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| LatAm Historical | 1860-1960 | cultivos | 483 | entra; además candidata en 648 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| IIA | 1909-1946 | cultivos | 292 | entra; además candidata en 104 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 279 | entra; además candidata en 29 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1902-1960 | cultivos | 128 | entra; además candidata en 149 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla | 1860-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 66 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1934-1959 | ganado | 64 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1945 | ganado | 133 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1900-1959 | ganado | 8 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1890-1945 | comercio | 56 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 212 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 476 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1850-1959 | comercio | 771 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| UK StatAb Foreign v2 | 1901-1912 | comercio | 52 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario FAO 1952 | 1942-1942 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1949-1949 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Estadística Comercial de la República de Chile | 1873-1915 | comercio | 0 | no entra: Tenemos la fuente y la base la tiene anotada, pero falta el programa que la lea. | `02_sources_extracted/latam/chile/trade/estadistica_comercial` |
| Anuario Estadístico de la República de Chile (title variants: 'Anuario | 1862-1910 | cultivos | 0 | no entra: Tenemos la fuente y la base la tiene anotada, pero falta el programa que la lea. | `02_sources_extracted/latam/chile/general/anuario_estadistico` |
| III Censo Nacional Agrícola Ganadero 1955 (Chile) | 1955 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. | `02_sources_extracted/latam/chile/agriculture/censo_nacional_agricola_ganadero_1955` |
| ODEPA (Chile): cultivos anuales por región, 1979/80-2014/15: superfici | 1979-2014 | subnacional | 0 | no entra: La lee ya el subnacional de América Latina; entra cuando esa versión se selle. Ya tiene 6.316 casillas en la capa original de América Latina. sin sellar. | `02_sources_extracted/latam/chile/agriculture/estadisticas_regionales_odepa` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1946, 16.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 2.178 filas en 1.279 casillas; ganan 1.182 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana LatAm Historical: 483 casillas, 1860-1959.
  - Gana IIA: 292 casillas, 1909-1946.
  - Gana FAO Production Yearbook: 279 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 128 casillas, 1902-1960.
- Casillas de producción con más de una fuente (1850-1960): 650 de 1.279. Conflictos de más del 10 % con la ganadora: 72 casillas.
  - trigo 1910: gana Mitchell IHS (xls edition) (481.000 t); IIA da 696.353 t.
  - trigo 1953: gana Mitchell IHS (xls edition) (989.000 t); FAO Production Yearbook da 1.199.000 t.
  - trigo 1907: gana Mitchell IHS (xls edition) (331.000 t); LatAm Historical da 473.370 t.
- Casillas marcadas para revisar en la página (manual_review): 57.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 1.182 | 56,8 | O (1.182) | trigo 1958: 1.214.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 96 | 10,9 | P_WINE (96) | uva 1938: 633.600 t; anclas: después 1950 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | limón y lima 1946: 16.000 t; anclas: después 1947 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 140 | 1,0 | I_FORMA (46), I_LIN (45) | cebolla y chalote secos 1955: 105.000 t; anclas: antes 1953 (FAO Production Yearbook (fao_1955)), después 1956 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 673 | 7,3 | P_BC_POP (263), P_BC_TREND (140) | trigo 1859: 212.676 t; anclas: después 1860 (PI_COMPILATION:LATAM_HISTORICAL) |
| T5 | a más de 10 años, indicador probado | 420 | 1,7 | P_BC_ANALOG (108), P_BC_POP (87) | maíz verde 1950: 127.343 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 5.350 | 22,2 | P_BC_POP (3.762), P_ID (1.083) | melón 1950: 127.857 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 84,2 % |
| 1860-69 | 57,7 % (5,1 %) | 0,0 % | 0,0 % (0,0 %) | 88,9 % |
| 1870-79 | 60,2 % (4,4 %) | 0,0 % | 0,0 % (0,0 %) | 92,5 % |
| 1880-89 | 57,2 % (4,6 %) | 0,0 % | 0,0 % (0,0 %) | 85,7 % |
| 1890-99 | 54,5 % (6,2 %) | 0,0 % | 0,0 % (0,0 %) | 84,3 % |
| 1900-09 | 53,0 % (9,7 %) | 4,4 % | 0,0 % (0,0 %) | 81,1 % |
| 1910-19 | 53,3 % (16,8 %) | 62,0 % | 0,0 % (0,0 %) | 77,1 % |
| 1920-29 | 56,2 % (15,2 %) | 11,4 % | 0,0 % (0,0 %) | 83,9 % |
| 1930-39 | 56,0 % (15,7 %) | 30,4 % | 0,0 % (0,0 %) | 74,6 % |
| 1940-49 | 57,9 % (13,8 %) | 34,5 % | 20,0 % (0,0 %) | 54,7 % |
| 1950-59 | 67,1 % (7,1 %) | 50,2 % | 0,0 % (0,0 %) | 51,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 60,7 | 96,8 % | 0,0 % | P_BC_POP |
| patata | 30,1 | 97,7 % | 0,0 % | P_BC_POP |
| uva | 26,0 | 10,4 % | 89,5 % | P_ID |
| cebada | 7,8 | 95,6 % | 0,0 % | P_BC_POP |
| maíz verde | 7,6 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- `USOS-ANCLAS-ARG-CHL-1611` (IN_PROGRESS): Usos del suelo, antes de publicar la v3.3: justificar una a una las cifras de bosque de Argentina y Chile que dejan de anclar
- `SUB-V2-SALTOS-ENTRADA` (OPEN): Subnacional: saltos de cuota al entrar una unidad nueva (Colombia en cultivos grandes, Chile en 1974, tierra de cultivo sin relación con el cultivo)
- `SUB-V2-CHILE-PROVINCIAS-REGIONES` (OPEN): Subnacional: tabla de paso de las provincias de Chile anteriores a 1974 a sus regiones actuales, para repartir Chile antes de 1974
- `IIAFAO-LINAZA-CHILE-1914` (OPEN): Capa IIA/FAO: linaza de Chile 1913-14, la capa trae 312,3 t y la página imprime 312,2 t
- A más de 10 años de una cifra (T5-T6): 23,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

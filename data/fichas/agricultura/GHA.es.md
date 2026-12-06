# Ghana (GHA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 7,9 % de las toneladas es observado, el 0,0 % convertido y el 73,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: ñame (31,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 5,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 87,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1896-1960 | cultivos | 85 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 25 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · British Togoland | 1946-1953 | cultivos | 0 | no gana en ninguna casilla: candidata en 10 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Gold Coast | 1937-1956 | cultivos | 0 | no gana en ninguna casilla: candidata en 62 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Togoland | 1926-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 19 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Gold Coast | 1909-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 58 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1952 | ganado | 8 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 114 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1919-1959 | ganado | 8 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1850-1957 | comercio | 187 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 105 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 190 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| SA Colonies Trade | 1884-1898 | comercio | 14 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1884-1907 | comercio | 56 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Togoland (German, then partitioned)»: cifra impresa de producción en 5 años (1910-1914) y 3 productos; sucesores: TGO; GHA.
- Reparto de una madre impresa (T2): 5 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1946, 5.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 279 filas en 204 casillas; ganan 110 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 85 casillas, 1896-1960.
  - Gana FAO Production Yearbook: 25 casillas, 1957-1960.
- Casillas de producción con más de una fuente (1850-1960): 59 de 204. Conflictos de más del 10 % con la ganadora: 34 casillas.
  - cacao en grano 1936: gana Mitchell IHS (xls edition) (305.000 t); IIA · British Togoland da 20.300 t.
  - cacao en grano 1938: gana Mitchell IHS (xls edition) (303.000 t); IIA · British Togoland da 20.000 t.
  - cacao en grano 1935: gana Mitchell IHS (xls edition) (290.000 t); IIA · British Togoland da 17.500 t.
- Casillas marcadas para revisar en la página (manual_review): 11.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 168 | 7,9 | O (168) | mandioca 1958: 1.092.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 10 | 0,0 | P_FIBRA (10) | algodón bruto 1909: 91 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 5 | 0,0 | P_AGREGADO (5) | limón y lima 1946: 5.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 69 | 2,6 | I_LIN (32), I_BRIDGE (22) | mandioca 1959: 1.092.000 t; anclas: antes 1958 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 364 | 15,7 | P_BC_TREND (144), P_BC_POP (129) | ñame 1960: 1.100.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 823 | 44,3 | P_BC_POP (354), P_BC_CESTA (303) | ñame 1950: 648.447 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.223 | 29,5 | P_BC_POP (3.920), P_ID (243) | boniato 1944: 371.971 t; anclas: después 1955 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 23,2 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 9,5 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 62,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 75,5 % |
| 1900-09 | 0,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 66,4 % |
| 1910-19 | 4,0 % (0,0 %) | 0,9 % | 0,0 % (0,0 %) | 85,3 % |
| 1920-29 | 8,4 % (0,0 %) | 11,3 % | 0,0 % (0,0 %) | 93,1 % |
| 1930-39 | 9,1 % (0,0 %) | 26,9 % | 0,0 % (0,0 %) | 93,2 % |
| 1940-49 | 7,5 % (0,0 %) | 2,8 % | 0,0 % (0,0 %) | 90,1 % |
| 1950-59 | 23,7 % (0,0 %) | 4,9 % | 0,0 % (0,0 %) | 89,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| ñame | 39,7 | 0,0 % | 0,0 % | P_BC_CESTA |
| mandioca | 37,4 | 10,1 % | 0,0 % | P_BC_POP |
| boniato | 28,0 | 5,2 % | 0,0 % | P_BC_POP |
| taro | 27,0 | 0,0 % | 0,0 % | P_BC_CESTA |
| fruto de palma | 25,3 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 73,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

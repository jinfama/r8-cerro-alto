# Puerto Rico (PRI) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 58,3 % de las toneladas es observado, el 9,1 % convertido y el 7,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: caña de azúcar (12,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 22,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 3 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 86,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 175 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 120 | entra; además candidata en 33 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical | 1899-1960 | cultivos | 39 | entra; además candidata en 282 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Mitchell IHS (xls edition) | 1897-1960 | cultivos | 12 | entra; además candidata en 31 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1934-1959 | ganado | 55 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1940 | ganado | 61 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1920-1935 | ganado | 5 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1957-1959 | comercio | 3 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1938 | comercio | 118 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1923-1956 | comercio | 108 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1853-1951 | comercio | 61 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1853-1910 | comercio | 49 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Anuario FAO 1949 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 692 filas en 368 casillas; ganan 346 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 175 casillas, 1946-1960.
  - Gana IIA: 120 casillas, 1910-1945.
  - Gana LatAm Historical: 39 casillas, 1899-1955.
  - Gana Mitchell IHS (xls edition): 12 casillas, 1897-1948.
- Casillas de producción con más de una fuente (1850-1960): 289 de 368. Conflictos de más del 10 % con la ganadora: 22 casillas.
  - boniato 1951: gana FAO Production Yearbook (43.000 t); LatAm Historical da 32.000 t.
  - café verde 1942: gana IIA (7.700 t); LatAm Historical da 18.600 t.
  - café verde 1919: gana Mitchell IHS (xls edition) (24.000 t); IIA da 14.867 t.
- Casillas marcadas para revisar en la página (manual_review): 23.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 311 | 58,3 | O (311) | caña de azúcar 1951: 11.373.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 68 | 9,1 | P_BC_AZUCAR (50), P_FIBRA (18) | caña de azúcar 1908: 2.008.900 t; anclas: después 1922 (IIA (iia_1925)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 51 | 13,1 | I_LIN (25), I_FORMA (17) | caña de azúcar 1948: 9.142.000 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 342 | 11,8 | P_BC_POP (169), P_ID (87) | caña de azúcar 1945: 6.466.073 t; anclas: antes 1943 (IIA (iia_1945)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 337 | 4,3 | P_BC_POP (174), P_BC_TIERRA (86) | caña de azúcar 1911: 2.567.167 t; anclas: después 1922 (IIA (iia_1925)) |
| T6 | sin ancla o solo la población | 3.725 | 3,3 | P_BC_POP (2.554), P_ID (1.129) | boniato 1935: 63.717 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (63,9 %) | 0,0 % | 0,0 % (0,0 %) | 21,5 % |
| 1860-69 | 0,0 % (64,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,9 % |
| 1870-79 | 0,0 % (64,1 %) | 0,0 % | 0,0 % (0,0 %) | 14,8 % |
| 1880-89 | 0,0 % (71,7 %) | 0,0 % | 0,0 % (0,0 %) | 38,9 % |
| 1890-99 | 0,5 % (55,1 %) | 0,0 % | 0,0 % (0,0 %) | 76,7 % |
| 1900-09 | 0,6 % (73,7 %) | 0,0 % | 0,0 % (0,0 %) | 84,9 % |
| 1910-19 | 0,8 % (0,0 %) | 7,8 % | 0,0 % (0,0 %) | 91,5 % |
| 1920-29 | 47,8 % (0,0 %) | 21,9 % | 0,0 % (0,0 %) | 92,5 % |
| 1930-39 | 59,2 % (0,0 %) | 32,2 % | 0,0 % (0,0 %) | 99,3 % |
| 1940-49 | 69,9 % (0,0 %) | 15,8 % | 10,0 % (0,0 %) | 99,9 % |
| 1950-59 | 98,5 % (0,0 %) | 85,7 % | 20,0 % (0,0 %) | 100,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 364,1 | 61,2 % | 9,8 % | P_ID |
| banana | 5,0 | 32,5 % | 0,0 % | P_BC_POP |
| boniato | 4,7 | 14,6 % | 0,0 % | P_ID |
| naranja | 2,5 | 20,1 % | 0,0 % | P_BC_POP |
| plátano macho | 2,1 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 7,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

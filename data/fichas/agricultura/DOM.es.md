# República Dominicana (DOM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,5 % de las toneladas es observado, el 22,8 % convertido y el 23,6 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: banana (22,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 27,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 65,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 194 | entra; además candidata en 21 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1945 | cultivos | 137 | entra; además candidata en 40 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1901-1960 | cultivos | 61 | entra; además candidata en 154 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1899-1960 | cultivos | 28 | entra; además candidata en 365 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| FAO Production Yearbook | 1939-1959 | ganado | 121 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1939 | ganado | 63 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1920-1954 | ganado | 13 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 179 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1938 | comercio | 130 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1913-1959 | comercio | 121 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1880-1949 | comercio | 80 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1881-1945 | comercio | 41 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Anuario FAO 1961 | 1946-1946 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario Estadístico de la República Dominicana 1952 | 1952-1954 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. | `02_sources_extracted/latam/dominican_republic/general/anuario_estadistico` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 3 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1958, 13.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.000 filas en 450 casillas; ganan 420 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 194 casillas, 1946-1960.
  - Gana IIA: 137 casillas, 1910-1945.
  - Gana Mitchell IHS (xls edition): 61 casillas, 1901-1960.
  - Gana LatAm Historical: 28 casillas, 1899-1957.
- Casillas de producción con más de una fuente (1850-1960): 367 de 450. Conflictos de más del 10 % con la ganadora: 50 casillas.
  - maíz 1938: gana Mitchell IHS (xls edition) (49.000 t); IIA da 151.500 t.
  - maíz 1936: gana IIA (152.100 t); Mitchell IHS (xls edition) da 64.000 t.
  - banana 1959: gana FAO Production Yearbook (457.000 t); LatAm Historical da 386.000 t.
- Casillas marcadas para revisar en la página (manual_review): 26.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 393 | 17,5 | O (393) | caña de azúcar 1954: 5.729.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 48 | 22,8 | P_BC_AZUCAR (30), P_FIBRA (18) | caña de azúcar 1936: 3.946.033 t; anclas: después 1940 (IIA (iia_1945)) |
| T2 | reparto de un país impreso de su época | 3 | 0,0 | P_AGREGADO (3) | limón y lima 1958: 13.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 31 | 19,0 | I_BRIDGE (10), P_PROXY (8) | caña de azúcar 1960: 7.811.195 t; anclas: antes 1954 (FAO Production Yearbook (fao_1955)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 487 | 17,1 | P_BC_TREND (204), P_BC_POP (171) | caña de azúcar 1947: 4.363.231 t; anclas: antes 1940 (IIA (iia_1945)), después 1950 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 497 | 6,8 | P_BC_POP (208), P_BC_TREND (107) | caña de azúcar 1929: 3.232.995 t; anclas: después 1940 (IIA (iia_1945)) |
| T6 | sin ancla o solo la población | 5.162 | 16,7 | P_BC_POP (4.438), P_ID (724) | banana 1935: 747.742 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 29,1 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 18,5 % |
| 1900-09 | 2,3 % (25,1 %) | 0,0 % | 0,0 % (0,0 %) | 53,1 % |
| 1910-19 | 2,7 % (27,2 %) | 0,0 % | 0,0 % (0,0 %) | 51,4 % |
| 1920-29 | 1,3 % (56,7 %) | 31,3 % | 0,0 % (0,0 %) | 69,4 % |
| 1930-39 | 2,5 % (71,5 %) | 31,7 % | 0,0 % (0,0 %) | 68,9 % |
| 1940-49 | 15,9 % (0,0 %) | 24,2 % | 10,0 % (0,0 %) | 66,9 % |
| 1950-59 | 45,3 % (0,0 %) | 88,1 % | 0,0 % (0,0 %) | 72,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 182,2 | 16,0 % | 32,9 % | P_BC_POP |
| banana | 33,7 | 15,2 % | 0,0 % | P_ID |
| plátano macho | 13,8 | 0,0 % | 0,0 % | P_BC_POP |
| mango, guayaba y mangostán | 4,2 | 0,0 % | 0,0 % | P_BC_POP |
| aguacate | 3,6 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 23,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

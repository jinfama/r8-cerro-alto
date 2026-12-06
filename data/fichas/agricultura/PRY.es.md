# Paraguay (PRY) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 26,9 % de las toneladas es observado, el 0,9 % convertido y el 48,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: mandioca (31,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 19,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 23,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 143 | entra; además candidata en 36 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1946 | cultivos | 142 | entra; además candidata en 38 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical | 1911-1960 | cultivos | 68 | entra; además candidata en 301 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| Mitchell IHS (xls edition) | 1911-1960 | cultivos | 36 | entra; además candidata en 64 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1946-1960 | cultivos | 15 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1945-1959 | ganado | 79 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1944 | ganado | 78 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1936-1959 | ganado | 10 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 138 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1937 | comercio | 113 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1910-1959 | comercio | 226 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Anuario Estadistico de la Republica del Paraguay | 1914-1915 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. | `02_sources_extracted/latam/paraguay/general/anuario_estadistico` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1947, 2.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 858 filas en 443 casillas; ganan 404 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 143 casillas, 1946-1960.
  - Gana IIA: 142 casillas, 1911-1946.
  - Gana LatAm Historical: 68 casillas, 1911-1959.
  - Gana Mitchell IHS (xls edition): 36 casillas, 1921-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 15 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 314 de 443. Conflictos de más del 10 % con la ganadora: 33 casillas.
  - caña de azúcar 1960: gana FAO Production Yearbook (609.000 t); LatAm Historical da 270.000 t.
  - caña de azúcar 1959: gana FAO Production Yearbook (584.000 t); LatAm Historical da 399.000 t.
  - mandioca 1951: gana FAO Production Yearbook (900.000 t); LatAm Historical da 991.000 t.
- Casillas marcadas para revisar en la página (manual_review): 32.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 335 | 26,9 | O (335) | mandioca 1948: 1.239.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 36 | 0,9 | P_FIBRA (36) | algodón bruto 1929: 147.549 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | limón y lima 1947: 2.000 t; anclas: antes 1936 (IIA (iia_1938)), después 1948 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 131 | 7,9 | I_LIN (48), I_BRIDGE (31) | mandioca 1956: 995.000 t; anclas: antes 1954 (PI_COMPILATION:LATAM_HISTORICAL), después 1957 (Mitchell IHS (C2 AQ103)) |
| T4 | un ancla a 10 años o menos | 519 | 15,7 | P_ID (194), P_BC_TREND (165) | mandioca 1940: 994.792 t; anclas: después 1941 (Mitchell IHS (C2 AJ76)) |
| T5 | a más de 10 años, indicador probado | 466 | 31,6 | P_ID (235), P_BC_POP (87) | mandioca 1930: 766.166 t; anclas: después 1941 (Mitchell IHS (C2 AJ76)) |
| T6 | sin ancla o solo la población | 3.858 | 17,0 | P_BC_POP (2.660), P_ID (1.096) | banana 1948: 121.100 t; anclas: después 1959 (Mitchell IHS (C8 I36)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 15,7 % (0,0 %) | 23,8 % | 0,0 % (0,0 %) | 55,3 % |
| 1920-29 | 5,8 % (1,5 %) | 26,3 % | 0,0 % (0,0 %) | 27,8 % |
| 1930-39 | 8,2 % (1,2 %) | 33,3 % | 0,0 % (0,0 %) | 26,8 % |
| 1940-49 | 52,9 % (1,4 %) | 36,1 % | 0,0 % (0,0 %) | 22,3 % |
| 1950-59 | 66,2 % (1,6 %) | 65,7 % | 0,0 % (0,0 %) | 48,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 60,0 | 24,6 % | 0,0 % | P_ID |
| caña de azúcar | 17,6 | 47,5 % | 0,0 % | P_ID |
| banana | 6,4 | 4,7 % | 0,0 % | P_ID |
| boniato | 4,1 | 18,5 % | 0,0 % | P_BC_POP |
| maíz | 3,7 | 78,2 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 48,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

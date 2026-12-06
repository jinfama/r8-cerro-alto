# Perú (PER) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 57,4 % de las toneladas es observado, el 5,8 % convertido y el 23,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: plátano macho (12,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 26,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 61,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 213 | entra; además candidata en 85 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Compendio Estadistico del Peru 1900-1990 | 1915-1960 | cultivos | 105 | entra; además candidata en 101 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/peru/general/compendio_estadistico_peru_1900_1990` |
| Mitchell IHS (xls edition) | 1900-1960 | cultivos | 92 | entra; además candidata en 139 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1901-1960 | cultivos | 75 | entra; además candidata en 460 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| IIA | 1909-1946 | cultivos | 74 | entra; además candidata en 111 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Compendio de Historia Economica del Peru BCRP Tomo V | 1929-1960 | cultivos | 30 | entra; además candidata en 35 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/latam/peru/general/compendio_historia_economica_bcrp` |
| USDA Statistics Cotton (tabla_v2) | 1946-1960 | cultivos | 15 | entra | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| FAO Production Yearbook | 1928-1959 | ganado | 98 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 35 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1947-1954 | ganado | 9 | entra | `02_sources_extracted/multidomain/mitchell` |
| BCRP Compendio (Peru) | 1850-1900 | comercio | 51 | entra | `02_sources_extracted/latam/peru/general/compendio_historia_economica_bcrp` |
| FAO Trade Yearbook | 1946-1959 | comercio | 143 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 264 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1877-1959 | comercio | 204 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Mitchell IHS (xls edition) | 1880-1945 | comercio | 53 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1906-1949 | comercio | 38 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| UK StatAb Foreign v2 | 1902-1909 | comercio | 41 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| Anuario Estadístico del Perú | 1970-1971 | subnacional | 0 | no entra: Solo tenemos las fotos o el PDF; hay que extraer su tabla antes de que un programa pueda leerla. | `02_sources_extracted/latam/peru/general/anuario_estadistico` |

## 3. Fronteras

- Reparto de una madre impresa (T2): 2 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1947, 12.355 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.535 filas en 648 casillas; ganan 604 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 213 casillas, 1946-1960.
  - Gana Compendio Estadistico del Peru 1900-1990: 105 casillas, 1916-1960.
  - Gana Mitchell IHS (xls edition): 92 casillas, 1909-1960.
  - Gana LatAm Historical: 75 casillas, 1901-1960.
  - Gana IIA: 74 casillas, 1909-1944.
- Casillas de producción con más de una fuente (1850-1960): 502 de 648. Conflictos de más del 10 % con la ganadora: 110 casillas.
  - caña de azúcar 1929: gana IIA (3.617.360 t); Compendio Estadistico del Peru 1900-1990 da 4.648.201 t.
  - patata 1948: gana Mitchell IHS (xls edition) (1.265.000 t); LatAm Historical da 672.000 t.
  - caña de azúcar 1933: gana IIA (3.317.484 t); Compendio Estadistico del Peru 1900-1990 da 3.729.389 t.
- Casillas marcadas para revisar en la página (manual_review): 38.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 506 | 57,4 | O (506) | caña de azúcar 1960: 7.359.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 72 | 5,8 | P_BC_AZUCAR (36), P_FIBRA (23) | caña de azúcar 1910: 1.285.170 t; anclas: después 1911 (IIA (iia_1921)) |
| T2 | reparto de un país impreso de su época | 2 | 0,0 | P_AGREGADO (2) | limón y lima 1947: 12.355 t; anclas: después 1948 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 103 | 4,5 | P_PROXY (30), I_BRIDGE (22) | caña de azúcar 1919: 2.540.118 t; anclas: antes 1918 (IIA (iia_1921)), después 1920 (IIA (iia_1921)) |
| T4 | un ancla a 10 años o menos | 889 | 8,8 | P_BC_TREND (360), P_ID (215) | patata 1930: 820.000 t; anclas: antes 1929 (Mitchell IHS (C2 AO63)), después 1942 (NATIONAL_OFFICIAL:PER:COMPENDIO) |
| T5 | a más de 10 años, indicador probado | 1.144 | 6,5 | P_BC_ANALOG (393), P_BC_POP (331) | caña de azúcar 1878: 535.416 t; anclas: después 1911 (IIA (iia_1921)) |
| T6 | sin ancla o solo la población | 8.134 | 17,1 | P_BC_POP (6.442), P_ID (1.591) | plátano macho 1950: 260.520 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 8,2 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 11,1 % |
| 1870-79 | 0,0 % (18,2 %) | 0,0 % | 0,0 % (0,0 %) | 63,3 % |
| 1880-89 | 0,0 % (19,9 %) | 0,0 % | 0,0 % (0,0 %) | 78,7 % |
| 1890-99 | 0,0 % (33,1 %) | 0,0 % | 0,0 % (0,0 %) | 68,6 % |
| 1900-09 | 3,5 % (44,0 %) | 0,0 % | 0,0 % (0,0 %) | 72,1 % |
| 1910-19 | 53,2 % (6,0 %) | 7,4 % | 0,0 % (0,0 %) | 54,8 % |
| 1920-29 | 63,8 % (1,3 %) | 33,9 % | 0,0 % (0,0 %) | 52,1 % |
| 1930-39 | 60,4 % (0,1 %) | 16,1 % | 0,0 % (0,0 %) | 52,0 % |
| 1940-49 | 74,9 % (0,1 %) | 44,4 % | 0,0 % (0,0 %) | 67,8 % |
| 1950-59 | 86,0 % (0,0 %) | 61,1 % | 0,0 % (0,0 %) | 77,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 206,7 | 86,4 % | 10,7 % | P_BC_POP |
| patata | 40,0 | 53,3 % | 0,0 % | P_BC_ANALOG |
| maíz | 24,6 | 29,0 % | 0,0 % | P_ID |
| plátano macho | 15,9 | 0,0 % | 0,0 % | P_ID |
| mandioca | 13,4 | 25,6 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `CULTIVOS-PER-CENTENO-1950-RENDIMIENTO-DERIVADO` (OPEN): Cultivos: Perú, centeno 1950-52, el rendimiento impreso de LatAm Historical sale de cifras redondas y ancla
- A más de 10 años de una cifra (T5-T6): 23,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

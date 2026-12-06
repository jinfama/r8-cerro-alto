# Honduras (HND) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 59,1 % de las toneladas es observado, el 0,1 % convertido y el 27,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: caña de azúcar (4,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 14,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 74,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 190 | entra; además candidata en 27 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1925-1960 | cultivos | 80 | entra; además candidata en 27 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| LatAm Historical | 1899-1960 | cultivos | 65 | entra; además candidata en 257 casillas donde gana otra o que alimentan una madre | `01_sources_digital/latam_historical_agricultural_statistics_1860_1960` |
| IIA | 1912-1944 | cultivos | 32 | entra; además candidata en 11 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1929-1956 | ganado | 76 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1939 | ganado | 35 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1930-1954 | ganado | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 209 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1938 | comercio | 67 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| LatAm Historical Trade | 1920-1959 | comercio | 160 | entra | `02_sources_extracted/latam/regional/agriculture/fao_latinoamerica_historical_database` |
| Samper & Fernando (2003) | 1889-1945 | comercio | 25 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1954-1954 | usos del suelo | 1 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sisal 1952, 100 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 689 filas en 376 casillas; ganan 367 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 190 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 80 casillas, 1925-1960.
  - Gana LatAm Historical: 65 casillas, 1899-1959.
  - Gana IIA: 32 casillas, 1912-1944.
- Casillas de producción con más de una fuente (1850-1960): 257 de 376. Conflictos de más del 10 % con la ganadora: 52 casillas.
  - banana 1951: gana Mitchell IHS (xls edition) (872.000 t); FAO Production Yearbook da 305.000 t.
  - banana 1952: gana Mitchell IHS (xls edition) (850.000 t); FAO Production Yearbook da 313.000 t.
  - banana 1950: gana Mitchell IHS (xls edition) (845.000 t); FAO Production Yearbook da 351.000 t.
- Casillas marcadas para revisar en la página (manual_review): 24.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 351 | 59,1 | O (351) | banana 1931: 1.159.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 8 | 0,1 | P_FIBRA (8) | algodón bruto 1958: 12.459 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 1 | 0,0 | P_AGREGADO (1) | sisal 1952: 100 t; anclas: antes 1951 (FAO Production Yearbook ()), después 1953 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 62 | 1,3 | I_LIN (33), I_BRIDGE (13) | caña de azúcar 1955: 102.000 t; anclas: antes 1952 (FAO Production Yearbook (fao_1952)), después 1956 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 466 | 12,1 | P_BC_POP (156), P_ID (154) | caña de azúcar 1957: 324.578 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1958 (FAO Production Yearbook ()) |
| T5 | a más de 10 años, indicador probado | 470 | 8,6 | P_ID (172), P_BC_POP (133) | banana 1914: 136.530 t; anclas: después 1925 (Mitchell IHS (C8 E50)) |
| T6 | sin ancla o solo la población | 4.477 | 18,9 | P_BC_POP (3.648), P_ID (829) | caña de azúcar 1915: 111.199 t; anclas: después 1926 (PI_COMPILATION:LATAM_HISTORICAL) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1890-99 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,1 % (0,0 %) | 10,1 % | 0,0 % (0,0 %) | 0,3 % |
| 1920-29 | 55,3 % (0,0 %) | 0,6 % | 0,0 % (0,0 %) | 59,5 % |
| 1930-39 | 79,8 % (0,0 %) | 26,3 % | 0,0 % (0,0 %) | 97,7 % |
| 1940-49 | 78,4 % (0,0 %) | 31,3 % | 0,0 % (0,0 %) | 94,9 % |
| 1950-59 | 81,5 % (0,3 %) | 33,0 % | 0,0 % (10,0 %) | 93,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| banana | 31,1 | 90,3 % | 0,0 % | P_ID |
| maíz | 9,2 | 69,2 % | 0,0 % | P_BC_POP |
| caña de azúcar | 8,9 | 31,1 % | 0,0 % | P_ID |
| plátano macho | 3,1 | 0,0 % | 0,0 % | P_BC_POP |
| mijo | 2,5 | 4,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- A más de 10 años de una cifra (T5-T6): 27,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

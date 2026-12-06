# Níger (NER) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 18,6 % de las toneladas es observado, el 0,0 % convertido y el 68,4 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: mijo (16,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 28,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 52,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1918-1945 | cultivos | 91 | entra; además candidata en 44 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1922-1960 | cultivos | 31 | entra; además candidata en 23 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 19 | entra; además candidata en 40 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| ICAC World Cotton Statistics | 1960-1960 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1954-1955 | ganado | 5 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 153 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1923-1959 | ganado | 47 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1914-1956 | comercio | 50 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1954-1959 | comercio | 12 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1930-1938 | comercio | 21 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 30 casillas, 1,8 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1952, 242.434 t (P_AGREGADO), reparto de French West Africa 1952: 2.078.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 250 filas en 227 casillas; ganan 142 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 91 casillas, 1924-1945.
  - Gana Mitchell IHS (xls edition): 31 casillas, 1922-1960.
  - Gana FAO Production Yearbook: 19 casillas, 1958-1960.
  - Gana ICAC World Cotton Statistics: 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 23 de 227. Conflictos de más del 10 % con la ganadora: 9 casillas.
  - cacahuete con cáscara 1930: gana IIA (36.000 t); Mitchell IHS (xls edition) da 87.000 t.
  - cacahuete con cáscara 1931: gana IIA (13.600 t); Mitchell IHS (xls edition) da 61.000 t.
  - cacahuete con cáscara 1928: gana IIA (14.993 t); Mitchell IHS (xls edition) da 61.000 t.
- Casillas marcadas para revisar en la página (manual_review): 9.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 123 | 16,8 | O (123) | mijo 1960: 718.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 10 | 0,0 | P_FIBRA (10) | algodón bruto 1958: 2.804 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 30 | 1,8 | P_AGREGADO (30) | boniato 1952: 242.434 t; anclas: después 1959 (FAO Production Yearbook (fao_1961)) |
| T3 | entre dos anclas | 32 | 0,1 | I_BRIDGE (30), I_LIN (2) | maíz 1938: 14.750 t; anclas: antes 1937 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 282 | 13,0 | P_BC_POP (99), P_BC_TREND (90) | mijo 1947: 346.000 t; anclas: después 1948 (Mitchell IHS (C2 BE114)) |
| T5 | a más de 10 años, indicador probado | 341 | 40,0 | P_BC_POP (173), P_ID (116) | mijo 1937: 292.462 t; anclas: después 1948 (Mitchell IHS (C2 BE114)) |
| T6 | sin ancla o solo la población | 4.510 | 28,4 | P_BC_POP (3.853), P_ID (545) | boniato 1934: 111.840 t; anclas: después 1959 (FAO Production Yearbook (fao_1961)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,2 % |
| 1920-29 | 2,2 % (0,0 %) | 45,5 % | 0,0 % (0,0 %) | 23,8 % |
| 1930-39 | 6,5 % (0,0 %) | 62,2 % | 0,0 % (0,0 %) | 78,1 % |
| 1940-49 | 20,1 % (0,0 %) | 64,0 % | 0,0 % (0,0 %) | 43,1 % |
| 1950-59 | 73,3 % (0,0 %) | 18,0 % | 0,0 % (0,0 %) | 64,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mijo | 26,1 | 23,2 % | 0,0 % | P_BC_POP |
| sorgo | 15,4 | 22,0 % | 0,0 % | P_BC_POP |
| boniato | 8,8 | 14,0 % | 0,0 % | P_ID |
| mandioca | 4,8 | 5,6 % | 0,0 % | P_BC_POP |
| cacahuete con cáscara | 3,3 | 44,8 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `AUD-H2-RENDIMIENTOS-IMPOSIBLES` (IN_PROGRESS): Cultivos: 73 rendimientos anteriores a 1961 por encima de 2 × p99 de FAOSTAT (Níger, cacahuete, 52-57 t/ha)
- A más de 10 años de una cifra (T5-T6): 68,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

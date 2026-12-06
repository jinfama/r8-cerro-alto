# Taiwán (TWN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,5 % de las toneladas es observado, el 1,9 % convertido y el 36,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: boniato (96,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 43,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 49,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 305 | entra; además candidata en 10 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 271 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1896-1960 | cultivos | 45 | entra; además candidata en 183 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA (own reading v1_1) | 1936-1936 | cultivos | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 104 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1939 | ganado | 186 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1898-1954 | ganado | 45 | entra | `02_sources_extracted/multidomain/mitchell` |
| AHS Taiwan (Hitotsubashi) | 1896-1942 | comercio | 537 | entra | `02_sources_extracted/asia/taiwan/trade/asian_historical_statistics_taiwan_trade` |
| Anderson-Pinilla Wine | 1929-1932 | comercio | 4 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1950-1959 | comercio | 56 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 138 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1909-21 | 1911-1911 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 16 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mandarina 1948, 22.295 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 831 filas en 646 casillas; ganan 622 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 305 casillas, 1946-1960.
  - Gana IIA: 271 casillas, 1909-1945.
  - Gana Mitchell IHS (xls edition): 45 casillas, 1896-1954.
  - Gana IIA (own reading v1_1): 1 casillas, 1936-1936.
- Casillas de producción con más de una fuente (1850-1960): 185 de 646. Conflictos de más del 10 % con la ganadora: 25 casillas.
  - arroz 1947: gana FAO Production Yearbook (205.000 t); Mitchell IHS (xls edition) da 1.243.000 t.
  - arroz 1951: gana FAO Production Yearbook (2.040.000 t); Mitchell IHS (xls edition) da 1.485.000 t.
  - arroz 1952: gana FAO Production Yearbook (2.100.000 t); Mitchell IHS (xls edition) da 1.570.000 t.
- Casillas marcadas para revisar en la página (manual_review): 7.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 611 | 43,4 | O (611) | caña de azúcar 1958: 8.093.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 15 | 1,9 | P_BC_AZUCAR (10), P_FIBRA (5) | caña de azúcar 1908: 2.160.898 t; anclas: después 1909 (IIA (iia_1921)) |
| T2 | reparto de un país impreso de su época | 16 | 0,0 | P_AGREGADO (16) | mandarina 1948: 22.295 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 142 | 4,6 | I_WAR (56), I_LIN (37) | caña de azúcar 1957: 7.588.000 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 755 | 13,2 | P_BC_TREND (277), P_BC_POP (242) | caña de azúcar 1938: 7.674.620 t; anclas: antes 1936 (IIA (iia_1938)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 498 | 15,7 | P_BC_TIERRA (177), P_BC_TREND (140) | boniato 1938: 1.602.810 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |
| T6 | sin ancla o solo la población | 6.257 | 21,1 | P_BC_POP (5.309), P_ID (541) | caña de azúcar 1896: 915.518 t; anclas: después 1909 (IIA (iia_1921)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,1 % (5,7 %) | 3,0 % | 0,0 % (0,0 %) | 36,0 % |
| 1900-09 | 7,9 % (26,1 %) | 24,8 % | 0,0 % (0,0 %) | 71,1 % |
| 1910-19 | 59,8 % (0,0 %) | 28,5 % | 0,0 % (10,0 %) | 66,4 % |
| 1920-29 | 69,0 % (0,0 %) | 57,7 % | 0,0 % (0,0 %) | 50,8 % |
| 1930-39 | 56,8 % (0,0 %) | 88,9 % | 0,0 % (0,0 %) | 63,0 % |
| 1940-49 | 29,2 % (0,0 %) | 36,4 % | 0,0 % (0,0 %) | 10,4 % |
| 1950-59 | 76,2 % (0,0 %) | 100,0 % | 10,0 % (0,0 %) | 64,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 302,7 | 56,5 % | 4,0 % | P_BC_POP |
| boniato | 140,6 | 21,2 % | 0,0 % | P_ID |
| arroz | 111,4 | 65,2 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 18,7 | 0,0 % | 0,0 % | P_BC_POP |
| repollo | 16,7 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-ACEITUNA-TAIWAN` (OPEN): Cultivos: ¿la aceituna de Taiwán en FAOSTAT es olivo o «olivo chino» (Canarium album)? (pregunta abierta)
- A más de 10 años de una cifra (T5-T6): 36,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

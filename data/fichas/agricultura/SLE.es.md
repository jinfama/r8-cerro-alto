# Sierra Leona (SLE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,2 % de las toneladas es observado, el 0,0 % convertido y el 67,9 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: fruto de palma (15,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 6,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 84,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 97 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1914-1945 | cultivos | 77 | entra; además candidata en 25 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1914-1960 | cultivos | 43 | entra | `02_sources_extracted/multidomain/mitchell` |
| IIA (own reading v1_1) | 1937-1937 | cultivos | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1959 | ganado | 34 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1939 | ganado | 81 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1850-1959 | comercio | 190 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 93 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 184 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| SA Colonies Trade v2 | 1893-1917 | comercio | 103 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 255 filas en 218 casillas; ganan 218 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 97 casillas, 1946-1960.
  - Gana IIA: 77 casillas, 1914-1945.
  - Gana Mitchell IHS (xls edition): 43 casillas, 1914-1960.
  - Gana IIA (own reading v1_1): 1 casillas, 1937-1937.
- Casillas de producción con más de una fuente (1850-1960): 37 de 218. Conflictos de más del 10 % con la ganadora: 2 casillas.
  - arroz 1927: gana Mitchell IHS (xls edition) (236.000 t); IIA da 274.000 t.
  - arroz 1957: gana Mitchell IHS (xls edition) (255.000 t); FAO Production Yearbook da 228.000 t.
- Casillas marcadas para revisar en la página (manual_review): 12.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 217 | 17,2 | O (217) | arroz 1950: 275.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 91 | 1,8 | I_WAR (23), I_LIN (23) | arroz 1949: 274.500 t; anclas: antes 1948 (Mitchell IHS (C2 BZ114)), después 1950 (Mitchell IHS (C2 BZ116)) |
| T4 | un ancla a 10 años o menos | 356 | 13,1 | P_BC_POP (130), P_BC_TREND (100) | fruto de palma 1960: 250.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 525 | 30,5 | P_BC_POP (209), P_ID (128) | fruto de palma 1950: 246.826 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.332 | 37,5 | P_BC_POP (1.654), P_ID (573) | fruto de palma 1945: 241.206 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,7 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,1 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,1 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 66,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 83,8 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 87,1 % |
| 1910-19 | 9,5 % (0,0 %) | 0,1 % | 0,0 % (0,0 %) | 91,2 % |
| 1920-29 | 33,2 % (0,0 %) | 9,1 % | 0,0 % (0,0 %) | 98,1 % |
| 1930-39 | 27,6 % (0,0 %) | 15,7 % | 0,0 % (0,0 %) | 97,0 % |
| 1940-49 | 21,5 % (0,0 %) | 9,9 % | 0,0 % (0,0 %) | 84,2 % |
| 1950-59 | 39,8 % (0,0 %) | 7,9 % | 0,0 % (0,0 %) | 86,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| fruto de palma | 18,0 | 0,0 % | 0,0 % | P_BC_POP |
| arroz | 16,9 | 55,8 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 8,1 | 0,0 % | 0,0 % | P_BC_CESTA |
| almendra de palma | 5,4 | 14,5 % | 0,0 % | P_BC_POP |
| mandioca | 3,3 | 14,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `CULTIVOS-SUPERFICIE-VECINA-SGP-SLE-ROU` (OPEN): Cultivos: revisar la superficie vecina en SGP 486 1950, SLE 661 1959-60 y ROU 394 (1-14 % sobre cap_xix)
- A más de 10 años de una cifra (T5-T6): 67,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

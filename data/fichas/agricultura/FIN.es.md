# Finlandia (FIN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 84,0 % de las toneladas es observado, el 0,0 % convertido y el 11,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1880. Lo más débil: centeno (4,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 72,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 35,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1878-1960 | cultivos | 197 | entra; además candidata en 440 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1878-1960 | cultivos | 171 | entra; además candidata en 247 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1909-1945 | cultivos | 167 | entra; además candidata en 68 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 108 | entra; además candidata en 47 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1939-1959 | ganado | 72 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 178 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1881-1953 | ganado | 130 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1903-1959 | comercio | 247 | entra | — |
| FAO Trade Yearbook | 1947-1959 | comercio | 68 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 95 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1949 | 1947-1947 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1952 | 1950-1950 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.445 filas en 643 casillas; ganan 643 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 197 casillas, 1878-1955.
  - Gana Mitchell IHS (xls edition): 171 casillas, 1878-1960.
  - Gana IIA: 167 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 108 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 536 de 643. Conflictos de más del 10 % con la ganadora: 41 casillas.
  - cebada 1942: gana Mitchell IHS (xls edition) (139.000 t); Europe Historical da 765.200 t.
  - cebada 1943: gana Mitchell IHS (xls edition) (161.000 t); Europe Historical da 715.200 t.
  - cebada 1945: gana Mitchell IHS (xls edition) (151.000 t); Europe Historical da 659.100 t.
- Casillas marcadas para revisar en la página (manual_review): 2.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 643 | 84,0 | O (643) | patata 1948: 1.950.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 8 | 0,0 | I_BRIDGE (4), I_FORMA (3) | linaza 1948: 3.000 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 272 | 4,3 | P_BC_TREND (137), P_ID (50) | patata 1875: 240.144 t; anclas: después 1878 (Mitchell IHS ( )) |
| T5 | a más de 10 años, indicador probado | 215 | 4,4 | P_ID (91), P_BC_TREND (70) | patata 1864: 254.156 t; anclas: después 1878 (Mitchell IHS ( )) |
| T6 | sin ancla o solo la población | 3.852 | 7,3 | P_BC_POP (2.289), P_ID (1.354) | centeno 1863: 244.080 t; anclas: después 1878 (Mitchell IHS ( )) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 19,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 92,2 % (0,0 %) | 73,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 91,9 % (0,0 %) | 80,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 91,2 % (0,0 %) | 71,3 % | 0,0 % (0,0 %) | 47,6 % |
| 1910-19 | 91,1 % (0,0 %) | 45,9 % | 0,0 % (0,0 %) | 41,3 % |
| 1920-29 | 93,8 % (0,0 %) | 92,1 % | 0,0 % (0,0 %) | 71,9 % |
| 1930-39 | 95,7 % (0,0 %) | 100,0 % | 0,0 % (0,0 %) | 81,1 % |
| 1940-49 | 94,5 % (0,0 %) | 90,9 % | 10,0 % (0,0 %) | 4,0 % |
| 1950-59 | 95,6 % (0,0 %) | 99,0 % | 30,0 % (0,0 %) | 40,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 66,5 | 90,9 % | 0,0 % | P_BC_ANALOG |
| avena | 37,3 | 94,8 % | 0,0 % | P_BC_ANALOG |
| centeno | 27,5 | 77,3 % | 0,0 % | P_ID |
| cebada | 14,5 | 86,3 % | 0,0 % | P_BC_ANALOG |
| trigo | 6,2 | 98,9 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 11,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

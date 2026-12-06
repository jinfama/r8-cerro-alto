# Irán (IRN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 25,4 % de las toneladas es observado, el 0,9 % convertido y el 56,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: trigo (55,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 14,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 33,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 213 | entra; además candidata en 30 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1926-1945 | cultivos | 65 | entra; además candidata en 23 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 16 | entra; además candidata en 16 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| Mitchell IHS (xls edition) | 1905-1960 | cultivos | 14 | entra; además candidata en 152 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1924-1938 | cultivos | 4 | entra; además candidata en 22 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| IIA · Persia | 1922-1934 | cultivos | 0 | no gana en ninguna casilla: candidata en 64 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1936-1959 | ganado | 42 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1931-1939 | ganado | 35 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1934-1959 | ganado | 16 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 279 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1937 | comercio | 253 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 18 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: naranja 1931, 54.502 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «IIA».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 619 filas en 442 casillas; ganan 312 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 213 casillas, 1946-1960.
  - Gana IIA: 65 casillas, 1935-1945.
  - Gana USDA Statistics Cotton (tabla_v2): 16 casillas, 1945-1960.
  - Gana Mitchell IHS (xls edition): 14 casillas, 1933-1960.
  - Gana ICAC World Cotton Statistics: 4 casillas, 1925-1938.
- Casillas de producción con más de una fuente (1850-1960): 155 de 442. Conflictos de más del 10 % con la ganadora: 12 casillas.
  - cebada 1957: gana FAO Production Yearbook (980.000 t); Mitchell IHS (xls edition) da 1.980.000 t.
  - cebada 1935: gana Mitchell IHS (xls edition) (822.000 t); IIA da 1.711.500 t.
  - cebada 1937: gana Mitchell IHS (xls edition) (707.000 t); IIA da 1.575.200 t.
- Casillas marcadas para revisar en la página (manual_review): 9.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 294 | 25,4 | O (294) | trigo 1959: 3.000.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 39 | 0,9 | P_FIBRA (39) | algodón bruto 1960: 319.384 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 18 | 0,0 | P_AGREGADO (18) | naranja 1931: 54.502 t; anclas: después 1934 ([sin medir]) |
| T3 | entre dos anclas | 125 | 3,9 | I_GAP_LIN (27), I_BRIDGE (24) | trigo 1938: 1.894.351 t; anclas: antes 1937 (Mitchell IHS (C2 AA108)), después 1940 (Mitchell IHS (C2 AA112)) |
| T4 | un ancla a 10 años o menos | 720 | 12,9 | P_BC_TREND (319), P_BC_POP (161) | cebada 1939: 1.373.501 t; anclas: antes 1938 (IIA (iia_1938)), después 1944 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 945 | 28,4 | P_BC_POP (241), P_ID (191) | trigo 1910: 988.322 t; anclas: después 1931 ([sin medir]) |
| T6 | sin ancla o solo la población | 7.275 | 28,5 | P_BC_POP (5.900), P_ID (870) | lenteja 1938: 443.267 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 60,9 % |
| 1920-29 | 0,0 % (1,3 %) | 0,0 % | 0,0 % (0,0 %) | 29,9 % |
| 1930-39 | 44,5 % (1,6 %) | 48,9 % | 0,0 % (0,0 %) | 43,6 % |
| 1940-49 | 49,6 % (0,9 %) | 43,9 % | 0,0 % (0,0 %) | 17,2 % |
| 1950-59 | 64,2 % (2,3 %) | 25,3 % | 0,0 % (0,0 %) | 64,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 127,4 | 45,9 % | 0,0 % | P_ID |
| cebada | 59,4 | 36,4 % | 0,0 % | P_BC_POP |
| lenteja | 30,6 | 1,7 % | 0,0 % | P_ID |
| arroz | 28,8 | 38,5 % | 0,0 % | P_ID |
| uva | 24,8 | 10,7 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 56,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

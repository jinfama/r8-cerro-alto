# Gambia (GMB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 18,4 % de las toneladas es observado, el 0,0 % convertido y el 69,0 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mijo (4,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 4. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 34,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 35 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1945 | cultivos | 20 | entra; además candidata en 11 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1922-1960 | cultivos | 19 | entra; además candidata en 20 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1949-1958 | ganado | 21 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1939 | ganado | 19 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1851-1954 | comercio | 73 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1946-1959 | comercio | 37 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 68 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1948-1955 | usos del suelo | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 10 casillas, 3,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1948, 105.653 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 117 filas en 86 casillas; ganan 74 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 35 casillas, 1946-1960.
  - Gana IIA: 20 casillas, 1922-1945.
  - Gana Mitchell IHS (xls edition): 19 casillas, 1926-1954.
- Casillas de producción con más de una fuente (1850-1960): 31 de 86. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - cacahuete con cáscara 1960: gana FAO Production Yearbook (78.000 t); Mitchell IHS (xls edition) da 87.000 t.
- Casillas marcadas para revisar en la página (manual_review): 3.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 74 | 15,1 | O (74) | cacahuete con cáscara 1957: 90.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 10 | 3,3 | P_AGREGADO (10) | mijo 1948: 105.653 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 18 | 1,6 | P_PROXY (11), I_LIN (7) | arroz 1947: 30.000 t; anclas: antes 1945 (IIA (iia_1945)), después 1948 (FAO Production Yearbook (fao_1949)) |
| T4 | un ancla a 10 años o menos | 131 | 11,0 | P_BC_TREND (50), P_BC_POP (29) | mijo 1952: 72.361 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 318 | 27,1 | P_ID (145), P_BC_POP (84) | mijo 1946: 81.771 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.225 | 42,0 | P_BC_POP (1.098), P_ID (127) | mijo 1945: 80.124 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 25,9 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,6 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,4 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,5 % |
| 1910-19 | 0,0 % (0,0 %) | 3,7 % | 0,0 % (0,0 %) | 0,9 % |
| 1920-29 | 26,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 78,3 % |
| 1930-39 | 30,3 % (0,0 %) | 20,7 % | 0,0 % (0,0 %) | 86,7 % |
| 1940-49 | 49,0 % (0,0 %) | 3,0 % | 0,0 % (10,0 %) | 22,9 % |
| 1950-59 | 48,6 % (0,0 %) | 25,4 % | 0,0 % (30,0 %) | 68,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| cacahuete con cáscara | 5,8 | 38,6 % | 0,0 % | P_ID |
| mijo | 5,2 | 9,6 % | 0,0 % | P_ID |
| arroz | 2,2 | 13,8 % | 0,0 % | P_ID |
| fruto de palma | 1,7 | 0,0 % | 0,0 % | P_BC_POP |
| sorgo | 0,9 | 8,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 69,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

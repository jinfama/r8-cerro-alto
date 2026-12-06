# Mali (MLI) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,8 % de las toneladas es observado, el 0,0 % convertido y el 75,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: sorgo (24,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 19,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 55,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 6 | entra; además candidata en 81 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1922-1960 | cultivos | 1 | entra; además candidata en 105 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 113 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1954-1959 | ganado | 8 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1944 | ganado | 94 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1926-1959 | ganado | 81 | entra | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 171 casillas, 17,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 137.
- Ejemplo: sorgo 1955, 1.202.000 t (F_ERA), reparto de [sin medir]. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 306 filas en 253 casillas; ganan 7 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 6 casillas, 1960-1960.
  - Gana Mitchell IHS (xls edition): 1 casillas, 1960-1960.
- Casillas de producción con más de una fuente (1850-1960): 53 de 253. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - cacahuete con cáscara 1960: gana FAO Production Yearbook (200.000 t); Mitchell IHS (xls edition) da 125.000 t.
- Casillas marcadas para revisar en la página (manual_review): 3.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 5 | 0,6 | O (5) | cacahuete con cáscara 1960: 200.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 1 | 0,0 | P_FIBRA (1) | algodón bruto 1960: 5.209 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 171 | 17,2 | F_ERA (137), P_AGREGADO (34) | sorgo 1955: 1.202.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 249 | 6,4 | P_BC_TREND (146), P_BC_POP (39) | sorgo 1958: 534.105 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 292 | 3,8 | P_BC_TREND (75), P_BC_POP (68) | arroz 1944: 162.084 t; anclas: después 1960 (FAO Production Yearbook (fao_1961)) |
| T6 | sin ancla o solo la población | 4.974 | 72,1 | P_BC_POP (3.728), P_ID (1.137) | sorgo 1944: 439.791 t; anclas: después 1961 (FAOSTAT) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1920-29 | 1,7 % (0,0 %) | 34,1 % | 0,0 % (0,0 %) | 0,5 % |
| 1930-39 | 12,9 % (0,0 %) | 39,8 % | 0,0 % (0,0 %) | 56,4 % |
| 1940-49 | 29,9 % (0,0 %) | 33,6 % | 0,0 % (0,0 %) | 34,3 % |
| 1950-59 | 55,0 % (0,0 %) | 38,0 % | 0,0 % (0,0 %) | 86,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| sorgo | 34,0 | 26,4 % | 0,0 % | P_BC_POP |
| mijo | 11,1 | 28,8 % | 0,0 % | P_BC_POP |
| boniato | 10,5 | 13,6 % | 0,0 % | P_BC_POP |
| mandioca | 9,0 | 4,1 % | 0,0 % | P_ID |
| semilla de sésamo | 5,4 | 8,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 75,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

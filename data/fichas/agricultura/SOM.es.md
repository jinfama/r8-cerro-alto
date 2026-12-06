# Somalia (SOM) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,9 % de las toneladas es observado, el 0,2 % convertido y el 64,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: maíz (2,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 27,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 91 | entra; además candidata en 22 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Italian Somaliland | 1922-1936 | cultivos | 0 | no gana en ninguna casilla: candidata en 65 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Italian and British Somaliland | 1933-1936 | cultivos | 0 | no gana en ninguna casilla: candidata en 4 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1959 | ganado | 30 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Trade Yearbook | 1946-1959 | comercio | 89 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 7 casillas, 3,2 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: sorgo 1953, 100.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 182 filas en 182 casillas; ganan 91 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 91 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 182. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 9.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 76 | 14,6 | O (76) | caña de azúcar 1955: 114.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 5 | 0,2 | P_FIBRA (5) | algodón bruto 1955: 7.143 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 7 | 3,2 | P_AGREGADO (7) | sorgo 1953: 100.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 23 | 3,5 | I_LIN (11), P_PROXY (8) | caña de azúcar 1960: 113.396 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 215 | 13,9 | P_BC_TREND (60), P_BC_POP (49) | otras frutas n.c.o.p. 1960: 85.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 376 | 23,3 | P_BC_POP (140), P_BC_CESTA (101) | otras frutas n.c.o.p. 1950: 33.046 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.932 | 41,3 | P_BC_POP (931), P_ID (510) | maíz 1940: 28.198 t; anclas: después 1951 (FAO Production Yearbook (fao_1953)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 11,5 % (0,0 %) | 4,0 % | 0,0 % (0,0 %) | 18,6 % |
| 1950-59 | 56,0 % (0,6 %) | 0,0 % | 0,0 % (0,0 %) | 71,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 2,8 | 12,9 % | 0,0 % | P_NV |
| otras frutas n.c.o.p. | 2,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 2,1 | 28,4 % | 0,0 % | P_BC_POP |
| caña de azúcar | 1,6 | 55,4 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 1,4 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 64,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Tonga (TON) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,6 % de las toneladas es observado, el 0,0 % convertido y el 74,1 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (2,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 18,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 4. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 41,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 44 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 39 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1925-1939 | ganado | 70 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 36 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 23 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1951-1955 | usos del suelo | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 48 filas en 48 casillas; ganan 44 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 44 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 48. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 5.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 44 | 5,6 | O (44) | boniato 1955: 28.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 19 | 1,2 | P_PROXY (8), I_LIN (7) | boniato 1956: 28.000 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 183 | 19,0 | P_BC_POP (58), P_ID (51) | coco con cáscara 1960: 120.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 512 | 32,6 | P_ID (277), P_BC_POP (187) | ñame 1950: 41.233 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.240 | 41,5 | P_BC_POP (759), P_ID (378) | coco con cáscara 1950: 70.256 t; anclas: después 1961 (FAOSTAT) |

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
| 1920-29 | 0,0 % (0,0 %) | 21,9 % | 0,0 % (0,0 %) | 78,7 % |
| 1930-39 | 0,0 % (0,0 %) | 78,7 % | 0,0 % (0,0 %) | 86,1 % |
| 1940-49 | 4,7 % (0,0 %) | 8,1 % | 0,0 % (0,0 %) | 42,3 % |
| 1950-59 | 22,3 % (0,0 %) | 26,7 % | 0,0 % (40,0 %) | 95,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| coco con cáscara | 3,8 | 0,0 % | 0,0 % | P_ID |
| ñame | 2,0 | 0,0 % | 0,0 % | P_ID |
| taro | 1,2 | 0,0 % | 0,0 % | P_ID |
| copra | 1,2 | 19,2 % | 0,0 % | P_BC_POP |
| mandioca | 0,5 | 12,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 74,1 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

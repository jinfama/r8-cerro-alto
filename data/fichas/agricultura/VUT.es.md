# Vanuatu (VUT) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 1,2 % de las toneladas es observado, el 0,0 % convertido y el 90,2 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (19,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 54,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · Anglo-French New Hebrides | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 37 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Anglo-French New Hebrides | 1911-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 100 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1937-1956 | ganado | 23 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1920-1939 | ganado | 15 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 36 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1916-1938 | comercio | 95 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 137 filas en 137 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 137. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 14.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 95 | 1,2 | O (95) | copra 1959: 35.100 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 5 | 0,0 | P_FIBRA (5) | algodón bruto 1922: 1.831 t |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 36 | 0,0 | I_FORMA (24), I_LIN (6) | cacao en grano 1925: 1.749 t; anclas: antes 1924 ([sin medir]), después 1926 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 124 | 8,5 | P_BC_TREND (70), P_BC_POP (27) | coco con cáscara 1960: 230.000 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 136 | 9,2 | P_ID (91), P_BC_TREND (35) | coco con cáscara 1950: 214.759 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.567 | 81,0 | P_BC_POP (2.313), P_ID (1.220) | coco con cáscara 1910: 243.665 t; anclas: después 1961 (FAOSTAT) |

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
| 1910-19 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 4,2 % |
| 1920-29 | 0,5 % (0,1 %) | 1,9 % | 0,0 % (0,0 %) | 76,8 % |
| 1930-39 | 0,6 % (0,0 %) | 3,6 % | 0,0 % (0,0 %) | 78,9 % |
| 1940-49 | 1,2 % (0,0 %) | 0,8 % | 0,0 % (0,0 %) | 31,5 % |
| 1950-59 | 8,7 % (0,0 %) | 20,0 % | 0,0 % (0,0 %) | 99,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| coco con cáscara | 21,9 | 0,0 % | 0,0 % | P_ID |
| copra | 2,3 | 13,6 % | 0,0 % | P_BC_POP |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 2,1 | 0,0 % | 0,0 % | P_ID |
| naranja | 1,6 | 0,0 % | 0,0 % | P_BC_POP |
| ñame | 0,8 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 90,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

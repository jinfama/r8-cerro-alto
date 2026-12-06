# Guyana (GUY) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 7,1 % de las toneladas es observado, el 20,3 % convertido y el 50,7 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: caña de azúcar (90,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 10,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 72,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1909-1960 | cultivos | 52 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook · British Guiana | 1938-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 54 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Guiana | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 50 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1957 | ganado | 74 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1944 | ganado | 232 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1903-1959 | ganado | 23 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 54 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 183 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 66 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1884-1898 | comercio | 31 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1869-1908 | comercio | 71 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Anuario FAO 1952 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 156 filas en 108 casillas; ganan 52 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 52 casillas, 1909-1960.
- Casillas de producción con más de una fuente (1850-1960): 48 de 108. Conflictos de más del 10 % con la ganadora: 27 casillas.
  - arroz 1917: gana Mitchell IHS (xls edition) (11.000 t); IIA · British Guiana da 82.300 t.
  - arroz 1932: gana Mitchell IHS (xls edition) (15.000 t); IIA · British Guiana da 86.144 t.
  - arroz 1935: gana Mitchell IHS (xls edition) (19.000 t); IIA · British Guiana da 86.900 t.
- Casillas marcadas para revisar en la página (manual_review): 4.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 105 | 7,1 | O (105) | caña de azúcar 1956: 2.957.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 32 | 20,3 | P_BC_AZUCAR (32) | caña de azúcar 1877: 1.931.162 t; anclas: después 1949 ([sin medir]) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 50 | 12,0 | I_LIN (18), I_BRIDGE (15) | caña de azúcar 1960: 3.618.829 t; anclas: antes 1956 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 305 | 10,0 | P_ID (116), P_BC_TREND (90) | caña de azúcar 1947: 2.083.268 t; anclas: después 1949 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 194 | 46,5 | P_ID (80), P_BC_TIERRA (59) | caña de azúcar 1938: 2.020.431 t; anclas: después 1949 ([sin medir]) |
| T6 | sin ancla o solo la población | 4.495 | 4,2 | P_BC_POP (3.733), P_ID (760) | coco con cáscara 1950: 34.382 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (95,3 %) | 0,0 % | 0,0 % (0,0 %) | 91,7 % |
| 1860-69 | 0,0 % (96,2 %) | 0,0 % | 0,0 % (0,0 %) | 87,7 % |
| 1870-79 | 0,0 % (96,0 %) | 0,0 % | 0,0 % (0,0 %) | 87,2 % |
| 1880-89 | 0,0 % (20,6 %) | 0,0 % | 0,0 % (0,0 %) | 87,4 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 93,5 % |
| 1900-09 | 0,0 % (0,0 %) | 8,9 % | 0,0 % (0,0 %) | 86,0 % |
| 1910-19 | 0,5 % (0,0 %) | 15,2 % | 0,0 % (0,0 %) | 76,4 % |
| 1920-29 | 1,2 % (0,0 %) | 19,4 % | 0,0 % (0,0 %) | 67,6 % |
| 1930-39 | 1,2 % (0,0 %) | 21,3 % | 0,0 % (0,0 %) | 70,0 % |
| 1940-49 | 14,6 % (0,0 %) | 20,9 % | 0,0 % (0,0 %) | 57,4 % |
| 1950-59 | 32,5 % (0,0 %) | 11,1 % | 10,0 % (0,0 %) | 61,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 181,0 | 5,9 % | 21,7 % | P_ID |
| arroz | 3,1 | 96,0 % | 0,0 % | P_BC_POP |
| coco con cáscara | 2,0 | 0,0 % | 0,0 % | P_ID |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 1,8 | 0,0 % | 0,0 % | P_BC_POP |
| guisante seco | 1,2 | 2,7 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 50,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Santa Lucía (LCA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 4,1 % de las toneladas es observado, el 0,0 % convertido y el 74,2 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: caña de azúcar (5,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 13,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 19,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · British Saint Lucia | 1949-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 23 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Saint Lucia | 1909-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 45 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1951-1959 | ganado | 23 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1944 | ganado | 156 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1957-1959 | comercio | 3 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 112 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 3 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1949, 1.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 68 filas en 68 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 68. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 65 | 4,0 | O (65) | caña de azúcar 1950: 110.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 3 | 0,0 | P_AGREGADO (3) | limón y lima 1949: 1.000 t; anclas: antes 1937 ([sin medir]), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 30 | 6,6 | I_LIN (9), P_PROXY (7) | caña de azúcar 1952: 99.871 t; anclas: antes 1951 ([sin medir]), después 1958 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 247 | 15,1 | P_BC_POP (80), P_BC_TREND (70) | caña de azúcar 1941: 178.488 t; anclas: después 1950 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 237 | 17,8 | P_BC_CESTA (134), P_ID (68) | mango, guayaba y mangostán 1950: 22.813 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.829 | 56,4 | P_BC_POP (1.854), P_ID (975) | caña de azúcar 1927: 145.762 t; anclas: después 1950 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,4 % |
| 1910-19 | 0,8 % (0,0 %) | 1,1 % | 0,0 % (0,0 %) | 14,6 % |
| 1920-29 | 1,0 % (0,0 %) | 32,3 % | 0,0 % (0,0 %) | 49,3 % |
| 1930-39 | 3,5 % (0,0 %) | 42,6 % | 0,0 % (0,0 %) | 87,2 % |
| 1940-49 | 0,1 % (0,0 %) | 14,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 23,6 % (0,0 %) | 20,2 % | 0,0 % (0,0 %) | 32,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 7,7 | 3,9 % | 0,0 % | P_BC_POP |
| mango, guayaba y mangostán | 1,5 | 0,0 % | 0,0 % | P_ID |
| coco con cáscara | 1,0 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 0,6 | 17,3 % | 0,0 % | P_ID |
| limón y lima | 0,4 | 17,4 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 74,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

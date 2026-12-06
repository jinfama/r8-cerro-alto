# San Vicente y las Granadinas (VCT) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 3,4 % de las toneladas es observado, el 0,3 % convertido y el 75,9 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: caña de azúcar (1,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 8,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 14,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · British Saint Vincent | 1946-1955 | cultivos | 0 | no gana en ninguna casilla: candidata en 18 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Saint Vincent | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 145 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1955 | ganado | 25 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1927-1945 | ganado | 82 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1952-1957 | comercio | 6 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 153 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 163 filas en 163 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 163. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 11.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 61 | 3,4 | O (61) | caña de azúcar 1955: 46.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 27 | 0,3 | P_FIBRA (27) | algodón bruto 1940: 901 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 83 | 8,0 | I_NV (28), I_LIN (21) | caña de azúcar 1954: 46.000 t; anclas: antes 1950 ([sin medir]), después 1955 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 304 | 12,5 | P_BC_TREND (100), P_BC_POP (93) | caña de azúcar 1936: 39.419 t; anclas: después 1946 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 476 | 40,0 | P_ID (288), P_BC_CESTA (99) | caña de azúcar 1935: 39.491 t; anclas: después 1946 ([sin medir]) |
| T6 | sin ancla o solo la población | 2.110 | 35,9 | P_BC_POP (1.369), P_ID (539) | otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. 1950: 21.547 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 1,0 % |
| 1910-19 | 0,2 % (1,2 %) | 0,0 % | 0,0 % (0,0 %) | 10,0 % |
| 1920-29 | 0,1 % (1,2 %) | 12,5 % | 0,0 % (0,0 %) | 74,0 % |
| 1930-39 | 0,2 % (0,1 %) | 14,4 % | 0,0 % (0,0 %) | 84,9 % |
| 1940-49 | 16,8 % (0,6 %) | 20,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 10,6 % (0,0 %) | 28,4 % | 0,0 % (0,0 %) | 13,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 2,5 | 5,9 % | 0,0 % | P_ID |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 1,7 | 0,0 % | 0,0 % | P_NV |
| coco con cáscara | 0,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| boniato | 0,3 | 14,5 % | 0,0 % | P_ID |
| mandioca | 0,2 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 75,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# San Cristóbal y Nieves (KNA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 41,0 % de las toneladas es observado, el 0,1 % convertido y el 33,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: caña de azúcar (5,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 1,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 22,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · British Saint Christopher and Nevis | 1946-1955 | cultivos | 0 | no gana en ninguna casilla: candidata en 8 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · British Saint Christopher and Nevis | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 117 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1955 | ganado | 15 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Trade Yearbook | 1946-1957 | comercio | 10 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 83 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 125 filas en 125 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 0 de 125. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 30 | 41,0 | O (30) | caña de azúcar 1952: 462.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 37 | 0,1 | P_FIBRA (37) | algodón bruto 1939: 1.502 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 9 | 18,1 | I_LIN (9) | caña de azúcar 1956: 444.000 t; anclas: antes 1955 ([sin medir]), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 110 | 6,9 | P_BC_POP (70), P_ID (20) | caña de azúcar 1918: 130.583 t; anclas: después 1922 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 25 | 6,2 | P_BC_TREND (10), P_ID (8) | caña de azúcar 1910: 122.369 t; anclas: después 1922 ([sin medir]) |
| T6 | sin ancla o solo la población | 1.898 | 27,5 | P_BC_POP (1.031), P_ID (867) | caña de azúcar 1889: 106.224 t; anclas: después 1922 ([sin medir]) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (0,6 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 71,9 % (0,5 %) | 0,0 % | 0,0 % (0,0 %) | 27,5 % |
| 1930-39 | 88,0 % (0,3 %) | 0,0 % | 0,0 % (0,0 %) | 71,0 % |
| 1940-49 | 87,1 % (0,2 %) | 9,8 % | 0,0 % (0,0 %) | 16,0 % |
| 1950-59 | 49,3 % (0,0 %) | 7,4 % | 0,0 % (0,0 %) | 69,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 17,2 | 42,2 % | 0,0 % | P_BC_POP |
| coco con cáscara | 0,2 | 0,0 % | 0,0 % | P_ID |
| otras frutas tropicales n.c.o.p. | 0,1 | 0,0 % | 0,0 % | P_ID |
| algodón bruto | 0,1 | 0,0 % | 46,0 % | P_ID |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 0,0 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 33,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

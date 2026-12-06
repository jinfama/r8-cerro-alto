# Granada (GRD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 6,4 % de las toneladas es observado, el 0,2 % convertido y el 78,0 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: caña de azúcar (1,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 2. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 34,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 79 | entra; además candidata en 37 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1957 | cultivos | 17 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1952-1956 | ganado | 7 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1939 | ganado | 50 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1957 | comercio | 13 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 137 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1950-1955 | usos del suelo | 2 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 133 filas en 133 casillas; ganan 96 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 79 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 17 casillas, 1946-1957.
- Casillas de producción con más de una fuente (1850-1960): 0 de 133. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 15.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 52 | 6,4 | O (52) | caña de azúcar 1950: 34.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 27 | 0,2 | P_FIBRA (27) | algodón bruto 1934: 601 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 11 | 2,9 | I_LIN (7), I_BRIDGE (3) | caña de azúcar 1956: 25.000 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 301 | 12,5 | P_BC_POP (132), P_BC_TREND (110) | caña de azúcar 1940: 20.387 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 171 | 7,7 | P_ID (103), P_BC_TREND (55) | coco con cáscara 1942: 5.467 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.291 | 70,3 | P_BC_POP (2.468), P_ID (1.823) | caña de azúcar 1938: 20.255 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 1,2 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 10,4 % |
| 1910-19 | 11,4 % (0,8 %) | 1,6 % | 0,0 % (0,0 %) | 92,1 % |
| 1920-29 | 8,8 % (0,4 %) | 11,4 % | 0,0 % (0,0 %) | 92,3 % |
| 1930-39 | 6,1 % (0,4 %) | 11,3 % | 0,0 % (0,0 %) | 88,3 % |
| 1940-49 | 7,6 % (0,3 %) | 0,0 % | 0,0 % (0,0 %) | 6,3 % |
| 1950-59 | 19,1 % (0,0 %) | 2,6 % | 0,0 % (20,0 %) | 24,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 1,6 | 7,5 % | 0,0 % | P_BC_POP |
| banana | 1,2 | 0,0 % | 0,0 % | P_BC_POP |
| coco con cáscara | 0,4 | 0,0 % | 0,0 % | P_ID |
| cacao en grano | 0,3 | 53,9 % | 0,0 % | P_BC_POP |
| otras raíces y tubérculos ricos en almidón o inulina n.c.o.p. | 0,1 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 78,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

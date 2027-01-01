# Dominica (DMA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 9,0 % de las toneladas es observado, el 0,0 % convertido y el 68,4 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: limón y lima (0,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 14,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 13,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| IIA | 1909-1944 | cultivos | 73 | entra |
| FAO Production Yearbook | 1946-1957 | cultivos | 13 | entra; además candidata en 7 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1945-1956 | ganado | 21 | entra |
| IIA | 1913-1945 | ganado | 67 | entra |
| FAO Trade Yearbook | 1946-1957 | comercio | 11 | entra |
| IIA | 1909-1938 | comercio | 74 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 7 casillas, 1,7 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1948, 9.000 t (P_AGREGADO), reparto de un agregado impreso. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 93 filas en 93 casillas; ganan 86 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 73 casillas, 1909-1944.
  - Gana FAO Production Yearbook: 13 casillas, 1946-1957.
- Casillas de producción con más de una fuente (1850-1960): 0 de 93. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 9.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 86 | 7,3 | O (86) | limón y lima 1929: 21.200 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 7 | 1,7 | P_AGREGADO (7) | limón y lima 1948: 9.000 t; anclas: antes 1944 (IIA (iia_1945)), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 34 | 5,7 | I_FORMA (11), P_PROXY (10) | banana 1960: 29.211 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 236 | 16,9 | P_BC_POP (100), P_ID (47) | limón y lima 1925: 15.260 t; anclas: después 1926 (IIA (iia_1929)) |
| T5 | a más de 10 años, indicador probado | 340 | 13,4 | P_BC_CESTA (296), P_BC_ANALOG (22) | banana 1939: 4.680 t; anclas: después 1951 (FAO Production Yearbook (fao_1953)) |
| T6 | sin ancla o solo la población | 2.854 | 55,0 | P_BC_POP (2.596), P_ID (233) | limón y lima 1915: 13.244 t; anclas: después 1926 (IIA (iia_1929)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,4 % |
| 1910-19 | 1,4 % (0,0 %) | 0,3 % | 0,0 % (0,0 %) | 26,2 % |
| 1920-29 | 19,5 % (0,0 %) | 3,0 % | 0,0 % (0,0 %) | 23,7 % |
| 1930-39 | 17,2 % (0,0 %) | 8,2 % | 0,0 % (0,0 %) | 66,3 % |
| 1940-49 | 30,2 % (0,0 %) | 30,2 % | 0,0 % (0,0 %) | 1,0 % |
| 1950-59 | 12,9 % (0,0 %) | 39,8 % | 0,0 % (0,0 %) | 13,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| limón y lima | 1,1 | 20,3 % | 0,0 % | P_ID |
| banana | 0,5 | 9,6 % | 0,0 % | P_BC_POP |
| yautía | 0,3 | 0,0 % | 0,0 % | P_BC_POP |
| coco con cáscara | 0,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| otras hortalizas frescas n.c.o.p. | 0,2 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 68,4 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

# Reunión (REU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 45,4 % de las toneladas es observado, el 32,1 % convertido y el 13,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: caña de azúcar (7,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 1,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 36,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 65 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre |
| IIA | 1922-1945 | cultivos | 40 | entra |
| FAO Production Yearbook | 1945-1959 | ganado | 41 | entra |
| IIA | 1926-1943 | ganado | 37 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1945-1958 | comercio | 12 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 20 | entra |
| IIA | 1909-1938 | comercio | 87 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 106 filas en 106 casillas; ganan 105 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 65 casillas, 1946-1960.
  - Gana IIA: 40 casillas, 1922-1945.
- Casillas de producción con más de una fuente (1850-1960): 0 de 106. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 10.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 105 | 45,4 | O (105) | caña de azúcar 1960: 1.877.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 53 | 32,1 | P_BC_AZUCAR (53) | caña de azúcar 1862: 711.597 t; anclas: después 1922 (IIA (iia_1925)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 26 | 4,1 | I_LIN (15), I_GAP_TREND (8) | caña de azúcar 1948: 1.060.000 t; anclas: antes 1946 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 247 | 4,7 | P_BC_TREND (90), P_BC_POP (89) | caña de azúcar 1937: 1.118.157 t; anclas: antes 1935 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 70 | 7,5 | P_BC_TREND (45), P_ID (14) | caña de azúcar 1860: 755.712 t; anclas: después 1922 (IIA (iia_1925)) |
| T6 | sin ancla o solo la población | 2.163 | 6,2 | P_BC_POP (1.982), P_NV (101) | caña de azúcar 1865: 534.126 t; anclas: después 1922 (IIA (iia_1925)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (97,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (55,9 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (74,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (85,7 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (44,8 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (54,6 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (65,6 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1920-29 | 79,9 % (16,6 %) | 0,8 % | 0,0 % (0,0 %) | 35,9 % |
| 1930-39 | 58,8 % (0,0 %) | 2,5 % | 0,0 % (0,0 %) | 87,4 % |
| 1940-49 | 71,2 % (0,0 %) | 3,0 % | 0,0 % (0,0 %) | 51,8 % |
| 1950-59 | 98,8 % (0,0 %) | 4,9 % | 0,0 % (0,0 %) | 99,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 65,5 | 46,5 % | 33,1 % | P_ID |
| maíz | 0,6 | 31,1 % | 0,0 % | P_BC_POP |
| otras frutas n.c.o.p. | 0,3 | 0,0 % | 0,0 % | P_BC_POP |
| mandioca | 0,3 | 22,7 % | 0,0 % | P_BC_POP |
| banana | 0,2 | 11,3 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 13,8 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

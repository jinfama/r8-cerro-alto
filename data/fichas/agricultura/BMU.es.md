# Bermudas (BMU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,5 % de las toneladas es observado, el 0,0 % convertido y el 32,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: patata (0,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 51,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 34,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| IIA | 1916-1945 | cultivos | 25 | entra |
| FAO Production Yearbook | 1946-1960 | cultivos | 18 | entra |
| FAO Production Yearbook | 1945-1959 | ganado | 46 | entra |
| IIA | 1911-1945 | ganado | 130 | entra |
| IIA | 1909-1938 | comercio | 27 | entra |
| Anuario FAO 1961 | 1950-1950 | usos del suelo | 1 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 43 filas en 43 casillas; ganan 43 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 25 casillas, 1916-1945.
  - Gana FAO Production Yearbook: 18 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 43. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 12.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 43 | 43,5 | O (43) | patata 1935: 62.100 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 15 | 12,0 | I_LIN (10), I_BRIDGE (3) | patata 1936: 26.307 t; anclas: antes 1935 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 49 | 11,7 | P_BC_POP (30), P_NV (16) | patata 1915: 5.092 t; anclas: después 1916 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 0 | 0 | | |
| T6 | sin ancla o solo la población | 226 | 32,8 | P_BC_POP (195), P_NV (28) | patata 1905: 4.303 t; anclas: después 1916 (IIA (iia_1921)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 11,2 % |
| 1910-19 | 32,3 % (0,0 %) | 8,8 % | 0,0 % (0,0 %) | 100,0 % |
| 1920-29 | 41,6 % (0,0 %) | 27,1 % | 0,0 % (0,0 %) | 53,8 % |
| 1930-39 | 78,4 % (0,0 %) | 96,8 % | 0,0 % (0,0 %) | 100,0 % |
| 1940-49 | 68,0 % (0,0 %) | 82,3 % | 0,0 % (0,0 %) | – |
| 1950-59 | 54,8 % (0,0 %) | 90,0 % | 10,0 % (0,0 %) | – |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 0,5 | 48,8 % | 0,0 % | P_BC_POP |
| banana | 0,1 | 11,5 % | 0,0 % | P_BC_POP |
| maíz | 0,0 | 10,8 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 32,8 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

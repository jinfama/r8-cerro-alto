# Libia (LBY) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 14,7 % de las toneladas es observado, el 0,0 % convertido y el 60,5 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: cebada (1,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 16,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 8,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1947-1960 | cultivos | 113 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre |
| IIA | 1933-1939 | cultivos | 8 | entra |
| IIA · Italian Libya | 1933-1937 | cultivos | 0 | no gana en ninguna casilla: candidata en 20 casillas (gana otra fuente o alimenta una madre) |
| FAO Production Yearbook | 1937-1959 | ganado | 49 | entra |
| IIA | 1939-1939 | ganado | 6 | entra |
| Mitchell IHS (xls edition) | 1910-1959 | ganado | 26 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1955-1956 | comercio | 2 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 93 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 7 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mijo 1958, 2.000 t (P_AGREGADO), reparto de un agregado impreso. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 153 filas en 153 casillas; ganan 121 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 113 casillas, 1947-1960.
  - Gana IIA: 8 casillas, 1933-1939.
- Casillas de producción con más de una fuente (1850-1960): 0 de 153. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 139 | 14,6 | O (139) | cebada 1948: 80.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 1 | 0,0 | P_WINE (1) | uva 1935: 4.910 t; anclas: antes 1934 ([sin medir]), después 1937 ([sin medir]) |
| T2 | reparto de un país impreso de su época | 7 | 0,1 | P_AGREGADO (7) | mijo 1958: 2.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 91 | 7,8 | I_WAR (31), I_LIN (25) | cebada 1958: 80.000 t; anclas: antes 1957 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 470 | 16,9 | P_BC_TREND (201), P_BC_POP (178) | cebada 1952: 78.423 t; anclas: antes 1951 (FAO Production Yearbook (fao_1952)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T5 | a más de 10 años, indicador probado | 734 | 30,1 | P_BC_POP (412), P_ID (163) | cebada 1922: 37.421 t; anclas: después 1933 ([sin medir]) |
| T6 | sin ancla o solo la población | 3.632 | 30,5 | P_BC_POP (2.961), P_ID (669) | tomate 1947: 30.679 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |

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
| 1910-19 | 0,0 % (0,0 %) | 5,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 0,0 % (0,0 %) | 7,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 25,1 % (0,3 %) | 17,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 23,1 % (0,0 %) | 19,5 % | 0,0 % (0,0 %) | 8,4 % |
| 1950-59 | 46,3 % (0,0 %) | 62,7 % | 0,0 % (0,0 %) | 37,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| cebada | 3,5 | 19,2 % | 0,0 % | P_BC_POP |
| tomate | 2,0 | 3,5 % | 0,0 % | P_BC_POP |
| dátil | 2,0 | 14,8 % | 0,0 % | P_BC_POP |
| aceituna | 1,8 | 16,5 % | 0,0 % | P_BC_POP |
| sandía | 0,7 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 60,5 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

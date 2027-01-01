# Gabón (GAB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 4,1 % de las toneladas es observado, el 0,0 % convertido y el 84,5 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: mandioca (8,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 50,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| IIA | 1909-1945 | cultivos | 36 | entra; además candidata en 73 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1960 | cultivos | 10 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre |
| IIA | 1921-1931 | ganado | 29 | entra |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1900-1956 | comercio | 37 | entra |
| FAO Trade Yearbook | 1957-1959 | comercio | 10 | entra |
| IIA | 1909-1938 | comercio | 120 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Madre «French Equatorial Africa»: cifra impresa de producción en 41 años (1916-1960) y 33 productos; sucesores: TCD; CAF; COG; GAB.
- Reparto de una madre impresa (T2): 125 casillas, 2,8 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: mandioca 1955, 164.077 t (P_AGREGADO), reparto de French Equatorial Africa 1955: 1.659.000 t. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 173 filas en 173 casillas; ganan 46 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 36 casillas, 1909-1932.
  - Gana FAO Production Yearbook: 10 casillas, 1958-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 173. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 36.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 46 | 1,3 | O (46) | mandioca 1958: 160.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 125 | 2,8 | P_AGREGADO (125) | mandioca 1955: 164.077 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |
| T3 | entre dos anclas | 33 | 0,8 | I_GAP_LIN (13), I_LIN (11) | mandioca 1960: 143.500 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 195 | 10,6 | P_ID (63), P_BC_TREND (47) | mandioca 1957: 160.000 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |
| T5 | a más de 10 años, indicador probado | 437 | 51,9 | P_ID (264), P_BC_POP (124) | mandioca 1946: 129.353 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |
| T6 | sin ancla o solo la población | 1.909 | 32,6 | P_BC_POP (1.289), P_ID (485) | plátano macho 1950: 86.154 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 13,9 % |
| 1910-19 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 63,3 % |
| 1920-29 | 0,5 % (0,0 %) | 3,0 % | 0,0 % (0,0 %) | 90,5 % |
| 1930-39 | 1,1 % (0,0 %) | 2,1 % | 0,0 % (0,0 %) | 86,6 % |
| 1940-49 | 7,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 19,6 % |
| 1950-59 | 23,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 73,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mandioca | 10,3 | 8,1 % | 0,0 % | P_ID |
| plátano macho | 6,7 | 0,0 % | 0,0 % | P_NV |
| ñame | 3,3 | 0,0 % | 0,0 % | P_ID |
| otras hortalizas frescas n.c.o.p. | 1,6 | 0,0 % | 0,0 % | P_ID |
| taro | 0,7 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 84,5 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

# Panamá (PAN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 26,0 % de las toneladas es observado, el 0,0 % convertido y el 47,1 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: mandioca (4,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 50,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 67,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 94 | entra; además candidata en 27 casillas donde gana otra o que alimentan una madre |
| IIA | 1912-1945 | cultivos | 43 | entra; además candidata en 17 casillas donde gana otra o que alimentan una madre |
| Mitchell IHS (xls edition) | 1938-1960 | cultivos | 41 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre |
| LatAm Historical | 1912-1960 | cultivos | 38 | entra; además candidata en 155 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1947-1959 | ganado | 34 | entra |
| IIA | 1913-1945 | ganado | 38 | entra |
| Mitchell IHS (xls edition) | 1928-1928 | ganado | 1 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 65 | entra |
| IIA | 1912-1938 | comercio | 82 | entra |
| LatAm Historical Trade | 1909-1959 | comercio | 50 | entra |
| Anuario FAO 1961 | 1952-1952 | usos del suelo | 1 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 429 filas en 216 casillas; ganan 216 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 94 casillas, 1946-1960.
  - Gana IIA: 43 casillas, 1912-1945.
  - Gana Mitchell IHS (xls edition): 41 casillas, 1938-1960.
  - Gana LatAm Historical: 38 casillas, 1916-1955.
- Casillas de producción con más de una fuente (1850-1960): 166 de 216. Conflictos de más del 10 % con la ganadora: 12 casillas.
  - banana 1951: gana FAO Production Yearbook (356.000 t); LatAm Historical da 136.000 t.
  - banana 1952: gana FAO Production Yearbook (394.000 t); Mitchell IHS (xls edition) da 298.000 t.
  - banana 1959: gana FAO Production Yearbook (405.000 t); Mitchell IHS (xls edition) da 486.000 t.
- Casillas marcadas para revisar en la página: 10.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 216 | 26,0 | O (216) | caña de azúcar 1948: 564.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 33 | 4,2 | I_LIN (14), I_BRIDGE (12) | caña de azúcar 1949: 443.000 t; anclas: antes 1948 (FAO Production Yearbook (fao_1949)), después 1950 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 405 | 22,7 | P_BC_TREND (140), P_ID (101) | caña de azúcar 1960: 679.463 t; anclas: antes 1954 (FAO Production Yearbook (fao_1955)), después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 436 | 12,2 | P_ID (102), P_BC_ANALOG (102) | banana 1927: 113.578 t; anclas: después 1938 (Mitchell IHS (C8 N69)) |
| T6 | sin ancla o solo la población | 3.816 | 34,9 | P_BC_POP (2.505), P_ID (1.206) | mandioca 1936: 101.464 t; anclas: después 1948 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 1,6 % |
| 1910-19 | 0,0 % (0,0 %) | 15,2 % | 0,0 % (0,0 %) | 10,2 % |
| 1920-29 | 0,7 % (0,0 %) | 6,8 % | 0,0 % (0,0 %) | 52,0 % |
| 1930-39 | 4,6 % (0,0 %) | 25,0 % | 0,0 % (0,0 %) | 72,9 % |
| 1940-49 | 39,9 % (0,0 %) | 49,5 % | 0,0 % (0,0 %) | 77,7 % |
| 1950-59 | 57,5 % (0,0 %) | 85,1 % | 10,0 % (0,0 %) | 95,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 9,4 | 14,7 % | 0,0 % | P_BC_POP |
| banana | 8,3 | 64,7 % | 0,0 % | P_BC_ANALOG |
| mandioca | 5,6 | 4,1 % | 0,0 % | P_ID |
| arroz | 2,9 | 56,3 % | 0,0 % | P_BC_POP |
| maíz | 2,6 | 37,6 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 47,1 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

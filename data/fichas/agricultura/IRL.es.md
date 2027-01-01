# Irlanda (IRL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 95,7 % de las toneladas es observado, el 0,0 % convertido y el 3,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1850. Lo más débil: otras hortalizas frescas n.c.o.p. (7,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 94,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 16,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| Mitchell IHS (xls edition) | 1847-1960 | cultivos | 404 | entra; además candidata en 82 casillas donde gana otra o que alimentan una madre |
| IIA | 1909-1945 | cultivos | 123 | entra; además candidata en 72 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1946-1960 | cultivos | 70 | entra; además candidata en 50 casillas donde gana otra o que alimentan una madre |
| Europe Historical | 1847-1960 | cultivos | 53 | entra; además candidata en 598 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1939-1959 | ganado | 128 | entra |
| IIA | 1922-1945 | ganado | 241 | entra |
| Mitchell IHS (xls edition) | 1850-1921 | ganado | 356 | entra |
| Europe Historical Trade | 1924-1959 | comercio | 421 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 179 | entra |
| IIA | 1924-1938 | comercio | 114 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.452 filas en 658 casillas; ganan 650 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 404 casillas, 1850-1960.
  - Gana IIA: 123 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 70 casillas, 1946-1960.
  - Gana Europe Historical: 53 casillas, 1901-1960.
- Casillas de producción con más de una fuente (1850-1960): 606 de 658. Conflictos de más del 10 % con la ganadora: 13 casillas.
  - patata 1922: gana IIA (2.214.507 t); Mitchell IHS (xls edition) da 3.486.000 t.
  - avena 1948: gana Mitchell IHS (xls edition) (805.000 t); FAO Production Yearbook da 305.000 t.
  - avena 1922: gana Mitchell IHS (xls edition) (828.000 t); Europe Historical da 582.440 t.
- Casillas marcadas para revisar en la página: 33.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 650 | 95,7 | O (650) | patata 1855: 6.335.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 27 | 0,0 | I_BRIDGE (13), P_PROXY (10) | manzana 1953: 24.230 t; anclas: antes 1951 (FAO Production Yearbook (fao_1958)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 244 | 0,4 | P_ID (76), P_BC_TREND (70) | remolacha azucarera 1925: 86.961 t; anclas: después 1926 (IIA (iia_1929)) |
| T5 | a más de 10 años, indicador probado | 267 | 0,6 | P_ID (124), P_BC_TIERRA (81) | otras frutas tropicales n.c.o.p. 1850: 20.358 t; anclas: después 2018 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.792 | 3,3 | P_ID (1.752), P_BC_POP (828) | otras hortalizas frescas n.c.o.p. 1850: 124.201 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 96,1 % (0,0 %) | 98,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 95,0 % (0,0 %) | 98,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 94,7 % (0,0 %) | 98,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 95,0 % (0,0 %) | 99,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 94,8 % (0,0 %) | 99,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 95,6 % (0,0 %) | 99,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 96,3 % (0,0 %) | 93,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 94,4 % (0,0 %) | 66,3 % | 0,0 % (0,0 %) | 29,2 % |
| 1930-39 | 96,1 % (0,0 %) | 99,9 % | 0,0 % (0,0 %) | 42,7 % |
| 1940-49 | 97,0 % (0,0 %) | 89,0 % | 0,0 % (0,0 %) | 20,2 % |
| 1950-59 | 96,5 % (0,0 %) | 98,9 % | 0,0 % (0,0 %) | 37,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 332,9 | 100,0 % | 0,0 % | – |
| avena | 99,0 | 100,0 % | 0,0 % | – |
| remolacha azucarera | 20,8 | 88,1 % | 0,0 % | P_BC_POP |
| trigo | 18,9 | 100,0 % | 0,0 % | – |
| cebada | 18,7 | 100,0 % | 0,0 % | – |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 3,9 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

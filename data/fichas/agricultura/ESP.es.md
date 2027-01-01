# España (ESP) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 82,8 % de las toneladas es observado, el 0,0 % convertido y el 3,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1860. Lo más débil: otras hortalizas frescas n.c.o.p. (24,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 25,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 100. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 80,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| Spain Historical Agriculture Database | 1860-1960 | cultivos | 4.339 | entra; además candidata en 1600 casillas donde gana otra o que alimentan una madre |
| Anuario de Estadística Agraria (MAPA) | 1950-1960 | cultivos | 31 | entra |
| FAO Production Yearbook | 1939-1956 | ganado | 41 | entra |
| IIA | 1909-1942 | ganado | 194 | entra |
| Mitchell IHS (xls edition) | 1859-1948 | ganado | 35 | entra |
| Anderson-Pinilla Wine | 1936-1938 | comercio | 3 | entra |
| Europe Historical Trade | 1850-1959 | comercio | 1.821 | entra |
| FAO Trade Yearbook | 1946-1959 | comercio | 275 | entra |
| IIA | 1909-1936 | comercio | 221 | entra |
| UK StatAb Foreign | 1863-1896 | comercio | 145 | entra |
| UK StatAb Foreign v2 | 1863-1896 | comercio | 116 | entra |
| Base agraria de España (Aguilera, González de Molina et al.) | 1860-1959 | usos del suelo | 100 | entra |
| Estadística General del Comercio Exterior de España (y Balanzas de com | 1792-1962 | comercio | 0 | no entra: Tenemos la fuente y la base la tiene anotada, pero falta el programa que la lea. |
| Anuario Estadístico de España (INE y precursores) | 1858-1950 | sin módulo | 0 | no entra: El subnacional lee el anuario agrario de España, no este anuario general, que está sin extraer. |

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 5.970 filas en 5.968 casillas; ganan 4.370 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Spain Historical Agriculture Database: 4339 casillas, 1860-1960.
  - Gana Anuario de Estadística Agraria (MAPA): 31 casillas, 1950-1960.
- Casillas de producción con más de una fuente (1850-1960): 2 de 5.968. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 289.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 4.335 | 82,8 | O (4.335) | patata 1932: 5.308.694 t; fuente: Spain Historical Agriculture Database |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 1.689 | 7,0 | I_SRC (1.598), I_LIN (69) | patata 1937: 3.624.835 t; anclas: antes 1936 (SCHOLAR_COMPILATION:Aguilera-SpainDB), después 1938 (SCHOLAR_COMPILATION:Aguilera-SpainDB) |
| T4 | un ancla a 10 años o menos | 962 | 6,4 | P_BC_TREND (383), P_BC_POP (352) | uva 1859: 2.863.305 t; anclas: después 1860 (SCHOLAR_COMPILATION:Aguilera-SpainDB) |
| T5 | a más de 10 años, indicador probado | 282 | 0,6 | P_ID (123), P_BC_CULTIVOS (70) | lechuga y achicoria 1939: 220.863 t; anclas: después 1950 (NATIONAL_OFFICIAL:ESP:MAPA_ANUARIO) |
| T6 | sin ancla o solo la población | 4.327 | 3,2 | P_BC_POP (3.061), P_ID (862) | otras hortalizas frescas n.c.o.p. 1950: 353.245 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 6,0 % | 0,0 % (0,0 %) | 30,4 % |
| 1860-69 | 83,1 % (0,0 %) | 0,0 % | 0,0 % (100,0 %) | 68,5 % |
| 1870-79 | 82,2 % (0,0 %) | 0,0 % | 0,0 % (100,0 %) | 78,8 % |
| 1880-89 | 81,7 % (0,0 %) | 3,9 % | 0,0 % (100,0 %) | 88,4 % |
| 1890-99 | 78,7 % (0,0 %) | 4,8 % | 0,0 % (100,0 %) | 82,9 % |
| 1900-09 | 89,9 % (0,0 %) | 24,3 % | 0,0 % (100,0 %) | 77,7 % |
| 1910-19 | 93,2 % (0,0 %) | 53,0 % | 0,0 % (100,0 %) | 83,0 % |
| 1920-29 | 93,7 % (0,0 %) | 45,7 % | 0,0 % (100,0 %) | 86,6 % |
| 1930-39 | 80,0 % (0,0 %) | 37,7 % | 0,0 % (100,0 %) | 78,9 % |
| 1940-49 | 91,7 % (0,0 %) | 32,2 % | 0,0 % (100,0 %) | 65,7 % |
| 1950-59 | 96,1 % (0,0 %) | 38,7 % | 0,0 % (100,0 %) | 84,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| uva | 361,3 | 91,4 % | 0,0 % | P_BC_POP |
| trigo | 335,3 | 92,5 % | 0,0 % | P_BC_TIERRA |
| patata | 298,5 | 93,2 % | 0,0 % | P_BC_POP |
| cebada | 157,6 | 90,6 % | 0,0 % | P_BC_POP |
| aceituna | 141,3 | 90,9 % | 0,0 % | P_BC_TREND |

## 7. Limitaciones

- Bosque, 1948-1989: la cifra es la superficie forestal de la estadística española, que incluye matorral.
- Pastos antes de 1961: son lo que queda al restar los demás usos de un total fijo, no un recuento.
- Cultivos: parte de las cifras de los anuarios de España y de los del algodón de Estados Unidos no ha tenido una segunda lectura completa.
- Exportación de aceite de oliva, 1960: aquí figura 137.300 t y otra serie da 13.942. No está claro cuál es la buena.
- Bosque, 1860: aquí figura una estimación de 5,2 millones de hectáreas, y la reconstrucción española da 14,1.
- Olivar, 1961-1979: la superficie es estimada y tiene vaivenes que no son reales (1,69 millones de hectáreas en 1965 y 2,71 en 1977).
- A más de 10 años de una cifra (T5-T6): 3,9 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

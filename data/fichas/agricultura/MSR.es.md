# Montserrat (MSR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de la base agraria. Generada por el programa de la base el 2026-12-06 desde lo publicado: cultivos (6-dic-2026), ganado (6-dic-2026), usos del suelo (versión 3.2), comercio directo (16-nov-2026). Esta copia no lleva rutas ni códigos de trabajo; los errores conocidos de las cifras están en «Limitaciones».

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 13,2 % de las toneladas es observado, el 11,5 % convertido y el 50,3 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: banana (0,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 38,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0.
Exportaciones, 1850-1959: el 21,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado |
|---|---|---|---:|---|
| IIA | 1909-1945 | cultivos | 86 | entra; además candidata en 40 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1947-1955 | cultivos | 1 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre |
| FAO Production Yearbook | 1945-1954 | ganado | 23 | entra |
| IIA | 1909-1943 | ganado | 116 | entra |
| IIA | 1922-1938 | comercio | 62 | entra |

Fuentes nacionales propias: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 1 casillas, 0,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1947, 1.000 t (P_AGREGADO), reparto de un agregado impreso. Fuente: FAO Production Yearbook.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 128 filas en 128 casillas; ganan 87 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 86 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 1 casillas, 1955-1955.
- Casillas de producción con más de una fuente (1850-1960): 0 de 128. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página: 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 32 | 12,8 | O (32) | caña de azúcar 1931: 1.500 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 36 | 11,5 | P_FIBRA (36) | algodón bruto 1940: 1.502 t |
| T2 | reparto de un país impreso de su época | 1 | 0,4 | P_AGREGADO (1) | limón y lima 1947: 1.000 t; anclas: antes 1945 (IIA (iia_1945)) |
| T3 | entre dos anclas | 4 | 1,3 | I_LIN (4) | caña de azúcar 1938: 1.500 t; anclas: antes 1937 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 54 | 23,7 | P_NV (23), P_BC_POP (10) | caña de azúcar 1954: 1.543 t; anclas: antes 1944 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 136 | 14,7 | P_BC_TIERRA (116), P_BC_ANALOG (14) | caña de azúcar 1919: 755 t; anclas: después 1930 (IIA (iia_1933)) |
| T6 | sin ancla o solo la población | 181 | 35,6 | P_BC_POP (95), P_BC_TIERRA (44) | caña de azúcar 1960: 1.816 t; anclas: antes 1944 (IIA (iia_1945)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (2,4 %) | 1,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (24,8 %) | 11,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 6,0 % (20,5 %) | 59,4 % | 0,0 % (0,0 %) | 42,8 % |
| 1930-39 | 50,0 % (25,0 %) | 100,0 % | 0,0 % (0,0 %) | 89,9 % |
| 1940-49 | 27,6 % (17,2 %) | 20,1 % | 0,0 % (0,0 %) | – |
| 1950-59 | 2,0 % (0,0 %) | 83,3 % | 0,0 % (0,0 %) | – |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 0,1 | 26,6 % | 0,0 % | P_BC_TIERRA |
| algodón bruto | 0,1 | 0,0 % | 48,0 % | P_BC_TIERRA |
| limón y lima | 0,1 | 20,1 % | 0,0 % | P_BC_TIERRA |
| banana | 0,1 | 2,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones

- A más de 10 años de una cifra (T5-T6): 50,3 % de las toneladas de cultivos de 1850-1960. La separación entre T5 y T6 es orientativa: la marca de la base en que se apoya está incompleta.

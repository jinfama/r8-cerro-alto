# Singapur (SGP) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,9 % de las toneladas es observado, el 0,0 % convertido y el 65,6 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: otras hortalizas frescas n.c.o.p. (0,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 6,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 40 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1946-1959 | ganado | 34 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anderson-Pinilla Wine | 1948-1959 | comercio | 11 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British Straits Settlements»: cifra impresa de producción en 7 años (1922-1929) y 1 productos; sucesores: SGP; MYS.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 40 filas en 40 casillas; ganan 40 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 40 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 40. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 40 | 5,9 | O (40) | boniato 1947: 28.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 20 | 1,1 | I_BRIDGE (17), I_LIN (3) | boniato 1948: 14.500 t; anclas: antes 1947 (FAO Production Yearbook (fao_1949)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T4 | un ancla a 10 años o menos | 198 | 27,4 | P_BC_POP (98), P_ID (55) | otras hortalizas frescas n.c.o.p. 1960: 24.618 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 303 | 31,6 | P_ID (206), P_BC_CESTA (97) | otras hortalizas frescas n.c.o.p. 1950: 19.892 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.740 | 34,0 | P_BC_POP (1.032), P_ID (707) | boniato 1935: 13.400 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 16,3 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 34,2 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 27,5 % |
| 1920-29 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 2,3 % |
| 1930-39 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 11,0 % (0,0 %) | 1,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 15,0 % (0,0 %) | 10,2 % | 0,0 % (0,0 %) | 0,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| otras hortalizas frescas n.c.o.p. | 0,8 | 0,0 % | 0,0 % | P_ID |
| boniato | 0,7 | 18,1 % | 0,0 % | P_ID |
| otras frutas n.c.o.p. | 0,4 | 0,0 % | 0,0 % | P_BC_CESTA |
| coco con cáscara | 0,4 | 0,0 % | 0,0 % | P_BC_POP |
| cebolla y chalote secos | 0,2 | 3,3 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-SUPERFICIE-VECINA-SGP-SLE-ROU` (OPEN): Cultivos: revisar la superficie vecina en SGP 486 1950, SLE 661 1959-60 y ROU 394 (1-14 % sobre cap_xix)
- A más de 10 años de una cifra (T5-T6): 65,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

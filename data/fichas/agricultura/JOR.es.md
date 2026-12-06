# Jordania (JOR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 16,2 % de las toneladas es observado, el 0,0 % convertido y el 69,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: trigo (3,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 15,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 6,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 183 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1927-1960 | cultivos | 15 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA · British Transjordan | 1930-1944 | cultivos | 0 | no gana en ninguna casilla: candidata en 58 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1937-1959 | ganado | 92 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1929-1939 | ganado | 108 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 124 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 271 filas en 244 casillas; ganan 198 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 183 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 15 casillas, 1927-1943.
- Casillas de producción con más de una fuente (1850-1960): 27 de 244. Conflictos de más del 10 % con la ganadora: 3 casillas.
  - trigo 1947: gana FAO Production Yearbook (100.000 t); Mitchell IHS (xls edition) da 37.000 t.
  - trigo 1949: gana FAO Production Yearbook (81.000 t); Mitchell IHS (xls edition) da 139.000 t.
  - trigo 1948: gana FAO Production Yearbook (139.000 t); Mitchell IHS (xls edition) da 100.000 t.
- Casillas marcadas para revisar en la página (manual_review): 17.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 241 | 16,2 | O (241) | trigo 1956: 242.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 78 | 2,2 | I_FORMA (20), I_LIN (18) | trigo 1940: 145.069 t; anclas: antes 1939 (Mitchell IHS (C2 AN110)), después 1942 (Mitchell IHS (C2 AN114)) |
| T4 | un ancla a 10 años o menos | 507 | 12,6 | P_BC_TREND (210), P_BC_POP (182) | sandía 1958: 66.240 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 284 | 9,9 | P_BC_TREND (105), P_ID (90) | sandía 1950: 50.069 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.739 | 59,1 | P_BC_POP (3.701), P_ID (936) | trigo 1850: 53.639 t; anclas: después 1927 (Mitchell IHS (C2 AN95)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 4,6 % (0,0 %) | 3,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 36,7 % (0,0 %) | 84,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 20,7 % (0,0 %) | 30,7 % | 0,0 % (0,0 %) | 8,1 % |
| 1950-59 | 51,5 % (0,0 %) | 78,2 % | 0,0 % (0,0 %) | 22,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 6,9 | 43,5 % | 0,0 % | P_BC_POP |
| sandía | 3,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| berenjena | 3,5 | 0,0 % | 0,0 % | P_ID |
| cebada | 3,5 | 30,8 % | 0,0 % | P_ID |
| tomate | 2,6 | 21,3 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 69,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Irak (IRQ) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 31,9 % de las toneladas es observado, el 0,2 % convertido y el 53,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: dátil (11,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 22,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 3. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 48,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 133 | entra; además candidata en 56 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1945 | cultivos | 86 | entra; además candidata en 53 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1923-1960 | cultivos | 69 | entra; además candidata en 57 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 13 | entra; además candidata en 19 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |
| ICAC World Cotton Statistics | 1948-1948 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1937-1959 | ganado | 60 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1924-1945 | ganado | 65 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 146 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 164 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1943-1955 | usos del suelo | 3 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 488 filas en 344 casillas; ganan 301 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 133 casillas, 1946-1960.
  - Gana IIA: 86 casillas, 1922-1945.
  - Gana Mitchell IHS (xls edition): 69 casillas, 1925-1960.
  - Gana USDA Statistics Cotton (tabla_v2): 13 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 144 de 344. Conflictos de más del 10 % con la ganadora: 18 casillas.
  - cebada 1935: gana IIA (822.100 t); Mitchell IHS (xls edition) da 240.000 t.
  - cebada 1947: gana FAO Production Yearbook (631.000 t); Mitchell IHS (xls edition) da 500.000 t.
  - arroz 1952: gana Mitchell IHS (xls edition) (127.000 t); FAO Production Yearbook da 250.000 t.
- Casillas marcadas para revisar en la página (manual_review): 6.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 225 | 31,9 | O (225) | cebada 1957: 1.305.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 39 | 0,2 | P_FIBRA (39) | algodón bruto 1957: 41.717 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 47 | 1,6 | I_WAR (17), P_PROXY (16) | cebada 1930: 417.552 t; anclas: antes 1926 (IIA (iia_1929)), después 1933 (IIA (iia_1938)) |
| T4 | un ancla a 10 años o menos | 583 | 12,9 | P_BC_TREND (257), P_BC_POP (206) | cebada 1929: 480.014 t; anclas: antes 1926 (IIA (iia_1929)), después 1933 (IIA (iia_1938)) |
| T5 | a más de 10 años, indicador probado | 369 | 9,4 | P_BC_TREND (129), P_BC_POP (86) | dátil 1935: 235.664 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T6 | sin ancla o solo la población | 5.872 | 44,0 | P_BC_POP (4.366), P_ID (1.031) | trigo 1920: 162.306 t; anclas: después 1931 (Mitchell IHS (C2 AD101)) |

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
| 1920-29 | 4,8 % (0,1 %) | 20,1 % | 0,0 % (0,0 %) | 33,5 % |
| 1930-39 | 44,1 % (0,2 %) | 61,5 % | 0,0 % (0,0 %) | 74,6 % |
| 1940-49 | 56,4 % (0,2 %) | 33,6 % | 0,0 % (10,0 %) | 32,4 % |
| 1950-59 | 66,3 % (0,7 %) | 40,1 % | 0,0 % (20,0 %) | 93,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| cebada | 32,7 | 69,3 % | 0,0 % | P_BC_POP |
| trigo | 24,3 | 62,7 % | 0,0 % | P_NV |
| dátil | 19,2 | 23,6 % | 0,0 % | P_BC_POP |
| arroz | 12,9 | 45,4 % | 0,0 % | P_BC_POP |
| sandía | 8,7 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 53,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

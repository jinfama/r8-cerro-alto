# Islandia (ISL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 67,9 % de las toneladas es observado, el 0,0 % convertido y el 30,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1890. Lo más débil: cebada (0,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 50,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 4. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 28,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1885-1960 | cultivos | 161 | entra; además candidata en 45 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1909-1944 | cultivos | 32 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 13 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1938-1959 | ganado | 67 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 150 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical Trade | 1896-1959 | comercio | 96 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 30 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1937 | comercio | 23 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| forma de un bloque impreso encadenada a otro nivel (otra definicion) | 1948-1954 | usos del suelo | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 251 filas en 206 casillas; ganan 206 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Europe Historical: 161 casillas, 1885-1960.
  - Gana IIA: 32 casillas, 1909-1944.
  - Gana FAO Production Yearbook: 13 casillas, 1946-1960.
- Casillas de producción con más de una fuente (1850-1960): 45 de 206. Conflictos de más del 10 % con la ganadora: 3 casillas.
  - patata 1930: gana IIA (3.631 t); Europe Historical da 5.583 t.
  - patata 1955: gana FAO Production Yearbook (6.000 t); Europe Historical da 5.159 t.
  - patata 1952: gana FAO Production Yearbook (8.000 t); Europe Historical da 7.178 t.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 206 | 67,9 | O (206) | patata 1953: 15.851 t; fuente: Europe Historical |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 1 | 0,1 | I_LIN (1) | zanahoria y nabo 1887: 428 t; anclas: antes 1886 (NATIONAL_OFFICIAL:ISL), después 1888 (NATIONAL_OFFICIAL:ISL) |
| T4 | un ancla a 10 años o menos | 81 | 1,5 | P_BC_TREND (40), P_BC_POP (20) | patata 1887: 296 t; anclas: antes 1886 (NATIONAL_OFFICIAL:ISL), después 1888 (NATIONAL_OFFICIAL:ISL) |
| T5 | a más de 10 años, indicador probado | 133 | 1,7 | P_BC_POP (73), P_BC_ANALOG (28) | patata 1874: 230 t; anclas: después 1885 (NATIONAL_OFFICIAL:ISL) |
| T6 | sin ancla o solo la población | 689 | 28,8 | P_BC_POP (676), P_ID (13) | cebada 1960: 2.752 t; anclas: después 2015 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 18,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 63,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 20,2 % |
| 1900-09 | 69,1 % (0,0 %) | 10,1 % | 0,0 % (0,0 %) | 40,1 % |
| 1910-19 | 68,6 % (0,0 %) | 95,1 % | 0,0 % (0,0 %) | 18,6 % |
| 1920-29 | 68,3 % (0,0 %) | 76,8 % | 0,0 % (0,0 %) | 16,4 % |
| 1930-39 | 78,0 % (0,0 %) | 90,3 % | 0,0 % (0,0 %) | 39,3 % |
| 1940-49 | 82,3 % (0,0 %) | 95,6 % | 0,0 % (10,0 %) | 28,4 % |
| 1950-59 | 80,2 % (0,0 %) | 100,0 % | 0,0 % (30,0 %) | 36,7 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 0,3 | 97,8 % | 0,0 % | P_BC_ANALOG |
| cebada | 0,2 | 0,0 % | 0,0 % | P_BC_POP |
| zanahoria y nabo | 0,1 | 90,4 % | 0,0 % | P_BC_POP |
| avena | 0,0 | 69,0 % | 0,0 % | P_BC_POP |
| repollo | 0,0 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 30,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Martinica (MTQ) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 19,7 % de las toneladas es observado, el 48,7 % convertido y el 15,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1940. Lo más débil: caña de azúcar (5,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 28,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 98,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 85 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 39 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1946-1960 | cultivos | 2 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA (own reading v1_1) | 1933-1933 | cultivos | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1934-1959 | ganado | 102 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1925-1939 | ganado | 29 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 46 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 124 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 85 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1850-1882 | comercio | 29 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 139 filas en 127 casillas; ganan 127 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 85 casillas, 1946-1960.
  - Gana IIA: 39 casillas, 1909-1945.
  - Gana Mitchell IHS (xls edition): 2 casillas, 1954-1960.
  - Gana IIA (own reading v1_1): 1 casillas, 1933-1933.
- Casillas de producción con más de una fuente (1850-1960): 12 de 127. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - banana 1952: gana FAO Production Yearbook (95.000 t); Mitchell IHS (xls edition) da 82.000 t.
- Casillas marcadas para revisar en la página (manual_review): 21.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 127 | 19,7 | O (127) | caña de azúcar 1955: 1.117.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 68 | 48,7 | P_BC_AZUCAR (68) | caña de azúcar 1932: 643.400 t; anclas: después 1933 (IIA (iia_1938)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 28 | 10,6 | I_BRIDGE (14), I_LIN (11) | caña de azúcar 1954: 1.117.000 t; anclas: antes 1951 (FAO Production Yearbook (fao_1953)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 252 | 5,4 | P_BC_POP (120), P_BC_TREND (69) | caña de azúcar 1938: 684.438 t; anclas: antes 1936 (IIA (iia_1938)), después 1942 (IIA (iia_1945)) |
| T5 | a más de 10 años, indicador probado | 89 | 10,0 | P_BC_TREND (34), P_BC_ANALOG (33) | caña de azúcar 1885: 492.456 t; anclas: después 1933 (IIA (iia_1938)) |
| T6 | sin ancla o solo la población | 2.433 | 5,6 | P_BC_POP (2.298), P_ID (135) | banana 1934: 21.008 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (66,2 %) | 0,0 % | 0,0 % (0,0 %) | 99,2 % |
| 1860-69 | 0,0 % (75,2 %) | 0,0 % | 0,0 % (0,0 %) | 99,1 % |
| 1870-79 | 0,0 % (86,7 %) | 0,0 % | 0,0 % (0,0 %) | 99,2 % |
| 1880-89 | 0,0 % (76,7 %) | 0,0 % | 0,0 % (0,0 %) | 99,2 % |
| 1890-99 | 0,0 % (73,8 %) | 0,0 % | 0,0 % (0,0 %) | 98,9 % |
| 1900-09 | 0,0 % (81,8 %) | 0,0 % | 0,0 % (0,0 %) | 98,6 % |
| 1910-19 | 0,1 % (60,6 %) | 0,0 % | 0,0 % (0,0 %) | 99,3 % |
| 1920-29 | 0,1 % (82,1 %) | 10,5 % | 0,0 % (0,0 %) | 97,9 % |
| 1930-39 | 37,8 % (24,8 %) | 25,0 % | 0,0 % (0,0 %) | 97,7 % |
| 1940-49 | 50,9 % (0,0 %) | 42,7 % | 0,0 % (0,0 %) | 86,6 % |
| 1950-59 | 60,5 % (0,0 %) | 83,3 % | 0,0 % (0,0 %) | 99,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 52,8 | 18,6 % | 54,5 % | P_ID |
| banana | 2,4 | 49,3 % | 0,0 % | P_ID |
| boniato | 1,2 | 41,4 % | 0,0 % | P_BC_POP |
| ñame | 0,8 | 0,0 % | 0,0 % | P_BC_POP |
| mandioca | 0,6 | 5,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 15,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Nueva Zelanda (NZL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 73,9 % de las toneladas es observado, el 0,1 % convertido y el 18,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: tomate (1,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 83,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 59,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 254 | entra; además candidata en 4 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 219 | entra; además candidata en 32 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Statistical Abstract British Commonwealth | 1868-1898 | cultivos | 131 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Mitchell IHS (xls edition) | 1868-1960 | cultivos | 85 | entra; además candidata en 325 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla | 1861-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 88 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Production Yearbook | 1939-1959 | ganado | 54 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 188 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1955 | ganado | 122 | entra | `02_sources_extracted/multidomain/mitchell` |
| Statistical Abstract British Commonwealth | 1870-1895 | ganado | 31 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| FAO Trade Yearbook | 1946-1959 | comercio | 237 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 620 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1900-1945 | comercio | 12 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1869-1898 | comercio | 147 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1854-1917 | comercio | 225 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 15 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1946, 1.990 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.138 filas en 811 casillas; ganan 689 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 254 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 219 casillas, 1946-1960.
  - Gana Statistical Abstract British Commonwealth: 131 casillas, 1868-1898.
  - Gana Mitchell IHS (xls edition): 85 casillas, 1868-1960.
- Casillas de producción con más de una fuente (1850-1960): 327 de 811. Conflictos de más del 10 % con la ganadora: 45 casillas.
  - avena 1898: gana Statistical Abstract British Commonwealth (239.663 t); Mitchell IHS (xls edition) da 300.000 t.
  - patata 1876: gana Statistical Abstract British Commonwealth (37.514 t); Mitchell IHS (xls edition) da 88.000 t.
  - trigo 1909: gana IIA (285.720 t); Mitchell IHS (xls edition) da 236.000 t.
- Casillas marcadas para revisar en la página (manual_review): 45.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 689 | 73,9 | O (689) | avena 1902: 395.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 19 | 0,1 | P_WINE (19) | uva 1960: 6.653 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 15 | 0,0 | P_AGREGADO (15) | limón y lima 1946: 1.990 t; anclas: antes 1937 (IIA (iia_1938)), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 93 | 0,9 | I_LIN (23), I_BRIDGE (20) | manzana 1934: 58.806 t; anclas: antes 1928 (Mitchell IHS (C6 D22)), después 1935 (Mitchell IHS (C6 D29)) |
| T4 | un ancla a 10 años o menos | 614 | 6,4 | P_BC_TREND (249), P_BC_POP (159) | manzana 1960: 73.682 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 567 | 3,5 | P_BC_POP (212), P_ID (160) | otras hortalizas frescas n.c.o.p. 1950: 31.742 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.299 | 15,2 | P_BC_POP (3.326), P_ID (670) | tomate 1942: 27.237 t; anclas: después 1958 (FAO Production Yearbook (fao_1961)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 35,0 % | 0,0 % (0,0 %) | 36,4 % |
| 1860-69 | 26,1 % (0,0 %) | 25,6 % | 0,0 % (0,0 %) | 26,0 % |
| 1870-79 | 83,3 % (0,0 %) | 30,6 % | 0,0 % (0,0 %) | 59,5 % |
| 1880-89 | 85,6 % (0,0 %) | 85,3 % | 0,0 % (0,0 %) | 67,2 % |
| 1890-99 | 84,9 % (0,0 %) | 89,6 % | 0,0 % (0,0 %) | 70,7 % |
| 1900-09 | 82,8 % (0,0 %) | 88,4 % | 0,0 % (0,0 %) | 33,1 % |
| 1910-19 | 76,8 % (0,1 %) | 87,2 % | 0,0 % (0,0 %) | 34,1 % |
| 1920-29 | 70,7 % (0,0 %) | 91,8 % | 0,0 % (0,0 %) | 52,8 % |
| 1930-39 | 65,2 % (0,0 %) | 93,8 % | 0,0 % (0,0 %) | 79,0 % |
| 1940-49 | 67,4 % (0,1 %) | 76,1 % | 0,0 % (0,0 %) | 47,5 % |
| 1950-59 | 68,9 % (0,2 %) | 91,5 % | 0,0 % (0,0 %) | 75,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 16,7 | 98,5 % | 0,0 % | P_ID |
| patata | 13,1 | 96,1 % | 0,0 % | P_ID |
| avena | 11,3 | 98,0 % | 0,0 % | P_ID |
| cebada | 2,5 | 98,4 % | 0,0 % | P_ID |
| manzana | 2,3 | 75,8 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CALENDARIO-NZ-AUS-CLASE1` (OPEN): Calendario de cosechas: prueba de clase 1 para Nueva Zelanda y Australia en sus anuarios oficiales (para la 1.2.1)
- A más de 10 años de una cifra (T5-T6): 18,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

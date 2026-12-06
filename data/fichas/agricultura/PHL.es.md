# Filipinas (PHL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 23,7 % de las toneladas es observado, el 1,4 % convertido y el 39,3 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: caña de azúcar (180,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 51,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 1. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 45,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1855-1960 | cultivos | 229 | entra; además candidata en 74 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 216 | entra; además candidata en 54 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 134 | entra; además candidata en 97 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Findley Philippines 1903-1925 | 1903-1925 | cultivos | 65 | entra; además candidata en 38 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/asia/philippines/agriculture/findley_philippines_agriculture_1903_1925` |
| mulhall_dictionary_statistics_1899 | 1855-1885 | cultivos | 3 | entra | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 142 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1939 | ganado | 147 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1900-1954 | ganado | 51 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anderson-Pinilla Wine | 1948-1951 | comercio | 4 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| FAO Trade Yearbook | 1946-1959 | comercio | 134 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 202 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1955 | 1953-1953 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1961 | 1959-1959 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA 1938-39 | 1936-1936 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 4 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: fibra de agave n.c.o.p. 1950, 2.400 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 910 filas en 664 casillas; ganan 647 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 229 casillas, 1855-1960.
  - Gana FAO Production Yearbook: 216 casillas, 1946-1960.
  - Gana IIA: 134 casillas, 1912-1943.
  - Gana Findley Philippines 1903-1925: 65 casillas, 1903-1925.
  - Gana mulhall_dictionary_statistics_1899: 3 casillas, 1855-1885.
- Casillas de producción con más de una fuente (1850-1960): 224 de 664. Conflictos de más del 10 % con la ganadora: 30 casillas.
  - maíz 1910: gana Findley Philippines 1903-1925 (143.119 t); Mitchell IHS (xls edition) da 392.000 t.
  - boniato 1952: gana FAO Production Yearbook (748.000 t); Mitchell IHS (xls edition) da 540.000 t.
  - maíz 1946: gana Mitchell IHS (xls edition) (331.000 t); FAO Production Yearbook da 530.000 t.
- Casillas marcadas para revisar en la página (manual_review): 21.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 621 | 23,7 | O (621) | caña de azúcar 1955: 13.044.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 19 | 1,4 | P_FIBRA (13), P_BC_AZUCAR (6) | caña de azúcar 1896: 4.700.551 t; anclas: después 1933 (IIA (iia_1938)) |
| T2 | reparto de un país impreso de su época | 4 | 0,0 | P_AGREGADO (4) | fibra de agave n.c.o.p. 1950: 2.400 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 315 | 9,8 | I_FORMA (112), P_PROXY (72) | caña de azúcar 1960: 17.093.850 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 806 | 25,9 | P_ID (310), P_BC_TREND (190) | caña de azúcar 1935: 14.085.527 t; anclas: antes 1933 (IIA (iia_1938)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 711 | 24,5 | P_BC_CESTA (188), P_ID (165) | caña de azúcar 1921: 7.093.258 t; anclas: después 1933 (IIA (iia_1938)) |
| T6 | sin ancla o solo la población | 5.627 | 14,7 | P_BC_POP (4.279), P_ID (1.016) | coco con cáscara 1945: 3.650.323 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,2 % (22,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 2,5 % (6,9 %) | 2,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 16,0 % (0,0 %) | 30,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 20,5 % (0,0 %) | 36,2 % | 0,0 % (0,0 %) | 47,6 % |
| 1930-39 | 22,2 % (0,0 %) | 89,0 % | 0,0 % (10,0 %) | 78,3 % |
| 1940-49 | 27,7 % (0,0 %) | 36,6 % | 0,0 % (0,0 %) | 23,7 % |
| 1950-59 | 47,0 % (0,0 %) | 100,0 % | 20,0 % (0,0 %) | 81,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 543,6 | 14,3 % | 2,9 % | P_ID |
| coco con cáscara | 170,8 | 0,0 % | 0,0 % | P_ID |
| arroz | 135,0 | 80,7 % | 0,0 % | P_BC_POP |
| copra | 32,6 | 47,1 % | 0,0 % | P_BC_POP |
| plátano macho | 32,4 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 39,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

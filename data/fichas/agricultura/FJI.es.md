# Fiyi (FJI) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 52,3 % de las toneladas es observado, el 7,3 % convertido y el 20,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: coco con cáscara (9,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 16,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 68,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1944 | cultivos | 123 | entra; además candidata en 14 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 65 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1911-1959 | cultivos | 21 | entra; además candidata en 24 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1945-1957 | ganado | 27 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 121 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Statistical Abstract British Commonwealth | 1884-1898 | ganado | 59 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| FAO Trade Yearbook | 1946-1959 | comercio | 71 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 200 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1875-1945 | comercio | 58 | entra | `02_sources_extracted/multidomain/mitchell` |
| Anuario FAO 1952 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 247 filas en 216 casillas; ganan 209 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 123 casillas, 1909-1944.
  - Gana FAO Production Yearbook: 65 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 21 casillas, 1911-1957.
- Casillas de producción con más de una fuente (1850-1960): 31 de 216. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 5.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 185 | 52,3 | O (185) | caña de azúcar 1959: 2.487.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 33 | 7,3 | P_BC_AZUCAR (26), P_FIBRA (7) | caña de azúcar 1907: 445.788 t; anclas: después 1911 (IIA (iia_1921)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 70 | 9,8 | I_LIN (28), I_FORMA (27) | caña de azúcar 1938: 1.053.300 t; anclas: antes 1937 (IIA (iia_1938)), después 1939 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 357 | 10,1 | P_BC_POP (140), P_BC_TREND (90) | caña de azúcar 1947: 1.053.631 t; anclas: antes 1944 (IIA (iia_1945)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 158 | 1,4 | P_BC_TREND (45), P_BC_ANALOG (43) | caña de azúcar 1888: 101.621 t; anclas: después 1911 (IIA (iia_1921)) |
| T6 | sin ancla o solo la población | 3.540 | 19,1 | P_BC_POP (2.735), P_ID (677) | coco con cáscara 1950: 223.989 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 5,0 % |
| 1880-89 | 0,0 % (20,0 %) | 7,5 % | 0,0 % (0,0 %) | 39,9 % |
| 1890-99 | 0,0 % (65,0 %) | 13,3 % | 0,0 % (0,0 %) | 53,8 % |
| 1900-09 | 0,0 % (65,3 %) | 5,5 % | 0,0 % (0,0 %) | 63,0 % |
| 1910-19 | 77,0 % (0,0 %) | 31,5 % | 0,0 % (0,0 %) | 62,9 % |
| 1920-29 | 42,3 % (0,0 %) | 23,1 % | 0,0 % (0,0 %) | 73,1 % |
| 1930-39 | 70,4 % (0,0 %) | 25,2 % | 0,0 % (0,0 %) | 79,6 % |
| 1940-49 | 44,5 % (0,0 %) | 23,8 % | 10,0 % (0,0 %) | 61,9 % |
| 1950-59 | 75,9 % (0,0 %) | 18,1 % | 10,0 % (0,0 %) | 74,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 49,6 | 69,6 % | 10,3 % | P_BC_POP |
| coco con cáscara | 11,7 | 0,0 % | 0,0 % | P_ID |
| taro | 2,2 | 0,0 % | 0,0 % | P_BC_POP |
| copra | 2,1 | 20,2 % | 0,0 % | P_BC_POP |
| mandioca | 1,8 | 37,2 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 20,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

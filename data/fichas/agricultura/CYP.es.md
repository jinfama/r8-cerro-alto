# Chipre (CYP) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 40,3 % de las toneladas es observado, el 1,3 % convertido y el 45,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: cebada (1,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 32,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 2 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 35,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 452 | entra; además candidata en 78 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 223 | entra; además candidata en 45 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1909-1960 | cultivos | 56 | entra; además candidata en 62 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA (own reading v1_1) | 1938-1938 | cultivos | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1937-1958 | ganado | 79 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 220 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 188 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1937 | comercio | 366 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| SA Colonies Trade v2 | 1893-1907 | comercio | 59 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Anuario FAO 1953 | 1951-1951 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 22 casillas, 0,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1959, 8.740 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 917 filas en 804 casillas; ganan 732 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 452 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 223 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 56 casillas, 1909-1960.
  - Gana IIA (own reading v1_1): 1 casillas, 1938-1938.
- Casillas de producción con más de una fuente (1850-1960): 113 de 804. Conflictos de más del 10 % con la ganadora: 2 casillas.
  - cebada 1948: gana FAO Production Yearbook (47.000 t); Mitchell IHS (xls edition) da 40.000 t.
  - cebada 1960: gana Mitchell IHS (xls edition) (46.000 t); FAO Production Yearbook da 41.000 t.
- Casillas marcadas para revisar en la página (manual_review): 78.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 645 | 40,0 | O (645) | uva 1953: 114.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 44 | 1,3 | P_FIBRA (40), P_WINE (4) | uva 1920: 102.409 t; anclas: antes 1919 (IIA (iia_1921)), después 1921 (IIA (iia_1921)) |
| T2 | reparto de un país impreso de su época | 22 | 0,3 | P_AGREGADO (22) | limón y lima 1959: 8.740 t; anclas: antes 1945 (IIA (iia_1945)), después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 107 | 1,7 | I_LIN (43), I_FORMA (28) | uva 1960: 130.810 t; anclas: antes 1958 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 776 | 11,7 | P_BC_POP (322), P_BC_TREND (194) | cebada 1908: 53.390 t; anclas: después 1909 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 715 | 22,9 | P_ID (260), P_BC_POP (123) | cebada 1898: 45.862 t; anclas: después 1909 (IIA (iia_1921)) |
| T6 | sin ancla o solo la población | 6.283 | 22,1 | P_BC_POP (5.087), P_ID (1.069) | uva 1898: 27.955 t; anclas: después 1909 (IIA (iia_1921)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 40,6 % |
| 1900-09 | 6,9 % (0,0 %) | 7,3 % | 0,0 % (0,0 %) | 51,3 % |
| 1910-19 | 55,7 % (0,4 %) | 65,5 % | 0,0 % (0,0 %) | 34,0 % |
| 1920-29 | 58,1 % (11,1 %) | 60,4 % | 0,0 % (0,0 %) | 37,1 % |
| 1930-39 | 67,8 % (0,5 %) | 54,4 % | 0,0 % (0,0 %) | 42,2 % |
| 1940-49 | 67,5 % (0,1 %) | 41,8 % | 0,0 % (0,0 %) | 18,5 % |
| 1950-59 | 72,4 % (0,2 %) | 61,5 % | 20,0 % (0,0 %) | 55,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| trigo | 5,2 | 56,2 % | 0,0 % | P_BC_TIERRA |
| cebada | 4,8 | 51,3 % | 0,0 % | P_ID |
| uva | 4,2 | 51,3 % | 6,9 % | P_ID |
| algarroba | 1,9 | 0,0 % | 0,0 % | P_BC_CESTA |
| patata | 1,9 | 66,3 % | 0,0 % | P_BC_ANALOG |

## 7. Limitaciones y pendientes

- `IIA-RENGLON-DESPLAZADO` (OPEN): IIA: renglones desplazados en la entrega (sésamo de 1933: China como Chipre, Kenia como Nigeria, Nigeria como Uganda)
- A más de 10 años de una cifra (T5-T6): 45,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

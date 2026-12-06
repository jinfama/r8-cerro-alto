# Guadalupe (GLP) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 17,7 % de las toneladas es observado, el 0,0 % convertido y el 45,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: caña de azúcar (54,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 20,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 92,9 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 87 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 86 | entra; además candidata en 15 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA (own reading v1_1) | 1934-1935 | cultivos | 2 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1946-1960 | cultivos | 1 | entra; además candidata en 13 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1938-1959 | ganado | 107 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1945 | ganado | 140 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 55 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 153 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 85 | entra | `02_sources_extracted/multidomain/mitchell` |
| Samper & Fernando (2003) | 1854-1927 | comercio | 65 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |
| Anuario FAO 1949 | 1946-1946 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 204 filas en 191 casillas; ganan 176 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 87 casillas, 1946-1960.
  - Gana IIA: 86 casillas, 1909-1945.
  - Gana IIA (own reading v1_1): 2 casillas, 1934-1935.
  - Gana Mitchell IHS (xls edition): 1 casillas, 1954-1954.
- Casillas de producción con más de una fuente (1850-1960): 13 de 191. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 11.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 155 | 17,7 | O (155) | caña de azúcar 1922: 3.722.180 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 7 | 0,0 | P_FIBRA (7) | algodón bruto 1930: 120 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 14 | 4,1 | I_LIN (9), P_PROXY (5) | caña de azúcar 1926: 1.956.695 t; anclas: antes 1925 (IIA (iia_1925)), después 1927 (IIA (iia_1929)) |
| T4 | un ancla a 10 años o menos | 372 | 32,4 | P_BC_TREND (144), P_BC_POP (119) | caña de azúcar 1921: 3.722.180 t; anclas: después 1922 (IIA (iia_1925)) |
| T5 | a más de 10 años, indicador probado | 188 | 0,1 | P_BC_TREND (75), I_FORMA (70) | mandioca 1935: 3.269 t; anclas: después 1946 (FAO Production Yearbook (fao_1949)) |
| T6 | sin ancla o solo la población | 2.896 | 45,8 | P_BC_POP (2.786), P_ID (95) | caña de azúcar 1911: 1.816.547 t; anclas: después 1922 (IIA (iia_1925)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 93,7 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 93,8 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 95,7 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 96,3 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 95,8 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 94,6 % |
| 1910-19 | 0,1 % (0,0 %) | 5,7 % | 0,0 % (0,0 %) | 95,6 % |
| 1920-29 | 52,7 % (0,0 %) | 31,5 % | 0,0 % (0,0 %) | 96,0 % |
| 1930-39 | 19,4 % (0,0 %) | 43,4 % | 0,0 % (0,0 %) | 88,0 % |
| 1940-49 | 27,2 % (0,0 %) | 51,0 % | 10,0 % (0,0 %) | 72,3 % |
| 1950-59 | 54,0 % (0,0 %) | 51,9 % | 0,0 % (0,0 %) | 99,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 123,5 | 17,6 % | 0,0 % | P_BC_POP |
| banana | 8,8 | 18,2 % | 0,0 % | P_ID |
| boniato | 1,1 | 36,4 % | 0,0 % | P_BC_POP |
| ñame | 0,8 | 0,0 % | 0,0 % | P_BC_POP |
| mandioca | 0,3 | 57,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- A más de 10 años de una cifra (T5-T6): 45,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

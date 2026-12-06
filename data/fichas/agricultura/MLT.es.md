# Malta (MLT) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 28,2 % de las toneladas es observado, el 0,1 % convertido y el 59,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: otras hortalizas frescas n.c.o.p. (0,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 3 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 37,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 185 | entra; además candidata en 28 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 68 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1909-1959 | cultivos | 17 | entra; además candidata en 235 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA (own reading v1_1) | 1938-1938 | cultivos | 1 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1938-1959 | ganado | 105 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 220 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Statistical Abstract British Commonwealth | 1884-1898 | ganado | 46 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| Europe Historical Trade | 1910-1958 | comercio | 87 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 47 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 18 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1952 | 1948-1948 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1953 | 1952-1952 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Anuario FAO 1955 | 1953-1953 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 535 filas en 297 casillas; ganan 271 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 185 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 68 casillas, 1946-1960.
  - Gana Europe Historical: 17 casillas, 1912-1959.
  - Gana IIA (own reading v1_1): 1 casillas, 1938-1938.
- Casillas de producción con más de una fuente (1850-1960): 238 de 297. Conflictos de más del 10 % con la ganadora: 9 casillas.
  - trigo 1945: gana IIA (2.700 t); Europe Historical da 270 t.
  - fibra de algodón 1913: gana Europe Historical (100 t); IIA da 10 t.
  - fibra de algodón 1919: gana IIA (62 t); Europe Historical da 50 t.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 224 | 28,2 | O (224) | patata 1937: 34.200 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 25 | 0,1 | P_FIBRA (25) | algodón bruto 1925: 426 t |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 32 | 0,9 | I_NV (15), I_LIN (9) | patata 1941: 20.405 t; anclas: antes 1940 (IIA (iia_1945)), después 1942 (IIA (iia_1945)) |
| T4 | un ancla a 10 años o menos | 270 | 11,3 | P_BC_POP (130), P_ID (61) | patata 1921: 160.354 t; anclas: antes 1920 (IIA (iia_1921)), después 1922 (IIA (iia_1925)) |
| T5 | a más de 10 años, indicador probado | 268 | 14,8 | P_ID (90), P_BC_CESTA (90) | otras hortalizas frescas n.c.o.p. 1950: 10.544 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 4.363 | 44,7 | P_BC_POP (3.441), P_ID (900) | tomate 1939: 5.236 t; anclas: después 1955 (FAO Production Yearbook (fao_1958)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 2,6 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 4,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 3,5 % (0,1 %) | 0,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 45,4 % (0,4 %) | 6,5 % | 0,0 % (0,0 %) | 54,3 % |
| 1920-29 | 42,5 % (0,3 %) | 7,6 % | 0,0 % (0,0 %) | 65,2 % |
| 1930-39 | 55,1 % (0,0 %) | 18,0 % | 0,0 % (0,0 %) | 87,0 % |
| 1940-49 | 35,6 % (0,0 %) | 25,5 % | 10,0 % (0,0 %) | 29,5 % |
| 1950-59 | 49,4 % (0,0 %) | 12,0 % | 20,0 % (0,0 %) | 72,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 1,8 | 61,6 % | 0,0 % | P_BC_POP |
| otras hortalizas frescas n.c.o.p. | 0,6 | 0,0 % | 0,0 % | P_BC_CESTA |
| trigo | 0,5 | 52,1 % | 0,0 % | P_BC_POP |
| tomate | 0,5 | 9,5 % | 0,0 % | P_BC_POP |
| uva | 0,4 | 54,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- A más de 10 años de una cifra (T5-T6): 59,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Barbados (BRB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 16,9 % de las toneladas es observado, el 25,5 % convertido y el 17,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (11,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 2,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 69,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1943 | cultivos | 47 | entra; además candidata en 21 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1959 | cultivos | 25 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1945-1957 | ganado | 33 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1943 | ganado | 88 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 36 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 50 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1945 | comercio | 83 | entra | `02_sources_extracted/multidomain/mitchell` |
| SA Colonies Trade | 1855-1898 | comercio | 91 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |
| SA Colonies Trade v2 | 1855-1907 | comercio | 63 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_colonies` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 95 filas en 95 casillas; ganan 72 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 47 casillas, 1909-1943.
  - Gana FAO Production Yearbook: 25 casillas, 1946-1959.
- Casillas de producción con más de una fuente (1850-1960): 0 de 95. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 15.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 27 | 16,9 | O (27) | caña de azúcar 1956: 1.784.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 68 | 25,5 | P_BC_AZUCAR (47), P_FIBRA (21) | caña de azúcar 1890: 786.090 t; anclas: después 1926 (IIA (iia_1929)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 48 | 30,7 | P_PROXY (18), I_LIN (14) | caña de azúcar 1959: 1.455.469 t; anclas: antes 1956 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 187 | 9,8 | P_BC_TREND (70), P_BC_POP (50) | caña de azúcar 1918: 862.733 t; anclas: después 1926 (IIA (iia_1929)) |
| T5 | a más de 10 años, indicador probado | 220 | 14,9 | P_BC_TIERRA (87), P_BC_ANALOG (68) | caña de azúcar 1910: 765.994 t; anclas: después 1926 (IIA (iia_1929)) |
| T6 | sin ancla o solo la población | 1.998 | 2,3 | P_BC_POP (1.185), P_ID (787) | ñame 1950: 11.382 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (73,1 %) | 0,0 % | 0,0 % (0,0 %) | 62,4 % |
| 1860-69 | 0,0 % (82,6 %) | 0,0 % | 0,0 % (0,0 %) | 67,1 % |
| 1870-79 | 0,0 % (74,0 %) | 0,0 % | 0,0 % (0,0 %) | 66,6 % |
| 1880-89 | 0,0 % (94,0 %) | 0,0 % | 0,0 % (0,0 %) | 67,1 % |
| 1890-99 | 0,0 % (93,3 %) | 0,0 % | 0,0 % (0,0 %) | 66,5 % |
| 1900-09 | 0,0 % (17,1 %) | 0,1 % | 0,0 % (0,0 %) | 65,5 % |
| 1910-19 | 0,0 % (0,0 %) | 0,9 % | 0,0 % (0,0 %) | 68,5 % |
| 1920-29 | 20,6 % (0,0 %) | 0,7 % | 0,0 % (0,0 %) | 69,8 % |
| 1930-39 | 0,0 % (0,0 %) | 0,4 % | 0,0 % (0,0 %) | 70,3 % |
| 1940-49 | 41,0 % (0,0 %) | 12,2 % | 0,0 % (0,0 %) | 71,0 % |
| 1950-59 | 52,1 % (0,0 %) | 7,0 % | 0,0 % (0,0 %) | 74,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 80,1 | 17,5 % | 26,9 % | P_ID |
| boniato | 1,9 | 10,6 % | 0,0 % | P_BC_TIERRA |
| ñame | 1,0 | 0,0 % | 0,0 % | P_ID |
| banana | 0,4 | 1,2 % | 0,0 % | P_ID |
| mandioca | 0,4 | 6,3 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `GANADO-AVES-PAGINA-1711` (OPEN): Ganado: cifras de aves del anuario de la FAO a revisar en página (Malta, Barbados, Chile, Egipto, Honduras, Guadalupe, Polinesia)
- A más de 10 años de una cifra (T5-T6): 17,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

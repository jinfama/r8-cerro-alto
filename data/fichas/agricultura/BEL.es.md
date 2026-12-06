# Bélgica (BEL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 50,8 % de las toneladas es observado, el 0,0 % convertido y el 24,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: patata (46,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 28,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 51,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 385 | entra; además candidata en 6 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 292 | entra; además candidata en 6 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1846-1960 | cultivos | 109 | entra; además candidata en 720 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1846-1960 | cultivos | 97 | entra; además candidata en 241 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| UK Statistical Abstract Foreign Countries | 1880-1899 | cultivos | 39 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| mulhall_dictionary_statistics_1899 | 1856-1888 | cultivos | 4 | entra | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 85 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 115 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1856-1952 | ganado | 51 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1903-1932 | comercio | 701 | entra | — |
| FAO Trade Yearbook | 1952-1959 | comercio | 16 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 242 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| UK StatAb Foreign | 1865-1896 | comercio | 154 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1860-1896 | comercio | 260 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Belgium-Luxembourg (BLEU)»: cifra impresa de producción en 60 años (1901-1960) y 3 productos; sucesores: BEL; LUX.
- Reparto de una madre impresa (T2): 30 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: uva 1922, 26.584 t (P_ID), reparto de Belgium-Luxembourg (BLEU) 1922: 38.966 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:BLX|14e:cuadre con la madre (x0.9149, CULTIVOS-SUCESORES-1992 A; coordinador, 13-nov-2026)|14e: produ».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.899 filas en 934 casillas; ganan 926 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 385 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 292 casillas, 1946-1960.
  - Gana Europe Historical: 109 casillas, 1856-1960.
  - Gana Mitchell IHS (xls edition): 97 casillas, 1856-1960.
  - Gana UK Statistical Abstract Foreign Countries: 39 casillas, 1880-1899.
- Casillas de producción con más de una fuente (1850-1960): 722 de 934. Conflictos de más del 10 % con la ganadora: 71 casillas.
  - patata 1945: gana IIA (2.120.800 t); Mitchell IHS (xls edition) da 1.222.000 t.
  - patata 1921: gana Mitchell IHS (xls edition) (1.947.000 t); Europe Historical da 1.316.850 t.
  - remolacha azucarera 1946: gana FAO Production Yearbook (1.486.000 t); Europe Historical da 1.099.000 t.
- Casillas marcadas para revisar en la página (manual_review): 56.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 914 | 50,8 | O (914) | patata 1932: 4.439.008 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 30 | 0,0 | P_ID (28), P_BC_ENTITY (1) | uva 1922: 26.584 t; anclas: después 1930 (IIA (iia_1933)) |
| T3 | entre dos anclas | 272 | 9,1 | P_PROXY (113), I_BRIDGE (50) | patata 1896: 2.681.000 t; anclas: antes 1895 (Mitchell IHS (C2 G246)), después 1900 (Mitchell IHS (C2 G247)) |
| T4 | un ancla a 10 años o menos | 400 | 15,5 | P_ID (236), P_BC_ENTITY (163) | patata 1914: 2.936.178 t; anclas: antes 1913 (IIA (iia_1921)), después 1916 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 4.358 | 24,2 | P_BC_ENTITY (3.354), P_ID (990) | patata 1880: 2.761.723 t; anclas: antes 1856 (Mitchell IHS ( )), después 1895 (Mitchell IHS (C2 G246)) |
| T6 | sin ancla o solo la población | 452 | 0,5 | P_BC_POP (216), P_ID (181) | otras semillas oleaginosas n.c.o.p. 1955: 31.043 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 7,3 % (0,0 %) | 2,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,1 % (0,0 %) | 2,5 % | 0,0 % (0,0 %) | 23,6 % |
| 1870-79 | 0,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 64,4 % |
| 1880-89 | 9,9 % (0,0 %) | 2,2 % | 0,0 % (0,0 %) | 73,6 % |
| 1890-99 | 18,8 % (0,0 %) | 2,3 % | 0,0 % (0,0 %) | 51,8 % |
| 1900-09 | 83,0 % (0,0 %) | 20,9 % | 0,0 % (0,0 %) | 47,1 % |
| 1910-19 | 62,1 % (0,0 %) | 16,4 % | 0,0 % (0,0 %) | 46,4 % |
| 1920-29 | 84,4 % (0,0 %) | 40,5 % | 0,0 % (0,0 %) | 54,1 % |
| 1930-39 | 83,6 % (0,0 %) | 41,2 % | 0,0 % (0,0 %) | 66,5 % |
| 1940-49 | 71,8 % (0,0 %) | 53,8 % | 0,0 % (0,0 %) | 20,0 % |
| 1950-59 | 86,0 % (0,0 %) | 94,1 % | 0,0 % (0,0 %) | 55,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 278,3 | 55,8 % | 0,0 % | P_ID |
| remolacha azucarera | 154,7 | 63,8 % | 0,0 % | P_ID |
| avena | 52,3 | 71,0 % | 0,0 % | P_PROXY |
| centeno | 50,9 | 59,3 % | 0,0 % | I_GAP_TREND |
| trigo | 46,4 | 62,8 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `GANADO-CUOTAS-TARDIAS-1511` (IN_PROGRESS): Ganado: cuotas tardías de la URSS (1940-91) y de Bélgica-Luxemburgo (1961-99)
- `CULTIVOS-BEL-LUX-1961-1969` (OPEN): Cultivos: Luxemburgo 1961-1969 sigue mal (el agregado de FAOSTAT es casi Bélgica sola; trigo de Luxemburgo con 7-8,7 t/ha)
- `TD-R5-FUENTES-PENDIENTES` (OPEN): Comercio directo R5: incorporar al espejo las fuentes bilaterales pendientes (Italia con lista revisada, EE. UU. FCN-01, Statistical Abstract UKSAF-D01, Bélgica
- A más de 10 años de una cifra (T5-T6): 24,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

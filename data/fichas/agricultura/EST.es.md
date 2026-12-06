# Estonia (EST) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 59,9 % de las toneladas es observado, el 0,0 % convertido y el 24,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: patata (19,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 47,1 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 32,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1919-1939 | cultivos | 139 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical | 1908-1958 | cultivos | 36 | entra; además candidata en 141 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1919-1939 | cultivos | 2 | entra; además candidata en 101 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1913-1939 | ganado | 142 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1935-1937 | ganado | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 3 | entra | — |
| Europe Historical Trade | 1920-1938 | comercio | 160 | entra | — |
| IIA | 1913-1938 | comercio | 118 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 321 casillas, 39,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1948, 2.059.476 t (P_ID), reparto de USSR 1948: 95.000.000 t. Traza: «13_identity:AxY|13_residual_madre:SUN».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 420 filas en 177 casillas; ganan 177 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 139 casillas, 1919-1939.
  - Gana Europe Historical: 36 casillas, 1908-1958.
  - Gana Mitchell IHS (xls edition): 2 casillas, 1920-1921.
- Casillas de producción con más de una fuente (1850-1960): 141 de 177. Conflictos de más del 10 % con la ganadora: 5 casillas.
  - centeno 1921: gana IIA (150.081 t); Mitchell IHS (xls edition) da 185.000 t.
  - avena 1921: gana IIA (128.317 t); Mitchell IHS (xls edition) da 162.000 t.
  - cebada 1921: gana IIA (102.120 t); Mitchell IHS (xls edition) da 125.000 t.
- Casillas marcadas para revisar en la página (manual_review): 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 177 | 20,8 | O (177) | patata 1940: 1.047.000 t; fuente: Europe Historical |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 321 | 39,1 | P_BC_ENTITY (249), P_ID (52) | patata 1948: 2.059.476 t; anclas: antes 1940 (LEAGUE_OF_NATIONS), después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 24 | 1,0 | P_PROXY (19), I_NV (5) | avena 1943: 245.506 t; anclas: antes 1940 (LEAGUE_OF_NATIONS), después 1992 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 298 | 14,2 | P_BC_ENTITY (221), P_ID (77) | patata 1893: 732.906 t; anclas: madre impresa a 2 años, después 1919 (IIA (iia_1921)) |
| T5 | a más de 10 años, indicador probado | 2.954 | 24,9 | P_BC_ENTITY (2.525), P_ID (429) | patata 1884: 679.672 t; anclas: madre impresa a 11 años, después 1919 (IIA (iia_1921)) |
| T6 | sin ancla o solo la población | 111 | 0,0 | P_BC_POP (111) | alforfón 1960: 0 t; anclas: después 1992 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 7,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 6,1 % (0,0 %) | 15,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 11,2 % (0,0 %) | 22,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 47,5 % (0,0 %) | 65,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 85,0 % (0,0 %) | 71,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 66,7 % (0,0 %) | 39,9 % | 0,0 % (0,0 %) | 1,0 % |
| 1920-29 | 90,1 % (0,0 %) | 80,0 % | 0,0 % (0,0 %) | 78,3 % |
| 1930-39 | 92,9 % (0,0 %) | 100,0 % | 0,0 % (0,0 %) | 69,8 % |
| 1940-49 | 71,9 % (0,0 %) | 39,8 % | 0,0 % (0,0 %) | 5,0 % |
| 1950-59 | 86,5 % (0,0 %) | 26,3 % | 0,0 % (0,0 %) | 28,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 85,9 | 68,0 % | 0,0 % | P_BC_ENTITY |
| centeno | 15,8 | 61,7 % | 0,0 % | P_BC_ENTITY |
| avena | 12,8 | 61,8 % | 0,0 % | P_BC_ENTITY |
| cereales mezclados | 7,0 | 22,6 % | 0,0 % | P_BC_ENTITY |
| cebada | 6,9 | 77,3 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 24,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

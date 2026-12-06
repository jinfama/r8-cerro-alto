# Letonia (LVA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 60,2 % de las toneladas es observado, el 0,0 % convertido y el 25,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: repollo (15,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 46,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 41,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1920-1939 | cultivos | 149 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical | 1920-1939 | cultivos | 18 | entra; además candidata en 151 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1920-1939 | cultivos | 2 | entra; además candidata en 107 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1913-1939 | ganado | 128 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1930-1936 | ganado | 4 | entra | `02_sources_extracted/multidomain/mitchell` |
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 2 | entra | — |
| Europe Historical Trade | 1920-1938 | comercio | 218 | entra | — |
| IIA | 1920-1938 | comercio | 150 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 322 casillas, 41,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1948, 3.777.183 t (P_ID), reparto de USSR 1948: 95.000.000 t. Traza: «13_identity:AxY|13_residual_madre:SUN».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 427 filas en 169 casillas; ganan 169 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 149 casillas, 1920-1939.
  - Gana Europe Historical: 18 casillas, 1922-1939.
  - Gana Mitchell IHS (xls edition): 2 casillas, 1931-1932.
- Casillas de producción con más de una fuente (1850-1960): 151 de 169. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - lino en bruto o enriado 1923: gana IIA (10.361 t); Europe Historical da 19.360 t.
- Casillas marcadas para revisar en la página (manual_review): 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 169 | 18,3 | O (169) | patata 1937: 1.782.000 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 322 | 41,9 | P_BC_ENTITY (181), P_ID (117) | patata 1948: 3.777.183 t; anclas: antes 1939 (IIA (iia_1945)), después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 23 | 1,6 | P_PROXY (23) | avena 1943: 786.613 t; anclas: antes 1939 (IIA (iia_1945)), después 1992 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 373 | 12,9 | P_BC_ENTITY (268), P_ID (86) | avena 1942: 872.239 t; anclas: antes 1939 (IIA (iia_1945)), después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 4.522 | 25,2 | P_BC_ENTITY (4.182), P_ID (317) | patata 1884: 505.884 t; anclas: madre impresa a 11 años, después 1920 (IIA (iia_1921)) |
| T6 | sin ancla o solo la población | 141 | 0,0 | P_BC_POP (111), P_NV (27) | cáñamo en bruto o enriado 1960: 691 t; anclas: antes 1923 (IIA (iia_1925)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 7,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 9,4 % (0,0 %) | 14,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 16,9 % (0,0 %) | 20,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 44,1 % (0,0 %) | 58,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 69,5 % (0,0 %) | 62,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 49,5 % (0,0 %) | 28,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 73,6 % (0,0 %) | 75,0 % | 0,0 % (0,0 %) | 79,5 % |
| 1930-39 | 88,5 % (0,0 %) | 99,9 % | 0,0 % (0,0 %) | 88,1 % |
| 1940-49 | 66,8 % (0,0 %) | 43,4 % | 0,0 % (0,0 %) | 25,4 % |
| 1950-59 | 84,1 % (0,0 %) | 28,0 % | 0,0 % (0,0 %) | 72,4 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 104,4 | 80,7 % | 0,0 % | P_BC_ENTITY |
| avena | 28,7 | 60,8 % | 0,0 % | P_BC_ENTITY |
| centeno | 28,1 | 62,8 % | 0,0 % | P_BC_ENTITY |
| repollo | 15,6 | 0,0 % | 0,0 % | P_BC_ENTITY |
| cebada | 10,7 | 76,9 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 25,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

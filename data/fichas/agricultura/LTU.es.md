# Lituania (LTU) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 60,5 % de las toneladas es observado, el 0,0 % convertido y el 22,3 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: patata (34,5 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 34,4 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 27,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1922-1939 | cultivos | 135 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Europe Historical | 1920-1940 | cultivos | 23 | entra; además candidata en 141 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| Mitchell IHS (xls edition) | 1921-1939 | cultivos | 6 | entra; además candidata en 99 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| IIA | 1913-1939 | ganado | 66 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1927-1940 | ganado | 29 | entra | `02_sources_extracted/multidomain/mitchell` |
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 2 | entra | — |
| Europe Historical Trade | 1920-1939 | comercio | 214 | entra | — |
| IIA | 1925-1938 | comercio | 109 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 386 casillas, 41,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1948, 4.919.824 t (P_ID), reparto de USSR 1948: 95.000.000 t. Traza: «13_identity:AxY|13_residual_madre:SUN».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 405 filas en 164 casillas; ganan 164 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 135 casillas, 1922-1939.
  - Gana Europe Historical: 23 casillas, 1920-1940.
  - Gana Mitchell IHS (xls edition): 6 casillas, 1921-1931.
- Casillas de producción con más de una fuente (1850-1960): 141 de 164. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - linaza 1939: gana IIA (3.900 t); Europe Historical da 31.800 t.
- Casillas marcadas para revisar en la página (manual_review): 1.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 164 | 19,4 | O (164) | patata 1940: 2.658.100 t; fuente: Europe Historical |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 386 | 41,1 | P_BC_ENTITY (243), P_ID (111) | patata 1948: 4.919.824 t; anclas: antes 1940 (PI_COMPILATION:EUROPE_HISTORICAL), después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 35 | 1,5 | I_FORMA (21), P_PROXY (14) | avena 1942: 770.192 t; anclas: antes 1939 (IIA (iia_1945)), después 1992 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 411 | 15,6 | P_BC_ENTITY (294), P_ID (116) | patata 1918: 1.627.498 t; anclas: madre impresa a 2 años, después 1921 (Mitchell IHS (C2 F2762)) |
| T5 | a más de 10 años, indicador probado | 5.524 | 22,3 | P_BC_ENTITY (5.156), P_ID (368) | patata 1884: 1.236.237 t; anclas: madre impresa a 11 años, después 1921 (Mitchell IHS (C2 F2762)) |
| T6 | sin ancla o solo la población | 90 | 0,0 | P_ID (90) | semilla de cáñamo 1960: 879 t; anclas: antes 1921 (PI_COMPILATION:EUROPE_HISTORICAL) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 6,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 7,3 % (0,0 %) | 12,9 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 12,8 % (0,0 %) | 18,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 47,4 % (0,0 %) | 53,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 83,5 % (0,0 %) | 57,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 55,5 % (0,0 %) | 27,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 88,7 % (0,0 %) | 63,2 % | 0,0 % (0,0 %) | 65,9 % |
| 1930-39 | 92,0 % (0,0 %) | 66,2 % | 0,0 % (0,0 %) | 86,5 % |
| 1940-49 | 71,5 % (0,0 %) | 25,5 % | 0,0 % (0,0 %) | 5,0 % |
| 1950-59 | 86,3 % (0,0 %) | 18,6 % | 0,0 % (0,0 %) | 28,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 179,3 | 71,5 % | 0,0 % | P_BC_ENTITY |
| centeno | 57,2 | 58,3 % | 0,0 % | P_BC_ENTITY |
| avena | 32,9 | 62,7 % | 0,0 % | P_BC_ENTITY |
| cebada | 13,9 | 76,3 % | 0,0 % | P_BC_ENTITY |
| trigo | 10,6 | 77,1 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 22,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

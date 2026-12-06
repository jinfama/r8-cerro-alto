# Moldavia (MDA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 48,6 % de las toneladas es observado, el 0,0 % convertido y el 38,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: tomate (17,0 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 31,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1918-1939 | cultivos | 0 | no gana en ninguna casilla: candidata en 348 casillas (gana otra fuente o alimenta una madre) | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1918-1939 | cultivos | 0 | no gana en ninguna casilla: candidata en 317 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1918-1939 | cultivos | 0 | no gana en ninguna casilla: candidata en 174 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 729 casillas, 48,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 353.
- Ejemplo: maíz 1960, 2.914.621 t (P_PROXY), reparto de USSR 1960: 18.702.000 t. Traza: «proxy_population:population_v0.2.0|13_residual_madre:SUN».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 839 filas en 372 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 316 de 372. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 729 | 48,6 | F_ERA (353), P_ID (313) | maíz 1960: 2.914.621 t; anclas: después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 338 | 12,5 | P_ID (198), P_BC_ENTITY (137) | maíz 1944: 1.531.727 t; anclas: después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 5.678 | 38,7 | P_BC_ENTITY (4.963), P_ID (546) | remolacha azucarera 1960: 1.483.254 t; anclas: después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 420 | 0,1 | P_NV (207), P_ID (136) | cáñamo en bruto o enriado 1960: 9.027 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 26,3 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 29,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 31,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 49,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 68,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 72,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 78,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 81,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 6,7 % (0,0 %) | 32,0 % | 0,0 % (0,0 %) | 38,9 % |
| 1950-59 | 42,2 % (0,0 %) | 22,1 % | 0,0 % (0,0 %) | 40,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 73,9 | 63,6 % | 0,0 % | P_ID |
| uva | 29,8 | 72,2 % | 0,0 % | I_FORMA |
| trigo | 27,5 | 80,5 % | 0,0 % | P_ID |
| patata | 17,8 | 44,8 % | 0,0 % | P_ID |
| tomate | 17,0 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `USOS-FORMA-SUBREGION-INESTABLE-1911` (OPEN): Usos del suelo: el relleno con la forma de la subregión cambia de año sus saltos (Polonia, Moldavia)
- A más de 10 años de una cifra (T5-T6): 38,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

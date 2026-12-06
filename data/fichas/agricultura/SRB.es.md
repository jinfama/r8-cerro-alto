# Serbia (SRB) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 58,0 % de las toneladas es observado, el 0,0 % convertido y el 30,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1890. Lo más débil: remolacha azucarera (21,4 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 11,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 4 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 33,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Europe Historical | 1890-1912 | cultivos | 0 | no gana en ninguna casilla: candidata en 134 casillas (gana otra fuente o alimenta una madre) | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA · Kingdom of Serbs, Croats and Slovenes | 1909-1928 | cultivos | 0 | no gana en ninguna casilla: candidata en 146 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1890-1912 | cultivos | 0 | no gana en ninguna casilla: candidata en 103 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) | 1890-1910 | ganado | 23 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1903-1912 | comercio | 66 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Madre «Yugoslavia (SFR/Kingdom)»: cifra impresa de producción en 93 años (1909-2005) y 85 productos; sucesores: SRB; HRV; BIH; SVN; MNE; MKD.
- Reparto de una madre impresa (T2): 834 casillas, 58,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 134.
- Ejemplo: maíz 1959, 4.274.062 t (P_ID), reparto de Yugoslavia (SFR/Kingdom) 1959: 6.670.000 t. Traza: «13_identity:AxY|13_residual_madre:YUG|14e:reparto del nivel del primer impreso de un hermano (x1.0002)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 383 filas en 253 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 111 de 253. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 2.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 834 | 58,0 | P_BC_ENTITY (389), P_ID (238) | maíz 1959: 4.274.062 t; anclas: después 2006 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 428 | 11,1 | P_BC_ENTITY (339), P_ID (78) | maíz 1919: 1.260.522 t; anclas: después 2006 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 5.046 | 30,6 | P_BC_ENTITY (4.677), P_ID (284) | remolacha azucarera 1960: 1.134.322 t; anclas: después 2006 (FAOSTAT) |
| T6 | sin ancla o solo la población | 252 | 0,3 | P_NV (148), P_ID (103) | uva 1894: 203.385 t; anclas: después 2006 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 22,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 5,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 41,4 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 29,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 55,6 % (0,0 %) | 11,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 63,2 % (0,0 %) | 11,4 % | 0,0 % (0,0 %) | 50,4 % |
| 1910-19 | 60,2 % (0,0 %) | 5,0 % | 0,0 % (0,0 %) | 11,8 % |
| 1920-29 | 67,9 % (0,0 %) | 59,2 % | 0,0 % (0,0 %) | 9,8 % |
| 1930-39 | 74,2 % (0,0 %) | 5,5 % | 10,0 % (0,0 %) | 70,3 % |
| 1940-49 | 41,6 % (0,0 %) | 4,8 % | 0,0 % (0,0 %) | 32,4 % |
| 1950-59 | 76,8 % (0,0 %) | 12,2 % | 30,0 % (0,0 %) | 78,1 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| maíz | 135,0 | 85,9 % | 0,0 % | P_BC_ENTITY |
| trigo | 68,6 | 87,3 % | 0,0 % | P_BC_ENTITY |
| ciruela y endrina | 22,9 | 18,3 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 22,1 | 3,5 % | 0,0 % | P_ID |
| uva | 20,6 | 38,3 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `CULTIVOS-FRONTERA-EPOCA-1511` (IN_PROGRESS): Cultivos: cifras en la frontera de cada época (Rumanía, Serbia, Polonia, Bulgaria, Grecia antes de 1913) a frontera de hoy; primer bloque de la versión siguient
- `CULTIVOS-SERBIA-SUNDHAUSSEN-1511` (OPEN): Fuente nueva: rendimientos por hectárea de Serbia 1867-1910 (Sundhaussen, Historische Statistik Serbiens, tablas 58-60)
- A más de 10 años de una cifra (T5-T6): 30,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

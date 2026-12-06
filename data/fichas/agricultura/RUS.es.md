# Rusia (RUS) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 58,3 % de las toneladas es observado, el 0,0 % convertido y el 21,7 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1890. Lo más débil: patata (287,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 39,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 85,4 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Anderson-Pinilla · Russia (pre-Soviet) | 1860-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 101 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| IIA (own reading v1_1) · Russia (pre-Soviet) | 1913-1913 | cultivos | 0 | no gana en ninguna casilla: candidata en 1 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Russia (pre-Soviet) | 1909-1922 | cultivos | 0 | no gana en ninguna casilla: candidata en 91 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · USSR in Europe | 1922-1925 | cultivos | 0 | no gana en ninguna casilla: candidata en 40 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) · Russia/U.S.S.R. | 1870-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 416 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| mulhall_dictionary_statistics_1899 · Russia (pre-Soviet) | 1836-1888 | cultivos | 0 | no gana en ninguna casilla: candidata en 15 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mulhall_dictionary_of_statistics` |
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 4 | entra | — |
| Anderson-Pinilla Wine | 1925-1959 | comercio | 27 | entra | `02_sources_extracted/multidomain/anderson_pinilla_global_wine_markets` |
| IIA | 1909-1922 | comercio | 131 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| MSU Dynamics (Russia) | 1896-1917 | comercio | 261 | entra | `02_sources_extracted/europe/russia/trade/msu_dynamics_comercio_exterior_rusia_1802_1917` |
| UK StatAb Foreign | 1860-1891 | comercio | 280 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |
| UK StatAb Foreign v2 | 1861-1896 | comercio | 442 | entra | `02_sources_extracted/multidomain/uk_statistical_abstract_foreign_countries` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 693 casillas, 58,3 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1956, 48.415.891 t (P_BC_ENTITY), reparto de USSR 1956: 96.000.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SUN».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 664 filas en 600 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 64 de 600. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 0.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 693 | 58,3 | P_BC_ENTITY (689), P_ID (4) | patata 1956: 48.415.891 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 598 | 20,0 | P_BC_ENTITY (588), P_ID (10) | patata 1939: 32.805.418 t; anclas: madre impresa a 1 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 6.318 | 21,7 | P_BC_ENTITY (5.546), P_ID (757) | centeno 1861: 9.736.211 t; anclas: madre impresa a 11 años, después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 0 | 0 | | |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 1,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,3 % (0,0 %) | 7,1 % | 0,0 % (0,0 %) | 92,5 % |
| 1870-79 | 16,1 % (0,0 %) | 14,0 % | 0,0 % (0,0 %) | 95,6 % |
| 1880-89 | 26,6 % (0,0 %) | 20,5 % | 0,0 % (0,0 %) | 96,4 % |
| 1890-99 | 53,3 % (0,0 %) | 60,2 % | 0,0 % (0,0 %) | 94,0 % |
| 1900-09 | 81,9 % (0,0 %) | 66,1 % | 0,0 % (0,0 %) | 91,9 % |
| 1910-19 | 58,8 % (0,0 %) | 50,4 % | 0,0 % (0,0 %) | 85,9 % |
| 1920-29 | 82,7 % (0,0 %) | 69,4 % | 0,0 % (0,0 %) | 17,2 % |
| 1930-39 | 80,1 % (0,0 %) | 58,2 % | 0,0 % (0,0 %) | 37,3 % |
| 1940-49 | 49,6 % (0,0 %) | 38,6 % | 0,0 % (0,0 %) | 20,3 % |
| 1950-59 | 82,7 % (0,0 %) | 30,8 % | 0,0 % (0,0 %) | 64,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 1.850,4 | 76,2 % | 0,0 % | P_BC_ENTITY |
| centeno | 1.397,2 | 57,0 % | 0,0 % | P_BC_ENTITY |
| trigo | 1.229,4 | 70,5 % | 0,0 % | P_BC_ENTITY |
| avena | 1.044,1 | 63,7 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 442,9 | 94,3 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `DIL-06-ANTES` (IN_PROGRESS): DIL-06 C antes de la URSS: qué total manda en 1850-1917 para Rusia, Ucrania y demás sucesores
- `IIA-ALTAS-ENTIDAD-SIN-RESOLVER` (OPEN): IIA: 17 filas de alta que ya están en la entrega con entidad sin resolver (Turquía de Europa y de Asia 1910, Libia 1909, Rusia asiática 1909-15)
- `CULTIVOS-RC9K-SIGUIENTE` (OPEN): Cultivos: la versión siguiente a la rc9m (correcciones v5, centeno de Japón, Rusia 1872 y saltos de fuente)
- A más de 10 años de una cifra (T5-T6): 21,7 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

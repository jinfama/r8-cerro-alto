# Polonia (POL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 81,7 % de las toneladas es observado, el 0,0 % convertido y el 9,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: repollo (112,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 23,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 31,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 171 | entra; además candidata en 55 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Mitchell IHS (xls edition) | 1919-1960 | cultivos | 81 | entra; además candidata en 169 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical | 1919-1960 | cultivos | 7 | entra; además candidata en 556 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| IIA | 1919-1945 | cultivos | 6 | entra; además candidata en 278 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 69 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1913-1945 | ganado | 80 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1924-1955 | ganado | 15 | entra | `02_sources_extracted/multidomain/mitchell` |
| Europe Historical Trade | 1920-1959 | comercio | 474 | entra | — |
| FAO Trade Yearbook | 1946-1959 | comercio | 162 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1933 | comercio | 184 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1958 | 1957-1957 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Reparto de una madre impresa (T2): 878 casillas, 61,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 320.
- Ejemplo: patata 1940, 36.285.199 t (F_ERA), reparto de [sin medir]. Traza: «Mitchell IHS (xls edition)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.323 filas en 592 casillas; ganan 265 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 171 casillas, 1946-1960.
  - Gana Mitchell IHS (xls edition): 81 casillas, 1945-1960.
  - Gana Europe Historical: 7 casillas, 1946-1956.
  - Gana IIA: 6 casillas, 1945-1945.
- Casillas de producción con más de una fuente (1850-1960): 532 de 592. Conflictos de más del 10 % con la ganadora: 20 casillas.
  - patata 1945: gana Mitchell IHS (xls edition) (21.870.000 t); IIA da 13.916.500 t.
  - remolacha azucarera 1948: gana Mitchell IHS (xls edition) (4.228.000 t); FAO Production Yearbook da 1.893.000 t.
  - remolacha azucarera 1947: gana Mitchell IHS (xls edition) (3.493.000 t); FAO Production Yearbook da 1.577.000 t.
- Casillas marcadas para revisar en la página (manual_review): 6.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 265 | 20,3 | O (265) | patata 1956: 38.052.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 7 | 0,0 | P_EXPMIN (7) | cono de lúpulo 1938: 2.900 t; anclas: después 1949 (FAO Production Yearbook (fao_1952)) |
| T2 | reparto de un país impreso de su época | 878 | 61,4 | P_BC_ENTITY (558), F_ERA (320) | patata 1940: 36.285.199 t; anclas: después 1945 (Mitchell IHS (C2 F2211)) |
| T3 | entre dos anclas | 36 | 0,1 | I_LIN (35), I_WAR (1) | cereales mezclados 1954: 502.000 t; anclas: antes 1950 (FAO Production Yearbook (fao_1952)), después 1955 (FAO Production Yearbook (fao_1958)) |
| T4 | un ancla a 10 años o menos | 610 | 8,5 | P_BC_ENTITY (498), P_ID (40) | patata 1939: 33.442.709 t; anclas: después 1945 (Mitchell IHS (C2 F2211)) |
| T5 | a más de 10 años, indicador probado | 6.133 | 9,7 | P_BC_ENTITY (5.859), P_ID (241) | repollo 1939: 1.447.949 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 456 | 0,1 | P_NV (424), I_NV (32) | triticale 1939: 42.866 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 33,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 17,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 87,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 87,7 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 87,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 87,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 17,4 % |
| 1910-19 | 87,9 % (0,0 %) | 3,9 % | 0,0 % (0,0 %) | 11,4 % |
| 1920-29 | 88,9 % (0,0 %) | 34,5 % | 0,0 % (0,0 %) | 56,4 % |
| 1930-39 | 81,4 % (0,0 %) | 46,6 % | 0,0 % (0,0 %) | 86,4 % |
| 1940-49 | 90,4 % (0,0 %) | 48,0 % | 0,0 % (0,0 %) | 14,2 % |
| 1950-59 | 92,8 % (0,0 %) | 63,9 % | 10,0 % (0,0 %) | 51,3 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 2.221,5 | 91,3 % | 0,0 % | P_BC_ENTITY |
| centeno | 488,5 | 91,9 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 306,4 | 90,4 % | 0,0 % | P_BC_ENTITY |
| avena | 202,0 | 91,7 % | 0,0 % | P_BC_ENTITY |
| repollo | 125,9 | 0,0 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `USOS-FORMA-SUBREGION-INESTABLE-1911` (OPEN): Usos del suelo: el relleno con la forma de la subregión cambia de año sus saltos (Polonia, Moldavia)
- `CULTIVOS-FRONTERA-EPOCA-1511` (IN_PROGRESS): Cultivos: cifras en la frontera de cada época (Rumanía, Serbia, Polonia, Bulgaria, Grecia antes de 1913) a frontera de hoy; primer bloque de la versión siguient
- `ROMANIA-FRONTERAS-ACTUALES` (OPEN): Cultivos: Rumanía antes de 1919 en fronteras actuales (hoy, territorio de la época) (y la Polonia de entreguerras en cultivos)
- A más de 10 años de una cifra (T5-T6): 9,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

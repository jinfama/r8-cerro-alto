# Luxemburgo (LUX) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 45,1 % de las toneladas es observado, el 1,2 % convertido y el 44,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1910. Lo más débil: patata (6,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 27,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 2. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1945 | cultivos | 190 | entra; además candidata en 34 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1946-1960 | cultivos | 108 | entra; además candidata en 1 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Europe Historical | 1906-1960 | cultivos | 88 | entra; además candidata en 280 casillas donde gana otra o que alimentan una madre | `01_sources_digital/europe_historical_agricultural_statistics_1802_1960` |
| FAO Production Yearbook | 1939-1959 | ganado | 96 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1910-1945 | ganado | 157 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA 1909-21 | 1911-1920 | usos del suelo | 2 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Belgium-Luxembourg (BLEU)»: cifra impresa de producción en 60 años (1901-1960) y 3 productos; sucesores: BEL; LUX.
- Reparto de una madre impresa (T2): 3 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: manzana 1951, 4.000 t (P_BC_ENTITY), reparto de Belgium-Luxembourg (BLEU) 1951: 308.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:BLX|seam_wedge|14_cuota_cunada_nivel_madre|14e:inicio, empalmada en la primera cifra de 1952 (x4.000)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 701 filas en 421 casillas; ganan 386 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 190 casillas, 1909-1945.
  - Gana FAO Production Yearbook: 108 casillas, 1946-1960.
  - Gana Europe Historical: 88 casillas, 1906-1960.
- Casillas de producción con más de una fuente (1850-1960): 280 de 421. Conflictos de más del 10 % con la ganadora: 11 casillas.
  - patata 1910: gana IIA (138.394 t); Europe Historical da 188.390 t.
  - patata 1918: gana IIA (138.919 t); Europe Historical da 188.910 t.
  - patata 1959: gana FAO Production Yearbook (159.000 t); Europe Historical da 112.200 t.
- Casillas marcadas para revisar en la página (manual_review): 3.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 386 | 45,0 | O (386) | patata 1938: 285.600 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 35 | 1,2 | P_WINE (35) | uva 1915: 40.213 t; anclas: después 1947 (FAO Production Yearbook (fao_1949)) |
| T2 | reparto de un país impreso de su época | 3 | 0,0 | P_BC_ENTITY (3) | manzana 1951: 4.000 t; anclas: madre impresa a 0 años, después 1952 (FAO Production Yearbook ()) |
| T3 | entre dos anclas | 13 | 0,1 | P_PROXY (11), I_LIN (2) | remolacha azucarera 1925: 4.120 t; anclas: antes 1920 (IIA (iia_1921)), después 1955 (EUROSTAT) |
| T4 | un ancla a 10 años o menos | 193 | 8,8 | P_BC_ENTITY (155), P_ID (36) | patata 1905: 176.640 t; anclas: después 1906 (PI_COMPILATION:EUROPE_HISTORICAL) |
| T5 | a más de 10 años, indicador probado | 4.107 | 44,6 | P_BC_ENTITY (3.850), P_ID (255) | patata 1895: 158.142 t; anclas: después 1906 (PI_COMPILATION:EUROPE_HISTORICAL) |
| T6 | sin ancla o solo la población | 380 | 0,1 | P_NV (222), P_ID (111) | maíz verde 1959: 496 t |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 34,6 % (0,2 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 81,3 % (4,6 %) | 31,4 % | 0,0 % (10,0 %) | 0,0 % |
| 1920-29 | 83,9 % (2,6 %) | 25,6 % | 0,0 % (10,0 %) | 0,0 % |
| 1930-39 | 86,6 % (3,3 %) | 52,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 88,0 % (2,3 %) | 88,5 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 94,6 % (0,0 %) | 89,3 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 17,1 | 51,3 % | 0,0 % | P_BC_ENTITY |
| avena | 4,2 | 51,8 % | 0,0 % | P_BC_ENTITY |
| trigo | 2,2 | 59,9 % | 0,0 % | P_BC_ENTITY |
| centeno | 1,8 | 35,0 % | 0,0 % | P_BC_ENTITY |
| manzana | 1,3 | 3,9 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `GANADO-CUOTAS-TARDIAS-1511` (IN_PROGRESS): Ganado: cuotas tardías de la URSS (1940-91) y de Bélgica-Luxemburgo (1961-99)
- `CULTIVOS-BEL-LUX-1961-1969` (OPEN): Cultivos: Luxemburgo 1961-1969 sigue mal (el agregado de FAOSTAT es casi Bélgica sola; trigo de Luxemburgo con 7-8,7 t/ha)
- A más de 10 años de una cifra (T5-T6): 44,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

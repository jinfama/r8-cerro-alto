# Bangladés (BGD) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 51,5 % de las toneladas es observado, el 0,0 % convertido y el 38,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: arroz (397,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 40,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 94,8 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Kurosaki South Asia agriculture | 1900-1960 | cultivos | 655 | entra | `02_sources_extracted/asia/south_asia/agriculture/kurosaki_south_asia_agriculture_tablas` |
| Mitchell IHS (xls edition) | 1953-1960 | cultivos | 8 | entra | `02_sources_extracted/multidomain/mitchell` |
| Agricultural Statistics of British India (table 14, all India) | 1892-1900 | cultivos | 0 | no gana en ninguna casilla: candidata en 17 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/asia/india/agriculture/agricultural_statistics_british_india` |
| FAO Production Yearbook | 1946-1947 | cultivos | 0 | no gana en ninguna casilla: candidata en 3 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 67 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1947-1959 | comercio | 13 | entra | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British India»: cifra impresa de producción en 64 años (1885-1948) y 31 productos; sucesores: IND; PAK; BGD; MMR.
- Madre «Pakistan (East and West)»: cifra impresa de producción en 52 años (1909-1960) y 57 productos; sucesores: PAK; BGD.
- Reparto de una madre impresa (T2): 62 casillas, 0,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 17.
- Ejemplo: trigo 1895, 76.927 t (F_ERA), reparto de British India 1895: 5.641.736 t. Traza: «Agricultural Statistics of British India (table 14, all India)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 750 filas en 750 casillas; ganan 663 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Kurosaki South Asia agriculture: 655 casillas, 1900-1960.
  - Gana Mitchell IHS (xls edition): 8 casillas, 1953-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 750. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 13.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 652 | 51,4 | O (652) | arroz 1909: 16.648.500 t; fuente: Kurosaki South Asia agriculture |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 62 | 0,1 | P_AGREGADO (45), F_ERA (17) | trigo 1895: 76.927 t; anclas: después 1901 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 582 | 10,0 | P_BC_TREND (301), P_BC_POP (149) | arroz 1897: 13.729.245 t; anclas: después 1900 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T5 | a más de 10 años, indicador probado | 576 | 28,4 | P_BC_TREND (169), P_BC_TIERRA (159) | arroz 1889: 10.516.459 t; anclas: después 1900 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T6 | sin ancla o solo la población | 5.222 | 10,1 | P_BC_POP (4.582), P_ID (600) | banana 1937: 382.814 t; anclas: después 1953 (Mitchell IHS (C6 B57)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1890-99 | 0,4 % (0,0 %) | 32,4 % | 0,0 % (0,0 %) | – |
| 1900-09 | 87,6 % (0,0 %) | 58,4 % | 0,0 % (0,0 %) | – |
| 1910-19 | 89,1 % (0,0 %) | 70,8 % | 0,0 % (0,0 %) | – |
| 1920-29 | 87,7 % (0,0 %) | 71,9 % | 0,0 % (0,0 %) | – |
| 1930-39 | 87,2 % (0,0 %) | 58,9 % | 0,0 % (0,0 %) | – |
| 1940-49 | 85,2 % (0,0 %) | 10,4 % | 0,0 % (0,0 %) | 87,8 % |
| 1950-59 | 84,0 % (0,0 %) | 79,0 % | 0,0 % (0,0 %) | 95,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 1.243,9 | 58,3 % | 0,0 % | P_BC_TIERRA |
| caña de azúcar | 327,8 | 56,1 % | 0,0 % | P_BC_POP |
| yute | 95,5 | 70,9 % | 0,0 % | P_ID |
| banana | 33,8 | 9,7 % | 0,0 % | P_ID |
| mango, guayaba y mangostán | 32,1 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 38,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

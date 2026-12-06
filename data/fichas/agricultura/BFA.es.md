# Burkina Faso (BFA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 5,3 % de las toneladas es observado, el 0,0 % convertido y el 78,6 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1960. Lo más débil: mijo (28,2 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 7,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 12,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1948-1960 | cultivos | 9 | entra; además candidata en 10 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| ICAC World Cotton Statistics | 1957-1960 | cultivos | 3 | entra; además candidata en 3 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/icac_world_cotton_statistics_tablas` |
| FAO Production Yearbook | 1946-1957 | cultivos | 0 | no gana en ninguna casilla: candidata en 37 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French Upper Volta | 1958-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 14 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 38 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Upper Volta | 1922-1932 | cultivos | 0 | no gana en ninguna casilla: candidata en 67 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1955-1959 | ganado | 4 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1939 | ganado | 74 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1959-1959 | ganado | 2 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1954-1959 | comercio | 13 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 30 casillas, 1,7 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1952, 286.842 t (P_AGREGADO), reparto de French West Africa 1952: 2.078.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 181 filas en 164 casillas; ganan 12 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 9 casillas, 1954-1960.
  - Gana ICAC World Cotton Statistics: 3 casillas, 1957-1960.
- Casillas de producción con más de una fuente (1850-1960): 15 de 164. Conflictos de más del 10 % con la ganadora: 1 casillas.
  - fibra de algodón 1960: gana ICAC World Cotton Statistics (966 t); FAO Production Yearbook · French Upper Volta da 2.000 t.
- Casillas marcadas para revisar en la página (manual_review): 5.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 54 | 3,6 | O (54) | mijo 1960: 882.000 t; fuente: Mitchell IHS (xls edition) |
| T1b | convertido de otra partida impresa | 11 | 0,0 | P_FIBRA (11) | algodón bruto 1925: 6.542 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 30 | 1,7 | P_AGREGADO (30) | boniato 1952: 286.842 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 92 | 3,0 | I_FORMA (60), I_WAR (15) | mijo 1959: 725.032 t; anclas: antes 1958 (Mitchell IHS (C2 J125)), después 1960 (Mitchell IHS (C2 J127)) |
| T4 | un ancla a 10 años o menos | 277 | 13,1 | P_BC_TREND (90), P_ID (85) | mijo 1949: 507.606 t; anclas: después 1958 (Mitchell IHS (C2 J125)) |
| T5 | a más de 10 años, indicador probado | 261 | 4,9 | P_BC_CESTA (202), P_BC_TREND (45) | boniato 1945: 160.878 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.494 | 73,7 | P_BC_POP (1.813), P_ID (579) | mijo 1947: 489.553 t; anclas: después 1958 (Mitchell IHS (C2 J125)) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,1 % |
| 1920-29 | 6,7 % (0,3 %) | 22,5 % | 0,0 % (0,0 %) | 0,2 % |
| 1930-39 | 3,3 % (0,0 %) | 38,3 % | 0,0 % (0,0 %) | 31,8 % |
| 1940-49 | 6,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,8 % |
| 1950-59 | 14,0 % (0,0 %) | 5,1 % | 0,0 % (0,0 %) | 46,9 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| mijo | 33,4 | 4,4 % | 0,0 % | P_ID |
| sorgo | 12,5 | 0,0 % | 0,0 % | P_BC_POP |
| boniato | 11,1 | 12,7 % | 0,0 % | P_ID |
| caña de azúcar | 3,4 | 0,0 % | 0,0 % | P_NV |
| cacahuete con cáscara | 2,9 | 21,9 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `CULTIVOS-CIV-ALTO-VOLTA-1511` (OPEN): Cultivos: mirar si Costa de Marfil 1933-47 lleva el Alto Volta (doble cuenta con Burkina Faso)
- A más de 10 años de una cifra (T5-T6): 78,6 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

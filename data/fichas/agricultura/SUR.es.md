# Surinam (SUR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 21,8 % de las toneladas es observado, el 0,0 % convertido y el 65,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (6,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 3,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 21,6 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1909-1960 | cultivos | 52 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 9 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Dutch Guiana | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 111 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Dutch Guiana | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 146 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1945-1959 | ganado | 50 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | ganado | 229 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 84 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1911-1938 | comercio | 104 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Samper & Fernando (2003) | 1864-1932 | comercio | 25 | entra | `02_sources_extracted/multidomain/clarence_smith_topik_global_coffee_economy_2003` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 2 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1946, 1.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 318 filas en 278 casillas; ganan 52 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 52 casillas, 1909-1960.
- Casillas de producción con más de una fuente (1850-1960): 40 de 278. Conflictos de más del 10 % con la ganadora: 4 casillas.
  - arroz 1927: gana Mitchell IHS (xls edition) (15.000 t); IIA · Dutch Guiana da 1.116 t.
  - arroz 1929: gana Mitchell IHS (xls edition) (24.000 t); IIA · Dutch Guiana da 17.668 t.
  - arroz 1928: gana Mitchell IHS (xls edition) (18.000 t); IIA · Dutch Guiana da 13.107 t.
- Casillas marcadas para revisar en la página (manual_review): 28.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 269 | 21,8 | O (269) | caña de azúcar 1959: 157.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 2 | 0,0 | P_AGREGADO (2) | limón y lima 1946: 1.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 41 | 3,5 | I_LIN (16), P_PROXY (11) | caña de azúcar 1957: 115.000 t; anclas: antes 1956 ([sin medir]), después 1958 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 297 | 9,6 | P_ID (93), P_BC_POP (85) | caña de azúcar 1939: 120.100 t; anclas: después 1949 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 268 | 56,4 | P_BC_POP (133), P_ID (87) | caña de azúcar 1931: 141.735 t; anclas: después 1949 ([sin medir]) |
| T6 | sin ancla o solo la población | 2.475 | 8,6 | P_BC_POP (1.608), P_ID (849) | coco con cáscara 1945: 5.106 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,2 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,6 % (0,0 %) | 0,5 % | 0,0 % (0,0 %) | 0,3 % |
| 1910-19 | 7,4 % (0,0 %) | 5,2 % | 0,0 % (0,0 %) | 9,4 % |
| 1920-29 | 12,2 % (0,0 %) | 6,0 % | 0,0 % (0,0 %) | 45,6 % |
| 1930-39 | 20,1 % (0,0 %) | 6,4 % | 0,0 % (0,0 %) | 71,8 % |
| 1940-49 | 37,2 % (0,0 %) | 8,0 % | 0,0 % (0,0 %) | 15,2 % |
| 1950-59 | 72,0 % (0,0 %) | 2,7 % | 0,0 % (0,0 %) | 34,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 8,6 | 6,1 % | 0,0 % | P_ID |
| arroz | 1,7 | 93,8 % | 0,0 % | P_BC_POP |
| coco con cáscara | 0,4 | 0,0 % | 0,0 % | P_BC_POP |
| naranja | 0,4 | 88,8 % | 0,0 % | P_ID |
| mandioca | 0,4 | 6,6 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 65,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

# Israel (ISR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 43,5 % de las toneladas es observado, el 0,2 % convertido y el 46,2 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1930. Lo más débil: trigo (3,1 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 50,5 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 1 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 26,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 257 | entra; además candidata en 46 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 201 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1925-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 74 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) · Israel/ Palestine | 1948-1949 | cultivos | 0 | no gana en ninguna casilla: candidata en 2 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1936-1959 | ganado | 95 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 99 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1920-1946 | ganado | 3 | entra | `02_sources_extracted/multidomain/mitchell` |
| FAO Trade Yearbook | 1946-1959 | comercio | 111 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1922-1938 | comercio | 190 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Anuario FAO 1955 | 1954-1954 | usos del suelo | 1 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 281 casillas, 17,5 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 268.
- Ejemplo: naranja 1947, 343.479 t (F_ERA), reparto de [sin medir]. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 580 filas en 544 casillas; ganan 257 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 257 casillas, 1948-1960.
- Casillas de producción con más de una fuente (1850-1960): 36 de 544. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 2.157.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 245 | 26,0 | O (245) | naranja 1958: 497.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 6 | 0,2 | P_FIBRA (6) | algodón bruto 1960: 28.742 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 281 | 17,5 | F_ERA (268), P_AGREGADO (13) | naranja 1947: 343.479 t; anclas: después 1948 (FAO Production Yearbook (fao_1949)) |
| T3 | entre dos anclas | 14 | 0,1 | I_LIN (14) | aceituna 1952: 14.000 t; anclas: antes 1951 (FAO Production Yearbook (fao_1953)), después 1953 (FAO Production Yearbook (fao_1955)) |
| T4 | un ancla a 10 años o menos | 605 | 10,0 | P_BC_TREND (270), P_BC_POP (140) | naranja 1938: 201.844 t; anclas: después 1948 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 362 | 3,5 | P_BC_TREND (135), P_BC_ANALOG (87) | sandía 1950: 38.598 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 6.591 | 42,7 | P_BC_POP (4.361), P_ID (1.798) | trigo 1921: 66.964 t; anclas: después 1948 (FAO Production Yearbook (fao_1949)) |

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
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 38,2 % (0,0 %) | 41,0 % | 0,0 % (0,0 %) | 51,2 % |
| 1930-39 | 55,0 % (0,0 %) | 53,4 % | 0,0 % (0,0 %) | 83,1 % |
| 1940-49 | 53,8 % (0,0 %) | 84,0 % | 0,0 % (0,0 %) | 7,2 % |
| 1950-59 | 71,8 % (0,5 %) | 99,2 % | 10,0 % (0,0 %) | 13,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| naranja | 9,0 | 74,9 % | 0,0 % | P_BC_POP |
| trigo | 5,2 | 41,6 % | 0,0 % | P_ID |
| tomate | 2,4 | 27,8 % | 0,0 % | P_BC_POP |
| cebada | 2,0 | 91,4 % | 0,0 % | P_ID |
| sandía | 1,9 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `CULTIVOS-PAGINAS-FUENTES-1511` (OPEN): Fuentes, después del martes: tres cifras de cultivos a la página (ISR cebada 1946-48, ARG lino de fibra 1913, NGA batata 1950)
- `CULTIVOS-ACEITUNA-ES-ACEITE` (OPEN): Cultivos: la aceituna de Túnez 1911-1959 (y algunos años de Argelia, Turquía, Siria e Israel) es la cifra del aceite
- A más de 10 años de una cifra (T5-T6): 46,2 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

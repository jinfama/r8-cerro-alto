# Territorios Palestinos (PSE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 11,6 % de las toneladas es observado, el 0,0 % convertido y el 88,4 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: tomate (3,0 Mt sumadas en T5-T6).
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook · Palestine (FAOSTAT modern) | 1946-1947 | cultivos | 0 | no gana en ninguna casilla: candidata en 27 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA · Palestine (FAOSTAT modern) | 1922-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 201 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) · Palestine (FAOSTAT modern) | 1925-1947 | cultivos | 0 | no gana en ninguna casilla: candidata en 63 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 268 casillas, 11,6 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 268.
- Ejemplo: naranja 1947, 103.521 t (F_ERA), reparto de [sin medir]. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 291 filas en 268 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 23 de 268. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 25.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 268 | 11,6 | F_ERA (268) | naranja 1947: 103.521 t; anclas: después 1994 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 0 | 0 | | |
| T5 | a más de 10 años, indicador probado | 286 | 17,1 | P_ID (72), P_BC_POP (72) | naranja 1956: 142.872 t; anclas: después 1994 (FAOSTAT) |
| T6 | sin ancla o solo la población | 7.802 | 71,4 | P_BC_POP (6.075), P_ID (1.648) | tomate 1960: 75.687 t; anclas: después 1994 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 24,6 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 37,1 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 26,4 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 0,0 % (0,0 %) | – | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| naranja | 3,0 | 22,6 % | 0,0 % | P_BC_POP |
| tomate | 3,0 | 0,0 % | 0,0 % | P_ID |
| pepino y pepinillo | 1,7 | 0,0 % | 0,0 % | P_BC_POP |
| trigo | 1,5 | 32,6 % | 0,0 % | P_ID |
| calabaza y calabacín | 1,0 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 88,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

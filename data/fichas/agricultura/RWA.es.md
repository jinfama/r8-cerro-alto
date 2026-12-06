# Ruanda (RWA) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 16,1 % de las toneladas es observado, el 0,0 % convertido y el 78,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: banana (49,6 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 25,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 211 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · Belgian Ruanda-Urundi | 1946-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 218 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1930-1937 | cultivos | 0 | no gana en ninguna casilla: candidata en 51 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · Belgian Ruanda-Urundi | 1930-1937 | cultivos | 0 | no gana en ninguna casilla: candidata en 55 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1929-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 6 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| Mitchell IHS (xls edition) · Ruanda-Urundi | 1929-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 75 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Ruanda-Urundi»: cifra impresa de producción en 25 años (1929-1961) y 35 productos; sucesores: RWA; BDI.
- Reparto de una madre impresa (T2): 204 casillas, 16,1 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1954, 1.066.981 t (P_AGREGADO), reparto de Ruanda-Urundi 1954: 1.964.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 616 filas en 279 casillas; ganan 0 (las demás quedan como candidatas o son la madre de un reparto).
- Casillas de producción con más de una fuente (1850-1960): 268 de 279. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 8.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 204 | 16,1 | P_AGREGADO (204) | boniato 1954: 1.066.981 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 127 | 5,4 | P_BC_POP (32), P_ID (25) | banana 1960: 986.976 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 647 | 16,7 | P_ID (205), P_BC_ANALOG (203) | banana 1939: 556.457 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 3.634 | 61,8 | P_BC_POP (2.809), P_ID (615) | banana 1938: 672.023 t; anclas: después 1961 (FAOSTAT) |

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
| 1920-29 | 0,1 % (0,0 %) | 47,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 3,2 % (0,0 %) | 71,2 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 30,0 % (0,0 %) | 21,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 66,2 % (0,0 %) | 67,3 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| banana | 56,2 | 0,9 % | 0,0 % | P_ID |
| boniato | 27,9 | 35,7 % | 0,0 % | P_BC_POP |
| plátano macho | 12,1 | 0,0 % | 0,0 % | P_BC_POP |
| sorgo | 10,4 | 21,4 % | 0,0 % | P_BC_POP |
| mandioca | 8,3 | 63,1 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 78,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

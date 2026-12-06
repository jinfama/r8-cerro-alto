# Guinea (GIN) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 6,9 % de las toneladas es observado, el 0,0 % convertido y el 75,4 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: fruto de palma (32,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 13,3 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 72,1 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Mitchell IHS (xls edition) | 1922-1960 | cultivos | 19 | entra; además candidata en 7 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1946-1960 | cultivos | 13 | entra; además candidata en 36 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook · French Guinea | 1954-1958 | cultivos | 0 | no gana en ninguna casilla: candidata en 6 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1918-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 24 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| IIA · French Guinea | 1920-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 113 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1952-1955 | ganado | 3 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 136 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1944-1959 | ganado | 39 | entra | `02_sources_extracted/multidomain/mitchell` |
| ACTD 2.0 (Frankema & Meier zu Selhausen) | 1892-1956 | comercio | 109 | entra | `01_sources_digital/actd_african_commodity_trade` |
| FAO Trade Yearbook | 1957-1959 | comercio | 20 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 221 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «French West Africa»: cifra impresa de producción en 32 años (1918-1960) y 45 productos; sucesores: SEN; MLI; GIN; CIV; NER; BFA; BEN; MRT.
- Reparto de una madre impresa (T2): 18 casillas, 1,9 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: boniato 1952, 734.811 t (P_AGREGADO), reparto de French West Africa 1952: 2.078.000 t. Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 218 filas en 202 casillas; ganan 32 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Mitchell IHS (xls edition): 19 casillas, 1922-1958.
  - Gana FAO Production Yearbook: 13 casillas, 1959-1960.
- Casillas de producción con más de una fuente (1850-1960): 16 de 202. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 16.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 112 | 5,1 | O (112) | arroz 1927: 1.000.000 t; fuente: IIA |
| T1b | convertido de otra partida impresa | 10 | 0,0 | P_FIBRA (10) | algodón bruto 1926: 1.388 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 18 | 1,9 | P_AGREGADO (18) | boniato 1952: 734.811 t; anclas: después 1960 (FAO Production Yearbook (fao_1961)) |
| T3 | entre dos anclas | 113 | 1,6 | I_FORMA (48), I_BRIDGE (28) | arroz 1921: 591.865 t; anclas: antes 1920 ([sin medir]), después 1926 ([sin medir]) |
| T4 | un ancla a 10 años o menos | 314 | 16,1 | P_BC_POP (102), P_BC_TREND (83) | arroz 1925: 912.801 t; anclas: antes 1920 ([sin medir]), después 1926 ([sin medir]) |
| T5 | a más de 10 años, indicador probado | 436 | 9,1 | P_BC_CESTA (202), P_BC_POP (145) | fruto de palma 1950: 549.498 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 2.852 | 66,3 | P_BC_POP (2.318), P_ID (361) | fruto de palma 1945: 520.842 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,9 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 36,1 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 37,9 % |
| 1920-29 | 15,8 % (0,0 %) | 25,6 % | 0,0 % (0,0 %) | 89,2 % |
| 1930-39 | 10,6 % (0,0 %) | 23,3 % | 0,0 % (0,0 %) | 95,1 % |
| 1940-49 | 15,6 % (0,0 %) | 22,4 % | 0,0 % (0,0 %) | 70,0 % |
| 1950-59 | 14,3 % (0,0 %) | 27,8 % | 0,0 % (0,0 %) | 93,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| arroz | 41,5 | 20,9 % | 0,0 % | P_ID |
| fruto de palma | 38,0 | 0,0 % | 0,0 % | P_BC_POP |
| boniato | 29,3 | 12,5 % | 0,0 % | P_BC_POP |
| mandioca | 25,2 | 0,0 % | 0,0 % | P_BC_POP |
| plátano macho | 8,6 | 0,0 % | 0,0 % | P_BC_CESTA |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 75,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

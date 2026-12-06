# Trinidad y Tobago (TTO) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 45,4 % de las toneladas es observado, el 8,6 % convertido y el 23,8 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1920. Lo más débil: caña de azúcar (11,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 1,9 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 53,5 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| FAO Production Yearbook | 1946-1960 | cultivos | 106 | entra; además candidata en 12 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1945 | cultivos | 82 | entra; además candidata en 27 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1894-1960 | cultivos | 44 | entra; además candidata en 22 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/mitchell` |
| FAO Production Yearbook | 1938-1957 | ganado | 34 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1944 | ganado | 166 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 85 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 219 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1850-1957 | comercio | 91 | entra | `02_sources_extracted/multidomain/mitchell` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 6 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: limón y lima 1950, 2.000 t (P_AGREGADO), reparto de un agregado impreso (paso 02e). Traza: «FAO Production Yearbook».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 293 filas en 244 casillas; ganan 232 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana FAO Production Yearbook: 106 casillas, 1946-1960.
  - Gana IIA: 82 casillas, 1910-1945.
  - Gana Mitchell IHS (xls edition): 44 casillas, 1894-1945.
- Casillas de producción con más de una fuente (1850-1960): 49 de 244. Conflictos de más del 10 % con la ganadora: 25 casillas.
  - cacao en grano 1933: gana IIA (12.200 t); Mitchell IHS (xls edition) da 22.000 t.
  - cacao en grano 1931: gana IIA (18.970 t); Mitchell IHS (xls edition) da 27.000 t.
  - cacao en grano 1937: gana IIA (19.200 t); Mitchell IHS (xls edition) da 12.000 t.
- Casillas marcadas para revisar en la página (manual_review): 29.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 225 | 45,4 | O (225) | caña de azúcar 1959: 2.243.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 28 | 8,6 | P_BC_AZUCAR (28) | caña de azúcar 1886: 394.164 t; anclas: después 1922 (IIA (iia_1925)) |
| T2 | reparto de un país impreso de su época | 6 | 0,0 | P_AGREGADO (6) | limón y lima 1950: 2.000 t; anclas: después 1961 (FAOSTAT) |
| T3 | entre dos anclas | 57 | 13,4 | I_LIN (23), P_PROXY (17) | caña de azúcar 1960: 2.332.590 t; anclas: antes 1959 (FAO Production Yearbook (fao_1961)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 403 | 8,8 | P_BC_POP (197), P_ID (89) | caña de azúcar 1945: 705.088 t; anclas: antes 1944 (IIA (iia_1945)), después 1946 (FAO Production Yearbook (fao_1949)) |
| T5 | a más de 10 años, indicador probado | 538 | 16,0 | P_BC_POP (187), P_ID (169) | caña de azúcar 1910: 494.810 t; anclas: después 1922 (IIA (iia_1925)) |
| T6 | sin ancla o solo la población | 3.486 | 7,7 | P_BC_POP (3.082), P_ID (401) | coco con cáscara 1950: 85.541 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (55,6 %) | 0,0 % | 0,0 % (0,0 %) | 82,3 % |
| 1860-69 | 0,0 % (56,4 %) | 0,0 % | 0,0 % (0,0 %) | 79,2 % |
| 1870-79 | 0,0 % (69,5 %) | 0,0 % | 0,0 % (0,0 %) | 77,9 % |
| 1880-89 | 0,0 % (59,0 %) | 0,0 % | 0,0 % (0,0 %) | 71,2 % |
| 1890-99 | 1,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 69,6 % |
| 1900-09 | 3,5 % (0,0 %) | 0,3 % | 0,0 % (0,0 %) | 58,4 % |
| 1910-19 | 4,6 % (0,0 %) | 3,6 % | 0,0 % (0,0 %) | 60,5 % |
| 1920-29 | 55,1 % (0,0 %) | 4,7 % | 0,0 % (0,0 %) | 58,4 % |
| 1930-39 | 70,6 % (0,0 %) | 1,5 % | 0,0 % (0,0 %) | 58,0 % |
| 1940-49 | 71,9 % (0,0 %) | 3,0 % | 0,0 % (0,0 %) | 32,8 % |
| 1950-59 | 77,2 % (0,0 %) | 1,4 % | 0,0 % (0,0 %) | 44,5 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 67,5 | 49,8 % | 10,1 % | P_ID |
| coco con cáscara | 4,8 | 0,0 % | 0,0 % | P_BC_POP |
| cacao en grano | 1,3 | 80,5 % | 0,0 % | P_BC_POP |
| copra | 0,8 | 23,5 % | 0,0 % | P_BC_POP |
| otras frutas n.c.o.p. | 0,7 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 23,8 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

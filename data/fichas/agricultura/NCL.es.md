# Nueva Caledonia (NCL) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 8,5 % de las toneladas es observado, el 0,0 % convertido y el 67,3 % está a más de 10 años de una cifra (T5-T6). Lo observado no llega a la mitad en ninguna década. Lo más débil: coco con cáscara (0,9 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 24,6 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 49,7 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1922-1945 | cultivos | 82 | entra; además candidata en 5 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1937-1960 | cultivos | 52 | entra; además candidata en 2 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| FAO Production Yearbook | 1945-1959 | ganado | 44 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1921-1945 | ganado | 96 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Trade Yearbook | 1946-1959 | comercio | 33 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| IIA | 1909-1938 | comercio | 277 | entra | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Sin madres ni fronteras de época en los cultivos.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 141 filas en 141 casillas; ganan 134 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 82 casillas, 1922-1945.
  - Gana FAO Production Yearbook: 52 casillas, 1937-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 141. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 13.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 114 | 8,5 | O (114) | patata 1946: 23.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 5 | 0,0 | P_FIBRA (5) | algodón bruto 1930: 458 t |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 43 | 4,0 | I_LIN (16), I_BRIDGE (14) | boniato 1953: 15.000 t; anclas: antes 1952 (FAO Production Yearbook (fao_1953)), después 1958 (FAO Production Yearbook (fao_1961)) |
| T4 | un ancla a 10 años o menos | 195 | 20,2 | P_BC_POP (124), P_ID (28) | coco con cáscara 1960: 22.600 t; anclas: después 1961 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 272 | 5,9 | P_BC_CESTA (198), P_BC_TIERRA (37) | ñame 1950: 6.038 t; anclas: después 1961 (FAOSTAT) |
| T6 | sin ancla o solo la población | 1.916 | 61,4 | P_BC_POP (1.878), P_NV (23) | coco con cáscara 1950: 17.650 t; anclas: después 1961 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 3,0 % |
| 1910-19 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 28,7 % |
| 1920-29 | 2,3 % (0,2 %) | 18,2 % | 0,0 % (0,0 %) | 70,1 % |
| 1930-39 | 9,3 % (0,2 %) | 73,3 % | 0,0 % (0,0 %) | 88,3 % |
| 1940-49 | 20,6 % (0,0 %) | 64,8 % | 0,0 % (0,0 %) | 27,0 % |
| 1950-59 | 15,1 % (0,0 %) | 48,6 % | 0,0 % (0,0 %) | 88,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| coco con cáscara | 1,1 | 0,0 % | 0,0 % | P_BC_POP |
| boniato | 0,3 | 12,7 % | 0,0 % | P_BC_POP |
| copra | 0,2 | 19,6 % | 0,0 % | P_BC_POP |
| ñame | 0,2 | 0,0 % | 0,0 % | P_BC_CESTA |
| banana | 0,1 | 0,0 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `GANADO-EMPALMES-ESCALA-1511` (OPEN): Ganado: tres empalmes antiguos de más de ×3, series con cambio de escala a mitad, 9 cifras dudosas y Nueva Caledonia
- A más de 10 años de una cifra (T5-T6): 67,3 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

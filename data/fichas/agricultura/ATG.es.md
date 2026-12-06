# Antigua y Barbuda (ATG) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 15,8 % de las toneladas es observado, el 0,8 % convertido y el 44,5 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1950. Lo más débil: caña de azúcar (6,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 0,0 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 0,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| IIA | 1909-1939 | cultivos | 47 | entra; además candidata en 25 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| FAO Production Yearbook | 1949-1955 | cultivos | 7 | entra | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British West Indies»: cifra impresa de producción en 22 años (1939-1960) y 6 productos; sucesores: JAM; TTO; BRB; LCA; VCT; GRD; DMA; ATG; KNA.
- Reparto de una madre impresa (T2): 0 casillas, 0,0 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 79 filas en 79 casillas; ganan 54 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana IIA: 47 casillas, 1909-1938.
  - Gana FAO Production Yearbook: 7 casillas, 1949-1955.
- Casillas de producción con más de una fuente (1850-1960): 0 de 79. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 7.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 14 | 15,8 | O (14) | caña de azúcar 1951: 293.000 t; fuente: FAO Production Yearbook |
| T1b | convertido de otra partida impresa | 25 | 0,8 | P_FIBRA (24), P_BC_AZUCAR (1) | caña de azúcar 1918: 117.171 t; anclas: después 1922 (IIA (iia_1925)) |
| T2 | reparto de un país impreso de su época | 0 | 0 | | |
| T3 | entre dos anclas | 17 | 21,7 | I_LIN (9), I_WAR (8) | caña de azúcar 1956: 273.000 t; anclas: antes 1955 (FAO Production Yearbook (fao_1958)), después 1961 (FAOSTAT) |
| T4 | un ancla a 10 años o menos | 232 | 17,2 | P_BC_TREND (90), P_ID (49) | caña de azúcar 1946: 231.633 t; anclas: antes 1932 (IIA (iia_1933)), después 1949 (FAO Production Yearbook (fao_1952)) |
| T5 | a más de 10 años, indicador probado | 369 | 2,1 | P_ID (312), P_BC_TREND (45) | caña de azúcar 1910: 105.463 t; anclas: después 1922 (IIA (iia_1925)) |
| T6 | sin ancla o solo la población | 2.451 | 42,5 | P_BC_POP (1.738), P_NV (404) | caña de azúcar 1891: 105.346 t; anclas: después 1922 (IIA (iia_1925)) |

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
| 1910-19 | 0,0 % (11,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 38,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1930-39 | 22,4 % (0,1 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1940-49 | 11,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1950-59 | 56,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 14,6 | 16,3 % | 0,8 % | P_ID |
| otras frutas tropicales n.c.o.p. | 0,4 | 0,0 % | 0,0 % | P_BC_POP |
| algodón bruto | 0,0 | 0,0 % | 22,9 % | P_ID |
| boniato | 0,0 | 0,0 % | 0,0 % | P_BC_POP |
| sandía | 0,0 | 0,0 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- Ninguna tarea abierta nombra este país en TASKS.json.
- A más de 10 años de una cifra (T5-T6): 44,5 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

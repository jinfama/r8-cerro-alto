# Pakistán (PAK) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 59,5 % de las toneladas es observado, el 3,2 % convertido y el 30,4 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1900. Lo más débil: trigo (47,7 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 45,2 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 33,2 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| Kurosaki South Asia agriculture | 1900-1960 | cultivos | 664 | entra; además candidata en 62 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/asia/south_asia/agriculture/kurosaki_south_asia_agriculture_tablas` |
| FAO Production Yearbook | 1946-1960 | cultivos | 1 | entra; además candidata en 280 casillas donde gana otra o que alimentan una madre | `02_sources_extracted/multidomain/fao_yearbook_food_agricultural_statistics` |
| Agricultural Statistics of British India (table 14, all India) | 1892-1900 | cultivos | 0 | no gana en ninguna casilla: candidata en 9 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/asia/india/agriculture/agricultural_statistics_british_india` |
| IIA | 1909-1945 | cultivos | 0 | no gana en ninguna casilla: candidata en 67 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/iia_annuaire_statistique_agricole` |
| Mitchell IHS (xls edition) | 1947-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 107 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/mitchell` |
| USDA Statistics Cotton (tabla_v2) | 1945-1960 | cultivos | 0 | no gana en ninguna casilla: candidata en 32 casillas (gana otra fuente o alimenta una madre) | `02_sources_extracted/multidomain/usda_statistics_cotton_1920_1973` |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «British India»: cifra impresa de producción en 64 años (1885-1948) y 31 productos; sucesores: IND; PAK; BGD; MMR.
- Madre «Pakistan (East and West)»: cifra impresa de producción en 52 años (1909-1960) y 57 productos; sucesores: PAK; BGD.
- Reparto de una madre impresa (T2): 9 casillas, 1,4 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 9.
- Ejemplo: trigo 1894, 1.808.908 t (F_ERA), reparto de British India 1894: 7.338.968 t. Traza: «Agricultural Statistics of British India (table 14, all India)».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 1.222 filas en 886 casillas; ganan 665 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana Kurosaki South Asia agriculture: 664 casillas, 1900-1960.
  - Gana FAO Production Yearbook: 1 casillas, 1955-1955.
- Casillas de producción con más de una fuente (1850-1960): 224 de 886. Conflictos de más del 10 % con la ganadora: 96 casillas.
  - arroz 1960: gana Kurosaki South Asia agriculture (1.545.000 t); FAO Production Yearbook da 16.053.000 t.
  - arroz 1959: gana Kurosaki South Asia agriculture (1.492.500 t); Mitchell IHS (xls edition) da 14.424.000 t.
  - arroz 1953: gana Kurosaki South Asia agriculture (1.381.500 t); FAO Production Yearbook da 13.940.000 t.
- Casillas marcadas para revisar en la página (manual_review): 24.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 604 | 58,1 | O (604) | caña de azúcar 1959: 12.490.000 t; fuente: Kurosaki South Asia agriculture |
| T1b | convertido de otra partida impresa | 61 | 3,2 | P_FIBRA (61) | algodón bruto 1936: 1.044.000 t; anclas: después 1961 (FAOSTAT) |
| T2 | reparto de un país impreso de su época | 9 | 1,4 | F_ERA (9) | trigo 1894: 1.808.908 t; anclas: después 1901 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 621 | 6,8 | P_BC_TREND (255), P_BC_POP (143) | caña de azúcar 1898: 1.498.939 t; anclas: después 1901 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T5 | a más de 10 años, indicador probado | 488 | 12,8 | P_BC_POP (157), P_BC_TREND (138) | caña de azúcar 1890: 1.330.654 t; anclas: después 1901 (SCHOLAR_COMPILATION:Kurosaki-2011) |
| T6 | sin ancla o solo la población | 6.079 | 17,7 | P_BC_POP (3.740), P_NV (1.274) | caña de azúcar 1885: 1.105.501 t; anclas: después 1901 (SCHOLAR_COMPILATION:Kurosaki-2011) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1860-69 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1870-79 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1880-89 | 0,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | – |
| 1890-99 | 19,5 % (0,0 %) | 29,5 % | 0,0 % (0,0 %) | – |
| 1900-09 | 79,5 % (1,9 %) | 73,3 % | 0,0 % (0,0 %) | – |
| 1910-19 | 82,6 % (2,6 %) | 86,4 % | 0,0 % (0,0 %) | – |
| 1920-29 | 80,8 % (3,8 %) | 86,0 % | 0,0 % (0,0 %) | – |
| 1930-39 | 77,2 % (6,5 %) | 68,3 % | 0,0 % (0,0 %) | – |
| 1940-49 | 79,5 % (5,7 %) | 9,7 % | 0,0 % (0,0 %) | 29,0 % |
| 1950-59 | 80,9 % (4,6 %) | 83,0 % | 0,0 % (0,0 %) | 34,8 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| caña de azúcar | 266,2 | 78,6 % | 0,0 % | P_BC_POP |
| trigo | 241,3 | 79,7 % | 0,0 % | P_BC_POP |
| arroz | 103,6 | 64,1 % | 0,0 % | P_BC_POP |
| algodón bruto | 39,7 | 0,0 % | 76,9 % | P_ID |
| maíz | 37,4 | 61,2 % | 0,0 % | P_BC_POP |

## 7. Limitaciones y pendientes

- `GANADO-PAK-VACUNO-1956` (OPEN): Ganado: vacuno de Pakistán 1956-59 por debajo de 1955 y de FAOSTAT 1961 (diferencia de fuente)
- `OLIVAR-ACEITE-CHN-PAK` (OPEN): Cultivos: publicar el aceite de oliva como producto derivado y añadir China y Pakistán a la aceituna (lo pide el olivar)
- A más de 10 años de una cifra (T5-T6): 30,4 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

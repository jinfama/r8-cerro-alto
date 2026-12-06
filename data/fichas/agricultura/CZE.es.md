# Chequia (CZE) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 82,7 % de las toneladas es observado, el 0,0 % convertido y el 6,9 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: remolacha azucarera (35,3 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 11,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 31,3 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| CZSO Czech agriculture 1918-2024 | 1918-1960 | cultivos | 879 | entra | `02_sources_extracted/europe/czech_republic/agriculture/czso_czech_agriculture_statistics_1918_2024` |
| CZSO Czech agriculture 1918-2024 | 1921-1959 | ganado | 109 | entra | `02_sources_extracted/europe/czech_republic/agriculture/czso_czech_agriculture_statistics_1918_2024` |

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Czechoslovakia»: cifra impresa de producción en 97 años (1914-2010) y 74 productos; sucesores: CZE; SVK.
- Reparto de una madre impresa (T2): 739 casillas, 50,7 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: patata 1939, 9.276.055 t (P_ID), reparto de Czechoslovakia 1939: 9.971.200 t. Traza: «13_identity:AxY|13_residual_madre:CSK».

## 4. Deduplicación

- Candidatas históricas en la capa de fuentes: 879 filas en 879 casillas; ganan 879 (las demás quedan como candidatas o son la madre de un reparto).
  - Gana CZSO Czech agriculture 1918-2024: 879 casillas, 1918-1960.
- Casillas de producción con más de una fuente (1850-1960): 0 de 879. Conflictos de más del 10 % con la ganadora: 0 casillas.
- Casillas marcadas para revisar en la página (manual_review): 46.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 879 | 32,0 | O (879) | patata 1937: 9.331.738 t; fuente: CZSO Czech agriculture 1918-2024 |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 739 | 50,7 | P_BC_ENTITY (579), P_ID (155) | patata 1939: 9.276.055 t; anclas: antes 1938 (NATIONAL_OFFICIAL:CZE:CZSO), después 1945 (NATIONAL_OFFICIAL:CZE:CZSO) |
| T3 | entre dos anclas | 74 | 0,1 | I_WAR (41), I_FORMA (18) | repollo 1939: 335.524 t; anclas: antes 1938 (NATIONAL_OFFICIAL:CZE:CZSO), después 1945 (NATIONAL_OFFICIAL:CZE:CZSO) |
| T4 | un ancla a 10 años o menos | 584 | 10,2 | P_BC_ENTITY (438), P_ID (146) | patata 1867: 6.709.233 t; anclas: madre impresa a 1 años, después 1920 (NATIONAL_OFFICIAL:CZE:CZSO) |
| T5 | a más de 10 años, indicador probado | 5.327 | 6,9 | P_BC_ENTITY (4.660), P_ID (666) | remolacha azucarera 1858: 4.025.788 t; anclas: madre impresa a 11 años, después 1920 (NATIONAL_OFFICIAL:CZE:CZSO) |
| T6 | sin ancla o solo la población | 117 | 0,0 | P_NV (111), I_NV (6) | cáñamo en bruto o enriado 1921: 4.441 t; anclas: después 2011 (FAOSTAT) |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 24,8 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 15,9 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 93,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 93,5 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 93,6 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 93,1 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 17,9 % |
| 1910-19 | 90,2 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 6,5 % |
| 1920-29 | 97,1 % (0,0 %) | 4,7 % | 0,0 % (0,0 %) | 45,5 % |
| 1930-39 | 97,0 % (0,0 %) | 18,9 % | 0,0 % (0,0 %) | 75,2 % |
| 1940-49 | 95,1 % (0,0 %) | 58,6 % | 0,0 % (0,0 %) | 33,3 % |
| 1950-59 | 97,3 % (0,0 %) | 44,1 % | 0,0 % (0,0 %) | 64,2 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 707,5 | 87,3 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 501,7 | 84,7 % | 0,0 % | P_BC_ENTITY |
| centeno | 80,0 | 92,9 % | 0,0 % | P_ID |
| trigo | 71,5 | 90,4 % | 0,0 % | P_BC_ENTITY |
| avena | 66,4 | 93,1 % | 0,0 % | P_ID |

## 7. Limitaciones y pendientes

- `USOS-SUCESORES-CSK` (OPEN): Usos del suelo y cultivos: Chequia (y Eslovaquia) antes de 1918, con la guía de Checoslovaquia sin reparto impreso
- A más de 10 años de una cifra (T5-T6): 6,9 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

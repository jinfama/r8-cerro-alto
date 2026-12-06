# Ucrania (UKR) · ficha de país

> **Borrador sin revisar por el autor.** Texto generado por un programa a partir de los datos publicados; Juan Infante-Amate no lo ha leído ni aprobado todavía.

> Material suplementario del documento metodológico de `agriculture_historical`. Generada por `methodology/_build/fichas_pais/code/fichas.py` el 2026-12-06 desde lo publicado: cultivos 2026-12-06_344879401683_ac3beeb6b4, ganado 2026-12-06_b5c7421f34d4, usos del suelo v3.2_2026-11-15_pub, comercio directo 2026-11-16_478239d8b64e. No se edita a mano: se regenera.

Observado = impreso (T1) + reparto de un país impreso de su época (T2) (criterio del autor, 17-nov-2026); lo convertido (T1b) va aparte. Cultivos: pierna de producción, 1850-1960, toneladas sin fibra ni semilla de algodón.

## 1. Resumen

Cultivos, 1850-1960: el 69,5 % de las toneladas es observado, el 0,0 % convertido y el 20,0 % está a más de 10 años de una cifra (T5-T6). Lo observado pasa de la mitad desde la década de 1870. Lo más débil: guisante seco (118,8 Mt sumadas en T5-T6).
Ganado, 1850-1959: el 29,7 % de las cabezas (seis especies) es observado.
Tierra de cultivo, 1850-1959: años con cifra observada: 0 de 110; con cifra convertida: 0. Antes de su primera cifra, la serie es una retropolación guiada por los cultivos del país (la forma de su producción de cultivos, anclada en la primera cifra).
Exportaciones, 1850-1959: el 25,0 % de las toneladas es observado.

## 2. Fuentes recogidas

| Fuente | Años | Módulos | Casillas usadas | Estado | Ruta |
|---|---|---|---:|---|---|
| TsSU SSSR, Narodnoe khozyaistvo SSSR | 1916-1916 | ganado | 4 | entra | — |

Fuentes nacionales propias en `12_fuentes_detalle/v2/fuentes_nacionales.csv`: ninguna listada para este país.

## 3. Fronteras

- Madre «Austria (Cisleithania)»: cifra impresa de producción en 61 años (1842-1918) y 22 productos; sucesores: AUT; CZE; SVN; POL; UKR; ITA; HRV; ROU.
- Madre «Hungary (Kingdom, pre-Trianon)»: cifra impresa de producción en 54 años (1851-1918) y 18 productos; sucesores: HUN; SVK; HRV; ROU; SRB; UKR; AUT.
- Madre «Russian Empire»: cifra impresa de producción en 60 años (1836-1917) y 21 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK ; POL; FIN.
- Madre «USSR»: cifra impresa de producción en 93 años (1918-2010) y 53 productos; sucesores: RUS; UKR; BLR; MDA; EST; LVA; LTU; GEO; ARM; AZE; KAZ; UZB; TKM; KGZ; TJK.
- Reparto de una madre impresa (T2): 990 casillas, 69,5 % de las toneladas de 1850-1960; de ellas, F_ERA (cifra de frontera de época pasada a la de hoy): 0.
- Ejemplo: remolacha azucarera 1960, 28.531.679 t (P_BC_ENTITY), reparto de USSR 1960: 57.728.000 t. Traza: «backcast:P_BC_ENTITY|13_residual_madre:SUN|14e:cuadre con la madre (x0.9743, CULTIVOS-SUCESORES-1992 A; coordinador, 13-nov-2026)».

## 4. Deduplicación

- Ninguna candidata histórica en la capa de fuentes de cultivos.

## 5. Relleno

| Clase | Qué es | Casillas | % de las toneladas | Métodos principales | Ejemplo |
|---|---|---:|---:|---|---|
| T1 | impreso | 0 | 0 | | |
| T1b | convertido de otra partida impresa | 0 | 0 | | |
| T2 | reparto de un país impreso de su época | 990 | 69,5 | P_BC_ENTITY (986), P_ID (4) | remolacha azucarera 1960: 28.531.679 t; anclas: madre impresa a 0 años, después 1992 (FAOSTAT) |
| T3 | entre dos anclas | 0 | 0 | | |
| T4 | un ancla a 10 años o menos | 568 | 10,5 | P_BC_ENTITY (558), P_ID (10) | patata 1939: 17.945.036 t; anclas: madre impresa a 1 años, después 1992 (FAOSTAT) |
| T5 | a más de 10 años, indicador probado | 7.494 | 20,0 | P_BC_ENTITY (7.218), P_ID (270) | guisante seco 1946: 1.691.939 t; anclas: madre impresa a 12 años, después 1992 (FAOSTAT) |
| T6 | sin ancla o solo la población | 0 | 0 | | |

## 6. Cobertura

% observado (T1+T2) por década; entre paréntesis, convertido (T1b).

| Década | Cultivos (t) | Ganado (cabezas) | Tierra de cultivo (años) | Exportaciones (t) |
|---|---:|---:|---:|---:|
| 1850-59 | 26,0 % (0,0 %) | 0,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1860-69 | 15,0 % (0,0 %) | 5,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1870-79 | 70,2 % (0,0 %) | 10,7 % | 0,0 % (0,0 %) | 0,0 % |
| 1880-89 | 72,9 % (0,0 %) | 15,4 % | 0,0 % (0,0 %) | 0,0 % |
| 1890-99 | 71,6 % (0,0 %) | 45,3 % | 0,0 % (0,0 %) | 0,0 % |
| 1900-09 | 74,0 % (0,0 %) | 50,0 % | 0,0 % (0,0 %) | 0,0 % |
| 1910-19 | 68,4 % (0,0 %) | 37,8 % | 0,0 % (0,0 %) | 0,0 % |
| 1920-29 | 76,6 % (0,0 %) | 59,2 % | 0,0 % (0,0 %) | 65,2 % |
| 1930-39 | 76,7 % (0,0 %) | 46,1 % | 0,0 % (0,0 %) | 64,4 % |
| 1940-49 | 54,9 % (0,0 %) | 26,2 % | 0,0 % (0,0 %) | 20,9 % |
| 1950-59 | 85,4 % (0,0 %) | 18,4 % | 0,0 % (0,0 %) | 61,6 % |

Productos de más peso (toneladas 1850-1960):

| Producto | Mt sumadas | Observado | Convertido | Método estimado principal |
|---|---:|---:|---:|---|
| patata | 1.006,8 | 91,9 % | 0,0 % | P_BC_ENTITY |
| trigo | 534,0 | 83,9 % | 0,0 % | P_BC_ENTITY |
| remolacha azucarera | 512,5 | 96,3 % | 0,0 % | P_BC_ENTITY |
| cebada | 167,5 | 76,6 % | 0,0 % | P_BC_ENTITY |
| maíz | 150,7 | 75,6 % | 0,0 % | P_BC_ENTITY |

## 7. Limitaciones y pendientes

- `DIL-06-ANTES` (IN_PROGRESS): DIL-06 C antes de la URSS: qué total manda en 1850-1917 para Rusia, Ucrania y demás sucesores
- A más de 10 años de una cifra (T5-T6): 20,0 % de las toneladas de cultivos de 1850-1960. La frontera entre T5 y T6 sigue la marca no_validated_indicator de la base, que la nota de versión declara incompleta (CULTIVOS-MARCAS-RESTOS-RC2B-1511).

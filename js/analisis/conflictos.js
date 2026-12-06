// VETA · Análisis «Conflictos ambientales» (analisis.html?a=conflictos; tarea VETA-19). Panel honesto, sin datos.
// Juan, 5-dic-2026: «en análisis tal vez asociación con series históricas de conflictos ambientales, pero ahora mismo solo
// ejolt... otras series históricas. tal vez estudiar esto por otro lado tú no haces datos propios».
// Así que aquí no hay mapa ni serie: se dice qué sería, qué hay comprobado y qué falta. Lo que se afirma sale de:
//   · disco: la carpeta de fuentes digitales (01_sources_digital) tiene ucdp_prio_armed_conflict (source.json y cabecera del CSV) y no tiene EJAtlas;
//   · el documento de trabajo materials_extraction_unequal_exchange, docs/research/05_extractivismo_impactos (afirmaciones
//     05-C24, 05-C30, 05-C31 y 05-C32, verificadas) y el texto de Scheidel et al. 2020 en la biblioteca (§3.5-3.6, pp. 4-5).
export const meta = {
  id: 'conflictos', titulo: 'Conflictos ambientales', grupo: 'Pendiente',
  resumen: 'propuesta: series históricas de conflictos (EJAtlas y otras), estudio aparte',
};

export async function montar(ctx) {
  ctx.titulo.innerHTML = `<p class="antetitulo">Análisis · pendiente</p><h1>Conflictos ambientales: una propuesta, sin datos todavía</h1>
    <p>VETA no crea datos. Cruzar la extracción con los conflictos ambientales necesita antes una serie histórica de conflictos estudiada
    aparte. Aquí se dice qué sería, qué hay comprobado y qué falta.</p>`;

  ctx.grafica.innerHTML = `<div class="an-panel"><div class="an-cols">
    <section>
      <h3>Qué sería</h3>
      <p>Poner junto a cada serie de extracción (país, producto y año) los conflictos ambientales que empezaron allí por ese recurso,
      para ver si los conflictos llegan con las fronteras de la mercancía y si siguen a la extracción, a la exportación o a ninguna de las dos.</p>
      <p>Hace falta una serie con, al menos, el país, el recurso o el sector y el año de inicio de cada conflicto, con una cobertura
      comparable entre países y en el tiempo, y con su procedencia.</p>
    </section>
    <section class="aviso">
      <h3>Por qué aquí no se dibuja nada</h3>
      <p>Con lo que hay, cualquier mapa o serie de conflictos desde 1850 sería inventado o engañoso: el EJAtlas empieza de verdad hacia
      1970, es una muestra de conveniencia y no se descarga; UCDP/PRIO mide otra cosa. La regla de VETA es que el visor no crea datos.</p>
    </section>
    <section>
      <h3><span class="etq no">no está en disco</span>EJAtlas</h3>
      <p>El Atlas de Justicia Ambiental no está en el disco de fuentes. Lo que sigue sale de la investigación ya hecha para el documento
      de trabajo sobre extracción e intercambio desigual, con las citas comprobadas.</p>
      <ul>
        <li>Scheidel y otros (2020) analizan 2.743 casos registrados desde la creación del atlas, en 2011, hasta el 26 de marzo de 2019.
        La minería, que incluye canteras, arena y grava, es el sector más frecuente: el 21 % de los casos.</li>
        <li>Son casi todos recientes: el 95 % empezó en 1970 o después y la mitad en 2008 o después.</li>
        <li>Es una muestra de conveniencia, no representativa del mundo; unos países están mejor documentados que otros, y eso limita
        comparar países entre sí.</li>
        <li>Cada caso lleva unas 270 variables: país, provincia, coordenadas y 56 códigos de mercancía, entre otras.</li>
        <li>Licencia CC BY-NC-SA 3.0. No hay descarga abierta: el conjunto completo solo se entrega a petición, con la aprobación de su
        grupo de dirección y una declaración de uso firmada.</li>
      </ul>
      <p>Sirve para el presente; no da una serie desde 1850.</p>
    </section>
    <section>
      <h3><span class="etq si">en disco</span>UCDP/PRIO, conflictos armados</h3>
      <p>En el disco de fuentes digitales, sin armonizar: la versión 25.1 del <i>Armed Conflict Dataset</i> de Uppsala y PRIO, con
      2.752 filas conflicto-año de 303 conflictos entre 1946 y 2024, licencia CC BY 4.0.</p>
      <p>Es conflicto <b>armado</b>, no ambiental: cada fila trae los bandos, la incompatibilidad, la intensidad y las fechas, y ninguna
      columna dice qué recurso estaba en juego.</p>
    </section>
    <section>
      <h3>Otras bases</h3>
      <p>Scheidel y otros (2020) señalan limitaciones parecidas en otras bases mundiales: los datos de Global Witness sobre asesinatos
      de defensores ambientales y la base de la organización GRAIN sobre acaparamiento de tierras. No están en disco y no se han
      comprobado ni su cobertura ni su licencia.</p>
    </section>
    <section>
      <h3>Qué falta</h3>
      <ul>
        <li>Un estudio aparte que busque series históricas de conflictos ligados a la extracción (minería,
        agricultura de exportación, petróleo), sobre todo anteriores a 1970, y anote su cobertura, su unidad (conflicto, protesta,
        muerte), su licencia y cómo se accede.</li>
        <li>Si se decide, pedir el conjunto completo del EJAtlas por su vía oficial.</li>
        <li>Solo cuando haya una serie con su procedencia, VETA la cruzaría con la extracción por país, producto y año.</li>
      </ul>
    </section></div>
    <div class="refs">
      <p>Scheidel, A., Del Bene, D., Liu, J., Navas, G., Mingorría, S., Demaria, F., Avila, S., Roy, B., Ertör, I., Temper, L. y Martínez-Alier, J. (2020).
      Environmental conflicts and defenders: A global overview. <i>Global Environmental Change</i> 63: 102104. doi:10.1016/j.gloenvcha.2020.102104 (§3.5-3.6, pp. 4-5).</p>
      <p>Temper, L., Del Bene, D. y Martínez-Alier, J. (2015). Mapping the frontiers and front lines of global environmental justice: the EJAtlas.
      <i>Journal of Political Ecology</i> 22(1): 255-278. doi:10.2458/v22i1.21108 (la cita que pide el propio atlas).</p>
      <p>EJAtlas (2026). <i>Data Use Policy</i>, ejatlas.org, consultada el 3-nov-2026 (licencia y acceso). EJAtlas Direction Board (2024).
      <i>Data documentation, version 1.0</i>, §1 y §3.1 (variables y códigos de mercancía).</p>
      <p>UCDP y PRIO (2025). <i>UCDP/PRIO Armed Conflict Dataset</i>, versión 25.1. Copia intacta en el disco de fuentes digitales.</p>
    </div>
  </div>`;

  ctx.opciones.innerHTML = `<div class="an-opc">
    <h3><span class="paso-n">1</span><span>Estado</span></h3>
    <p class="nota">Propuesta sin datos: falta un estudio aparte de las fuentes históricas de conflictos.</p>
    <h3><span class="paso-n">2</span><span>Fuentes miradas</span></h3>
    <ul class="clases">
      <li><i style="background:var(--sangre)"></i><span><b>EJAtlas</b>: no está en el disco de fuentes; sin descarga abierta.</span></li>
      <li><i style="background:var(--tinta)"></i><span><b>UCDP/PRIO</b>: en disco, pero es conflicto armado, no ambiental.</span></li>
      <li><i style="background:var(--gris-claro)"></i><span><b>Global Witness, GRAIN</b>: citadas por Scheidel y otros (2020); no comprobadas.</span></li>
    </ul>
    <h3><span class="paso-n">3</span><span>La regla</span></h3>
    <p class="nota">El visor no crea datos. Juan: «tal vez estudiar esto por otro lado; tú no haces datos propios».</p>
  </div>`;

  ctx.pie.innerHTML = '<p>Sin gráfica a propósito: no hay todavía una serie histórica de conflictos ambientales con su procedencia.</p>';
  ctx.listo();
  return { redibujar() {}, destruir() {} };
}

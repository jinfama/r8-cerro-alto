// Se integra en el mismo armazón y en la misma hoja móvil que los demás análisis.
export const meta={id:'intercambios',titulo:'Intercambios',grupo:'Intercambios',
  resumen:'Focos de extracción y consumo, saldo físico y evolución histórica'};

export async function montar(ctx){
  const estilo=document.createElement('link');
  estilo.rel='stylesheet';
  estilo.href='css/focos.css';
  await new Promise((ok,fallo)=>{
    estilo.onload=ok;estilo.onerror=fallo;document.head.append(estilo);
  });
  document.body.classList.add('focos');
  document.title='Intercambios · Análisis · VETA';
  ctx.titulo.innerHTML=`
    <div class="encabezado">
      <div><h1 id="titular">Intercambios</h1><p id="base"></p></div>
      <div class="acciones">
        <button class="btn" id="cifras" aria-haspopup="dialog">Tabla y CSV</button>
        <button class="btn" id="ayuda" aria-label="Cómo leer la gráfica" title="Cómo leer la gráfica" aria-haspopup="dialog">?</button>
        <button class="btn" id="ampliar" aria-label="Ampliar gráfica" title="Ampliar gráfica" aria-pressed="false">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/></svg>
        </button>
      </div>
    </div>
    <div id="vistas" class="seg" role="group" aria-label="Visualización">
      <button data-v="mapa">Mapa</button><button data-v="barras">Barras</button><button data-v="evolucion">Evolución</button><button data-v="sankey">Sankey</button><button data-v="venas">Venas 3D</button>
    </div>`;
  ctx.grafica.innerHTML=`
    <div id="carga" role="status">Cargando las series…</div>
    <div id="contenido" hidden>
      <div id="subtitulo">
        <div id="leyenda" role="group" aria-label="Capas del mapa">
          <button data-k="x"><i class="x"></i><span>Extracción</span></button>
          <button data-k="c"><i class="c"></i><span>Consumo</span></button>
        </div>
        <span id="corte-actual"></span>
      </div>
      <div id="escena">
          <svg id="mapa" role="group" aria-label="Distribución territorial"></svg>
          <svg id="sankey" role="group" aria-label="Dos conjuntos independientes de bandas" hidden></svg>
          <svg id="evolucion" role="group" aria-label="Evolución histórica" hidden></svg>
          <svg id="barras" role="group" aria-label="Clasificación en barras" hidden></svg>
          <div id="venas" tabindex="0" role="group" aria-label="Venas en tres dimensiones. Arrastra para girar o usa las flechas." hidden><svg id="etiquetas" aria-hidden="true"></svg></div>
          <div id="zoom" class="seg">
            <button id="menos" aria-label="Alejar">−</button><button id="mas" aria-label="Acercar">+</button><button id="reset" aria-label="Centrar vista" title="Centrar vista">⤢</button>
          </div>
          <div id="vacio" role="status" hidden></div>
          <article id="ficha" hidden aria-label="Territorio seleccionado"><button id="cerrar" aria-label="Cerrar selección">×</button><div id="detalle"></div></article>

        </div>
      <div id="mini-listas" aria-label="Primeros puestos"></div>
      <p id="pie"></p>
    </div>`;
  ctx.pie.innerHTML=`<div id="tiempo">
          <button id="play" aria-label="Reproducir años" title="Reproducir años">▶</button>
          <div class="fecha"><button id="anterior" aria-label="Año anterior">‹</button><input id="anio" type="number" aria-label="Año seleccionado"><button id="siguiente" aria-label="Año siguiente">›</button></div>
          <div class="periodo"><input id="barra" type="range" aria-label="Año"><div id="marcas"></div></div>
          <button id="ultimo" title="Ir al último año de cobertura común">Último común</button>
        </div>`;
  ctx.opciones.innerHTML=`
    <div class="an-opc">
      <h3><span class="paso-n">1</span> Indicador</h3>
      <div class="pastillas" id="modos" role="group" aria-label="Indicador">
        <button class="btn" data-modo="focos">Extracción y consumo</button>
        <button class="btn" data-modo="saldo">Saldo neto</button>
      </div>
      <h3><span class="paso-n">2</span> Recurso</h3>
      <div class="an-buscar"><input type="search" autocomplete="off" placeholder="Buscar producto o categoría…" aria-label="Buscar producto" id="producto-q"></div>
      <div id="sugerencias" class="an-sug"></div>
      <div class="an-campo"><select aria-label="Recurso" id="recurso"></select></div>
      <p id="aviso-modo" class="nota aviso" role="status" hidden></p>
      <h3><span class="paso-n">3</span> Medida</h3>
      <div class="pastillas" id="medidas" role="group" aria-label="Medida">
        <button class="btn" data-m="total">Total</button><button class="btn" data-m="pc">Por habitante</button>
        <button class="btn" data-m="consumo" title="Saldo como porcentaje del consumo. Un valor negativo indica dependencia importadora." hidden>% del consumo</button>
      </div>
      <p class="nota" id="dependencia" hidden></p>
      <div id="simbolos">
        <h3><span class="paso-n">4</span> Símbolos del mapa</h3>
        <div class="pastillas" id="signos" role="group" aria-label="Símbolos del mapa">
          <button class="btn" data-signo="circulos">Círculos</button><button class="btn" data-signo="barras">Barras</button>
        </div>
        <label class="an-fila"><input id="fijar-escala" type="checkbox"> Escala fija para todos los años</label>
      </div>
      <div class="an-campo"><label for="territorio">Territorio</label><select id="territorio"><option value="">Principales territorios</option></select></div>
      <div id="tramo">
        <label>Desde <input id="desde" type="number" aria-label="Primer año"></label>
        <label>Hasta <input id="hasta" type="number" aria-label="Último año"></label>
        <button id="restaurar" class="btn" title="Recuperar todo el periodo">Todo</button>
      </div>
      <div id="puestos" aria-label="Focos del año">
        <div id="ranking-x" class="x ranking"></div>
        <div id="ranking-c" class="c ranking"></div>
      </div>
      <button class="btn" id="procedencia">Fuentes y método</button>
    </div>`;
  document.body.insertAdjacentHTML('beforeend',`<dialog id="numeros" aria-labelledby="titulo-cifras"><button class="cruz" id="cerrar-tabla" aria-label="Cerrar tabla">×</button>
    <div class="tit"><div><div class="kicker">Territorios y procedencia</div><h2 id="titulo-cifras"></h2></div>
      <button id="descargar">Descargar CSV ↓</button></div>
    <p id="cobertura"></p>
    <div class="filtros">
      <input id="buscar" type="search" aria-label="Buscar territorio" placeholder="Buscar territorio o código…">
      <select id="orden" aria-label="Ordenar por"><option value="x">Mayor extracción</option><option value="c">Mayor consumo</option><option value="nombre">Nombre</option></select>
      <label><input id="solo" type="checkbox"> Solo focos</label><span id="conteo"></span>
    </div>
    <div class="tabla"><table><thead><tr><th>Territorio</th><th id="tx"></th><th id="tc"></th><th class="comercial">Saldo</th><th class="comercial">Consumo</th><th>Población</th><th>Estado y avisos</th></tr></thead><tbody id="filas"></tbody></table></div>
    <p class="aclara">Pulsa un territorio para localizarlo en la gráfica. Una raya indica que falta la cifra o que queda fuera de cobertura. Los valores negativos se conservan. Los puestos se calculan sobre cifras positivas.</p>
    <details id="origen"><summary>Fuentes, versiones y huellas SHA-256</summary><div id="fuentes"></div></details>
    <button class="btn" id="volver">Volver a la gráfica</button></dialog>
<dialog id="guia" aria-labelledby="tg">
  <button id="cerrar-guia" aria-label="Cerrar ayuda">×</button>
  <h2 id="tg">Intercambios</h2>
  <p id="nota"></p><p id="contraste"></p>
  <p><b>Saldo físico.</b> Exportaciones menos importaciones del mismo territorio, producto, etapa y año. Si falta un flujo, el saldo queda vacío. Un saldo negativo indica importación neta. El cero puede corresponder tanto a flujos iguales como a ausencia de comercio registrada.</p>
  <p><b>Dependencia importadora.</b> En «% del consumo» dividimos el saldo por el consumo positivo de esa misma partida. Un −40 % significa que las importaciones netas equivalen al 40 % del consumo interior. Un saldo positivo identifica exportadores netos. Puede superar el 100 % en valor absoluto. Las existencias, el procesado y las reexportaciones limitan su interpretación. Este cociente por sí solo no mide la vulnerabilidad del país.</p>
  <p><b>Evolución.</b> Cada panel conserva su escala a lo largo del periodo. Selecciona un territorio o compara los que alcanzaron los mayores valores anuales de cada lado en el intervalo. Los huecos se dejan sin unir. El cursor permite cambiar el año. Las cifras de cada entidad histórica se mantienen separadas de las de sus sucesores.</p>
  <p>La extracción indica dónde se obtiene el recurso. El consumo aparente mide la disponibilidad interior según la base. Puede incluir insumos de fábricas que vuelven a exportar. No equivale al uso final de los hogares.</p>
  <p><b>Focos.</b> Los cinco primeros puestos de cada serie anual, incluidos los empates. En el saldo se ordena cada signo por magnitud. Las cifras positivas determinan el orden. Esta clasificación por volumen o intensidad difiere de los <a href="analisis.html?a=extractivismo">criterios de extractivismo</a>.</p>
  <p><b>Mapa.</b> Compara las áreas de los círculos o la altura de las barras. Los símbolos de saldo distinguen el signo por el color y las barras con el sentido. El cero se marca con un círculo vacío. El contorno marca los focos. Selecciona una leyenda para aislar una capa. Las fronteras son actuales. El punto de una entidad histórica solo indica su posición de referencia.</p>
  <p><b>Venas.</b> Las raíces representan extracción y las tuberías consumo. En modo saldo representan salidas y entradas netas, respectivamente. Las diez mayores cifras de cada lado se muestran en la escultura. El tronco es simbólico. El color atenuado indica una estimación. Arrastra para girar y pulsa una vena para leer su cifra.</p>
  <p><b>Sankey.</b> La anchura se mide en la misma escala a ambos lados. El centro separa las dos contabilidades. No se asignan destinos ni se ajustan las cifras para que coincidan. Las diferencias pueden reflejar cobertura, transformaciones o existencias. En total, «Otros» agrupa las restantes cifras positivas salvo si consta un solapamiento. Las tasas se muestran individualmente.</p>
  <p><b>Por habitante.</b> Se divide el total por la población del mismo territorio y año. Una tonelada equivale a mil kilos y un PJ a un millón de GJ. Sin población positiva no se calcula el cociente. Se puede fijar la escala del mapa para comparar los símbolos a lo largo del periodo.</p>
  <p><b>Procedencia.</b> La marca «e» indica una estimación en el recurso o, por habitante, en el denominador. «!» señala un aviso. El último año de cada serie respeta el umbral de cobertura de VETA. Los vacíos se conservan. La tabla y el CSV distinguen los dos componentes.</p>
  <a href="metodo.html">Metodología del atlas ↗</a>
</dialog>`);
  const {iniciar}=await import('../focos.js');
  return iniciar(ctx.I);
}

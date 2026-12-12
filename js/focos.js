import { $, cabecera, idx, cargar, producto, mfaIrp, param, esc, cantidad, num, tip, origenDato } from './comun.js';
import { catalogo, desdePortada, preparar, corte, motivo, CLAVES } from './focos-datos.js';
import { graficos } from './focos-graficos.js';

cabecera('focos.html');
const estado={
  vista:['venas','sankey'].includes(param('vista'))?param('vista'):'mapa',
  pc:param('medida')==='pc', capa:['x','c'].includes(param('capa'))?param('capa'):'ambas',
  fijo:param('pais'), x:'Extracción'
};
let I,cat,pob,d,c,peticion=0,temporizador,redimension,primera=true;
const cod=encodeURIComponent;
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const unidades=new Intl.NumberFormat('es-ES',{maximumSignificantDigits:4});
function formato(v,u=c.unidad){
  if(v==null)return '—';
  if(!v)return '0 '+u;
  if(Math.abs(v)<.001)return unidades.format(v)+' '+u;
  if(['t','PJ','quilates'].includes(u) && Math.abs(v)>=1)return cantidad(v,u,true);
  return unidades.format(v)+' '+u;
}
const marca=b=>(b.estimado && b.v!=null?'<sup title="Con estimación">e</sup>':'')+(b.nota&&b.total!=null?'<sup title="Con aviso">!</sup>':'');
const tipo=k=>estado[k];
const origen=k=>origenDato(I,d.rec[k],k==='x'?'produccion':'consumo');
const pos=b=>b.puesto?' · puesto '+b.puesto:'';
const dato=b=>formato(b.v)+marca(b);
const etiqueta=b=>[b.procedencia,b.nota,c.pc&&b.total!=null&&b.v==null?'Sin población positiva':''].filter(Boolean).join(' · ');
const poblacion=b=>b.pob>0?num(b.pob)+(b.ep==='e'?' (estimada)':''):'Sin población positiva';
const ambito=()=>c.pc?'por habitante':'total';
const titulo=()=>d.rec.nombre+' · '+c.a+' · '+ambito();
const ordenarNombre=(a,b)=>a.nombre.localeCompare(b.nombre,'es');
function actualizarURL(){
  const u=new URL(location.href);
  for(const [k,v] of Object.entries({r:d.rec.id,anio:c.a,vista:estado.vista,medida:c.pc?'pc':null,
    pais:estado.fijo,capa:estado.vista==='mapa'&&estado.capa!=='ambas'?estado.capa:null})){
    if(v==null)u.searchParams.delete(k);else u.searchParams.set(k,v);
  }
  history.replaceState(null,'',u);
}
function tooltip(t,ev){
  if(!t)return tip(null);
  tip(`<b>${esc(t.nombre)} · ${c.a}</b>${CLAVES.map(k=>`<br>${tipo(k)} · ${dato(t[k])}${pos(t[k])}`).join('')}
    ${c.pc?'<br>Población · '+poblacion(t.x):''}
    ${t.tipo==='historica'?'<br>Entidad histórica · posición orientativa':''}`,ev);
}
function ver(id,desplazar=false) {
  pausa();tip(null);
  estado.fijo=id&&c.porId.has(id)?id:null;
  ficha();g.enfocar();actualizarURL();
  if(desplazar)$('#escena').scrollIntoView({block:'center'});
}
const g=graficos({ver,seleccion:()=>estado.fijo,tooltip,formato,pausa});
function ficha(){
  const t=c.porId.get(estado.fijo);
  $('#ficha').hidden=!t;
  document.querySelectorAll('button[data-id],tr[data-id]').forEach(n=>{
    n.classList.toggle('fijado',n.dataset.id===estado.fijo);
    if(n.tagName==='BUTTON')n.setAttribute('aria-pressed',String(n.dataset.id===estado.fijo));
  });
  if(!t)return;
  $('#detalle').innerHTML=`<div class="kicker">${esc(t.id)} · ${c.a}${t.tipo==='historica'?' · entidad histórica':''}</div>
    <h3>${esc(t.nombre)}</h3>
    ${CLAVES.map(k=>`<p class="valor ${k}">${tipo(k)} <b>${dato(t[k])}</b>${pos(t[k])}</p>
      <small>${c.pc?'Total '+formato(t[k].total,d.rec.unidad)+' · ':''}${esc(etiqueta(t[k]))}</small>`).join('')}
    <p>Población · ${poblacion(t.x)}</p>
    ${t.tipo==='historica'?'<small>Posición de referencia en '+esc(I.terr.get(t.ancla)?.nombre||t.ancla)+'. No se reparten sus cifras.</small>':''}
    ${I.terr.has(t.id)?`<a href="pais.html?id=${cod(t.id)}">Ficha del territorio ↗</a> · `:''}<a href="#origen" id="traza">Fuentes ↓</a>`;
  $('#traza').onclick=()=>{$('#origen').open=true;};
}
function ranking(k){
  const lista=c.visibles[k], referencia=c.top[k][0]?.[k].v||1;
  const h=k==='x'?estado.x:'Consumo';
  const sin=motivo(d,k,c.a)||(c.pc&&c.sinPob[k]&&!c.n[k]?'Falta población para calcular la tasa.':'Sin cifras positivas en este año.');
  $('#ranking-'+k).innerHTML=`<header><b>${h}</b><small>${num(c.n[k])} con dato</small></header>`+
    (lista.length?lista.map(t=>{
      const b=t[k];
      return `<button data-id="${esc(t.id)}" class="${b.estimado?'est':''}" style="--tam:${b.v/referencia}" title="${esc(t.nombre+' · '+etiqueta(b))}">
        <small>${String(b.puesto).padStart(2,'0')}</small><span>${esc(t.id==='COD'?'R. D. del Congo':t.nombre)}</span><b>${dato(b)}</b></button>`;
    }).join(''):`<p>${esc(sin)}</p>`);
}
function subtitulo(){
  const r=d.rec;
  $('#leyenda [data-k=x] span').textContent=estado.x;
  $('#leyenda [data-k=c] span').textContent=r.irp?'Consumo material':'Consumo aparente';
  const conf=r.irp?'IRP · ONU'+(c.a===2019?' · Proyección':''):r.par?'Metal de mina y refinado':
    r.agro?'Biomasa agraria':r.base==='fosiles'?'Energía primaria'+(c.a>=2023?' · Provisional':''):r.detalle||'Minerales';
  $('#base').innerHTML=`<strong>${esc(conf)}</strong> · ${c.unidad} · ${c.a}`;
  const notas=[];
  if(r.par)notas.push('Se compara el metal contenido en la extracción minera con el consumo aparente del refinado. Entre ambos intervienen fundiciones, reciclaje y existencias.');
  if(r.irp)notas.push('Cuentas del IRP. El consumo material interno incluye extracción más importaciones menos exportaciones.'+(r.irp==='total'?' Se exigen las cuatro categorías por territorio y flujo.':''));
  if(r.agro)notas.push('El consumo aparente exige producción, importaciones y exportaciones. Pueden faltar países que solo importan.');
  if(r.agregado)notas.push('Suma de partidas disponibles. La cobertura puede variar entre flujos.');
  if(r.base==='fosiles'&&c.a>=2023)notas.push('Las cifras recientes son provisionales.');
  for(const k of CLAVES){
    const motivoK=motivo(d,k,c.a);
    if(motivoK)notas.push(`${tipo(k)} · ${motivoK}.`);
  }
  if(c.negativos.c)notas.push(`La tabla conserva ${c.negativos.c} ${c.negativos.c===1?'consumo negativo':'consumos negativos'}.`);
  if(c.solape.x||c.solape.c)notas.push('La base señala solapamiento entre territorios. No se deben sumar sus cifras.');
  if(c.pc)notas.push('Las tasas usan la población del mismo año. No se suman entre países.');
  notas.push('No se conocen los destinos bilaterales.');
  $('#nota').textContent=notas.join(' ');
  $('#titulo').textContent=titulo();
  contraste();
  $('#tx').textContent=estado.x+' · '+c.unidad;
  $('#tc').textContent=(r.irp?'Consumo material':'Consumo aparente')+' · '+c.unidad;
  $('#orden [value=x]').textContent='Mayor '+estado.x.toLowerCase();
  const ambos=c.filas.filter(t=>t.x.v!=null&&t.c.v!=null).length;
  $('#cobertura').textContent=`${c.n.x} territorios con cifra de ${estado.x.toLowerCase()} y ${c.n.c} con consumo. ${ambos} tienen ambos datos. `+
    (c.pc?`Sin población válida para ${c.sinPob.x} cifras de ${estado.x.toLowerCase()} y ${c.sinPob.c} de consumo. `:'')+
    'La marca «e» identifica una estimación y «!» un aviso. Los agregados territoriales quedan fuera.';
}
function contraste(){
  const otro=corte(d,c.a,!c.pc);
  const tot=c.pc?otro:c, pc=c.pc?c:otro;
  const cambios=[];
  for(const k of CLAVES){
    if(tot.top[k].length<3 || pc.top[k].length<3 || tot.top[k][1][k].puesto===1 || pc.top[k][1][k].puesto===1)continue;
    const primero=tot.top[k][0], lider=pc.top[k][0];
    if(primero.id===lider.id)continue;
    cambios.push('En '+tipo(k).toLowerCase()+', '+primero.nombre+' encabeza la lista por volumen y '+lider.nombre+' por habitante.');
  }
  $('#contraste').textContent=cambios.join(' ');
  $('#contraste').hidden=!cambios.length;
}
function fuentes(){
  const lineas=CLAVES.filter(k=>d.rec[k]).map(k=>{
    const ref=origen(k);
    return `<p><b>${tipo(k)} · ${esc(d.rec[k])}</b> · ${esc(ref.proyecto)} · ${esc(ref.entrada)} · ${esc(ref.version)}<br><code>${esc(ref.sha256)}</code></p>`;
  });
  const a=I.entradas.poblacion;
  $('#fuentes').innerHTML=lineas.join('')+`<p><b>Población</b> · ${esc(a.unidad)} · ${esc(a.version)}<br><code>${esc(a.sha256)}</code></p>
  <p>Las cifras base se leen con la precisión que publica VETA. Los puestos se calculan antes del redondeo visual. En el IRP los materiales se expresan en toneladas y el año 2019 es una proyección.</p>
  <a href="metodo.html${d.rec.irp?'#comparar-irp':'?familia='+(d.rec.agro?'biomasa':d.rec.base)}">Consultar la metodología ↗</a>`;
}
function filas(){
  const q=normal($('#buscar').value.trim()),k=$('#orden').value;
  return c.filas.filter(t=>(t.x.total!=null||t.c.total!=null||t.x.nota&&!motivo(d,'x',c.a)||t.c.nota&&!motivo(d,'c',c.a))
    && (!q||normal(t.nombre+' '+t.id).includes(q))
    && (!$('#solo').checked||CLAVES.some(l=>t[l].puesto&&t[l].puesto<=5)))
    .sort((a,b)=>k==='nombre'?ordenarNombre(a,b):((b[k].v??-Infinity)-(a[k].v??-Infinity))||ordenarNombre(a,b));
}
function tabla(){
  if(!c)return;
  const list=filas();
  $('#conteo').textContent=`${list.length} territorios`;
  $('#descargar').disabled=!list.length;
  $('#filas').innerHTML=list.map(t=>`<tr data-id="${esc(t.id)}" class="${t.id===estado.fijo?'fijado':''}">
    <td><button data-id="${esc(t.id)}">${esc(t.nombre)}</button> <small>${esc(t.id)}</small></td>
    ${CLAVES.map(k=>`<td class="num ${k}" title="${esc(etiqueta(t[k]))}">${t[k].puesto?`<span class="puesto">${t[k].puesto}º</span>`:''}${dato(t[k])}</td>`).join('')}
    <td class="num">${t.x.pob>0?num(t.x.pob)+(t.x.ep==='e'?'<sup>e</sup>':''):'—'}</td>
    <td>${esc(estado.x+' · '+etiqueta(t.x))}<br>${esc('Consumo · '+etiqueta(t.c))}</td></tr>`).join('')||
    '<tr><td colspan="5">Sin coincidencias en este año. Prueba otro filtro o recurso.</td></tr>';
}
function descargar(){
  const cab=['anio','recurso','territorio','nombre','tipo','medida','unidad','unidad_total','poblacion','estado_poblacion','sha256_poblacion',
    ...CLAVES.flatMap(k=>['serie','valor','total','puesto','estado','procedencia','aviso','entrada','version','sha256'].map(v=>k+'_'+v))];
  const rows=filas().map(t=>[c.a,d.rec.id,t.id,t.nombre,t.tipo,ambito(),c.unidad,d.rec.unidad,t.x.pob,t.x.ep,I.entradas.poblacion.sha256,
    ...CLAVES.flatMap(k=>{
      const b=t[k],ref=d.rec[k]?origen(k):{};
      return [d.rec[k],b.v,b.total,b.puesto,b.e,b.procedencia,b.nota,ref.entrada,ref.version,ref.sha256];
    })]);
  const celda=v=>typeof v==='number'?String(v):'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';
  const csv=[cab,...rows].map(r=>r.map(celda).join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  a.download=`VETA_focos_${d.rec.id.replace(/[^a-z0-9]/gi,'_')}_${c.a}_${c.pc?'pc':'total'}.csv`;
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
function controles(){
  for(const b of document.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',String(estado.vista===b.dataset.v));
  for(const b of document.querySelectorAll('[data-m]'))b.setAttribute('aria-pressed',String(estado.pc===(b.dataset.m==='pc')));
  for(const b of document.querySelectorAll('[data-k]')){
    b.disabled=estado.vista!=='mapa';
    b.setAttribute('aria-pressed',String(b.disabled||estado.capa==='ambas'||estado.capa===b.dataset.k));
    b.title=b.disabled?'':estado.capa===b.dataset.k?'Mostrar ambas capas':'Aislar esta capa';
  }
  $('#anio').value=$('#barra').value=c.a;
  $('#barra').style.setProperty('--pct',100*(c.a-d.a0)/Math.max(1,d.a1-d.a0)+'%');
  $('#anterior').disabled=c.a<=d.a0;
  $('#siguiente').disabled=c.a>=d.a1;
  $('#ultimo').disabled=!d.comun||c.a===d.comun;
  $('#ultimo').textContent=d.comun?'Último común · '+d.comun:'Sin año común';
  $('#play').disabled=d.a0===d.a1;
}
async function figura(){
  try{await g.dibujar(c,estado);}
  catch(err){
    if(estado.vista==='venas'){
      estado.vista='mapa';controles();actualizarURL();
      $('#carga').textContent='Este navegador no ha podido iniciar la vista 3D. Puedes usar el mapa y el Sankey.';
      $('#carga').hidden=false;
      return g.dibujar(c,estado);
    }
    throw err;
  }
}
async function pintar(a){
  if(!d)return;
  const y=Math.min(d.a1,Math.max(d.a0,Number.isInteger(a)?a:d.def));
  c=corte(d,y,estado.pc);
  estado.x=d.rec.agro?'Producción':'Extracción';
  estado.c=d.rec.irp?'Consumo material':'Consumo aparente';
  if(!c.porId.has(estado.fijo))estado.fijo=null;
  controles();subtitulo();actualizarURL();
  CLAVES.forEach(ranking);tabla();ficha();
  await figura();
  window.__veta.listo=true;
}
async function cambiar(id,a){
  pausa();
  const n=++peticion;window.__veta.listo=false;
  $('#carga').hidden=false;$('#carga').textContent='Cargando las series…';
  $('#contenido').hidden=$('#numeros').hidden=true;
  const rec=cat.get(id);
  $('#recurso').value=id;
  try {
    const prox=await preparar(I,rec,pob,producto,mfaIrp);
    if(n!==peticion)return;
    d=prox;
    for(const input of [$('#barra'),$('#anio')]){input.min=d.a0;input.max=d.a1;}
    $('#marcas').innerHTML=`<span>${d.a0}</span><span>${d.a1}</span>`;
    $('#contenido').hidden=$('#numeros').hidden=false;
    $('#carga').hidden=true;
    if(!primera){$('#buscar').value='';$('#solo').checked=false;estado.capa='ambas';}
    primera=false;
    fuentes();await pintar(a);
  }catch(e){if(n===peticion)error(e);}
}
function error(e){
  pausa();console.error(e);$('#carga').hidden=false;
  $('#carga').textContent='No se pudo cargar la selección. Comprueba la conexión o elige otro recurso.';
}
function pausa(){
  clearInterval(temporizador);temporizador=null;
  $('#play').textContent='▶';$('#play').title='Reproducir años';$('#play').setAttribute('aria-label','Reproducir años');
}
function ir(a){pausa();pintar(a).catch(error);}
$('#play').onclick=()=>{
  if(temporizador)return pausa();
  if(c.a===d.a1)ir(d.a0);
  $('#play').textContent='Ⅱ';$('#play').title='Pausar';$('#play').setAttribute('aria-label','Pausar');
  temporizador=setInterval(()=>{
    if(c.a<d.a1)pintar(c.a+1).catch(error);
    if(c.a>=d.a1)pausa();
  },estado.vista==='venas'?1100:750);
};
$('#barra').oninput=e=>ir(+e.target.value);
$('#anio').onchange=e=>ir(e.target.value?Math.round(+e.target.value):c.a);
$('#anio').onkeydown=ev=>{if(ev.key==='Enter')ev.currentTarget.blur();};
$('#anterior').onclick=()=>ir(c.a-1);
$('#siguiente').onclick=()=>ir(c.a+1);
$('#ultimo').onclick=()=>ir(d.comun);
$('#recurso').onchange=e=>cambiar(e.target.value,c?.a);
$('#descargar').onclick=descargar;
$('#buscar').oninput=tabla;$('#orden').onchange=tabla;$('#solo').onchange=tabla;
$('#cerrar').onclick=()=>ver(null);
$('#ayuda').onclick=()=>{pausa();$('#guia').showModal();};
$('#cerrar-guia').onclick=()=>$('#guia').close();
document.onkeydown=e=>{if(e.key==='Escape'&&!$('#guia').open&&c)ver(null);};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa();});
for(const parent of ['aside','#filas'])$(parent).onclick=ev=>{
  const id=ev.target.closest('button[data-id]')?.dataset.id;
  if(id)ver(id,parent==='#filas');
};
$('#vistas').onclick=ev=>{
  const v=ev.target.closest('button')?.dataset.v;
  if(v&&c){pausa();estado.vista=v;$('#carga').hidden=true;controles();actualizarURL();figura().catch(error);}
};
$('#medidas').onclick=ev=>{
  const m=ev.target.closest('button')?.dataset.m;
  if(m&&c){estado.pc=m==='pc';ir(c.a);}
};
$('#leyenda').onclick=ev=>{
  const k=ev.target.closest('button')?.dataset.k;
  if(k&&c){estado.capa=estado.capa===k?'ambas':k;ir(c.a);}
};
window.addEventListener('resize',()=>{clearTimeout(redimension);redimension=setTimeout(()=>{
  if(c&&!$('#contenido').hidden)figura().catch(error);
},120);});
try{
  const [indice,p]=await Promise.all([idx(),cargar('data/poblacion_focos.json')]);
  I=indice;
  if(p.sha256!==I.entradas.poblacion.sha256)throw Error('La población y el índice son de distintas versiones');
  pob=p.paises;cat=catalogo(I);
  const grupos=d3.group([...cat.values()],r=>r.grupo);
  for(const grupo of ['Cuentas de materiales · IRP','Metales','Minerales no metálicos','Energía primaria','Grupos de cultivos','Cultivos','Solo extracción o producción']){
    const op=document.createElement('optgroup');op.label=grupo;
    const items=(grupos.get(grupo)||[]).sort(ordenarNombre);
    const repetidos=d3.rollup(items,l=>l.length,r=>r.nombre);
    for(const r of items){
      const o=new Option(r.nombre+(repetidos.get(r.nombre)>1?' · '+r.detalle:''),r.id);
      if(r.irp)o.textContent+=' · IRP';
      op.appendChild(o);
    }
    $('#recurso').appendChild(op);
  }
  const r=desdePortada(param('r','irp:total'));
  const a=param('anio');
  await cambiar(cat.has(r)?r:'irp:total',a&&/^\d{4}$/.test(a)?Number(a):undefined);
}catch(e){error(e);}

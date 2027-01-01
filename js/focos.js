import { $, cargar, producto, mfaIrp, param, esc, cantidad, num, tip, origenDato, usoCSV, enRevision, sinDescargaTxt } from './comun.js';
import { catalogo, comercio, desdePortada, preparar, prepararSaldo, corte, motivo, CLAVES, METALES } from './focos-datos.js';
import { graficos } from './focos-graficos.js';

const estado={
  vista:['venas','sankey','barras','evolucion'].includes(param('vista'))?param('vista'):'mapa',
  saldo:param('modo')==='saldo', simbolo:param('simbolo')==='barras'?'barras':'circulos', fija:param('escala')==='fija',
  pc:param('medida')==='pc',porConsumo:param('medida')==='consumo',
  capa:['x','c'].includes(param('capa'))?param('capa'):'ambas',
  fijo:param('pais'),x:'Extracción',c:'Consumo aparente'
};
let I,cat,pob,d,c,peticion=0,temporizador,primera=true,desde,hasta,catalogos,abierta=false;
const cod=encodeURIComponent;
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const unidades=new Intl.NumberFormat('es-ES',{maximumSignificantDigits:4});
function formato(v,u=c.unidad){
  if(v==null)return '—';
  if(!v)return '0 '+u;
  if(['t','PJ','quilates'].includes(u) && Math.abs(v)>=1)return cantidad(v,u,true);
  return unidades.format(v)+' '+u;
}
const firmado=(v,u=c.unidad)=>(v>0?'+':'')+formato(v,u);
const marca=b=>(b.estimado && b.v!=null?'<sup title="Con estimación">e</sup>':'')+(b.nota&&b.v!=null?'<sup title="Con aviso">!</sup>':'');
const tipo=k=>estado[k];
const origen=k=>origenDato(I,d.rec[k],d.saldo?k==='x'?'exportaciones':'importaciones':k==='x'?'produccion':'consumo');
const pos=b=>b.puesto?' · puesto '+b.puesto:'';
const dato=b=>formato(b.v)+marca(b);
const etiqueta=b=>[b.procedencia,b.nota,c.pc&&b.total!=null&&b.v==null?'Sin población positiva':''].filter(Boolean).join(' · ');
const poblacion=b=>b.pob>0?num(b.pob)+(b.ep==='e'?' (estimada)':''):'Sin población positiva';
const ambito=()=>c.pc?'por habitante':c.porConsumo?'% del consumo':'total';
const titulo=()=>d.rec.nombre+' · '+c.a+' · '+ambito();
const ordenarNombre=(a,b)=>a.nombre.localeCompare(b.nombre,'es');
function actualizarURL(){
  const u=new URL(location.href);
  u.hash='';
  for(const [k,v] of Object.entries({a:'intercambios',r:d.rec.id,anio:c.a,vista:estado.vista,medida:c.pc?'pc':c.porConsumo?'consumo':null,
    modo:c.saldo?'saldo':null,desde:desde===d.a0?null:desde,hasta:hasta===d.a1?null:hasta,
    escala:estado.fija?'fija':null,simbolo:estado.simbolo==='barras'?'barras':null,
    pais:estado.fijo,capa:estado.vista==='mapa'&&estado.capa!=='ambas'?estado.capa:null})){
    if(v==null)u.searchParams.delete(k);else u.searchParams.set(k,v);
  }
  history.replaceState(null,'',u);
}
function balance(t){
  const b=t.balance;
  const signo=b.total==null?'Saldo desconocido':b.total<0?'Importador neto':b.total>0?'Exportador neto':'Equilibrio';
  return `<span class="${b.total<0?'c':'x'}">${signo} · <b>${firmado(b.v)}${marca(b)}</b></span>`;
}
function tooltip(t,ev){
  if(!t)return tip(null);
  const contenido=c.saldo?`<br>${balance(t)}<br>Exporta · ${formato(t.exp.v,d.rec.unidad)}<br>Importa · ${formato(t.imp.v,d.rec.unidad)}`:
    CLAVES.map(k=>`<br>${tipo(k)} · ${dato(t[k])}${pos(t[k])}`).join('');
  tip(`<b>${esc(t.nombre)} · ${c.a}</b>${contenido}
    ${c.pc?'<br>Población · '+poblacion(t.x):''}
    ${t.tipo==='historica'?'<br>Entidad histórica · posición orientativa':''}`,ev);
}
function ver(id,detalle=true){
  if(!c)return;
  pausa();tip(null);
  estado.fijo=id&&c.porId.has(id)?id:null;
  abierta=!!estado.fijo&&detalle&&estado.vista!=='evolucion';
  ficha();g.enfocar();actualizarURL();
  if(['evolucion','barras'].includes(estado.vista))figura().catch(error);
}
const g=graficos({ver,seleccion:()=>estado.fijo,tooltip,formato,pausa,ir:a=>ir(a)});
function fichaSaldo(t){
  const b=t.balance, u=d.rec.unidad;
  const detalle=(tit,f)=>`<p>${tit} <b>${formato(f.v,u)}${marca(f)}</b></p><small>${esc(etiqueta(f))}</small>`;
  return `<p class="valor">${balance(t)}</p>
    ${b.v==null?'<small>'+esc(b.procedencia)+'</small>':''}
    ${c.pc||c.porConsumo?'<p>Saldo total <b>'+firmado(b.total,u)+'</b></p>':''}
    ${detalle('Exporta',t.exp)}${detalle('Importa',t.imp)}
    ${d.hayConsumo?detalle(d.rec.irp?'Consumo material':'Consumo aparente',t.uso):''}
    ${b.relativo!=null&&b.total<0?'<p>La importación neta equivale al <b>'+formato(-b.relativo,'%')+'</b> del consumo.</p>':''}
    ${b.relativo!=null&&Math.abs(b.relativo)>100?'<small>El saldo supera el consumo registrado en valor absoluto.</small>':''}`;
}
function ficha(){
  const t=c.porId.get(estado.fijo);
  $('#territorio').value=t?.id||'';
  $('#ficha').hidden=!t||!abierta;
  document.querySelectorAll('button[data-id],tr[data-id]').forEach(n=>{
    n.classList.toggle('fijado',n.dataset.id===estado.fijo);
    if(n.tagName==='BUTTON')n.setAttribute('aria-pressed',String(n.dataset.id===estado.fijo));
  });
  if(!t||!abierta)return;
  $('#detalle').innerHTML=`<div class="kicker">${esc(t.id)} · ${c.a}${t.tipo==='historica'?' · entidad histórica':''}</div>
    <h3>${esc(t.nombre)}</h3>
    ${c.saldo?fichaSaldo(t):CLAVES.map(k=>`<p class="valor ${k}">${tipo(k)} <b>${dato(t[k])}</b>${pos(t[k])}</p>
      <small>${c.pc?'Total '+formato(t[k].total,d.rec.unidad)+' · ':''}${esc(etiqueta(t[k]))}</small>`).join('')}
    <p>Población · ${poblacion(t.x)}</p>
    ${t.tipo==='historica'?'<small>Posición de referencia en '+esc(I.terr.get(t.ancla)?.nombre||t.ancla)+'. No se reparten sus cifras.</small>':''}
    <button class="btn" id="historia-pais">Ver evolución</button>
    ${I.terr.has(t.id)?`<a href="pais.html?id=${cod(t.id)}">País ↗</a>`:''} <button class="btn" id="traza">Fuentes</button>`;
  $('#traza').onclick=()=>abrirTabla(true);
  $('#historia-pais').onclick=()=>vista('evolucion');
}
function ranking(k){
  const lista=c.visibles[k], referencia=c.top[k][0]?.[k].v||1;
  const h=c.saldo?tipo(k):k==='x'?estado.x:'Consumo';
  const sin=motivo(d,k,c.a)||(c.pc&&c.sinPob[k]&&!c.n[k]?'Falta población para calcular la tasa.':'Sin cifras positivas en este año.');
  $('#ranking-'+k).innerHTML=`<header><b>${h}</b><small>${num(c.n[k])} ${c.saldo?'países y entidades':'con dato'}</small></header>`+
    (lista.length?lista.map(t=>{
      const b=t[k];
      return `<button data-id="${esc(t.id)}" class="${b.estimado?'est':''}" style="--tam:${b.v/referencia}" title="${esc(t.nombre+' · '+etiqueta(b))}">
        <small>${String(b.puesto).padStart(2,'0')}</small><span>${esc(t.id==='COD'?'R. D. del Congo':t.nombre)}</span><b>${c.saldo?firmado(k==='x'?b.v:-b.v)+marca(b):dato(b)}</b></button>`;
    }).join(''):`<p>${esc(sin)}</p>`);
}
function subtitulo(){
  const r=d.rec;
  $('#leyenda [data-k=x] span').textContent=estado.x;
  $('#leyenda [data-k=c] span').textContent=estado.c;
  const conf=r.irp?'IRP · ONU'+(c.a===2019?' · Proyección':''):r.par?'Metal de mina y refinado':c.saldo&&r.detalle?r.detalle:
    r.agro?'Biomasa agraria':r.base==='fosiles'?'Energía primaria'+(c.a>=2023?' · Provisional':''):r.detalle||'Minerales';
  $('#titular').textContent=r.nombre+' · '+(c.saldo?'Saldo neto':r.agro?'Producción y consumo':'Extracción y consumo');
  $('#titular').title=$('#titular').textContent;
  $('#base').textContent=conf+' · '+c.unidad+' · '+desde+'–'+hasta;
  $('#corte-actual').textContent=c.a+(c.saldo?' · '+c.filas.filter(t=>t.balance.v!=null).length+' con saldo':'');
  $('#corte-actual').title='Año seleccionado';
  $('#dependencia').hidden=!c.saldo;
  $('#dependencia').textContent=c.porConsumo?'−40 % indica que la importación neta equivale al 40 % del consumo interior.':'Exportaciones − importaciones. Un saldo negativo indica que el país importa más de lo que exporta.';
  const notas=[];
  if(r.par)notas.push('Se compara el metal contenido en la extracción minera con el consumo aparente del refinado. Entre ambos intervienen fundiciones, reciclaje y existencias.');
  if(r.irp)notas.push('Cuentas del IRP. El consumo material interno incluye extracción más importaciones menos exportaciones.'+(r.irp==='total'?' Se exigen las cuatro categorías por territorio y flujo.':''));
  if(c.saldo)notas.push('El saldo exige los dos flujos comerciales de la misma partida. '+(r.id==='agr:836'?'El corte en 1960 evita el cambio de partida del caucho.':''));
  if(!c.saldo&&r.agro)notas.push('El consumo aparente exige producción, importaciones y exportaciones. Pueden faltar países que solo importan.');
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
  $('#titulo-cifras').textContent=titulo();
  $('#contraste').hidden=true;
  if(c.saldo){
    $('#tx').textContent='Exporta · '+r.unidad;$('#tc').textContent='Importa · '+r.unidad;
    const cols=document.querySelectorAll('th.comercial');
    cols[0].textContent='Saldo · '+c.unidad;cols[1].textContent='Consumo · '+r.unidad;
    $('#orden [value=x]').textContent='Más exportación neta';
    $('#orden [value=c]').textContent='Más importación neta';
    const pares=c.filas.filter(t=>t.balance.total!=null);
    const validos=pares.filter(t=>t.balance.v!=null);
    $('#cobertura').textContent=pares.length+' territorios con ambos flujos. '+validos.length+' con saldo en la medida elegida. '+
      'Se conservan los ceros y los flujos sin pareja. La marca «e» indica estimación y «!» un aviso. '+(c.porConsumo?'El porcentaje exige consumo positivo.':'');
    return;
  }
  $('#orden [value=c]').textContent='Mayor consumo';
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
    return `<p><b>${d.saldo?(k==='x'?'Exportaciones':'Importaciones'):tipo(k)} · ${esc(d.rec[k])}</b> · ${esc(ref.proyecto)} · ${esc(ref.entrada)} · ${esc(ref.version)}<br><code>${esc(ref.sha256)}</code></p>`;
  });
  if(d.saldo&&d.hayConsumo){
    const ref=origenDato(I,d.rec.id,'consumo');
    lineas.push(`<p><b>Consumo</b> · ${esc(ref.proyecto)} · ${esc(ref.entrada)} · ${esc(ref.version)}<br><code>${esc(ref.sha256)}</code></p>`);
  }
  const a=I.entradas.poblacion;
  $('#fuentes').innerHTML=lineas.join('')+`<p><b>Población</b> · ${esc(a.unidad)} · ${esc(a.version)}<br><code>${esc(a.sha256)}</code></p>
  <p>Las cifras base se leen con la precisión que publica VETA. Los puestos se calculan antes del redondeo visual. En el IRP los materiales se expresan en toneladas y el año 2019 es una proyección.</p>
  <a href="metodo.html${d.rec.irp?'#comparar-irp':'?familia='+(d.rec.agro?'biomasa':d.rec.base)}">Consultar la metodología ↗</a>`;
}
function filas(){
  const q=normal($('#buscar').value.trim()),k=$('#orden').value;
  const disponible=t=>c.saldo?t.exp.v!=null||t.imp.v!=null:t.x.total!=null||t.c.total!=null||t.x.nota&&!motivo(d,'x',c.a)||t.c.nota&&!motivo(d,'c',c.a);
  const ordenar=t=>c.saldo?(t.balance.v==null?-Infinity:(k==='x'?1:-1)*t.balance.v):t[k].v??-Infinity;
  return c.filas.filter(t=>disponible(t)&&(!q||normal(t.nombre+' '+t.id).includes(q))
    && (!$('#solo').checked||CLAVES.some(l=>t[l].puesto&&t[l].puesto<=5)))
    .sort((a,b)=>k==='nombre'?ordenarNombre(a,b):ordenar(b)-ordenar(a)||ordenarNombre(a,b));
}
function tabla(){
  if(!c)return;
  const list=filas();
  $('#conteo').textContent=`${list.length} territorios`;
  const rev=enRevision([d.rec.id,d.rec.x,d.rec.c]);
  $('#descargar').disabled=rev||!list.length;
  $('#descargar').textContent=rev?'Descarga en revisión':'Descargar CSV ↓';
  const celda=b=>`<td class="num">${formato(b.v,d.rec.unidad)}${marca(b)}</td>`;
  const celdas=t=>c.saldo?`${celda(t.exp)}${celda(t.imp)}<td class="num ${t.balance.v<0?'c':'x'}">${firmado(t.balance.v)}${marca(t.balance)}</td>${celda(t.uso)}`:
    CLAVES.map(k=>`<td class="num ${k}" title="${esc(etiqueta(t[k]))}">${t[k].puesto?`<span class="puesto">${t[k].puesto}º</span>`:''}${dato(t[k])}</td>`).join('');
  const estados=t=>c.saldo?['Exporta · '+etiqueta(t.exp),'Importa · '+etiqueta(t.imp),'Consumo · '+etiqueta(t.uso),t.balance.procedencia]:
    [estado.x+' · '+etiqueta(t.x),estado.c+' · '+etiqueta(t.c)];
  $('#filas').innerHTML=list.map(t=>`<tr data-id="${esc(t.id)}" class="${t.id===estado.fijo?'fijado':''}">
    <td><button data-id="${esc(t.id)}">${esc(t.nombre)}</button> <small>${esc(t.id)}</small></td>
    ${celdas(t)}
    <td class="num">${t.x.pob>0?num(t.x.pob)+(t.x.ep==='e'?'<sup>e</sup>':''):'—'}</td>
    <td>${estados(t).map(esc).join('<br>')}</td></tr>`).join('')||
    '<tr><td colspan="7">Sin coincidencias en este año. Prueba otro filtro o recurso.</td></tr>';
}
function abrirTabla(fuente=false){
  if(!c)return;
  pausa();tip(null);tabla();$('#numeros').showModal();$('#origen').open=fuente;
  if(fuente)$('#origen').scrollIntoView({block:'end'});
  else $('#numeros').scrollTop=0;
}
function descargar(){
  if($('#descargar').disabled||enRevision([d.rec.id,d.rec.x,d.rec.c]))return;
  const cab=['anio','recurso','territorio','nombre','tipo','medida','unidad','unidad_total','poblacion','estado_poblacion','sha256_poblacion',
    ...(c.saldo?['saldo','saldo_total','saldo_pct_consumo','puesto_exportador','puesto_importador',
      ...['exp','imp','consumo'].flatMap(k=>['valor','estado','procedencia','aviso','entrada','version','sha256'].map(v=>k+'_'+v))]:
    CLAVES.flatMap(k=>['serie','valor','total','puesto','estado','procedencia','aviso','entrada','version','sha256'].map(v=>k+'_'+v)))];
  const v=(b,k,q=b.sd)=>q&&b[k]!=null?'':b[k];
  const est=(b,k)=>!b.sd?b[k]:k==='e'?'.':'sin cifra en la descarga';
  const nota=(b,q=b.sd)=>q?sinDescargaTxt(q):b.nota;
  const sb=t=>t.exp.sd||t.imp.sd;
  const rows=filas().map(t=>[c.a,d.rec.id,t.id,t.nombre,t.tipo,ambito(),c.unidad,d.rec.unidad,t.x.pob,t.x.ep,I.entradas.poblacion.sha256,
    ...(c.saldo?[v(t.balance,'v',sb(t)||c.porConsumo&&t.uso.sd),v(t.balance,'total',sb(t)),v(t.balance,'relativo',sb(t)||t.uso.sd),t.x.puesto,t.c.puesto,
      ...[t.exp,t.imp,t.uso].flatMap((b,i)=>{
        const ref=i===2?(d.hayConsumo?origenDato(I,d.rec.id,'consumo'):{}):origen(i===0?'x':'c');
        return [v(b,'v'),est(b,'e'),est(b,'procedencia'),nota(b),ref.entrada,ref.version,ref.sha256];
      })]:
    CLAVES.flatMap(k=>{
      const b=t[k],ref=d.rec[k]?origen(k):{};
      return [d.rec[k],v(b,'v'),v(b,'total'),b.puesto,est(b,'e'),est(b,'procedencia'),nota(b),ref.entrada,ref.version,ref.sha256];
    }))]);
  const celda=v=>typeof v==='number'?String(v):'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';
  const csv=[...usoCSV([d.rec.irp?'irp':I.prod.get(d.rec.id)?.base]),...[cab,...rows].map(r=>r.map(celda).join(','))].join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  a.download=`VETA_${c.saldo?'saldo':'focos'}_${d.rec.id.replace(/[^a-z0-9]/gi,'_')}_${c.a}_${c.pc?'pc':c.porConsumo?'consumo':'total'}.csv`;
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
function controles(){
  for(const b of document.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',String(estado.vista===b.dataset.v));
  for(const b of document.querySelectorAll('[data-m]'))b.setAttribute('aria-pressed',String(b.dataset.m===(c.pc?'pc':c.porConsumo?'consumo':'total')));
  for(const b of document.querySelectorAll('[data-k]')){
    b.disabled=estado.vista!=='mapa';
    b.setAttribute('aria-pressed',String(b.disabled||estado.capa==='ambas'||estado.capa===b.dataset.k));
    b.title=b.disabled?'':estado.capa===b.dataset.k?'Mostrar ambas capas':'Aislar esta capa';
  }
  for(const b of document.querySelectorAll('[data-modo]'))b.setAttribute('aria-pressed',String((b.dataset.modo==='saldo')===estado.saldo));
  for(const b of document.querySelectorAll('[data-signo]'))b.setAttribute('aria-pressed',String(b.dataset.signo===estado.simbolo));
  $('#simbolos').hidden=estado.vista!=='mapa';
  $('#fijar-escala').checked=estado.fija;
  $('[data-m=consumo]').hidden=!c.saldo;
  $('[data-m=consumo]').disabled=!d.hayConsumo;
  $('[data-m=consumo]').title=d.hayConsumo?'Saldo / consumo × 100':'Sin consumo positivo de esta partida en años con saldo';
  document.body.classList.toggle('saldo',c.saldo);
  $('#anio').value=$('#barra').value=c.a;
  $('#barra').style.setProperty('--pct',100*(c.a-desde)/Math.max(1,hasta-desde)+'%');
  $('#anterior').disabled=c.a<=desde;
  $('#siguiente').disabled=c.a>=hasta;
  const ultimo=c.porConsumo?d.ultimoPct:d.comun;
  $('#ultimo').disabled=!ultimo||c.a===ultimo||ultimo<desde||ultimo>hasta;
  $('#ultimo').textContent=ultimo?'Último común · '+ultimo:'Sin año común';
  document.body.dataset.vista=estado.vista;
  $('#play').disabled=desde===hasta;
}
async function figura(){
  try{await g.dibujar(c,estado,d,desde,hasta);}
  catch(err){
    if(estado.vista==='venas'){
      estado.vista='mapa';controles();actualizarURL();
      $('#carga').textContent='Este navegador no ha podido iniciar la vista 3D. Puedes usar el mapa y el Sankey.';
      $('#carga').hidden=false;
      return g.dibujar(c,estado,d,desde,hasta);
    }
    throw err;
  }
}
async function pintar(a){
  if(!d)return;
  const y=Math.min(hasta,Math.max(desde,Number.isInteger(a)?a:d.def));
  c=corte(d,y,estado.pc,estado.porConsumo);
  if(!c.porId.has(estado.fijo)){estado.fijo=null;abierta=false;}
  controles();subtitulo();actualizarURL();
  CLAVES.forEach(ranking);
  $('#mini-listas').innerHTML=CLAVES.map(k=>'<div class="ranking '+k+'">'+$('#ranking-'+k).innerHTML+'</div>').join('');
  ficha();
  if($('#numeros').open)tabla();
  await figura();
  window.__veta.listo=true;
}
function periodo(a,b){
  const limite=(v,def)=>Number.isInteger(v)&&v>0?Math.min(d.a1,Math.max(d.a0,v)):def;
  desde=limite(a,d.a0);hasta=limite(b,d.a1);
  if(desde>hasta)[desde,hasta]=[hasta,desde];
  for(const input of [$('#desde'),$('#hasta')]){input.min=d.a0;input.max=d.a1;}
  $('#desde').value=desde;$('#hasta').value=hasta;
  for(const input of [$('#barra'),$('#anio')]){input.min=desde;input.max=hasta;}
  $('#marcas').innerHTML=`<span>${desde}</span><span>${desde===hasta?'':hasta}</span>`;
}
async function cambiar(id,a,conservar=false){
  pausa();tip(null);
  const n=++peticion;window.__veta.listo=false;
  $('#carga').hidden=false;$('#carga').textContent='Cargando las series…';
  $('#contenido').hidden=true;
  const rec=cat.get(id);
  $('#recurso').value=id;
  $('#producto-q').value='';$('#sugerencias').replaceChildren();
  $('#aviso-modo').hidden=true;
  const limites=primera?[+param('desde'),+param('hasta')]:
    conservar&&d?[desde===d.a0?null:desde,hasta===d.a1?null:hasta]:[];
  const actual=d?.rec;
  d=c=null;
  try {
    const prox=await (estado.saldo?prepararSaldo:preparar)(I,rec,pob,producto,mfaIrp);
    if(n!==peticion)return;
    d=prox;
    estado.x=d.saldo?'Exportadores netos':d.rec.agro?'Producción':'Extracción';
    estado.c=d.saldo?'Importadores netos':d.rec.irp?'Consumo material':'Consumo aparente';
    estado.porConsumo=!!(estado.porConsumo&&d.hayConsumo);
    periodo(...limites);
    $('#territorio').replaceChildren(new Option('Principales territorios',''),...[...d.filas].sort(ordenarNombre).map(t=>new Option(t.nombre,t.id)));
    $('#contenido').hidden=false;$('#carga').hidden=true;
    if(!primera){$('#buscar').value='';$('#solo').checked=false;estado.capa='ambas';}
    if(d.sinPares)avisar('En esta partida no coinciden los dos flujos para ningún territorio y año. Selecciona otra partida.');
    else if(conservar&&actual&&actual.id!==id&&d.saldo)avisar('Saldo calculado para '+nombreLargo(rec)+'. Ambos flujos corresponden a esta partida.');
    else if(d.saldo&&d.rec.id==='agr:836')avisar('Cambio de partida en 1961. El comercio posterior se consulta por separado.');
    const ajustar=estado.porConsumo&&(!primera||a==null)&&(a??d.def)>d.ultimoPct&&desde<=d.ultimoPct;
    abierta=false;primera=false;
    if(ajustar)avisar('Último año con consumo positivo y saldo disponible · '+d.ultimoPct);
    fuentes();await pintar(ajustar?d.ultimoPct:a);
  }catch(e){if(n===peticion)error(e);}
}
function avisar(txt){$('#aviso-modo').hidden=false;$('#aviso-modo').textContent=txt;}
function nombreLargo(r){
  return r.nombre+(r.irp?' · IRP':r.detalle?' · '+r.detalle:'');
}
function opciones(){
  cat=catalogos[estado.saldo?'saldo':'focos'];
  const grupos=d3.group([...cat.values()],r=>r.grupo);
  $('#recurso').replaceChildren();
  for(const [grupo,items] of grupos){
    const op=document.createElement('optgroup');op.label=grupo;
    for(const r of items.sort(ordenarNombre))op.appendChild(new Option(nombreLargo(r),r.id));
    $('#recurso').appendChild(op);
  }
}
function buscar(){
  const q=normal($('#producto-q').value.trim()),sug=$('#sugerencias');
  sug.replaceChildren();
  if(!q)return;
  const resultados=[...cat.values()].filter(r=>normal(nombreLargo(r)+' '+r.id).includes(q))
    .sort((a,b)=>Number(normal(b.nombre).startsWith(q))-Number(normal(a.nombre).startsWith(q))||ordenarNombre(a,b));
  for(const r of resultados){
    const b=document.createElement('button');
    b.innerHTML=esc(r.nombre)+'<small>'+esc(r.detalle||r.grupo)+'</small>';
    b.onclick=()=>cambiar(r.id,c?.a);
    sug.appendChild(b);
  }
  if(!resultados.length)sug.textContent='Sin coincidencias para este indicador.';
}
function emparejar(r,saldo){
  if(r==='irp')return 'irp:total';
  if(saldo&&r.endsWith('__mine_content')){
    const material=r.slice(4,-'__mine_content'.length);
    if(METALES.includes(material))return 'min:'+material+'__refined';
    if(material==='gold')return 'min:gold__metal';
  }
  return saldo?r:desdePortada(r);
}
function elegirModo(saldo){
  if(saldo===estado.saldo||!d)return;
  const id=emparejar(d.rec.id,saldo);
  if(!catalogos[saldo?'saldo':'focos'].has(id)){
    avisar('Esta partida carece de '+(saldo?'los dos flujos comerciales':'serie de extracción')+'. ');
    const alternativa=document.createElement('button');
    alternativa.className='btn';alternativa.textContent='Ver '+(saldo?'saldo':'extracción')+' de todos los materiales (IRP)';
    alternativa.onclick=()=>{estado.saldo=saldo;opciones();cambiar('irp:total');};
    $('#aviso-modo').append(alternativa);
    return;
  }
  estado.saldo=saldo;opciones();cambiar(id,c.a,true);
}
function error(e){
  pausa();console.error(e);$('#carga').hidden=false;
  $('#carga').textContent='No se pudo cargar la selección. Comprueba la conexión o elige otro recurso.';
}
function pausa(){
  clearInterval(temporizador);temporizador=null;
  $('#play').textContent='▶';$('#play').title='Reproducir años';$('#play').setAttribute('aria-label','Reproducir años');
}
function ir(a){pausa();if(d)pintar(a).catch(error);}
$('#play').onclick=()=>{
  if(!c||temporizador)return pausa();
  if(c.a===hasta)ir(desde);
  $('#play').textContent='Ⅱ';$('#play').title='Pausar';$('#play').setAttribute('aria-label','Pausar');
  temporizador=setInterval(()=>{
    if(c.a<hasta)pintar(c.a+1).catch(error);
    if(c.a>=hasta)pausa();
  },estado.vista==='venas'?1100:750);
};
$('#barra').oninput=e=>ir(+e.target.value);
$('#anio').onchange=e=>ir(e.target.value?Math.round(+e.target.value):c.a);
$('#anio').onkeydown=ev=>{if(ev.key==='Enter')ev.currentTarget.blur();};
$('#anterior').onclick=()=>ir(c.a-1);
$('#siguiente').onclick=()=>ir(c.a+1);
$('#ultimo').onclick=()=>{if(d)ir(estado.porConsumo?d.ultimoPct:d.comun);};
$('#recurso').onchange=e=>cambiar(e.target.value,c?.a);
$('#descargar').onclick=descargar;
$('#buscar').oninput=tabla;$('#orden').onchange=tabla;$('#solo').onchange=tabla;
$('#cerrar').onclick=()=>ver(null);
$('#ayuda').onclick=()=>{if(!c)return;pausa();if(!d.saldo)contraste();$('#guia').showModal();};
$('#cerrar-guia').onclick=()=>$('#guia').close();
document.onkeydown=e=>{
  if(e.key!=='Escape'||$('#guia').open||$('#numeros').open||document.body.classList.contains('ap-opc-abierta'))return;
  if($('#sugerencias').childElementCount){$('#producto-q').value='';buscar();return;}
  if(abierta)ver(null);else if(document.body.classList.contains('ampliada'))ampliar(false);else ver(null);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa();});
for(const parent of ['#puestos','#mini-listas','#filas'])$(parent).onclick=ev=>{
  const id=ev.target.closest('button[data-id]')?.dataset.id;
  if(!id)return;
  if(parent==='#filas')$('#numeros').close();
  cerrarOpciones();ver(id);
};
$('#vistas').onclick=ev=>{
  const v=ev.target.closest('button')?.dataset.v;
  if(v&&c)vista(v);
};
$('#medidas').onclick=ev=>{
  const m=ev.target.closest('button')?.dataset.m;
  if(m&&c){
    estado.pc=m==='pc';estado.porConsumo=m==='consumo';
    const ajustar=estado.porConsumo&&c.a>d.ultimoPct&&desde<=d.ultimoPct;
    ir(ajustar?d.ultimoPct:c.a);
    if(ajustar)avisar('Último año con consumo positivo y saldo disponible · '+d.ultimoPct);
    else if(!d.sinPares)$('#aviso-modo').hidden=true;
  }
};
$('#leyenda').onclick=ev=>{
  const k=ev.target.closest('button')?.dataset.k;
  if(k&&c){estado.capa=estado.capa===k?'ambas':k;ir(c.a);}
};
function vista(v){
  pausa();abierta=false;estado.vista=v;
  $('#carga').hidden=true;ficha();controles();actualizarURL();figura().catch(error);
}
function cerrarOpciones(){
  if(document.body.classList.contains('ap-opc-abierta'))$('.ap-hoja-ok')?.click();
}
function ampliar(si){
  cerrarOpciones();
  document.body.classList.toggle('ampliada',si);
  $('#ampliar').setAttribute('aria-pressed',String(si));
  const txt=si?'Restaurar paneles':'Ampliar gráfica';
  $('#ampliar').title=txt;$('#ampliar').setAttribute('aria-label',txt);
  if(c)figura().catch(error);
}
$('#ampliar').onclick=()=>ampliar(!document.body.classList.contains('ampliada'));
$('#cifras').onclick=()=>abrirTabla();
$('#cerrar-tabla').onclick=$('#volver').onclick=()=>$('#numeros').close();
$('#procedencia').onclick=()=>abrirTabla(true);
$('#producto-q').oninput=buscar;
$('#producto-q').onkeydown=e=>{if(e.key==='Enter')$('#sugerencias button')?.click();};
$('#modos').onclick=e=>{
  const modo=e.target.closest('button')?.dataset.modo;
  if(modo)elegirModo(modo==='saldo');
};
$('#territorio').onchange=e=>{cerrarOpciones();ver(e.target.value);};
$('#signos').onclick=e=>{
  const signo=e.target.closest('button')?.dataset.signo;
  if(signo&&c){estado.simbolo=signo;ir(c.a);}
};
$('#fijar-escala').onchange=e=>{estado.fija=e.target.checked;if(c)ir(c.a);};
for(const id of ['desde','hasta']){
  const campo=$('#'+id);
  campo.onchange=()=>{if(!c)return;periodo(+$('#desde').value,+$('#hasta').value);ir(c.a);};
  campo.onkeydown=e=>{if(e.key==='Enter')campo.blur();};
}
$('#restaurar').onclick=()=>{if(!c)return;periodo();ir(c.a);};
export async function iniciar(indice){
  try{
    const hash=location.hash;
    I=indice;
    const p=await cargar('data/poblacion_focos.json');
    if(p.sha256!==I.entradas.poblacion.sha256)throw Error('La población y el índice son de distintas versiones');
    pob=p.paises;catalogos={focos:catalogo(I),saldo:comercio(I)};
    const buscarId=param('r','irp:total');
    const r=estado.saldo&&buscarId!=='irp'?buscarId:desdePortada(buscarId);
    opciones();
    const a=param('anio');
    await cambiar(cat.has(r)?r:'irp:total',a&&/^\d{4}$/.test(a)?Number(a):undefined);
    if(!cat.has(r))avisar('Partida no disponible para este indicador. Se muestra el total de materiales del IRP.');
    if(hash==='#numeros'||hash==='#origen')abrirTabla(hash==='#origen');
    const observador=new ResizeObserver(()=>{if(c&&$('#escena').clientWidth)figura().catch(error);});
    observador.observe($('#escena'));
    return {destruir(){observador.disconnect();pausa();}};
  }catch(e){error(e);}
}

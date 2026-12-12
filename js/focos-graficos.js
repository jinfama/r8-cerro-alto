import { $, geoMundo, centroidePrincipal, PUNTOS_EXTRA, tip } from './comun.js';
import { CLAVES, bandas } from './focos-datos.js';
import { vistasHistoricas } from './intercambio-vistas.js';

const colores={x:'#a12527',c:'#006962'};
const abreviar={USA:'EE. UU.',COD:'R. D. del Congo',GBR:'Reino Unido',ARE:'Emiratos Árabes',RUS:'Rusia',
  SUN:'URSS',KOR:'Corea del Sur',DEU_W:'Alemania Occ.',DEU_PRE1949:'Alemania',GBR_IRL:'Reino Unido e Irlanda'};
const corto=t=>abreviar[t.id]||t.nombre;
const mini=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s;
const marca=b=>(b.estimado?' ᵉ':'')+(b.nota?' !':'');
const el=(g,tag,attrs,texto)=>{
  const s=g.append(tag);
  for(const [k,v] of Object.entries(attrs)) s.attr(k,v);
  if(texto!=null)s.text(texto);
  return s;
};

export function graficos({ver,seleccion,tooltip,formato,pausa,ir}) {
  const extras=vistasHistoricas({formato,seleccion,ver,ir,tooltip,colores,corto,mini});
  let maximos=null;
  const magnitud=(v,k)=>formato(datos.saldo&&k==='c'?-v:v);
  let mundo,centros,proy,base,capa,tamano,zoom,datos,estado,esc,ult3d,veces=0;
  let lista3d=[],prev='';
  const svg=d3.select('#mapa'), sank=d3.select('#sankey');
  const aviso=(t,ev)=>tooltip(datos.porId.get(t.id),ev);
  function activar(g,t,objetivo) {
    if(!t?.id)return;
    const f=datos.porId.get(t.id);
    // El control de teclado ocupa el centro de un foco o la etiqueta de una banda.
    // La caja de una curva entera puede incluir otras bandas o países vecinos.
    const texto=f.nombre+', '+(datos.saldo?'saldo '+formato(f.balance.v):formato(f.x.v)+' y '+formato(f.c.v));
    if(objetivo)objetivo.attr('role','button').attr('aria-label',texto).attr('tabindex',0);
    else el(g,'title',{},texto);
    g.attr('data-id',t.id).classed('fijado',t.id===seleccion())
      .on('pointermove',ev=>{if(ev.pointerType!=='touch')aviso(t,ev);})
      .on('pointerleave',()=>tip(null))
      .on('click',ev=>{if(!ev.defaultPrevented)ver(t.id);})
      .on('keydown',ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();ver(t.id);}});
  }
  function fondo(W,H) {
    svg.selectAll('*').remove();
    const fc={type:'FeatureCollection',features:mundo.fc.features.filter(f=>f.iso3!=='ATA' && f.properties.name!=='Antarctica')};
    proy=d3.geoEqualEarth().rotate([-10,0]).fitExtent([[7,W<560?25:10],[W-7,H-9]],fc);
    const geo=d3.geoPath(proy);
    svg.attr('viewBox',`0 0 ${W} ${H}`);
    base=el(svg,'g',{});
    el(base,'path',{d:geo(d3.geoGraticule().step([30,30])()),stroke:'#dedbd1','stroke-width':.55,fill:'none'});
    const defs=el(base,'defs',{}), trama=el(defs,'pattern',{id:'trama-tierra',patternUnits:'userSpaceOnUse',width:4,height:4});
    el(trama,'rect',{width:4,height:4,fill:'#ebe7db'});
    el(trama,'circle',{cx:1,cy:1,r:.52,fill:'#c2beaf'});
    el(base,'path',{d:geo(fc),fill:'url(#trama-tierra)',stroke:'#aaa798','stroke-width':.6});
    el(base,'path',{d:geo(mundo.borde),fill:'none',stroke:'#c2bdb0','stroke-width':.55});
    const centrosPol=new Map();
    for(const f of fc.features)if(f.iso3)centrosPol.set(f.iso3,centroidePrincipal(f));
    centros=iso=>centrosPol.get(iso)||PUNTOS_EXTRA[iso];
    capa=el(svg,'g',{});
    zoom=d3.zoom().scaleExtent([1,9]).translateExtent([[0,0],[W,H]])
      .filter(ev=>(ev.type!=='wheel'||ev.ctrlKey)&&(!ev.touches||ev.touches.length>1||d3.zoomTransform(svg.node()).k>1))
      .on('start',()=>{tip(null);pausa();})
      .on('zoom',ev=>{base.attr('transform',ev.transform);puntos();});
    svg.call(zoom).call(zoom.transform,d3.zoomIdentity);
  }
  function puntos(){
    const {W,H}=tamano, tr=d3.zoomTransform(svg.node()), compacto=W<560;
    capa.selectAll('*').remove();
    const ks=estado.capa==='ambas'?CLAVES:[estado.capa];
    const max=d3.max(ks,k=>maximos?.[k]??datos.top[k][0]?.[k].v??0)||1;
    const barras=estado.simbolo==='barras';
    const R=Math.min(48,W*.05,H*.108);
    const fs=compacto?10:12.5;
    const ratio=Math.min(1.7,Math.sqrt(tr.k));
    const situados=datos.filas.map(t=>{
      const ll=centros(t.ancla);
      if(!ll)return;
      const [x,y]=tr.apply(proy(ll));
      const v=d3.max(ks,k=>t[k].v||0);
      if((v<=0 && t.id!==seleccion() && !(datos.saldo&&t.balance.v===0))||x<0||y<0||x>W||y>H)return;
      const foco=ks.some(k=>t[k].puesto && t[k].puesto<=5);
      const r=R*(barras?1.55*Math.max(0,v)/max:Math.sqrt(Math.max(0,v)/max))*ratio;
      return {t,x,y,v,r,foco};
    }).filter(Boolean).sort((a,b)=>b.v-a.v);
    const labels=[],rects=[[W-109,0,W,36]];
    for (const {x,y,r,foco,t,v} of situados){
      const g=el(capa,'g',{transform:`translate(${x},${y})`});
      const limite=d3.min(situados.filter(p=>p.t.id!==t.id),p=>Math.max(Math.abs(x-p.x),Math.abs(y-p.y)))??60;
      const radio=Math.max(1,Math.min(limite/2,Math.max(4,r)));
      const centro=el(g,'circle',{r:radio,fill:'transparent'});
      activar(g,t,foco?centro:null);
      if(t.id===seleccion())el(g,'circle',{r:Math.max(6,r+4),stroke:'#151612','stroke-width':1.4,'stroke-dasharray':'3 2',fill:'none'});
      if(datos.saldo&&t.balance.v===0)el(g,'circle',{r:2.2,stroke:'#88867b',fill:'#fff','stroke-width':.85});
      const w=compacto?4:6;
      if(barras&&r>2)el(g,'line',{x1:-w-2,x2:w+2,y1:0,y2:0,stroke:'#2d2b24','stroke-width':.8});
      for(const k of ks) {
        const d=t[k];
        if(!(d.v>0))continue;
        const rad=R*Math.sqrt(d.v/max)*ratio;
        const hot=d.puesto<=5;
        if(barras){
          const h=R*1.55*d.v/max*ratio;
          const x=datos.saldo||ks.length===1?-w/2:k==='x'?-w-.5:.5;
          el(g,'rect',{x,y:datos.saldo&&k==='c'?0:-h,width:w,height:h,fill:colores[k],
            'fill-opacity':d.estimado?.46:.9,stroke:hot?colores[k]:'none','stroke-width':hot?.8:0});
          continue;
        }
        const path=datos.saldo||ks.length===1 ? `M0,-${rad}a${rad},${rad} 0 1,1 0,${2*rad}a${rad},${rad} 0 1,1 0,-${2*rad}Z` :
          `M0,-${rad}a${rad},${rad} 0 0,${k==='c'?1:0} 0,${2*rad}Z`;
        el(g,'path',{d:path,fill:colores[k],'fill-opacity':d.estimado?.45:.8,
          stroke:hot?colores[k]:'#faf8f1','stroke-width':hot?1.6:Math.min(.6,rad*.15),'stroke-dasharray':d.estimado?'2 1.6':null});
      }
      if(foco||t.id===seleccion()) {
        rects.push([x-r,y-r,x+r,y+r]);
        labels.push({t,x,y,r});
      }
    }
    const rot=el(capa,'g',{'pointer-events':'none'});
    labels.sort((a,b)=>Number(b.t.id===seleccion())-Number(a.t.id===seleccion()));
    for (const {t,x,y,r} of labels.slice(0,compacto && tr.k===1?4:12)){
      const nombre=mini(corto(t),compacto?12:21),w=fs*(nombre.length*.56+1.6),h=fs+4;
      for(const [dx,dy] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,1],[1,1],[-1,-1],[0,2],[0,-2],[1,2],[-1,-2]]){
        const cx=x+(w/2+r+6)*dx, cy=y+(h/2+r+6)*dy;
        const box=[cx-w/2,cy-h/2,cx+w/2,cy+h/2];
        if(box[0]<0 || box[1]<0 || box[2]>W || box[3]>H ||
          rects.some(b=>box[2]>b[0]&&box[0]<b[2]&&box[3]>b[1]&&box[1]<b[3]))continue;
        rects.push(box);
        el(rot,'line',{x1:x,y1:y,x2:cx,y2:cy,stroke:'#403e37','stroke-width':.65});
        el(rot,'text',{x:cx,y:cy+fs*.32,'font-size':fs,'text-anchor':'middle',class:'rotulo'},nombre);
        break;
      }
    }
  }
  function cintas(){
    const W=$('#sankey').clientWidth,H=$('#sankey').clientHeight,movil=W<580, lim=Math.max(2,Math.min(movil?5:8,Math.floor((H-55)/32)-1));
    sank.attr('viewBox',`0 0 ${W} ${H}`).selectAll('*').remove();
    const A=CLAVES.map(k=>bandas(datos,k,lim));
    const centro=W/2, margen=movil?Math.min(W*.305,116):Math.min(186,W*.225);
    const hueco=movil?9:22,paso=movil?6:8, h=H-52;
    const maxFilas=Math.max(...A.map(l=>l.length),1);
    // El divisor gráfico convierte cifras en píxeles. En tasas cada banda dispone
    // de su propio carril y no se forma una barra central acumulada.
    if(!datos.max)return;
    const minH=Math.min(32,h/maxFilas);
    let factor=(h/maxFilas-paso)/datos.max;
    const tasas=datos.pc||datos.porConsumo;
    if(!tasas){
      let a=0,b=h/Math.max(...A.map(lista=>d3.sum(lista,d=>d.v)));
      // Maximizar el grosor manteniendo una sola escala y sitio para cada etiqueta.
      for(let j=0;j<28;j++){
        const m=(a+b)/2;
        if(A.every(lista=>d3.sum(lista,d=>Math.max(minH,d.v*m+paso))<=h))a=m;
        else b=m;
      }
      factor=a;
    }
    el(sank,'line',{x1:centro,x2:centro,y1:30,y2:H-10,stroke:'#8c877c','stroke-dasharray':'2 4'});
    for(const [i,k] of CLAVES.entries()){
      const iz=i===0,dir=iz?1:-1,l=A[i],x=iz?margen:W-margen,fin=centro-dir*hueco, tinta=colores[k];
      const titulo=el(sank,'text',{x:iz?1:W-1,y:19,'text-anchor':iz?'start':'end','font-size':movil?11:13,'font-weight':650},iz?estado.x:estado.c);
      titulo.style('fill',tinta);
      if(!l.length){el(sank,'text',{x:iz?6:W-6,y:H/2,'text-anchor':iz?'start':'end','font-size':12},'Sin cifras positivas');continue;}
      const grosores=l.map(b=>b.v*factor);
      const posiciones=grosores.map(v=>tasas?h/maxFilas:Math.max(v+paso,minH));
      let y=34+(h-d3.sum(posiciones))/2;
      let v0=tasas?0:34+(h-d3.sum(grosores))/2;
      for(const [j,b] of l.entries()) {
        const ancho=grosores[j];
        const yy=y+posiciones[j]/2;
        const cy=tasas?yy+(H/2-yy)*.12:v0+ancho/2;
        const g=el(sank,'g',{}),m=(x+fin)/2;
        const d=`M${x} ${yy-ancho/2} C${m} ${yy-ancho/2} ${m} ${cy-ancho/2} ${fin} ${cy-ancho/2} v${ancho} C${m} ${cy+ancho/2} ${m} ${yy+ancho/2} ${x} ${yy+ancho/2} Z`;
        el(g,'path',{d,fill:tinta,opacity:b.estimado?.36:.71,stroke:b.estimado?tinta:'none','stroke-width':.65,'stroke-dasharray':'3 2'});
        el(g,'rect',{x:iz?x-3:x,y:yy-ancho/2,width:3,height:ancho,fill:tinta});
        el(g,'rect',{x:iz?fin:fin-3,y:cy-ancho/2,width:3,height:ancho,fill:tinta});
        const boton=el(g,'rect',{x:iz?0:x,y,width:margen,height:posiciones[j],fill:'transparent'});
        const tx=iz?x-9:x+9,anchor=iz?'end':'start',fs=movil?11:13;
        const label=el(g,'text',{x:tx,y:yy-2,'font-size':fs,'font-weight':600,'text-anchor':anchor},mini(corto(b),Math.floor((margen-11)/(fs*.58))));
        const cifra=el(g,'text',{x:tx,y:yy+12,'font-size':movil?10:12,'text-anchor':anchor,class:'valor'},magnitud(b.v,k)+marca(b)).style('fill',tinta);
        for(const z of [label,cifra]) if(z.node().getComputedTextLength()>margen-10)z.attr('textLength',margen-10).attr('lengthAdjust','spacingAndGlyphs');
        if(b.id)activar(g,b,boton);else el(g,'title',{},b.nombre+' · '+formato(b.v));
        v0+=ancho;
        y+=posiciones[j];
      }
    }
  }
  function rotulos(){
    if(!esc||estado.vista!=='venas'||!ult3d)return;
    const root=d3.select('#etiquetas'), W=$('#venas').clientWidth,H=$('#venas').clientHeight;
    const key=[W,H,seleccion(),...esc.camara.matrixWorld.elements.map(x=>x.toFixed(3))].join(':');
    if(key===prev||!W||!H)return;
    prev=key;root.selectAll('*').remove();
    for(const k of CLAVES){
      const elegidos=lista3d.map((b,i)=>({...b,i})).filter(b=>b.clave===k&&(!seleccion()||b.id===seleccion())).slice(0,W<520?1:3)
        .map(t=>{const p=esc.punta(t.i);return {...t,p:esc.aPantalla(p.x,p.y,p.z)};}).filter(t=>t.p.delante).sort((a,b)=>a.p.x-b.p.x);
      for(const [j,b] of elegidos.entries()){
        const {p,id}=b, left=j===0&&elegidos.length>1?true:j===elegidos.length-1&&elegidos.length>1?false:p.x<W/2;
        const x=left?7:W-7,y=k==='x'?H-24-(j===1&&elegidos.length>2?52:0):58+(j===1&&elegidos.length>2?52:0);
        if(p.x<0||p.x>W||p.y<0||p.y>H)continue;
        el(root,'line',{x1:p.x,y1:p.y,x2:x,y2:y-3,stroke:colores[k],opacity:.8});
        el(root,'circle',{cx:p.x,cy:p.y,r:2.4,fill:colores[k]});
        const t=datos.porId.get(id);
        el(root,'text',{x,y,'text-anchor':left?'start':'end','font-size':12},mini(corto(t),17));
        el(root,'text',{x,y:y+14,'text-anchor':left?'start':'end','font-size':11},magnitud(t[k].v,k)).style('fill',colores[k]);
      }
    }
  }
  function enfocar(){
    document.querySelectorAll('#mapa [data-id],#sankey [data-id]').forEach(n=>n.classList.toggle('fijado',n.dataset.id===seleccion()));
    const j=lista3d.findIndex(t=>t.id===seleccion());
    esc?.señalar(j>=0?j:null);
    if(estado.vista==='mapa' && capa)puntos();
    if(estado.vista==='venas')prev='';
  }
  async function dibujar(c,config,d,desde,hasta){
    const vez=++veces;
    datos=c;estado=config;
    const {vista}=config;
    tip(null);
    for(const k of ['mapa','sankey','venas','barras','evolucion'])$('#'+k).toggleAttribute('hidden',k!==vista);
    $('#zoom').hidden=!['mapa','venas'].includes(vista);
    const sinValor=!c.max&&!(vista==='mapa'&&c.saldo&&c.filas.some(t=>t.balance.v===0));
    const vacio=sinValor||(vista==='mapa'&&estado.capa!=='ambas'&&!c.top[estado.capa].length);
    $('#vacio').hidden=!vacio;
    $('#vacio').textContent=d.sinPares?'Sin flujos coincidentes para esta partida.':c.porConsumo?'No hay saldos distintos de cero con consumo positivo en este año.':c.saldo?'Sin saldos distintos de cero para esta selección.':'Sin cifras positivas para esta selección.';
    if(vista==='evolucion'){
      $('#vacio').hidden=!!extras.evolucion(d,c,estado,desde,hasta);
      if(!$('#vacio').hidden){$('#vacio').textContent='Sin cifras para comparar en el periodo elegido.';$('#pie').textContent='';}
    }else if(vista==='barras'){
      $('#pie').textContent='';extras.barras(c,estado);
    }else if(vista==='mapa'){
      maximos=estado.fija?extras.extremos(d,c,desde,hasta).max:null;
      if(!mundo)mundo=await geoMundo();
      if(vez!==veces)return;
      const W=svg.node().clientWidth,H=svg.node().clientHeight;
      if(W!==tamano?.W||H!==tamano?.H){tamano={W,H};fondo(W,H);}
      puntos();
      const sin=datos.filas.filter(f=>(f.c.v>0||f.x.v>0)&&!centros(f.ancla)).length;
      $('#pie').textContent=(estado.simbolo==='barras'?'Altura proporcional':'Área proporcional')+' · Escala '+(estado.fija?'fija':'anual')+' · Fronteras actuales.'+(sin?' Sin posición para '+sin+' territorios.':'');
    }else if(vista==='sankey') {
      cintas();
      $('#pie').textContent='Bandas independientes, sin rutas bilaterales. '+((datos.pc||datos.porConsumo)?'Tasas individuales, sin sumarlas.':c.solape.x||c.solape.c?'Sin «Otros» en el lado con solapamiento.':'«Otros» reúne las cifras positivas restantes.');
    }else {
      if(!esc){
        const {crearVenas,TEMAS}=await import('./venas3d.js');
        if(vez!==veces)return;
        esc=crearVenas($('#venas'),{tema:{...TEMAS.a,papel:'#ffffff',rama:colores.c,ramaC:'#78c3aa',ramaT:'#002c29',gotaM:'#e5fff7'},
          alPasar:(v,ev)=>{if(v?.id)aviso(v,ev);else tip(null);},alPulsar:v=>ver(v?.id||null)});
        esc.controles.addEventListener('start',pausa);
        esc.alCuadro(rotulos);
        esc.animar(!matchMedia('(prefers-reduced-motion: reduce)').matches);
      }
      if(ult3d!==datos){
        lista3d=CLAVES.flatMap(k=>c.top[k].slice(0,10).map((t,j)=>({id:t.id,clave:k,lado:k==='x'?'raiz':'rama',
          sector:[0,3,7,5,9,2,6,1,4,8][j],k:j%2,n:2})));
        const vals=lista3d.map(t=>c.porId.get(t.id)[t.clave]);
        esc.montar({venas:lista3d,sectores:10,a0:c.a,nA:1,val:vals.map(v=>v.v),
          est:vals.map(v=>Number(v.estimado)),una:vals.map(()=>0),independientes:true});
        esc.tiempo(c.a);prev='';ult3d=datos;
      }
      $('#pie').textContent='Hasta diez por lado · Raíces de '+estado.x.toLowerCase()+' y tuberías de '+estado.c.toLowerCase()+' · Arrastra para girar.';
      enfocar();
    }
  }
  function mover(f){
    if(estado.vista==='mapa'&&zoom){
      const s=svg.transition().duration(180);
      if(f===1)s.call(zoom.transform,d3.zoomIdentity);else s.call(zoom.scaleBy,f);
    }
    if(estado.vista==='venas'&&esc)f===1?esc.centrar():esc.mover(1/f);
  }
  $('#mas').onclick=()=>mover(1.35);
  $('#menos').onclick=()=>mover(1/1.35);
  $('#reset').onclick=()=>mover(1);
  $('#venas').onkeydown=ev=>{
    const dir={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.2,0],ArrowRight:[.2,0]}[ev.key];
    if(dir){ev.preventDefault();esc?.mover(1,...dir);}
  };
  return {dibujar,enfocar};
}

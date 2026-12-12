import { $, esc, tip, escalaUnidad } from './comun.js';
import { filaAnual, CLAVES } from './focos-datos.js';

// Ninguna ventana temporal mezcla años. El intervalo controla la escala, los máximos y el cursor.
export function vistasHistoricas({formato,seleccion,ver,ir,tooltip,colores,corto,mini}){
  let cache;
  const firmar=(v,u)=>(v>0?'+':'')+formato(v,u);
  const cifra=(t,k)=>t[k].v==null?'—':(t.balance?firmar(t.balance.v):formato(t[k].v))+(t[k].estimado?' ᵉ':'');
  function extremos(d,c,desde,hasta){
    if(cache?.d===d&&cache.desde===desde&&cache.hasta===hasta&&cache.pc===c.pc&&cache.rel===c.porConsumo)return cache;
    const max={x:0,c:0},picos={x:[],c:[]};
    for(const t of d.filas){
      const pico={x:0,c:0};
      for(let a=desde;a<=hasta;a++){
        const f=filaAnual(d,t,a,c.pc,c.porConsumo);
        for(const k of CLAVES)if(f[k].v>pico[k])pico[k]=f[k].v;
      }
      for(const k of CLAVES)if(pico[k]>0){
        max[k]=Math.max(max[k],pico[k]);
        picos[k].push({id:t.id,v:pico[k]});
      }
    }
    for(const k of CLAVES)picos[k].sort((a,b)=>b.v-a.v||a.id.localeCompare(b.id));
    const principales=new Set();
    for(let i=0;i<4;i++)for(const k of CLAVES)if(picos[k][i])principales.add(picos[k][i].id);
    cache={d,desde,hasta,pc:c.pc,rel:c.porConsumo,max,principales:[...principales],series:new Map()};
    return cache;
  }
  function lienzo(nombre){
    const s=d3.select('#'+nombre),W=s.node().clientWidth,H=s.node().clientHeight;
    s.attr('viewBox','0 0 '+W+' '+H).selectAll('*').remove();
    return {s,W,H};
  }
  function rotulo(g,x,y,txt,anchor='start',clase=''){
    return g.append('text').attr('x',x).attr('y',y).attr('text-anchor',anchor).attr('class',clase).text(txt);
  }
  function linea(g,x1,y1,x2,y2,stroke='#dedbd4'){
    return g.append('line').attr('x1',x1).attr('x2',x2).attr('y1',y1).attr('y2',y2).attr('stroke',stroke);
  }
  function barras(c,estado){
    const {s,W,H}=lienzo('barras'),movil=W<540;
    if(!W||!H)return;
    const n=Math.max(2,Math.min(14,Math.floor((H-30)/(movil?33:35))));
    // Se intercalan los dos órdenes por puesto. La escala de longitud es única.
    const lista=new Set();
    for(let i=0;i<n;i++)for(const k of CLAVES)if(c.top[k][i]&&lista.size<n)lista.add(c.top[k][i]);
    const fijo=c.porId.get(seleccion());
    const rows=[...lista];
    if(fijo&&!lista.has(fijo)){if(rows.length===n)rows.pop();rows.push(fijo);}
    rows.sort((a,b)=>c.saldo?(b.balance.v??-Infinity)-(a.balance.v??-Infinity):Math.max(b.x.v,b.c.v)-Math.max(a.x.v,a.c.v));
    if(!rows.length)return;
    const left=movil?Math.min(102,W*.32):Math.min(175,W*.24),right=W-8;
    const paso=Math.min(62,(H-25)/rows.length),h=Math.min(13,paso*.29);
    const cero=c.saldo?(left+right)/2:left;
    const disponible=(right-cero)-(movil?0:8);
    const ancho=d3.scaleLinear().domain([0,c.max||1]).range([0,disponible]);
    const pie=20+paso*rows.length;
    if(c.saldo){
      rotulo(s,left,14,'− Importa','start','mini').style('fill',colores.c);
      rotulo(s,cero,14,'0','middle','mini');
      rotulo(s,right,14,'Exporta +','end','mini').style('fill',colores.x);
    }else{
      rotulo(s,left,14,'0','start','mini');
      rotulo(s,right,14,formato(c.max),'end','mini');
    }
    for(const p of [0,.5,1]){
      const x=cero+ancho(p*c.max);
      linea(s,x,19,x,pie);
      if(c.saldo&&p)linea(s,cero-ancho(p*c.max),19,cero-ancho(p*c.max),pie);
    }
    for(const [i,t] of rows.entries()){
      const y=20+paso*(i+.5), row=s.append('g').attr('data-id',t.id).attr('role','button').attr('tabindex',0)
        .attr('aria-label',t.nombre+', '+(c.saldo?firmar(t.balance.v):formato(t.x.v)+' y '+formato(t.c.v)))
        .on('pointermove',ev=>{if(ev.pointerType!=='touch')tooltip(t,ev);}).on('pointerleave',()=>tip(null))
        .on('click',()=>ver(t.id)).on('keydown',ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();ver(t.id);}});
      row.append('rect').attr('x',1).attr('width',W-2).attr('y',y-paso/2).attr('height',paso)
        .attr('fill',t===fijo?'#fceadc':'transparent');
      linea(row,3,y+paso/2,W-3,y+paso/2,'#eeece6');
      const etiqueta=mini(corto(t),Math.max(7,Math.floor((left-13)/(movil?6.2:7.4))));
      rotulo(row,6,y+4,etiqueta,'start','pais').append('title').text(t.nombre);
      for(const k of CLAVES){
        const b=t[k],signo=c.saldo&&k==='c'?-1:1;
        if(c.saldo&&(!(b.v>0)&&!(k==='x'&&t.balance.v===0)))continue;
        if(b.v==null)continue;
        const cy=c.saldo?y:y+(k==='x'?-1:1)*(h/2+1.5);
        const len=ancho(Math.max(b.v,0)), x=cero+signo*len;
        const alto=c.saldo?Math.min(19,paso*.5):h;
        row.append('rect').attr('x',Math.min(cero,x)).attr('y',cy-alto/2).attr('width',len)
          .attr('height',alto).attr('fill',colores[k]).attr('opacity',b.estimado?.48:.86);
        const v=cifra(t,k);
        // Un halo blanco mantiene legibles las cifras también dentro de la barra.
        const tx=signo<0?Math.max(left+v.length*6.8,x-5):Math.min(right-v.length*6.8,x+5);
        rotulo(row,tx,cy+3.6,v,signo<0?'end':'start','importe').style('fill',colores[k]);
      }
    }
    linea(s,cero,19,cero,pie,'#36342d');
    $('#pie').textContent=c.saldo?'Saldo de los principales exportadores e importadores. Pulsa una barra para ver el detalle.':'Primeros puestos de cada serie, en una escala común. Solo se dibujan magnitudes positivas.';
  }
  function evolucion(d,c,estado,desde,hasta){
    const {s,W,H}=lienzo('evolucion');
    if(!W||!H)return;
    const ref=extremos(d,c,desde,hasta), chico=W<520;
    const ids=seleccion()?[seleccion()]:ref.principales.slice(0,Math.max(1,Math.min(4,Math.floor((H-25)/(chico?100:111)))));
    if(!ids.length)return false;
    const left=chico?49:71,right=W-(chico?20:30),h=(H-26)/ids.length;
    const X=d3.scaleLinear().domain([desde,hasta]).range([left,right]);
    const marcas=[...new Set([desde,...d3.ticks(desde,hasta,Math.floor((right-left)/88))
      .filter(y=>Number.isInteger(y)&&X(y)>left+48&&X(y)<right-48),hasta])];
    for(const a of marcas)rotulo(s,X(a),H-7,a,'middle','mini');
    const anioEv=ev=>Math.max(desde,Math.min(hasta,Math.round(X.invert(d3.pointer(ev,s.node())[0]))));
    for(const [i,id] of ids.entries()){
      const t=c.porId.get(id);
      if(!ref.series.has(id)){
        const original=d.filas.find(f=>f.id===id);
        ref.series.set(id,d3.range(desde,hasta+1).map(a=>({a,...filaAnual(d,original,a,c.pc,c.porConsumo)})));
      }
      const serie=ref.series.get(id);
      const g=s.append('g').attr('transform','translate(0,'+(i*h)+')').attr('data-id',id);
      const top=30, bottom=h-7;
      const keys=c.saldo?['balance']:CLAVES;
      const vals=serie.flatMap(f=>keys.map(k=>f[k].v)).filter(Number.isFinite);
      const min=Math.min(0,...vals),max=Math.max(0,...vals);
      const Y=d3.scaleLinear().domain([min, max===min?1:max]).nice(h<165?2:4).range([bottom,top]);
      const magnitud=Math.max(Math.abs(min),Math.abs(max));
      const {k:factor,u}=escalaUnidad(magnitud,c.unidad==='%'?'pct':c.unidad);
      const unidad=c.unidad==='%'?'%':u;
      const nombre=mini(corto(t),Math.max(10,Math.floor((W-(c.saldo?115:185))/7.4)));
      rotulo(g,7,17,nombre,'start','pais').append('title').text(t.nombre);
      if(c.saldo){
        rotulo(g,W-8,17,firmar(t.balance.v)+(t.balance.v!=null&&t.balance.estimado?' ᵉ':''),'end','importe')
          .style('fill',t.balance.v<0?colores.c:colores.x);
      }else{
        rotulo(g,W-8,17,cifra(t,'c'),'end','importe').style('fill',colores.c);
        rotulo(g,W-(chico?94:126),17,cifra(t,'x'),'end','importe').style('fill',colores.x);
      }
      linea(g,5,0,W-5,0);
      if(!vals.length){rotulo(g,W/2,h/2,'Sin datos en este intervalo','middle','mini');continue;}
      for(const a of marcas)linea(g,X(a),top,X(a),bottom,'#eceae5').attr('stroke-dasharray','2 3');
      const ticks=h<155?[...new Set([...Y.domain(),0])]:Y.ticks(Math.min(6,Math.floor(h/52)));
      for(const v of ticks){
        linea(g,left,Y(v),right,Y(v),v===0?'#6c6860':'#e4e0d9');
        const etiq=unidadesEje(v/factor);
        rotulo(g,left-6,Y(v)+3,etiq,'end','mini');
      }
      rotulo(g,right+4,top+3,unidad,'start','mini').attr('transform','rotate(90 '+(right+4)+' '+(top+3)+')');
      const grad='gradiente-saldo-'+i;
      if(c.saldo){
        const stop=(Y(0)-top)/(bottom-top);
        const def=g.append('linearGradient').attr('id',grad).attr('gradientUnits','userSpaceOnUse')
          .attr('x1',0).attr('x2',0).attr('y1',top).attr('y2',bottom);
        for(const k of CLAVES)def.append('stop').attr('offset',stop).attr('stop-color',colores[k]);
      }
      for(const k of keys){
        const color=c.saldo?'url(#'+grad+')':colores[k];
        const esDato=f=>Number.isFinite(f[k].v);
        const trazado=d3.line().defined(esDato).x(f=>X(f.a)).y(f=>Y(f[k].v));
        if(c.saldo)g.append('path').attr('d',d3.area().defined(esDato).x(f=>X(f.a)).y0(Y(0)).y1(f=>Y(f[k].v))(serie))
          .attr('fill',color).attr('opacity',.16);
        g.append('path').attr('d',trazado(serie)).attr('stroke',color).attr('stroke-width',1.8).attr('fill','none');
        for(const [j,f] of serie.entries())if(esDato(f)&&(c.a===f.a||(!serie[j-1]?.[k]||!esDato(serie[j-1]))&&(!serie[j+1]?.[k]||!esDato(serie[j+1])))){
          g.append('circle').attr('cx',X(f.a)).attr('cy',Y(f[k].v)).attr('r',c.a===f.a?3.7:2.2)
            .attr('fill',c.saldo?(f[k].v<0?colores.c:colores.x):color).attr('stroke','#fff');
        }
      }
      linea(g,X(c.a),top-4,X(c.a),bottom,'#e8590c').attr('stroke-dasharray','4 2');
      g.append('rect').attr('x',0).attr('y',1).attr('height',22).attr('width',W).attr('fill','transparent')
        .attr('role','button').attr('aria-label',seleccion()?'Volver a los principales territorios':'Ampliar '+t.nombre)
        .attr('tabindex',0).style('cursor','pointer').on('click',()=>ver(seleccion()?null:id,false))
        .on('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ver(seleccion()?null:id,false);}});
      const cursor=linea(g,0,top,0,bottom,'#737067').attr('visibility','hidden');
      g.append('rect').attr('x',left-6).attr('y',top-5).attr('width',right-left+12).attr('height',bottom-top+10)
        .attr('fill','transparent').style('cursor','crosshair')
        .on('pointermove',ev=>{
          const a=anioEv(ev),f=serie[a-desde];
          cursor.attr('visibility','visible').attr('x1',X(a)).attr('x2',X(a));
          const info=keys.map(k=>(c.saldo?'Saldo':estado[k])+' · '+(c.saldo?firmar(f[k].v):formato(f[k].v))+
            (f[k].estimado&&f[k].v!=null?' (estimado)':'')+(f[k].nota?' · '+esc(f[k].nota):'')).join('<br>');
          tip('<b>'+esc(t.nombre)+' · '+a+'</b><br>'+info,ev);
        }).on('pointerleave',()=>{cursor.attr('visibility','hidden');tip(null);})
        .on('click',ev=>{tip(null);ir(anioEv(ev));});
    }
    $('#pie').textContent=seleccion()?'Pulsa en la serie para elegir el año. Pulsa el nombre para volver al conjunto.':
      'Territorios con los máximos del periodo. Cada panel tiene su escala. Pulsa un nombre para ampliar.';
    return true;
  }
  return {barras,evolucion,extremos};
}
const nf=new Intl.NumberFormat('es-ES',{maximumSignificantDigits:3,notation:'compact'});
function unidadesEje(x){return nf.format(x);}

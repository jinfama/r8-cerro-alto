// Una fila por territorio del recurso. Los dos lados tienen coberturas independientes.
import { valor, estado, aviso, estadoDato, ultimoBueno } from './comun.js';

export const METALES = ['copper','tin','nickel','zinc','lead','cobalt'];
export const FAMILIAS = { total:'Todos los materiales', biomasa:'Biomasa', metales:'Menas metálicas',
  minerales:'Minerales no metálicos', fosiles:'Combustibles fósiles' };
const NOMBRES = {'min:aluminium__ore':'Bauxita', 'min:iron__ore':'Hierro · mena y concentrado',
  'min:phosphate__crude':'Roca fosfórica','min:chromium__ore':'Cromita','min:magnesium__crude':'Magnesita'};
export const CLAVES = ['x','c'];
export const PC = {t:[1000,'kg/hab.'],PJ:[1e6,'GJ/hab.'],quilates:[1,'quilates/hab.']};

export function catalogo(I) {
  const cat = new Map();
  for (const [k,nombre] of Object.entries(FAMILIAS)) {
    const id = 'irp:'+k;
    cat.set(id,{id,nombre,grupo:'Cuentas de materiales · IRP',irp:k,unidad:'t',x:id,c:id});
  }
  for(const p of I.productos) {
    if (!p.extraccion || !p.flujos.includes('produccion') ||
        ['min:sulfur__crude','min:antimony__ore','min:copper__ore'].includes(p.id)) continue;
    const par = METALES.includes(p.material) && p.nodo===p.material+'__mine_content';
    const c = par ? 'min:'+p.material+'__refined' : p.flujos.includes('consumo') ? p.id : null;
    if (c && (I.prod.get(c)?.unidad!==p.unidad || !I.prod.get(c).flujos.includes('consumo'))) {
      throw Error('Etapas incompatibles para '+p.id);
    }
    const nombre = NOMBRES[p.id] || p.nombre;
    const grupo = !c ? 'Solo extracción o producción' : p.base==='fosiles' ? 'Energía primaria' :
      p.base==='agricultura' ? p.agregado_visor ? 'Grupos de cultivos' : 'Cultivos' :
      p.familia==='metales' ? 'Metales' : 'Minerales no metálicos';
    cat.set(p.id,{id:p.id,nombre,grupo,unidad:p.unidad,x:p.id,c,par,agro:p.base==='agricultura',base:p.base,
      detalle:p.detalle,agregado:!!p.agregado_visor});
  }
  return cat;
}
export function desdePortada(r) {
  if (r==='irp') return 'irp:total';
  if (r==='min:gold__metal') return 'min:gold__mine_content';
  return r.replace(/__refined$/, '__mine_content');
}
export function irpSeries(m, categoria, flujo) {
  const cats = categoria==='total' ? ['biomasa','metales','minerales','fosiles'] : [categoria];
  return Object.fromEntries(Object.entries(m.paises).map(([id,fam])=>{
    const v = m.anios.map((a,i)=>{
      const vs = cats.map(k=>fam[k]?.[flujo]?.[i]);
      return vs.every(Number.isFinite) ? vs.reduce((a,b)=>a+b,0) : null;
    });
    return [id,{a0:m.anios[0],v,e:v.map((x,i)=>x==null?'.':m.anios[i]===2019?'e':'d').join('')}];
  }));
}

export async function preparar(I,rec,poblacion,producto,mfaIrp) {
  const irp=rec.irp ? await mfaIrp() : null;
  const [prod,cons] = irp ? [] : await Promise.all([producto(rec.x),rec.c ? producto(rec.c) : null]);
  const X = irp ? irpSeries(irp,rec.irp,'extraccion') : prod.flujos.produccion;
  const C = irp ? irpSeries(irp,rec.irp,'consumo') : cons?.flujos.consumo || {};
  const limite = (id,f) => irp ? irp.anios.at(-1) : !id ? null :
    id==='agr:836' && f==='consumo' ? Math.min(1960,ultimoBueno(I.prod.get(id),f)) : ultimoBueno(I.prod.get(id),f);
  const fin = {x:limite(rec.x,'produccion'),c:limite(rec.c,'consumo')};
  const filas=[];
  for(const id of new Set([...Object.keys(X),...Object.keys(C)])) {
    const t = I.terr.get(id);
    if(t?.tipo==='agregado')continue;
    if(!t && !['SMR','MCO'].includes(id)) throw Error('Falta el territorio '+id);
    filas.push({ id, nombre:t?.nombre || (id==='SMR'?'San Marino':'Mónaco'), tipo:t?.tipo || 'pais',
      ancla:t?.ancla || id, region:t?.region_m || I.terr.get(t?.ancla)?.region_m,
      x:X[id],c:C[id],pob:poblacion[id] });
  }
  const inicio = {};
  for(const k of CLAVES) {
    const ys=filas.filter(t=>t[k]).map(t=>{
      const s=t[k], i=s.v.findIndex(Number.isFinite);
      return i<0?Infinity:s.a0+i;
    });
    inicio[k]=Math.min(...ys);
  }
  const a0=Math.min(inicio.x,inicio.c), a1=Math.max(fin.x,fin.c||0);
  const comun = fin.c && Math.max(inicio.x,inicio.c)<=Math.min(fin.x,fin.c) ? Math.min(fin.x,fin.c) : null;
  if (!Number.isFinite(a0) || a1<a0) throw Error('No hay años disponibles para '+rec.nombre);
  return {rec,filas,inicio,fin,a0,a1,comun,def:irp?2018:comun||fin.x,
    mundos:{x:prod?.mundo?.produccion,c:cons?.mundo?.consumo},
    fichas:{x:I.prod.get(rec.x),c:I.prod.get(rec.c)}};
}
export function motivo(d,k,a) {
  if(d.saldo)return d.sinPares?'Sin importaciones y exportaciones coincidentes':'';
  if(!d.rec[k])return 'Sin serie de consumo aparente';
  if(a<d.inicio[k])return Number.isFinite(d.inicio[k])?'Primera cifra en '+d.inicio[k]:'Sin cifras';
  if(a>d.fin[k])return d.rec.id==='agr:836' && k==='c'?'El comercio cambia de partida en 1961':
    'Cobertura insuficiente después de '+d.fin[k];
  return '';
}
export function casilla(d,t,k,a,pc) {
  const s=t[k], falta=motivo(d,k,a), total=falta?null:valor(s,a);
  const pob=valor(t.pob,a), ep=estado(t.pob,a), e=falta?'.':estado(s,a);
  const v=total==null?null:pc?pob>0?total*PC[d.rec.unidad][0]/pob:null:total;
  const nota=falta || aviso(s,a) || '';
  const procedencia=total==null?'Sin dato':d.rec.irp ? a===2019?'Proyección IRP':d.rec.irp==='total'?'Suma de cuatro categorías IRP':'IRP' :
    estadoDato(d.fichas[k],e);
  return {v,total,pob,ep,e,nota,procedencia,estimado:e==='e'||e==='z'||(pc && ep==='e'),puesto:null};
}
export function corte(d,a,pc,porConsumo=false) {
  const filas=d.filas.map(t=>filaAnual(d,t,a,pc,porConsumo));
  const top={}, n={}, sinPob={}, negativos={}, visibles={}, solape={};
  for(const k of CLAVES) {
    const positivos=filas.filter(f=>f[k].v>0).sort((a,b)=>b[k].v-a[k].v||a.nombre.localeCompare(b.nombre,'es'));
    positivos.forEach((f,i)=>{f[k].puesto=i>0&&positivos[i-1][k].v===f[k].v?positivos[i-1][k].puesto:i+1;});
    top[k]=positivos;
    n[k]=d.saldo?positivos.length:filas.filter(f=>f[k].v!=null).length;
    sinPob[k]=filas.filter(f=>f[k].total!=null && !(f[k].pob>0)).length;
    negativos[k]=filas.filter(f=>f[k].total<0).length;
    visibles[k]=positivos.filter(f=>f[k].puesto<=5);
    const m=d.mundos[k];
    const solapa=s=>(s?.solape?.[a-s.a0] || 0)>0;
    solape[k]=d.saldo?Object.values(d.mundos).some(solapa):solapa(m);
  }
  return {a,pc,porConsumo,saldo:!!d.saldo,filas,porId:new Map(filas.map(f=>[f.id,f])),top,n,sinPob,negativos,visibles,solape,
    unidad:porConsumo?'%':pc?PC[d.rec.unidad][1]:d.rec.unidad, max:Math.max(...CLAVES.map(k=>top[k][0]?.[k].v || 0))};
}

// Por habitante solo se codifican intensidades individuales. Nunca se suman tasas.
export function bandas(c,k,limite) {
  const ts=c.top[k], lista=ts.slice(0,limite).map(t=>({id:t.id,nombre:t.nombre,...t[k]}));
  if(!c.pc && !c.porConsumo && !c.solape[k] && ts.length>limite) {
    const resto=ts.slice(limite);
    lista.push({id:null,nombre:'Otros '+resto.length,v:resto.reduce((s,t)=>s+t[k].v,0),
      estimado:resto.some(t=>t[k].estimado)});
  }
  return lista;
}

// El catálogo comercial incluye las partidas transformadas. Nunca se empalman dos etapas.
export function comercio(I){
  const lista=new Map([...catalogo(I)].filter(([,r])=>r.irp));
  for(const p of I.productos){
    if(!['exportaciones','importaciones'].every(k=>p.flujos.includes(k) && p.a1_bueno[k]!=null))continue;
    const agro=p.base==='agricultura';
    const grupo=p.base==='fosiles'?'Energía primaria':agro?p.agregado_visor?'Grupos de cultivos':'Cultivos y derivados':
      p.familia==='metales'?'Metales':'Minerales no metálicos';
    lista.set(p.id,{id:p.id,x:p.id,c:p.id,grupo,agro,nombre:p.nombre,detalle:p.detalle,unidad:p.unidad,
      base:p.base,agregado:!!p.agregado_visor,material:p.material});
  }
  return lista;
}

export async function prepararSaldo(I,rec,poblacion,producto,mfaIrp){
  const irp=rec.irp?await mfaIrp():null, p=irp?null:await producto(rec.id), ficha=I.prod.get(rec.id);
  const serie=f=>irp?irpSeries(irp,rec.irp,f):p.flujos[f]||{};
  const X=serie('exportaciones'), M=serie('importaciones'), C=serie('consumo');
  const limite=f=>irp?irp.anios.at(-1):Math.min(ficha.a1_bueno[f]??-Infinity,rec.id==='agr:836'?1960:Infinity);
  const fin=Math.min(limite('exportaciones'),limite('importaciones'));
  const hastaConsumo=limite('consumo');
  const filas=[];
  let primero=Infinity, ultimo=-Infinity, ultimoPct=null;
  for(const id of new Set([...Object.keys(X),...Object.keys(M)])){
    const t=I.terr.get(id);
    if(t?.tipo==='agregado')continue;
    if(!t&&!['SMR','MCO'].includes(id))throw Error('Falta el territorio '+id);
    filas.push({id,nombre:t?.nombre||(id==='SMR'?'San Marino':'Mónaco'),tipo:t?.tipo||'pais',
      ancla:t?.ancla||id,exp:X[id],imp:M[id],uso:C[id],pob:poblacion[id]});
    if(!X[id]||!M[id])continue;
    for(let a=Math.max(X[id].a0,M[id].a0);a<=fin;a++){
      if(valor(X[id],a)==null||valor(M[id],a)==null)continue;
      primero=Math.min(primero,a);ultimo=Math.max(ultimo,a);
      if(a<=hastaConsumo&&valor(C[id],a)>0)ultimoPct=Math.max(ultimoPct??a,a);
    }
  }
  const sinPares=!Number.isFinite(primero);
  const a0=sinPares?Math.min(ficha?.a0??fin,fin):primero, a1=sinPares?fin:ultimo;
  return {saldo:true,rec,filas,a0,a1,sinPares,hayConsumo:ultimoPct!=null,ultimoPct,hastaConsumo,ficha,
    comun:sinPares?null:a1,def:irp?2018:a1,mundos:{x:p?.mundo?.exportaciones,c:p?.mundo?.importaciones}};
}

function componente(d,s,a,admitido=true){
  const v=admitido?valor(s,a):null,e=v==null?'.':estado(s,a);
  const procedencia=v==null?'Sin dato':d.rec.irp?a===2019?'Proyección IRP':d.rec.irp==='total'?'Suma de cuatro categorías IRP':'IRP':estadoDato(d.ficha,e);
  return {v,e,procedencia,estimado:e==='e'||e==='z',nota:admitido?aviso(s,a)||'':''};
}

export function filaAnual(d,t,a,pc,porConsumo=false){
  if(!d.saldo)return {...t,x:casilla(d,t,'x',a,pc),c:casilla(d,t,'c',a,pc)};
  const exp=componente(d,t.exp,a),imp=componente(d,t.imp,a),uso=componente(d,t.uso,a,a<=d.hastaConsumo);
  const pob=valor(t.pob,a),ep=estado(t.pob,a);
  const total=exp.v!=null&&imp.v!=null?exp.v-imp.v:null;
  const relativo=total!=null&&uso.v>0?100*total/uso.v:null;
  const v=porConsumo?relativo:total==null?null:pc?pob>0?total*PC[d.rec.unidad][0]/pob:null:total;
  const faltante=total==null?'Falta al menos un flujo':porConsumo&&relativo==null?'Sin consumo positivo':pc&&!(pob>0)?'Sin población positiva':'';
  const base={pob,ep,puesto:null,e:total==null?'.':'d',procedencia:faltante||'Saldo calculado',
    estimado:exp.estimado||imp.estimado||(pc&&ep==='e')||(porConsumo&&uso.estimado),
    nota:[exp.nota,imp.nota,porConsumo&&uso.nota].filter(Boolean).join(' · ')};
  // El saldo firmado permanece en balance. Las dos magnitudes solo sirven para ordenar y dibujar.
  function lado(signo){
    return {...base,total:total==null?null:Math.max(0,signo*total),v:v==null?null:Math.max(0,signo*v)};
  }
  return {...t,exp,imp,uso,balance:{...base,v,total,relativo},x:lado(1),c:lado(-1)};
}

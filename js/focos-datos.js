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
export function corte(d,a,pc) {
  const filas=d.filas.map(t=>({...t,x:casilla(d,t,'x',a,pc),c:casilla(d,t,'c',a,pc)}));
  const top={}, n={}, sinPob={}, negativos={}, visibles={}, solape={};
  for(const k of CLAVES) {
    const positivos=filas.filter(f=>f[k].v>0).sort((a,b)=>b[k].v-a[k].v||a.nombre.localeCompare(b.nombre,'es'));
    positivos.forEach((f,i)=>{f[k].puesto=i>0&&positivos[i-1][k].v===f[k].v?positivos[i-1][k].puesto:i+1;});
    top[k]=positivos;
    n[k]=filas.filter(f=>f[k].v!=null).length;
    sinPob[k]=filas.filter(f=>f[k].total!=null && !(f[k].pob>0)).length;
    negativos[k]=filas.filter(f=>f[k].total<0).length;
    visibles[k]=positivos.filter(f=>f[k].puesto<=5);
    const m=d.mundos[k];
    solape[k]=(m?.solape?.[a-m.a0] || 0)>0;
  }
  return {a,pc,filas,porId:new Map(filas.map(f=>[f.id,f])),top,n,sinPob,negativos,visibles,solape,
    unidad:pc?PC[d.rec.unidad][1]:d.rec.unidad, max:Math.max(...CLAVES.map(k=>top[k][0]?.[k].v || 0))};
}

// Por habitante solo se codifican intensidades individuales. Nunca se suman tasas.
export function bandas(c,k,limite) {
  const ts=c.top[k], lista=ts.slice(0,limite).map(t=>({id:t.id,nombre:t.nombre,...t[k]}));
  if(!c.pc && !c.solape[k] && ts.length>limite) {
    const resto=ts.slice(limite);
    lista.push({id:null,nombre:'Otros '+resto.length,v:resto.reduce((s,t)=>s+t[k].v,0),
      estimado:resto.some(t=>t[k].estimado)});
  }
  return lista;
}

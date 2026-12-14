(function(){
'use strict';
const definitions=[['first-blood','First Blood',1,'E'],['iron-discipline','Iron Discipline',10,'D'],['unbreakable','Unbreakable',50,'B'],['master-of-strength','Master of Strength',100,'A']];
function validDate(d){if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;const n=new Date(d+'T12:00:00Z');return Number.isFinite(+n)&&n.toISOString().slice(0,10)===d;}
function effective(t){return t?.type==='work'&&Number.isFinite(t.weight)&&t.weight>=0&&Number.isInteger(t.reps)&&t.reps>0;}
function evaluate(sessions,today){
 const ids=new Set(), days=new Map(), weeks=new Set();
 for(const s of sessions){if(!s||typeof s.id!=='string'||!s.id||!validDate(s.date)||s.date>today||!Array.isArray(s.exercises)||ids.has(s.id))continue;
 if(!s.exercises.some(e=>Array.isArray(e?.sets)&&e.sets.some(effective)))continue;
 ids.add(s.id);const d=new Date(s.date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);weeks.add(d.toISOString().slice(0,10));
 if(!days.has(s.date))days.set(s.date,new Map());const marks=days.get(s.date);
 for(const e of s.exercises){const key=typeof e?.name==='string'?e.name.trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR'):'';if(!key||!Array.isArray(e.sets))continue;for(const t of e.sets){if(!effective(t))continue;const old=marks.get(key);if(!old||better(t,old))marks.set(key,t);}}
 }
 const best=new Map(), improved=new Set();for(const date of [...days.keys()].sort()){for(const [key,t] of days.get(date)){const old=best.get(key);if(old&&better(t,old))improved.add(key);if(!old||better(t,old))best.set(key,t);}}
 let streak=0,longest=0,previous=null;for(const w of [...weeks].sort()){const n=Date.parse(w+'T12:00:00Z');streak=previous!==null&&n-previous===604800000?streak+1:1;longest=Math.max(longest,streak);previous=n;}
 return [...definitions.map(([id,name,target,rank])=>({id,name,target,rank,count:ids.size,unit:'sessões efetivas'})),{id:'limit-breaker',name:'Limit Breaker',target:1,rank:'C',count:improved.size,unit:'exercícios com recorde superado em outro dia'},{id:'relentless',name:'Relentless',target:4,rank:'B',count:longest,unit:'semanas consecutivas com treino efetivo'}].map(a=>({...a,unlocked:a.count>=a.target}));
}
function better(a,b){return a.weight>b.weight||(a.weight===b.weight&&a.reps>b.reps);}
if(typeof module!=='undefined'&&module.exports)module.exports={evaluate};
if(typeof document==='undefined')return;
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.getElementById('achievementList');if(!host)return;
 function render(){host.replaceChildren();try{const sessions=JSON.parse(localStorage.getItem('system-workouts-v2')||'[]');if(!Array.isArray(sessions))throw Error();const now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 for(const a of evaluate(sessions,today)){const row=document.createElement('div'),title=document.createElement('strong'),detail=document.createElement('small'),track=document.createElement('div'),bar=document.createElement('div');row.className='analytics-volume-row';title.textContent=a.name+' · Rank '+a.rank;detail.textContent=(a.unlocked?'DESBLOQUEADA':'BLOQUEADA')+' · '+Math.min(a.count,a.target)+'/'+a.target+' '+a.unit;track.className='analytics-volume-track';bar.className='analytics-volume-bar effective';bar.style.width=100*Math.min(a.count/a.target,1)+'%';track.append(bar);row.append(title,detail,track);host.append(row);}
 }catch{host.textContent='Não foi possível ler os treinos. Dados originais preservados.';}}
 document.addEventListener('system:workouts',render);window.addEventListener('focus',render);render();
});})();

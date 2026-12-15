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
const titles={'first-blood':'The Initiate','iron-discipline':'The Disciplined','limit-breaker':'The Limit Breaker','relentless':'The Relentless','unbreakable':'The Unbreakable','master-of-strength':'Master of Strength'};
function titleState(achievements,selected){const available=achievements.filter(a=>a.unlocked&&Object.hasOwn(titles,a.id)).map(a=>({id:a.id,name:titles[a.id]}));return {available,selected:available.some(a=>a.id===selected)?selected:'',name:available.find(a=>a.id===selected)?.name||''};}
// Remember titles already seen, even if temporarily revoked, to respect manual choices.
function autoTitle(achievements,selected,seen){
 const eligible=achievements.filter(a=>a.unlocked&&Object.hasOwn(titles,a.id));
 const known=new Set(Array.isArray(seen)?seen.filter(id=>Object.hasOwn(titles,id)):[]);
 const fresh=eligible.filter(a=>!known.has(a.id));
 const ranks='EDCBAS';
 fresh.sort((a,b)=>ranks.indexOf(b.rank)-ranks.indexOf(a.rank)||b.target-a.target||a.id.localeCompare(b.id));
 // On migration preserve an existing eligible manual selection.
 const next=seen===null&&eligible.some(a=>a.id===selected)?selected:fresh[0]?.id??selected;
 return {...titleState(achievements,next),seen:[...new Set([...known,...eligible.map(a=>a.id)])]};
}
if(typeof module!=='undefined'&&module.exports)module.exports={evaluate,titleState,autoTitle};
if(typeof document==='undefined')return;
document.addEventListener('DOMContentLoaded',()=>{
 const host=document.getElementById('achievementList');if(!host)return;
 const select=document.getElementById('titleSelect'),profile=document.getElementById('playerTitle'),status=document.getElementById('titleStatus'),key='system-title-v1';
 const seenKey='system-title-seen-v1';
 function updateTitles(achievements){if(!select||!profile||!status)return;let saved='',seen=null;try{saved=localStorage.getItem(key)||'';const raw=localStorage.getItem(seenKey);if(raw!==null){const parsed=JSON.parse(raw);if(Array.isArray(parsed))seen=parsed;}}catch{}const state=autoTitle(achievements,saved,seen);select.replaceChildren(new Option('Sem título',''));for(const t of state.available)select.add(new Option(t.name,t.id));select.value=state.selected;profile.textContent=state.name?'『 '+state.name+' 』':'';status.textContent=state.available.length+' títulos disponíveis.';try{localStorage.setItem(key,state.selected);localStorage.setItem(seenKey,JSON.stringify(state.seen));}catch{status.textContent+=' Não foi possível salvar a preferência.';}}

 if(select)select.addEventListener('change',()=>{try{localStorage.setItem(key,select.value);render();}catch{status.textContent='Não foi possível salvar o título.';}});
 function render(){host.replaceChildren();try{const sessions=JSON.parse(localStorage.getItem('system-workouts-v2')||'[]');if(!Array.isArray(sessions))throw Error();const now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const achievements=evaluate(sessions,today);updateTitles(achievements);for(const a of achievements){const row=document.createElement('div'),title=document.createElement('strong'),detail=document.createElement('small'),track=document.createElement('div'),bar=document.createElement('div');row.className='analytics-volume-row';title.textContent=a.name+' · Rank '+a.rank;detail.textContent=(a.unlocked?'DESBLOQUEADA':'BLOQUEADA')+' · '+Math.min(a.count,a.target)+'/'+a.target+' '+a.unit;track.className='analytics-volume-track';bar.className='analytics-volume-bar effective';bar.style.width=100*Math.min(a.count/a.target,1)+'%';track.append(bar);row.append(title,detail,track);host.append(row);}
 }catch{if(profile)profile.textContent='';if(select)select.replaceChildren(new Option('Sem título',''));if(status)status.textContent='Títulos indisponíveis.';host.textContent='Não foi possível ler os treinos. Dados originais preservados.';}}
 document.addEventListener('system:workouts',render);window.addEventListener('focus',render);render();
});})();

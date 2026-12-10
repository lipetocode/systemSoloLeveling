/* Read-only analytics, classic script, no external dependencies. */
(()=>{'use strict';
function summarize(sessions,from='',to=''){
 const out={sessions:0,days:0,total:0,effective:0,work:0,prep:0,unknown:0};const dates=new Set();
 for(const s of sessions){if((from&&s.date<from)||(to&&s.date>to))continue;out.sessions++;dates.add(s.date);for(const e of s.exercises)for(const t of e.sets){const v=t.weight*t.reps;out.total+=v;if(t.type==='work'){out.effective+=v;out.work++;}else if(t.type==='prep')out.prep++;else out.unknown++;}}
 out.days=dates.size;return out;
}
function dailyVolume(sessions,from='',to=''){
 const days=new Map();
 for(const s of sessions){if((from&&s.date<from)||(to&&s.date>to))continue;
 const d=days.get(s.date)||{date:s.date,total:0,effective:0};
 for(const e of s.exercises)for(const t of e.sets){const v=t.weight*t.reps;d.total+=v;if(t.type==='work')d.effective+=v;}days.set(s.date,d);}
 return [...days.values()].sort((a,b)=>a.date.localeCompare(b.date));
}
function exerciseKey(name){return typeof name==='string'?name.trim().replace(/\s+/g,' ').toLocaleLowerCase('pt-BR'):'';}
function exerciseNames(sessions){const names=new Map();for(const s of sessions)for(const e of s.exercises){const key=exerciseKey(e.name);if(key&&!names.has(key))names.set(key,e.name.trim());}return [...names].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));}
function exerciseProgress(sessions,name,from='',to=''){
 const key=exerciseKey(name),days=new Map();if(!key)return [];
 for(const s of sessions){if((from&&s.date<from)||(to&&s.date>to))continue;
 for(const e of s.exercises){if(exerciseKey(e.name)!==key)continue;for(const t of e.sets){if(t.type!=='work')continue;const d=days.get(s.date)||{date:s.date,maxWeight:0,volume:0,sets:0};d.maxWeight=Math.max(d.maxWeight,t.weight);d.volume+=t.weight*t.reps;d.sets++;days.set(s.date,d);}}}
 return [...days.values()].sort((a,b)=>a.date.localeCompare(b.date));
}
// Attribute each effective set once, to the group recorded on its exercise.
function muscleGroups(sessions,from='',to=''){
 const groups=new Map();
 for(const s of sessions){if((from&&s.date<from)||(to&&s.date>to))continue;
 for(const e of s.exercises){const group=typeof e.group==='string'&&e.group.trim()?e.group.trim():'Não informado';
 for(const t of e.sets){if(t.type!=='work')continue;const row=groups.get(group)||{group,sets:0,volume:0};row.sets++;row.volume+=t.weight*t.reps;groups.set(group,row);}}}
 return [...groups.values()].sort((a,b)=>b.sets-a.sets||a.group.localeCompare(b.group,'pt-BR'));
}
// Best effective set per exercise in the selected period; ties favor reps, then earliest date.
function personalRecords(sessions,from='',to=''){
 const records=new Map();
 for(const s of sessions){if((from&&s.date<from)||(to&&s.date>to))continue;
 for(const e of s.exercises){const key=exerciseKey(e.name);if(!key)continue;
 for(const t of e.sets){if(t.type!=='work')continue;const old=records.get(key);
 if(!old||t.weight>old.weight||(t.weight===old.weight&&(t.reps>old.reps||(t.reps===old.reps&&s.date<old.date))))records.set(key,{name:e.name.trim(),date:s.date,weight:t.weight,reps:t.reps});}}}
 return [...records.values()].sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
}
function trainingHistory(sessions,from='',to=''){
 return sessions.filter(s=>(!from||s.date>=from)&&(!to||s.date<=to)).map(s=>({date:s.date,name:s.name||'Sessão sem nome',exercises:s.exercises.length,...summarize([s])})).sort((a,b)=>b.date.localeCompare(a.date));
}
if(typeof module!=='undefined'&&module.exports)module.exports={summarize,dailyVolume,exerciseNames,exerciseProgress,muscleGroups,personalRecords,trainingHistory};
if(typeof document==='undefined')return;
document.addEventListener('DOMContentLoaded',()=>{
 const el=id=>document.getElementById(id), host=el('analyticsMetrics');if(!host)return;let sessions=[];
 const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
 function renderVolume(from,to){
 const target=el('analyticsVolume');target.replaceChildren();const rows=dailyVolume(sessions,from,to);
 if(!rows.length){target.textContent='Sem dados de volume no período.';return;}
 const max=rows.reduce((m,r)=>Math.max(m,r.total),1);
 for(const r of rows){const item=document.createElement('div');item.className='analytics-volume-row';const date=document.createElement('strong');date.textContent=r.date.split('-').reverse().join('/');item.append(date);
 for(const [label,value,kind] of [['Total',r.total,'total'],['Efetivo',r.effective,'effective']]){const line=document.createElement('div'),track=document.createElement('div'),bar=document.createElement('div'),caption=document.createElement('span');line.className='analytics-volume-line';track.className='analytics-volume-track';bar.className='analytics-volume-bar '+kind;bar.style.width=(100*value/max)+'%';caption.textContent=label+': '+fmt(value)+' kg';track.append(bar);line.append(caption,track);item.append(line);}target.append(item);}
 }
 function renderExercise(from,to){
 const select=el('analyticsExercise'),target=el('analyticsExerciseProgress'),previous=select.value;select.replaceChildren();
 const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Selecione um exercício';select.append(placeholder);
 for(const [key,name] of exerciseNames(sessions)){const option=document.createElement('option');option.value=key;option.textContent=name;select.append(option);}select.value=previous;if(!select.value)select.value='';
 target.replaceChildren();if(!select.value){target.textContent='Selecione um exercício para acompanhar sua evolução.';return;}
 const rows=exerciseProgress(sessions,select.value,from,to);if(!rows.length){target.textContent='Nenhuma série efetiva deste exercício no período.';return;}
 const max=rows.reduce((m,r)=>Math.max(m,r.maxWeight),1);
 for(const r of rows){const item=document.createElement('div'),date=document.createElement('strong'),line=document.createElement('div'),caption=document.createElement('span'),track=document.createElement('div'),bar=document.createElement('div'),detail=document.createElement('small');item.className='analytics-volume-row';date.textContent=r.date.split('-').reverse().join('/');line.className='analytics-volume-line';caption.textContent='Carga máxima: '+fmt(r.maxWeight)+' kg';track.className='analytics-volume-track';bar.className='analytics-volume-bar effective';bar.style.width=(100*r.maxWeight/max)+'%';detail.textContent=fmt(r.volume)+' kg de volume efetivo · '+r.sets+' série(s) efetiva(s)';track.append(bar);line.append(caption,track);item.append(date,line,detail);target.append(item);}
 }
 function renderMuscles(from,to){
 const target=el('analyticsMuscles');target.replaceChildren();const rows=muscleGroups(sessions,from,to);
 if(!rows.length){target.textContent='Nenhuma série efetiva no período.';return;}
 const total=rows.reduce((n,r)=>n+r.sets,0),max=rows[0].sets;
 for(const r of rows){const item=document.createElement('div'),label=document.createElement('strong'),line=document.createElement('div'),caption=document.createElement('span'),track=document.createElement('div'),bar=document.createElement('div'),detail=document.createElement('small');
 item.className='analytics-volume-row';label.textContent=r.group;line.className='analytics-volume-line';caption.textContent=fmt(r.sets)+' série(s) · '+fmt(100*r.sets/total)+'%';track.className='analytics-volume-track';bar.className='analytics-volume-bar effective';bar.style.width=(100*r.sets/max)+'%';detail.textContent=fmt(r.volume)+' kg de volume efetivo';track.append(bar);line.append(caption,track);item.append(label,line,detail);target.append(item);}
 }
 function renderHistory(from,to){
 const records=el('analyticsRecords'),history=el('analyticsHistory');records.replaceChildren();history.replaceChildren();
 const append=(target,title,description)=>{const item=document.createElement('div'),heading=document.createElement('strong'),detail=document.createElement('small');item.className='analytics-volume-row';heading.textContent=title;detail.textContent=description;item.append(heading,detail);target.append(item);};
 const date=d=>d.split('-').reverse().join('/');
 for(const r of personalRecords(sessions,from,to))append(records,r.name,fmt(r.weight)+' kg × '+r.reps+' reps · '+date(r.date));
 for(const r of trainingHistory(sessions,from,to))append(history,date(r.date)+' · '+r.name,r.exercises+' exercício(s) · '+r.work+' série(s) efetiva(s) · '+fmt(r.total)+' kg total · '+fmt(r.effective)+' kg efetivo');
 if(!records.children.length)records.textContent='Nenhuma série efetiva no período.';
 if(!history.children.length)history.textContent='Nenhuma sessão no período.';
 }
 function render(){el('analyticsRecords').replaceChildren();el('analyticsHistory').replaceChildren();el('analyticsMuscles').replaceChildren();el('analyticsExerciseProgress').replaceChildren();el('analyticsVolume').replaceChildren();const from=el('analyticsFrom').value,to=el('analyticsTo').value;host.replaceChildren();if(from&&to&&from>to){el('analyticsStatus').textContent='Período inválido.';return;}const s=summarize(sessions,from,to);for(const [label,value] of [['Sessões',s.sessions],['Dias de treino',s.days],['Volume total (kg)',s.total],['Volume efetivo (kg)',s.effective],['Séries efetivas',s.work],['Séries preparatórias',s.prep],['Séries não classificadas',s.unknown]]){const card=document.createElement('div'),l=document.createElement('span'),v=document.createElement('strong');card.className='analytics-metric';l.textContent=label;v.textContent=fmt(value);card.append(l,v);host.append(card);}el('analyticsStatus').textContent=s.sessions?'Indicadores calculados a partir das sessões registradas.':'Nenhuma sessão no período.';renderVolume(from,to);renderExercise(from,to);renderMuscles(from,to);renderHistory(from,to);}
 function load(){try{const raw=JSON.parse(localStorage.getItem('system-workouts-v2')||'[]');if(!Array.isArray(raw)||raw.some(s=>!s||typeof s.date!=='string'||!Array.isArray(s.exercises)||s.exercises.some(e=>!e||!Array.isArray(e.sets)||e.sets.some(t=>!t||!Number.isFinite(t.weight)||!Number.isFinite(t.reps)))))throw Error();sessions=raw;render();}catch{sessions=[];el('analyticsRecords').replaceChildren();el('analyticsHistory').replaceChildren();el('analyticsMuscles').replaceChildren();el('analyticsExercise').replaceChildren();el('analyticsExerciseProgress').replaceChildren();host.replaceChildren();el('analyticsVolume').replaceChildren();el('analyticsStatus').textContent='Não foi possível ler os treinos. Dados originais preservados.';}}
 el('analyticsExercise').addEventListener('change',load);document.addEventListener('system:workouts',load);el('analyticsFrom').addEventListener('change',load);el('analyticsTo').addEventListener('change',load);el('analyticsClear').addEventListener('click',()=>{el('analyticsFrom').value='';el('analyticsTo').value='';load();});load();
});})();

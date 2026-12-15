const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const ctx={module:{exports:{}}};vm.runInNewContext(fs.readFileSync('js/achievements.js','utf8'),ctx);const {evaluate}=ctx.module.exports;
const today='2026-12-11',s=(id,type='work',date=today)=>({id:String(id),date,exercises:[{sets:[{type,weight:50,reps:8}]}]});
test('achievement thresholds and empty history',()=>{for(const n of [0,1,9,10,49,50,99,100]){const r=evaluate(Array.from({length:n},(_,i)=>s(i)),today);assert.equal(r.length,6);for(const a of r.slice(0,4)){assert.equal(a.count,n);assert.equal(a.unlocked,n>=a.target);}}});
test('achievement excludes prep, unknown, future and duplicate IDs',()=>{const r=evaluate([s(1),s(1),s(2,'prep'),s(3,'unknown'),s(4,'work','2026-12-12'),null],today);assert.equal(r[0].count,1);assert.equal(r[1].unlocked,false)});
test('achievement recalculates after deletion without mutating records',()=>{const input=Array.from({length:10},(_,i)=>s(i)),before=JSON.stringify(input);assert.equal(evaluate(input,today)[1].unlocked,true);assert.equal(JSON.stringify(input),before);assert.equal(evaluate(input.slice(1),today)[1].unlocked,false)});

const mark=(id,date,weight,reps=8,name='Supino',type='work')=>({id,date,exercises:[{name,sets:[{weight,reps,type}]}]});
const get=(r,id)=>r.find(a=>a.id===id);
test('Limit Breaker requires improvement on a later day, normalizes names and accepts rep improvement',()=>{const a=mark('a','2026-11-01',50),b=mark('b','2026-11-01',60),c=mark('c','2026-11-02',60,9,' SUPINO ');assert.equal(get(evaluate([b,a],today),'limit-breaker').count,0);assert.equal(get(evaluate([c,b,a],today),'limit-breaker').count,1);assert.equal(get(evaluate([a,b,mark('d','2026-11-02',90,8,'Supino','prep')],today),'limit-breaker').count,0);});
test('Relentless counts consecutive Monday weeks, not sessions or gaps',()=>{const rows=['2026-11-16','2026-11-23','2026-11-30','2026-12-07'].map((d,i)=>mark(String(i),d,50));assert.equal(get(evaluate(rows,today),'relentless').unlocked,true);assert.equal(get(evaluate(rows.filter((_,i)=>i!==1),today),'relentless').count,2);});
test('advanced achievements ignore future, invalid dates and duplicate IDs; do not mutate',()=>{const rows=[mark('a','2026-11-01',50),mark('a','2026-11-02',80),mark('b','2026-12-12',90),mark('c','2026-11-31',90)];const before=JSON.stringify(rows),r=evaluate(rows,today);assert.equal(r[0].count,1);assert.equal(get(r,'limit-breaker').count,0);assert.equal(JSON.stringify(rows),before);});

const {titleState}=ctx.module.exports;
test('titles only available for unlocked achievements',()=>{const r=evaluate([s(1)],today),t=titleState(r,'first-blood');assert.equal(t.available.length,1);assert.equal(t.name,'The Initiate');assert.equal(t.selected,'first-blood');});
test('locked or unknown title cannot be equipped',()=>{for(const id of ['limit-breaker','__proto__','unknown',''])assert.equal(titleState(evaluate([s(1)],today),id).selected,'');});
test('title revoked after removal of qualifying workout',()=>{assert.equal(titleState(evaluate([],today),'first-blood').name,'');});
const {autoTitle}=ctx.module.exports;
const count=n=>evaluate(Array.from({length:n},(_,i)=>s(i)),today);
test('auto equips first title and later new title',()=>{const a=autoTitle(count(1),'',null);assert.equal(a.selected,'first-blood');assert.equal(autoTitle(count(10),a.selected,a.seen).selected,'iron-discipline');});
test('simultaneous unlocks choose highest rank',()=>assert.equal(autoTitle(count(100),'',[]).selected,'master-of-strength'));
test('manual choice and no title survive refresh',()=>{const a=autoTitle(count(10),'',null);for(const id of ['first-blood',''])assert.equal(autoTitle(count(10),id,a.seen).selected,id);});
test('migration preserves existing eligible title',()=>assert.equal(autoTitle(count(100),'first-blood',null).selected,'first-blood'));
test('revocation clears title and reacquisition does not override manual choice',()=>{const a=autoTitle(count(10),'',null),b=autoTitle(count(1),a.selected,a.seen);assert.equal(b.selected,'');assert.equal(autoTitle(count(10),'first-blood',b.seen).selected,'first-blood');});

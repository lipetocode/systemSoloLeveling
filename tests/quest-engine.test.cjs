const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const ctx={module:{exports:{}}};vm.runInNewContext(fs.readFileSync('js/quest-engine.js','utf8'),ctx);const q=ctx.module.exports;
const base=()=>({xp:0,totalXp:0,totalQuests:0,completed:[],history:[]});
test('week starts Monday across year',()=>assert.equal(q.week('2027-01-01'),'2026-12-28'));
test('invalid date rejected',()=>assert.throws(()=>q.week('2026-02-31')));
test('five distinct training days reward once',()=>{let s=base();for(let i=1;i<=5;i++){const day='2026-12-0'+i;s=q.update({...s,day,completed:['workout']},day);}assert.equal(s.xp,300);assert.equal(q.update(s,'2026-12-05').xp,300);assert.equal(q.update({...s,completed:[]},'2026-12-05').xp,0);});
test('recovery bonus and reversal',()=>{let s=q.update(base(),'2026-12-01',true);s=q.update(s,'2026-12-02',true);assert.equal(s.xp,100);assert.equal(q.update(s,'2026-12-02',false).xp,0);});
test('new week does not repeat prior reward',()=>{let s=q.update(base(),'2026-12-01',true);s=q.update(s,'2026-12-02',true);s=q.update(s,'2026-12-07',true);assert.equal(s.xp,100);assert.equal(q.view(s,'2026-12-07')[1].progress,1);assert.ok(q.valid(s.questEngine));});

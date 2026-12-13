import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ctx=vm.createContext({window:{}});
for(const f of ['foundation-pilot.js','quality.js'])vm.runInContext(readFileSync(new URL('../'+f,import.meta.url),'utf8'),ctx);
const P=ctx.window.FacilFoundationPilot,Q=ctx.window.FacilQuality;
test('all six existing lesson lengths, review indices and checkpoint versions are preserved',()=>{
 assert.deepEqual(Array.from(P.units,u=>u.stages.length),[6,6,6,11,6,6]);
 for(let i=0;i<P.units.length;i++){
  const u=P.units[i];assert.equal(u.repairs.length,u.stages.length);
  let s=P.fresh(i),initial=P.clean(s);
  assert.ok(P.valid(initial));assert.equal(P.lessonIndex(s),i);
  for(let j=0;j<u.stages.length;j++){const result=P.afterAnswer(s,j!==0);assert.equal(result.complete,false);assert.equal(result.next.step,j+1);s=result.next;assert.ok(P.valid(s));}
  assert.equal(s.missed[0],0);
  const wrong=P.afterAnswer(s,false);assert.equal(wrong.next,s);assert.equal(wrong.complete,false);
  const correct=P.afterAnswer(s,true);assert.equal(correct.complete,true);assert.equal(P.valid(correct.next),false);
 }
});
test('English and numerical recognition answers use an explicit Spanish model',()=>{
 const models=new Map([['Her name.','Me llamo Ana.'],['A shoe','zapato'],['Ham','jamón'],['How you are','¿Cómo estás?'],['5','cinco'],['6','seis'],['7','siete'],['8','ocho'],['9','nueve'],['10','diez'],["They're from Mexico",'Soy de México.']]);
 let count=0;
 for(const unit of P.units)for(const [i,x] of unit.stages.entries())for(const q of [x.q,x.support,unit.repairs[i]].filter(Boolean)){
  const model=P.modelSpanish(q);assert.equal(typeof model,'string');assert.ok(/\p{L}/u.test(model));
  if(q.kind==='listen')assert.equal(model,q.audio);
  if(models.has(q.answers[0])){assert.equal(model,models.get(q.answers[0]));count++;}
 }
 assert.ok(count>=11);
});
test('numbers tested in the lesson have an audible introduction before the corresponding exercise',()=>{
 const u=P.units[3];const introduced=new Set();
 for(const x of u.stages){for(const text of P.introduced(x))for(const word of text.toLowerCase().split(' '))introduced.add(word);
  if(['cuatro','ocho','diez'].includes(P.modelSpanish(x.q)))assert.ok(introduced.has(P.modelSpanish(x.q)));
 }
 assert.deepEqual([...introduced].filter(v=>['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'].includes(v)).sort(),['cero','cinco','cuatro','diez','dos','nueve','ocho','seis','siete','tres','uno']);
});
test('accent-specific question requires accent, ordinary greeting remains flexible',()=>{
 const q=P.units[0].stages[3].q;assert.equal(q.accent,true);
 assert.equal(Q.grade('Buenos dias',q.answers,{type:'translation',prompt:q.prompt,strict:q.accent},'balanced').correct,false);
 assert.equal(Q.grade('Buenos días',q.answers,{type:'translation',prompt:q.prompt,strict:q.accent},'balanced').correct,true);
 assert.equal(Q.grade('Buenos dias',q.answers,{type:'translation',prompt:'Greet a friend in the morning.'},'balanced').correct,true);
});

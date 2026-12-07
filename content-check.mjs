// Run locally: node content-check.mjs
// Structural checks are not a substitute for a fluent human's editorial review.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const window={};const ctx=vm.createContext({window});
for(const f of ["knowledge.js","course-expansion.js","b1-curriculum.js","b2-curriculum.js","c1-c2-curriculum.js","curriculum.js","curriculum-29.js","quality.js","study-tools.js","lesson-variants.js","adaptive.js","stories.js"])vm.runInContext(fs.readFileSync(new URL(f,import.meta.url),"utf8"),ctx,{filename:f});
const Q=window.FacilQuality,S=window.FacilStories,lessons=window.FacilCurriculum.course.flatMap(u=>u.lessons);
const decks=window.FacilLessonVariants.buildDecks(lessons),ids=new Set();
let checked=0,named=0;
for(const a of [...decks.values()].flat(2)){
 assert.ok(a.id&&!ids.has(a.id),"duplicate activity ID "+a.id);ids.add(a.id);checked++;
 if(a.type==="build")assert.ok(a.words.every(w=>!w.includes("/")),"Malformed word tile "+a.id);
 if(a.options){assert.ok(a.options.includes(a.answer),"Missing answer "+a.id);assert.equal(new Set(a.options).size,a.options.length,"Duplicate options "+a.id);}
 if(a.options&&a.prompt==="What does this mean?"&&a.options.some(o=>Q.names(o))){
  named++;
  assert.ok(a.options.every(o=>Q.names(o)===Q.names(a.answer)),"Name gives away answer "+a.id+" "+JSON.stringify(a.options));
 }
 // Isaiah is deliberately English-pronounced in this course; no initial Spanish i.
 for(const t of [a.passage,a.audio,...(a.answers||[]),a.type==="build"?a.answer:""]){
  if(typeof t==="string")assert.ok(!/\be Isaiah\b/.test(t),"Isaiah conjunction mismatch "+a.id);
 }
}
const grade=(v,t,a={type:"translation",prompt:"Translate into Spanish"})=>Q.grade(v,[t],a);
assert.equal(grade("Mucho gusto, Maria","Mucho gusto, María.").correct,true);
assert.equal(grade("Mucho gusto, Maria","Mucho gusto, María.").accent,true);
assert.equal(grade("El nino come","El niño come.").correct,true);
assert.equal(grade("Tengo un ano","Tengo un año.").correct,false);
assert.equal(grade("Tu comes fruta?","Tú comes fruta.").correct,true);
assert.equal(grade("Tu comes fruta?","Tú comes fruta.").minor,true);
assert.equal(grade("Tu come fruta","Tú comes fruta.").correct,false);
assert.equal(Q.grade("Tu comes fruta",["Tú comes fruta."],{},"strict").correct,false);
assert.equal(grade("Hablo","Habló").correct,false);
assert.equal(grade("Si","Sí").correct,false);
assert.equal(grade("El","Él").correct,false);
assert.equal(grade("Maria","María",{type:"correction",prompt:"Add the missing accent"}).correct,false);
assert.equal(grade("Me gusta la musica","Me gusta la música.").correct,true);
assert.equal(grade("Sabia","Sabía").correct,false);
assert.equal(grade("Marìa","María").correct,false);
assert.equal(window.FacilAdaptive.speechText("Abel y Isaiah y L"),"Abel y Aisáia y el");
assert.equal(S.validate(),true);
for(const s of S.stories){
 const reached=new Set();
 function visit(r){const n=s.nodes[r.node];if(!n.choices.length){reached.add(r.node);return;}for(let i=0;i<n.choices.length;i++){const next=S.choose(s.id,r,r.node,i);assert.ok(next);visit(next);}}
 visit(S.start(s.id,null));assert.equal(reached.size,Object.values(s.nodes).filter(n=>!n.choices.length).length);
}
console.log("PASS:",checked,"course exercises;",named,"named meaning questions balanced; all story branches reachable; conservative accent grading and Isaiah pronunciation rules verified.");

// Every contextual prompt must correspond to a real lesson and preserve grading.
for(const level of ["A2","B1"]){
 const activities=lessons.filter(l=>l.level===level&&!l.assessment).flatMap(l=>l.activities);
 const prompts=window.FacilStudy.intermediatePrompts[level];
 for(const key of Object.keys(prompts)){
  const a=activities.find(x=>x.prompt===key);
  assert.ok(a,"Missing canonical prompt "+key);
  const updated=window.FacilStudy.contextualize(a,level);
  assert.notEqual(updated.prompt,a.prompt);
  assert.deepEqual({...updated,prompt:a.prompt},{...a});
 }
 console.log("PASS: "+Object.keys(prompts).length+" "+level+" contextual prompts mapped to unchanged canonical grading.");
}

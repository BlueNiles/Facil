// Run locally: node content-check.mjs
// Structural checks are not a substitute for a fluent human's editorial review.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const window={};const ctx=vm.createContext({window});
for(const f of ["knowledge.js","course-expansion.js","b1-curriculum.js","b2-curriculum.js","c1-c2-curriculum.js","curriculum.js","curriculum-29.js","quality.js","lesson-variants.js","adaptive.js","stories.js"])vm.runInContext(fs.readFileSync(new URL(f,import.meta.url),"utf8"),ctx,{filename:f});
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
// Regression: every matching deck must be solvable even if both shuffles agree.
let matchingChecked=0;
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
for(const a of [...decks.values()].flat(2).filter(a=>a.type==="matching")){
 const pairs=a.pairs;
 assert.equal(new Set(pairs.map(p=>p[1])).size,pairs.length,"Duplicate matching targets "+a.id);
 for(const permute of [xs=>[...xs],xs=>[...xs].reverse(),...Array(20).fill(shuffle)]){
  const {left,right}=Q.matchingOrder(pairs,permute);
  assert.equal(left.length,pairs.length);
  assert.equal(right.length,pairs.length);
  assert.equal(new Set(left).size,pairs.length);
  assert.equal(new Set(right).size,pairs.length);
  assert.ok(left.every(i=>Number.isInteger(i)&&i>=0&&i<pairs.length));
  assert.ok(right.every(v=>pairs.some(p=>p[1]===v)));
  if(pairs.length>1)assert.ok(!left.every((id,i)=>pairs[id][1]===right[i]),"Aligned matching answers "+a.id);
 }
 matchingChecked++;
}
assert.ok(matchingChecked>0);
console.log("PASS:",matchingChecked,"matching exercises; 22 shuffle trials per exercise");
for(const l of lessons.filter(l=>l.assessment)){
 const bank=decks.get(l.id);
 for(const deck of bank.slice(1))for(let i=0;i<deck.length;i++){
  assert.equal(deck[i].type,l.activities[i].type,"Assessment format changed "+deck[i].id);
  assert.equal(deck[i].prompt,l.activities[i].prompt,"Assessment prompt changed "+deck[i].id);
 }
}
const grade=(v,t,a={type:"translation",prompt:"Translate into Spanish"})=>Q.grade(v,[t],a);
for(const [answer,canonical] of [["Trabajo.","Yo trabajo."],["Soy enfermera.","Soy enfermero."],["Hola, ¿qué tal?","Hola, ¿cómo estás?"],["Si tuviese más tiempo, estudiaría otro idioma.","Si tuviera más tiempo, estudiaría otro idioma."],["Presentó la solicitud de nuevo.","Volvió a presentar la solicitud."]]){
 assert.equal(grade(answer,canonical).correct,true,answer);
 assert.equal(grade(answer,canonical,{type:"listening",prompt:"Listen and write what you hear."}).correct,false,answer);
}
assert.equal(grade("Trabajas.","Yo trabajo.").correct,false);
assert.equal(grade("Soy enfermera.","Soy enfermero.",{type:"translation",strict:true}).correct,false);
for(const mode of ["relaxed","balanced","strict"]){
 assert.equal(Q.grade("  MUCHO GUSTO  ",["Mucho gusto."],{},mode).correct,true);
 assert.equal(Q.grade("Hola como estás",["Hola, cómo estás?"],{},mode).correct,false);
 assert.equal(Q.grade("Hola, ¿cómo estás",["Hola, ¿cómo estás?"],{},mode).correct,true);
 assert.equal(Q.grade("hablo",["habló"],{type:"conjugation"},mode).correct,false);
}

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

vm.runInContext(fs.readFileSync(new URL("immersion-data.js",import.meta.url),"utf8"),ctx,{filename:"immersion-data.js"});
const immersion=window.FacilImmersionData;
const immersionIds=new Set();
for(const item of [...immersion.passages,...immersion.scenes]){
 assert.ok(!immersionIds.has(item.id),"Duplicate immersion ID "+item.id);immersionIds.add(item.id);
 assert.ok(item.questions.length>0);
 for(const q of item.questions){
  assert.ok(q.options.includes(q.answer),"Missing immersion answer "+item.id);
  assert.equal(new Set(q.options).size,q.options.length,"Duplicate immersion option "+item.id);
 }
 if(item.lines)assert.equal(item.lines.length,item.translations.length,"Translation alignment "+item.id);
 if(item.readingOnly){
  assert.ok(item.lines.join(" ").split(/\s+/).length>=150);
  assert.ok(item.questions.length>=4&&item.task&&item.model);
  assert.ok(!Object.hasOwn(item,"dictation"),"Unrecorded reading must not offer dictation");
 }
}
console.log("PASS:",immersionIds.size,"immersion activities; extended reading structure checked");

const question="Hola, ¿cómo estás?";
assert.equal(grade("Hola,como estas",question).correct,true);
assert.equal(grade("Hola,como estas",question,{type:"translation",strict:true}).correct,false);
assert.equal(grade("Hola,¿cómo estás?",question).correct,true);
assert.equal(grade("Holacómo estás",question).correct,false);
assert.equal(grade("Volvieron a presentar la solicitud.","Volvió a presentar la solicitud.").correct,false);
assert.equal(grade("Creo que tienen razón.","Creo que tiene razón.").correct,false);
assert.equal(grade("Se suponía que llegarían temprano.","Se suponía que llegaría temprano.").correct,false);
assert.equal(grade("¿Compraste la fruta? Sí, la compré.","¿Compraste las frutas? Sí, las compré.").correct,false);
const arrangements=lessons.find(l=>l.id==="a2-5-making-arrangements-and-changes").activities.find(a=>a.id.endsWith("-q2"));
for(const v of ["queda","viene","va","parece"])assert.ok(Q.grade(v,arrangements.answers,arrangements).correct,v);
assert.ok(!Q.grade("quedan",arrangements.answers,arrangements).correct);
const clarification=lessons.find(l=>l.id==="b2-6-clarify-misunderstandings-in-conversation").activities.find(a=>a.id.endsWith("-q2"));
assert.ok(Q.grade("correctamente",clarification.answers,clarification).correct);
let pronounPairs=0;
for(const a of [...decks.values()].flat(2))if(a.type==="matching")for(const [es,en] of a.pairs){
 if(es==="tú"){assert.equal(en,"you (informal)");pronounPairs++;}
 if(es==="usted"){assert.equal(en,"you (formal)");pronounPairs++;}
}
assert.ok(pronounPairs>0);
console.log("PASS: explicit pronoun mappings, question accents, punctuation boundaries, person/number contrasts and contextual answer sets");

for(const f of ["conversation-data.js","conversation-simulator.js"])vm.runInContext(fs.readFileSync(new URL(f,import.meta.url),"utf8"),ctx,{filename:f});
let replies=0,wrongReplies=0;
for(const scenario of window.FacilConversations)for(const node of Object.values(scenario.nodes)){
 for(const c of node.choices||[])for(const v of [c.text,...c.variants]){
  assert.equal(window.FacilSimulator.grade(node,v).kind,"correct",scenario.id+": "+v);replies++;
 }
 for(const w of node.wrong||[]){
  assert.equal(window.FacilSimulator.grade(node,w.text).kind,"wrong",scenario.id+": "+w.text);wrongReplies++;
 }
}
assert.ok(replies>0&&wrongReplies>0);
console.log("PASS:",replies,"conversation replies and",wrongReplies,"known incorrect replies");

const {COURSE_QUEUE}=await import("./backend/course-audio-queue.mjs");
const queued=new Set(COURSE_QUEUE.map(([phrase])=>phrase));
const listening=immersion.passages.filter(p=>p.listeningOnly);
assert.deepEqual(Array.from(listening,p=>p.level),["Pre-A1","A1","A2","B1","B2","C1","C2"]);
let listeningClips=0,listeningQuestions=0;
for(const p of listening){
 assert.ok(!p.readingOnly&&!Object.hasOwn(p,"dictation")&&p.skill&&p.task&&p.model);
 assert.ok(p.questions.length>=2);
 for(const line of p.lines){assert.ok(queued.has(line),"Unapproved audio phrase: "+line);listeningClips++;}
 listeningQuestions+=p.questions.length;
}
assert.equal(listeningClips,26);
assert.equal(listeningQuestions,25);
console.log("PASS:",listening.length,"listening challenges,",listeningClips,"existing queued clips,",listeningQuestions,"comprehension questions; no new recording phrases");

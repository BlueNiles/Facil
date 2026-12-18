import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const file of ["mundo.js","adventure.js","world.js","arcade.js","audio/javier-manifest.js","experience.js","progress-tools.js"])vm.runInContext(fs.readFileSync(new URL("../"+file,import.meta.url),"utf8"),ctx);
const {FacilMundo:M,FacilAdventure:A,FacilExperience:E,FacilJavierLibrary:L,FacilProgressTools:T}=ctx.window;
const plain=x=>JSON.parse(JSON.stringify(x)),day="2026-12-13",fresh=()=>({adventure:A.blank(),mundo:M.blank(),xp:20,totalAnswered:3,completedLessons:["prea1-1"]});
function complete(p,id,seed,hit=true){assert.ok(M.start(p,id,seed));for(let i=0;i<4;i++){const q=M.current(p);assert.ok(q);assert.ok(M.answer(p,hit?0:1));assert.equal(M.answer(p,0),false);const res=M.next(p,day);if(i===3)return res;assert.equal(res.done,false);}}
test("12 independent neighborhood missions, every recording indexed, and no reference art inside repository",()=>{
 assert.equal(M.people.length,12);assert.equal(M.people.find(c=>c.id==="lupe").role,"Cleaning business owner");assert.equal(M.people.find(c=>c.id==="maria").role,"Respiratory therapist");assert.equal(M.people.find(c=>c.id==="abel").role,"Anesthesia professional");assert.equal(M.people.find(c=>c.id==="perro").role,"Everyone’s Chihuahua");assert.equal(M.people.find(c=>c.id==="chico").role,"Pillo’s beagle");
 assert.equal(new Set(M.rows.map(q=>q.id)).size,M.rows.length);
 for(const q of M.rows){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.ok(E.matchRecording(L,E.mergeRemoteCourse(),q.es,{wordStudy:false}),q.es);}
 for(const c of M.people){for(let seed=0;seed<20;seed++){const p=fresh();assert.ok(M.start(p,c.id,seed));assert.equal(new Set(p.mundo.session.questions).size,4,c.id);assert.ok(M.valid(p.mundo));}}
 assert.equal(fs.existsSync(new URL("../Facil-Private-Character-Pack.json",import.meta.url)),false);
});
test("first wins reward once; weekly progress rolls over, course history and XP remain untouched",()=>{
 const p=fresh();let r=complete(p,"lupe",1);assert.equal(r.coins,12);assert.equal(r.score,100);assert.equal(p.adventure.coins,12);assert.equal(complete(p,"lupe",2).coins,0);assert.equal(p.adventure.coins,12);
 for(const id of ["cruz","l","hoka"])complete(p,id,42);assert.equal(p.mundo.week.completed.length,4);assert.equal(p.mundo.week.key,"2026-12-07");assert.equal(M.weekKey("2026-12-14"),"2026-12-14");
 assert.equal(p.xp,20);assert.equal(p.totalAnswered,3);assert.deepEqual(p.completedLessons,["prea1-1"]);assert.ok(M.valid(p.mundo));
});
test("checkpoint persisted at feedback; invalid progress and private data rejected",()=>{
 const p=fresh();M.start(p,"lupe",33);const q=M.current(p);M.answer(p,1);assert.equal(p.mundo.misses[q.id],1);const saved=plain(p.mundo);p.mundo=M.clean(saved);assert.equal(M.current(p).id,q.id);assert.equal(M.answer(p,0),false);assert.equal(M.next(p,day).done,false);assert.ok(M.valid(p.mundo));assert.equal(M.valid({...saved,session:{...saved.session,questions:["news","news","news","news"]}}),false);assert.equal(M.valid({...saved,privateCast:"secret"}),false);
 const defaults=fs.readFileSync(new URL("../app.js",import.meta.url),"utf8").match(/const defaults = (\{[^\n]+\});/)[1];const original=vm.runInContext("("+defaults+")",ctx);assert.equal(T.snapshot(original).progress.mundo,undefined);original.mundo=p.mundo;original.adventure=p.adventure;assert.deepEqual(plain(T.parse(JSON.stringify(T.snapshot(original))).progress.mundo),plain(p.mundo));assert.equal(T.snapshot({...original,privateCast:"do not export"}).progress.privateCast,undefined);
});
test("strict pack format excludes URL, scripts, extra fields, and invalid arrays",()=>{
 const good={format:"facil-private-cast-v1",sheets:Array(3).fill("UklGR"+ "A".repeat(27))};assert.equal(M.validatePack(good),true);for(const bad of [{...good,sheets:["https://example.org",...good.sheets.slice(1)]},{...good,url:"https://example.org"},{...good,sheets:Array(3).fill("<svg/onload=alert(1)>")},{...good,sheets:good.sheets.slice(0,2)}])assert.equal(M.validatePack(bad),false);
});


test("L pilot uses exact approved recordings and leaves other characters and legacy sessions valid",()=>{
 const approved=JSON.parse(fs.readFileSync(new URL("../audio/l-v10/manifest.json",import.meta.url),"utf8"));
 ctx.window.FacilLVoice={};try{
   const ids=new Set();
   for(let seed=0;seed<100;seed++){const p=fresh();assert.ok(M.start(p,"l",Math.imul(seed,4294967)>>>0));for(let i=0;i<4;i++){const q=M.current(p);ids.add(q.voice);assert.equal(approved.find(c=>c.phraseId===q.voice)?.text,q.es);assert.ok(M.answer(p,0));M.next(p,day);}assert.ok(M.valid(p.mundo));}
   assert.equal(ids.size,13);
   const p=fresh();assert.ok(M.start(p,"pillo",3));assert.equal(M.current(p).es,M.bank[M.current(p).id].es);assert.equal(M.current(p).voice,undefined);
 }finally{delete ctx.window.FacilLVoice;}
 const p=fresh();assert.ok(M.start(p,"l",1));assert.equal(M.current(p).es,"el equipo");
});


test("expanded L mission keeps four unique steps, stable legacy checkpoints, and exact L-only clips",()=>{
 const legacy=fresh();assert.ok(M.start(legacy,"l",1));M.answer(legacy,0);const old=plain(legacy.mundo);
 ctx.window.FacilLVoice={};try{
  assert.deepEqual(plain(M.clean(old)),old);
  const decks=new Set();let expanded;
  for(let seed=0;seed<100;seed++){
   const p=fresh();assert.ok(M.start(p,"l",Math.imul(seed,4294967)>>>0));
   assert.equal(new Set(p.mundo.session.questions).size,4);
   decks.add(p.mundo.session.questions.join(","));
   if(p.mundo.session.questions[0].startsWith("l-")){M.answer(p,1);expanded=plain(p.mundo);}
  }
  assert.ok(decks.size>20);assert.ok(expanded);delete ctx.window.FacilLVoice;
  assert.deepEqual(plain(M.clean(expanded)),expanded);
  const other=fresh();assert.ok(M.start(other,"pillo",3));assert.ok(other.mundo.session.questions.every(id=>!id.startsWith("l-")));
 }finally{delete ctx.window.FacilLVoice;}
});

test("all opt-in characters have a final written challenge, correct actor routing and checkpoint-safe replies",()=>{
 ctx.window.FacilLVoice={};try{
  for(const char of M.people){
   const p=fresh();p.mundo.difficulty="challenge";assert.ok(M.start(p,char.id,27));
   for(let i=0;i<3;i++){assert.ok(M.answer(p,0));M.next(p,day);}
   const q=M.current(p);assert.ok(M.isReply(p.mundo.session,q),char.id);assert.equal(M.gradeReply(q,q.reply.accept[0]),true);assert.equal(M.gradeReply(q,q.reply.accept.at(-1).toUpperCase()),true);
   assert.equal(M.gradeReply(q,"pineapple"),false);assert.equal(M.submitReply(p," "),false);
   assert.equal(M.submitReply(p,q.reply.accept.at(-1)),true);assert.equal(M.submitReply(p,q.reply.accept[0]),false);
   const saved=plain(p.mundo);p.mundo=M.clean(saved);assert.deepEqual(plain(p.mundo),saved);assert.equal(M.next(p,day).score,100);
   assert.equal(char.id==="l",!!q.voice);
  }
 }finally{delete ctx.window.FacilLVoice;}
});
test("written challenges reject meaningless input and preserve incorrect answer feedback, beginner stays in recognition",()=>{
 const p=fresh();p.mundo.difficulty="challenge";M.start(p,"hoka",4);
 for(let i=0;i<3;i++){M.answer(p,0);M.next(p,day);}
 const q=M.current(p);assert.ok(q.reply);assert.equal(M.submitReply(p,"X".repeat(241)),false);
 assert.ok(M.submitReply(p,"Tengo sueño"));assert.equal(p.mundo.session.answers.at(-1),1);assert.equal(M.next(p,day).score,75);
 const old=fresh();old.mundo.difficulty="starter";M.start(old,"hoka",4);for(let i=0;i<4;i++){assert.ok(!M.isReply(old.mundo.session,M.current(old)));M.answer(old,0);M.next(old,day);}
});

import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import vm from "node:vm";
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const f of ["adventure.js","arcade.js","audio/javier-manifest.js","experience.js","progress-tools.js"])vm.runInContext(fs.readFileSync(new URL("../"+f,import.meta.url),"utf8"),ctx);
const A=ctx.window.FacilAdventure,E=ctx.window.FacilExperience,day="2026-12-13",plain=x=>JSON.parse(JSON.stringify(x));
const finish=(p,id,route="plaza",incorrect=false)=>{const s=A.start(p,id);assert.ok(s);if(!s.route)assert.ok(A.branch(s,route));while(!s.done){const q=A.bank[s.ids[s.index]];assert.ok(A.answer(p,s,incorrect?(q.answer+1)%q.options.length:q.answer));assert.equal(A.answer(p,s,q.answer),false);assert.ok(A.next(p,s,day));}return s;};
test("eleven distinct missions, explicit branches, budget, unlocked regions, and exact existing Javier targets",()=>{
 assert.equal(A.missions.length,11);assert.equal(new Set(A.questions.map(q=>q.id)).size,A.questions.length);
 const remote=E.mergeRemoteCourse();for(const text of A.audioTargets())assert.ok(E.matchRecording(ctx.window.FacilJavierLibrary,remote,text,{wordStudy:false}),text);
 for(const m of A.missions)for(const id of m.ids)assert.ok(A.bank[id]);
 for(const q of A.questions){assert.ok(q.options[q.answer]);assert.equal(new Set(q.options).size,q.options.length);if(q.reply)assert.equal(q.options[q.answer],q.es);}
 const p={adventure:A.blank()},a=A.start(p,"plaza"),b=A.start(p,"plaza");A.branch(a,"plaza");A.branch(b,"market");assert.notDeepEqual(plain(a.ids),plain(b.ids));
 const market=finish(p,"market");assert.equal(market.budget,5);assert.equal(market.cart.length,3);assert.equal(p.adventure.coins,12);
 const fail=finish(p,"market","plaza",true);assert.equal(fail.budget,50);assert.equal(fail.cart.length,0);assert.equal(p.adventure.coins,12);
 assert.equal(A.start(p,"puebla"),null);assert.equal(A.start(p,"oaxaca"),null);
 for(const m of A.missions.filter(m=>!m.unlock&&m.id!=="market"))finish(p,m.id);
 assert.equal(p.adventure.stamps.length,9);assert.ok(A.start(p,"puebla"));assert.ok(A.start(p,"oaxaca"));finish(p,"puebla");finish(p,"oaxaca");
 assert.equal(p.adventure.stamps.length,11);assert.ok(A.valid(p.adventure));
});
test("virtual coins, bounded lesson rewards, daily/weekly bonuses, accessory ledger, no duplicate stamp or challenge rewards",()=>{
 const p={adventure:A.blank(),xp:100,totalAnswered:8};assert.ok(A.valid(p.adventure));assert.equal(A.buy(p,"star"),false);
 for(let i=0;i<35;i++)A.recordCourse(p,true,{prompt:"preterite"},{},day);assert.equal(p.adventure.coins,30);
 A.recordGame(p,4,day);finish(p,"market");assert.equal(p.adventure.coins,54);assert.equal(p.adventure.daily.claimed,true);
 const before=p.adventure.coins;finish(p,"market");assert.equal(p.adventure.coins,before);assert.ok(A.buy(p,"compass"));assert.equal(p.adventure.coins,before-15);assert.ok(A.buy(p,"compass"));assert.equal(p.adventure.coins,before-15);assert.ok(A.valid(p.adventure));assert.equal(p.xp,100);assert.equal(p.totalAnswered,8);
 A.rollover(p,"2026-12-14");assert.equal(p.adventure.daily.course,0);assert.equal(p.adventure.weekly.course,0);assert.equal(p.adventure.daily.claimed,false);
 A.recordCourse(p,false,{prompt:"preterite"},{},day);assert.equal(A.priority(p,"past"),1);A.recordCourse(p,true,{prompt:"preterite"},{},day);assert.equal(A.priority(p,"past"),0);
 assert.equal(A.valid({...p.adventure,coins:1000000}),false);assert.equal(A.valid({...p.adventure,owned:["plain","star"]}),false);
});
test("legacy backup unaffected; adventure and classic stamps survive export and parse",()=>{
 const defaults=fs.readFileSync(new URL("../app.js",import.meta.url),"utf8").match(/const defaults = (\{[^\n]+\});/)[1];
 const p=vm.runInContext("("+defaults+")",ctx),T=ctx.window.FacilProgressTools;
 const old=T.snapshot(p);assert.equal(old.progress.adventure,undefined);p.adventure=A.blank();p.arcade={records:{},words:{},stamps:["plaza"]};
 finish(p,"market");finish(p,"plaza");A.buy(p,"compass");
 const backup=T.parse(JSON.stringify(T.snapshot(p)));assert.deepEqual(plain(backup.progress.adventure),plain(p.adventure));assert.deepEqual(plain(backup.progress.arcade.stamps),["plaza"]);
});

import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const f of ["adventure.js","world.js","arcade.js","audio/javier-manifest.js","experience.js","progress-tools.js"])vm.runInContext(fs.readFileSync(new URL("../"+f,import.meta.url),"utf8"),ctx);
const W=ctx.window.FacilWorld,A=ctx.window.FacilAdventure,E=ctx.window.FacilExperience,day="2026-12-13",plain=x=>JSON.parse(JSON.stringify(x));
const fresh=()=>({world:W.blank(),adventure:A.blank(),xp:500,totalAnswered:40});
function complete(p,id,route,seed=10,fail=false,typed=false){
 assert.ok(W.start(p,id,seed));assert.ok(W.branch(p,route));let r;
 do{const q=W.current(p),a=typed&&q.kind==="say"?{kind:"text",text:fail?"wrong":q.es}:{kind:"choice",index:fail?(q.correct+1)%q.options.length:q.correct};assert.ok(W.answer(p,a));assert.equal(W.answer(p,a),false);r=W.next(p,day);}while(!r.done);return r;
}
test("eight distinct Mexico locations, 16 routes, 77 selectable existing audio targets and valid choices",()=>{
 assert.equal(W.places.length,8);assert.equal(W.places.flatMap(m=>m.routes).length,16);assert.ok(W.places.some(m=>m.name==="Chihuahua, Chihuahua"));assert.ok(W.places.some(m=>m.id==="hospital"));
 const remote=E.mergeRemoteCourse();for(const text of W.audioTargets())assert.ok(E.matchRecording(ctx.window.FacilJavierLibrary,remote,text,{wordStudy:false}),text);
 for(const m of W.places)for(const route of m.routes){assert.equal(route.groups.length,route.chapters.length);for(const g of route.groups)for(const id of g)assert.ok(W.bank[id],id);}
 for(const q of W.rows){assert.ok(q.options[q.correct]);assert.equal(q.options.length,new Set(q.options).size);if(q.kind==="say")assert.equal(q.options[q.correct],q.es);}
 assert.equal(new Set(W.rows.map(x=>x.id)).size,W.rows.length);assert.ok(W.audioTargets().length>=70);
});
test("regional unlocks, alternate story outcomes, randomized decks, equal wallet and no course modification",()=>{
 const p=fresh();assert.equal(W.start(p,"yucatan",1),false);assert.ok(W.start(p,"chihuahua",1));assert.ok(W.branch(p,"plaza"));const a=plain(W.deck(p.world.session));W.start(p,"chihuahua",20000);W.branch(p,"plaza");assert.notDeepEqual(a,plain(W.deck(p.world.session)));
 const r=complete(p,"chihuahua","trip");assert.equal(r.score,100);assert.equal(r.coins,12);assert.equal(p.adventure.coins,12);assert.equal(W.start(p,"cdmx",1),true);assert.equal(W.start(p,"guadalajara",1),false);
 complete(p,"hospital","patient",50,false,true);assert.equal(p.world.stamps.length,2);assert.equal(W.start(p,"guadalajara",1),true);
 complete(p,"home","evening");assert.ok(W.start(p,"yucatan",1));
 const market=complete(p,"mystery","market");const before=p.adventure.coins,station=complete(p,"mystery","station");assert.notEqual(market.ending,station.ending);assert.equal(p.adventure.coins,before);assert.equal(station.first,false);
 for(const m of W.places.filter(x=>!p.world.stamps.includes(x.id)))complete(p,m.id,m.routes[0].id);
 assert.equal(p.world.stamps.length,8);assert.equal(p.adventure.coins,96);assert.equal(p.xp,500);assert.equal(p.totalAnswered,40);
 assert.ok(A.buy(p,"house-plant"));assert.equal(p.adventure.coins,84);assert.equal(p.adventure.equipped,"plain");assert.ok(A.buy(p,"compass"));assert.equal(p.adventure.equipped,"compass");assert.equal(p.adventure.coins,69);
 assert.ok(A.valid(p.adventure));assert.ok(W.valid(p.world));assert.equal(complete(p,"hospital","staff",8,true).score,0);
 assert.ok(W.start(p,"hospital",2));assert.equal(p.world.session.level,"starter");
});
test("checkpoint survives refresh, including pending feedback; malformed state rejected, no repeat reward",()=>{
 const p=fresh();W.start(p,"hospital",222);W.branch(p,"patient");const q=W.current(p);W.answer(p,{kind:"choice",index:q.correct});const saved=plain(p.world);assert.ok(W.valid(saved));p.world=W.clean(saved);assert.equal(W.current(p).id,q.id);assert.equal(p.world.session.pending,true);assert.equal(W.answer(p,{kind:"choice",index:q.correct}),false);W.next(p,day);assert.equal(p.world.session.pending,false);assert.notEqual(W.current(p).id,q.id);
 assert.equal(W.valid({...saved,session:{...saved.session,answers:[{kind:"choice",index:900}]}}),false);
 assert.ok(W.matchText(W.bank.headache,"Me duele la cabeza."));assert.ok(W.matchText(W.bank.makeAppointment||W.bank["make-appointment"],"Quiero hacer una cita."));assert.equal(W.matchText(W.bank.water,"¿Me da agua, por favor?"),true);
 assert.equal(W.matchText(W.bank["make-appointment"],"No quiero hacer una cita."),false);
 assert.ok(W.visit(p,"la cama"));assert.ok(W.visit(p,"la cama"));assert.equal(p.world.seen.length,1);assert.equal(W.visit(p,"<script>"),false);
});
test("classic adventure checkpoint and world state persist through strict portable backup",()=>{
 const defaults=fs.readFileSync(new URL("../app.js",import.meta.url),"utf8").match(/const defaults = (\{[^\n]+\});/)[1];
 const p=vm.runInContext("("+defaults+")",ctx),T=ctx.window.FacilProgressTools;const old=T.snapshot(p);assert.equal(old.progress.world,undefined);
 p.world=W.blank();p.adventure=A.blank();p.arcade={records:{},words:{},stamps:["plaza"]};
 const classic=A.start(p,"market");A.answer(p,classic,A.bank.cheese.answer);p.adventure.checkpoint=A.checkpoint(classic);assert.ok(A.valid(p.adventure));
 W.start(p,"chihuahua",123);W.branch(p,"trip");W.answer(p,{kind:"choice",index:W.current(p).correct});W.visit(p,"la mesa");
 const b=T.parse(JSON.stringify(T.snapshot(p)));assert.deepEqual(plain(b.progress.world),plain(p.world));assert.deepEqual(plain(b.progress.adventure),plain(p.adventure));assert.deepEqual(plain(b.progress.arcade.stamps),["plaza"]);
 const restored=A.resumeCheckpoint(b.progress,b.progress.adventure.checkpoint);assert.equal(restored.budget,30);assert.equal(restored.cart.length,1);assert.equal(restored.feedback.correct,true);assert.equal(A.answer(b.progress,restored,A.bank.cheese.answer),false);A.next(b.progress,restored,day);assert.equal(restored.index,1);
});

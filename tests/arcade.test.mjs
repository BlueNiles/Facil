import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
import test from "node:test";
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const f of ["arcade.js","audio/javier-manifest.js","experience.js","progress-tools.js"]) vm.runInContext(fs.readFileSync(new URL("../"+f,import.meta.url),"utf8"),ctx);
const A=ctx.window.FacilArcade,E=ctx.window.FacilExperience;
test("six playable game types, three sequential town missions, unique content and exact recording resolution",()=>{
 assert.equal(A.GAMES.length,6);assert.equal(A.TOWN.length,3);
 const rows=[...A.WORDS,...A.SENTENCES,...A.CLUES,...A.ORDERS];assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 for(const row of rows){assert.ok(row.es&&row.en);if(row.options){assert.equal(new Set(row.options).size,row.options.length);assert.ok(row.options.includes(row.answer));}}
 const remote=E.mergeRemoteCourse();for(const text of A.audioTargets())assert.ok(E.matchRecording(ctx.window.FacilJavierLibrary,remote,text,{wordStudy:false}),text);
});
test("adaptive missed recall priority and accent-sensitive sentence checks",()=>{
 const items=A.WORDS.slice(0,3),stats={[items[0].id]:{attempts:10,correct:10},[items[2].id]:{attempts:3,correct:0}};
 assert.equal(A.prioritize(items,stats,a=>a)[0].id,items[2].id);
 assert.equal(A.acceptedSentence({es:"¿Dónde está el baño?"},"Dónde está el baño"),true);
 assert.equal(A.acceptedSentence({es:"¿Dónde está el baño?"},"Donde esta el bano"),false);
});
test("record sanitation, migration, valid backup and stamp sequence",()=>{
 assert.ok(A.valid(A.blank()));
 const raw={records:{rush:{played:1,best:80,correct:4,attempts:5,bestTimed:4}},words:{"w-apple":{correct:1,attempts:2}},stamps:["plaza","taqueria"]};
 assert.ok(A.valid(raw));assert.equal(A.clean(raw).records.rush.bestTimed,4);
 assert.equal(A.clean({...raw,stamps:["taqueria"]}).stamps.length,0);
 assert.equal(A.valid({...raw,stamps:["taqueria"]}),false);
 assert.equal(A.valid({...raw,words:{"w-apple":{attempts:0,correct:2}}}),false);
 const defaults=fs.readFileSync(new URL("../app.js",import.meta.url),"utf8").match(/const defaults = (\{[^\n]+\});/)[1];
 const progress=vm.runInContext("("+defaults+")",ctx);
 const backup=ctx.window.FacilProgressTools.snapshot({...progress,arcade:raw},undefined,undefined,new Date('2026-12-13T12:00:00Z'));
 assert.equal(backup.progress.arcade.stamps.length,2);
 assert.equal(ctx.window.FacilProgressTools.parse(JSON.stringify(backup)).progress.arcade.records.rush.bestTimed,4);
});

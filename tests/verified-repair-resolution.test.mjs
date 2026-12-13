import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import fs from 'node:fs';
const source=fs.readFileSync(new URL('../experience.js',import.meta.url),'utf8');
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
vm.runInContext(source,ctx,{filename:'experience.js'});
const E=ctx.window.FacilExperience;
const raw=source.match(/const validatedRepairIndex=Object.freeze\((\{[^\n]+\})\);/);
assert.ok(raw);
const repairs=JSON.parse(raw[1]);
const evidence=JSON.parse(fs.readFileSync(new URL('./repair-audio-local-evidence.json',import.meta.url),'utf8'));
test('only seventeen independently signal-verified files are published',()=>{
 assert.equal(Object.keys(repairs).length,17);
 for(const [phrase,{file}] of Object.entries(repairs))assert.ok(evidence.some(x=>x.phrase===phrase&&x.file===file&&x.passed));
 assert.equal(repairs.luego,undefined);assert.equal(repairs.más,undefined);
});
test('previous static and stale shared manifest mappings cannot restore the known failed file',()=>{
 const old=Object.fromEntries(Object.entries(repairs).filter(([,v])=>v.replaces).map(([p,v])=>[p,v.replaces]));
 const merged=E.mergeRemoteCourse(old);
 for(const [phrase,{file}] of Object.entries(repairs)){
  assert.equal(merged[phrase],file);
  assert.equal(E.matchRecording({},merged,phrase,{wordStudy:true}).file,file);
 }
 assert.equal(E.matchRecording({},merged,'Cómo',{wordStudy:true}).file,repairs.cómo.file);
 assert.equal(E.matchRecording({},merged,'Me',{wordStudy:true}).file,repairs.me.file);
});
test('future independently indexed files take precedence, accents and whole sentences stay distinct',()=>{
 const newer='a'.repeat(64)+'.mp3',merged=E.mergeRemoteCourse({'días':newer});
 assert.equal(E.matchRecording({},merged,'días',{wordStudy:true}).file,newer);
 assert.notEqual(E.matchRecording({},merged,'como',{wordStudy:true})?.file,repairs.cómo.file);
 assert.notEqual(E.matchRecording({},merged,'tacos',{wordStudy:true})?.file,repairs.taco.file);
 assert.notEqual(E.matchRecording({},merged,'Me llamo Ana.',{wordStudy:false})?.file,repairs['Me llamo María.'].file);
});

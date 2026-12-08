const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context={window:{}};
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../quality.js'),'utf8'),context);
const {grade}=context.window.FacilQuality;
const taco={type:'translation',prompt:'At a taquería, say “I want two tacos”.'};
const greeting={type:'translation',prompt:'Say hello and ask how someone is.'};
test('optional first-person subject',()=>{
 assert.equal(grade('yo quiero dos tacos',['Quiero dos tacos.'],taco).correct,true);
 assert.equal(grade('quiero dos tacos',['Yo quiero dos tacos.'],taco).correct,true);
 assert.equal(grade('yo quieres dos tacos',['Quiero dos tacos.'],taco).correct,false);
 assert.equal(grade('yo quiero dos taco',['Quiero dos tacos.'],taco).correct,false);
});
test('ordinary greeting accepts missing accents with guidance',()=>{
 const r=grade('hola como estas',['Hola, ¿cómo estás?'],greeting);
 assert.equal(r.correct,true);assert.equal(r.accent,true);
 assert.equal(grade('hola como estas',['Hola, ¿cómo estás?'],greeting,'strict').correct,false);
 assert.equal(grade('hola como estas',['Hola, ¿cómo estás?'],{...greeting,prompt:'Practice accents'}).correct,false);
});

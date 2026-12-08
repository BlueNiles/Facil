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

test('matching names do not reveal answers',()=>{
 const pairs=[['Hasta mañana, Abel.','See you tomorrow, Abel.'],['¡Qué gusto verte, Lupe!','Great to see you, Lupe!'],['Buenas tardes, Hannia.','Good afternoon, Hannia.']];
 const revised=context.window.FacilQuality.matchingPairs(pairs);
 assert.equal(revised[1][0],'¡Qué gusto verte, Abel!');
 assert.equal(revised[2][1],'Good afternoon, Abel.');
 assert.equal(pairs[1][0],'¡Qué gusto verte, Lupe!');
});
test('matching options never align for unique choices',()=>{
 const perm=a=>a.length? a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
 for(let count=2;count<=6;count++){
 const pairs=Array.from({length:count},(_,i)=>['Spanish '+i,'English '+i]);
 for(const order of perm(pairs.map(p=>p[1]))){
 const options=context.window.FacilQuality.matchingOptions(pairs,()=>order.slice());
 assert.equal(new Set(options).size,count);
 assert.ok(options.every((x,i)=>x!==pairs[i][1]));
 }
 }
});

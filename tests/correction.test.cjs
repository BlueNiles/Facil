const assert=require('node:assert/strict');
global.window={};require('../quality.js');
const Q=window.FacilQuality,a={type:'translation',prompt:'Translate into Spanish: They are at home (female group).'};
const c=Q.correction('estan es in casa',['Ellas están en casa.'],a);
assert.deepEqual(c.changes,[{from:'',to:'ellas'},{from:'estan',to:'están'},{from:'es',to:''},{from:'in',to:'en'}]);
assert.equal(c.tips.length,3);
assert.equal(Q.grade('estan es in casa',['Ellas están en casa.'],a).correct,false);
const cases=[
 ['Ella es en casa','Ella está en casa.','estar'],
 ['Soy en México','Estoy en México.','estar'],
 ['Ellos están en casa','Ellas están en casa.','female group'],
 ['Tú comes fruta','Tú come fruta.',''], // comparison still works where no safe grammar rule applies
 ['Tu comes fruta','Tú comes fruta.','accent'],
 ['los casa','la casa','feminine singular'],
 ['in casa','en casa','Spanish en'],
 ['Me gusta','No me gusta','negative']
];
for(const [v,t,why] of cases){const c=Q.correction(v,[t],a);assert.ok(c.changes.length);if(why)assert.ok(c.tips.some(x=>x.includes(why)),JSON.stringify(c));}
assert.equal(Q.correction('yo estoy in casa',['Estamos en casa.','Estoy en casa.'],a).answer,'Estoy en casa.');
assert.equal(Q.correction('I is here',['I am here'],{prompt:'Translate into English'}).tips.length,0);
assert.equal(Q.correction('x',['x'],a).changes.length,0);
assert.ok(Q.correction('hola',['hola'],{type:'mcq'}).answer);
console.log('PASS: reported answer, subject, accents, ser/estar, articles, prepositions, negation, comparison, closest accepted alternative, English safeguards');

// Read-only coverage audit for the current course. No provider calls.
// Usage: node audio-coverage.mjs /path/to/course-audio-queue.mjs [public-manifest.json]
// Queue input is the trusted, ordered course export; never reorder or replace
// its entries. Report separates the deployed 10k plan and the longer export.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const [queuePath,manifestPath]=process.argv.slice(2);
if(!queuePath)throw new Error("Supply the trusted local course-audio-queue.mjs");
const {COURSE_QUEUE:queue,STATIC_COUNT}=await import(pathToFileURL(path.resolve(queuePath)));
assert.ok(Array.isArray(queue)&&queue.every(r=>Array.isArray(r)&&typeof r[0]==="string"&&/^[a-f0-9]{64}\.mp3$/.test(r[1])));
const window={navigator:{onLine:false}};
const ctx=vm.createContext({window});
for(const f of ["knowledge.js","course-expansion.js","b1-curriculum.js","b2-curriculum.js","c1-c2-curriculum.js","curriculum.js","curriculum-29.js","vocabulary.js","quality.js","study-tools.js","lesson-variants.js","foundation-pilot.js","pathway-data.js","immersion-data.js","audio/javier-manifest.js","experience.js"])vm.runInContext(fs.readFileSync(new URL(f,import.meta.url),"utf8"),ctx,{filename:f});
const S=window.FacilStudy,M=window.FacilExperience.matchRecording,local=window.FacilJavierLibrary;
assert.equal(Object.keys(local).length,STATIC_COUNT);
const plan=Object.fromEntries(queue.slice(0,10000)),extended=Object.fromEntries(queue);
const liveRaw=manifestPath?JSON.parse(fs.readFileSync(manifestPath,"utf8")):null;
const live=liveRaw?.recordings;
if(manifestPath)assert.ok(live&&typeof live==="object"&&!Array.isArray(live),"expected a public manifest recordings object");
const levels=["Pre-A1","A1","A2","B1","B2","C1","C2"];
const entries=new Map();
const clean=t=>String(t||"").normalize("NFC").trim();
const single=t=>/^\p{L}+(?:-\p{L}+)*$/u.test(t);
function add(t,level,source,{word=false}={}){
 t=clean(t);if(!t||!(/\p{L}/u.test(t))||t.length>600||/[/<>_]/.test(t))return;
 // Only normalize case/benign punctuation, never strip accent marks.
 if(word&&!single(t))return;
 const key=(word?"word:":"phrase:")+t.toLocaleLowerCase("es-MX").replace(/\.$/,""); 
 const r=entries.get(key)||{text:word&& !/^(Ana|María|Hannia|Lupe|Hoka|Abel|Pillo|Isaiah|Cruz|L|México|Sioux|Falls)$/i.test(t)?t.toLocaleLowerCase("es-MX"):t,word,level,sources:new Set(),uses:0};
 if(levels.indexOf(level)<levels.indexOf(r.level))r.level=level;
 r.sources.add(source);r.uses++;entries.set(key,r);
}
function phrase(t,l,source){
 t=clean(t);if(!t)return;
 add(t,l,source);
 // Numeric-only tokens are not spoken as isolated Spanish vocabulary.
 for(const w of S.words(t))if(single(w))add(w,l,source,{word:true});
 for(const c of S.breakdown(t).chunks)add(c.phrase,l,source);
}
for(const u of window.FacilFoundationPilot.units)for(const stage of u.stages){
 phrase(stage.phrase,"Pre-A1","foundation introduction");
 for(const q of [stage.q,stage.support,stage.repair].filter(Boolean)){
  if(q.audio)phrase(q.audio,"Pre-A1","foundation listening");
  if(["text","build"].includes(q.kind))for(const a of q.answers)phrase(a,"Pre-A1","foundation production");
 }
}
// Correct Spanish replies explicitly reviewed from the pilot choice questions.
// Do not queue English answer choices, numbers, or deliberate misspellings.
for(const t of ["Buenos días.","Me llamo María.","Me llamo Abel.","Me llamo Lupe.","Mucho gusto.","Hasta luego.","Hola","niño","zapato","jamón","sí","Bien, gracias.","Gracias","Por favor","cero","uno","Un taco","Dos tacos","Tres tacos","cuatro","cinco","seis","siete","ocho","nueve","diez","Soy de México.","Soy estudiante.","Quiero agua, por favor.","Quiero dos tacos.","No entiendo.","¿Puede repetir, por favor?","Más despacio, por favor.","Estoy aprendiendo español."])phrase(t,"Pre-A1","foundation reviewed replies");
for(const f of window.FacilPathwayData.foundations)for(const [es] of f.examples)phrase(es,"Pre-A1","foundation examples");
for(const q of window.FacilPathwayData.items.flat(2))if(q.audio)phrase(q.audio,q.level,"placement listening");
const lessons=window.FacilCurriculum.course.flatMap(u=>u.lessons);
const decks=window.FacilLessonVariants.buildDecks(lessons);
for(const l of lessons){
 for(const [es] of l.examples||[])phrase(es,l.level,"lesson example");
 for(const a of decks.get(l.id).flat()){
  if(a.audio)phrase(a.audio,l.level,"course listening");
  if(a.passage)phrase(a.passage,l.level,"course reading");
  const model=S.spanishModel(a);
  if(model&&!a.audio&&!a.passage)phrase(model,l.level,"course correction model");
  if(a.type==="build")phrase(a.answer,l.level,"sentence builder");
  for(const [es] of a.pairs||[])phrase(es,l.level,"matching Spanish phrase");
 }
}
const {passages,scenes}=window.FacilImmersionData;
for(const item of [...passages,...scenes]){
 for(const l of item.lines||[])phrase(l,item.level,"immersion passage");
 for(const q of item.questions){
  phrase(q.prompt,item.level,"immersion prompt");phrase(q.explain,item.level,"immersion explanation");
  if(item.art!=="fruit")for(const o of q.options)phrase(o,item.level,"immersion answer options");
 }
 phrase(item.task.replace(/ \(.*\)$/u,""),item.level,"immersion speaking task");phrase(item.model,item.level,"immersion model answer");
}
for(const t of ["La manzana es roja.","Hay dos tazas en la mesa.","El perro está junto a la pelota.","El camión cinco está a la izquierda."])phrase(t,"Pre-A1","visual sentence builder");
for(const row of window.FacilVocabulary){
 const level=levels.includes(row[7])?row[7]:"A1";
 phrase(row[0],level,"vocabulary entry");phrase(row[2],level,"vocabulary example");
 if(row[6]&&row[6]!==row[2])phrase(row[6],level,"vocabulary phrase");
}
// Previously reported gaps are moved to the front of the review list.
for(const t of ["zapato","taza","tazas","botella","Hay dos tazas en la mesa.","La botella está a la derecha de las tazas.","Ellas están en casa."]) {
 const l=["zapato"].includes(t)?"Pre-A1":"A1";
 phrase(t,l,"reported example");
}
function exact(lib,r){return !!M(local,lib,r.text,{wordStudy:r.word,allowArticle:false});}
function fallback(lib,r){return !!M(local,lib,r.text,{wordStudy:r.word});}
const all=[...entries.values()];
const priority=(a,b)=>Number(b.sources.has("reported example"))-Number(a.sources.has("reported example"))||levels.indexOf(a.level)-levels.indexOf(b.level)||Number(b.word)-Number(a.word)||b.uses-a.uses||a.text.localeCompare(b.text,"es-MX");
const result=all.filter(r=>!exact(plan,r)).sort(priority);
const checks=["zapato","taza","tazas","botella","Hay dos tazas en la mesa.","La botella está a la derecha de las tazas.","Ellas están en casa."];
const summary=levels.map(level=>{
 const a=all.filter(r=>r.level===level);
 return {level,words:a.filter(r=>r.word).length,phrases:a.filter(r=>!r.word).length,missingWords:a.filter(r=>r.word&&!exact(plan,r)).length,missingPhrases:a.filter(r=>!r.word&&!exact(plan,r)).length,articleFallback:a.filter(r=>r.word&&!exact(plan,r)&&fallback(plan,r)).length};
});
// The extended export is NOT proof of a deployed queue. Mark its coverage
// separately. Only an explicit later migration may change the server queue.
const record=r=>({text:r.text,level:r.level,kind:r.word?"word":"phrase",uses:r.uses,sources:[...r.sources],existingArticleFallback:fallback(plan,r),inExtendedExport:exact(extended,r),...(live?{alreadyRecorded:exact(live,r)}:{})});
const unique=new Map();for(const r of result){const k=r.text.toLocaleLowerCase("es-MX").replace(/\.$/,"");if(!unique.has(k))unique.set(k,r);}
const candidates=[...unique.values()].filter(r=>!live||!exact(live,r));
// Hash matches the queue's SHA-256 exact UTF-8 text naming convention; this
// is a proposed list only, not a deployment or authorization to generate.
const hash=t=>createHash("sha256").update(t,"utf8").digest("hex")+".mp3";
assert.equal(hash(queue[0][0]),queue[0][1],"queue naming convention changed");
const output={scope:"Current course examples, canonical/alternate models, listening, foundation replies, placement, immersion, vocabulary; not arbitrary tutor chat or user-created sentences.",planEntries:Math.min(10000,queue.length),extendedExportEntries:queue.length,summary,checks:checks.map(text=>({text,inInitialPlan:exact(plan,{text,word:single(text)}),articleFallback:fallback(plan,{text,word:single(text)})&&!exact(plan,{text,word:single(text)}),inExtendedExport:exact(extended,{text,word:single(text)}),...(live?{recorded:exact(live,{text,word:single(text)})}:{})})),candidateCount:candidates.length,candidateChars:candidates.reduce((n,r)=>n+r.text.length,0),firstPriority:candidates.filter(r=>r.level==="Pre-A1"||r.sources.has("reported example")),candidates:candidates.map(record),proposedAppendOnly:candidates.filter(r=>!exact(extended,r)).map(r=>[r.text,hash(r.text)])};
output.firstPriority=output.firstPriority.map(record);
console.log(JSON.stringify(output,null,2));

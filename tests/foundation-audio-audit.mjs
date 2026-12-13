// Read-only audit of the audio targets actually rendered in the six foundation lessons.
// No generator, credentials, or paid endpoints are used.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const f of ['foundation-pilot.js','study-tools.js','audio/javier-manifest.js','experience.js'])vm.runInContext(read(f),ctx,{filename:f});
const {FacilFoundationPilot:P,FacilStudy:S,FacilExperience:E,FacilJavierLibrary:local}=ctx.window;
const source=read('experience.js');
const start=source.indexOf('const verifiedR2Index='),end=source.indexOf('let remoteCourse=',start);
assert.ok(start>=0&&end>start);

const args=process.argv.slice(2),live=args.includes('--live'),endpoint='https://facil-tutor.tygaman.workers.dev/course-audio/';
let inventory={};
if(live){
 const res=await fetch(endpoint+'manifest',{signal:AbortSignal.timeout(30000)});
 assert.ok(res.ok,'Manifest HTTP '+res.status);const m=await res.json();assert.equal(m.version,1);
 assert.ok(m.recordings&&typeof m.recordings==='object'&&!Array.isArray(m.recordings));
 inventory=m.recordings;
}
// Use the production merge path, including stale-manifest-safe verified repairs.
const remote=E.mergeRemoteCourse(inventory);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const decode=s=>s.replace(/&(?:amp|lt|gt|quot|#39);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[x]));
const targets=new Map();
const isWord=s=>/^\p{L}+(?:-\p{L}+)*$/u.test(s.trim().replace(/^[¿¡]+|[¿¡?!,;:.]+$/g,''));
function add(phrase,where,{wordStudy=isWord(phrase),required=false}={}){
 const key=JSON.stringify([phrase,wordStudy]),old=targets.get(key);
 if(old){old.where.add(where);old.required||=required;}else targets.set(key,{phrase,wordStudy,where:new Set([where]),required});
}
function rendered(html,where){for(const m of html.matchAll(/data-text="([^"]+)"/g))add(decode(m[1]),where);}
for(const [i,u] of P.units.entries())for(const [j,stage] of u.stages.entries()){
 const where='Pre-A1 '+(i+1)+'.'+(j+1);
 if(stage.phrase){rendered(S.phrase(stage.phrase,escape,{strong:true}),where+' instruction');rendered(S.panel(stage.phrase,escape,{fullAudio:false}),where+' explanation');}
 for(const v of stage.related||[])add(v.phrase,where+' related number',{required:true});
 for(const [kind,q] of [['exercise',stage.q],['support',stage.support],['review',u.repairs[j]]]){
  if(!q)continue;
  const model=P.modelSpanish(q);
  // The actual listening button requires strict sentence/word matching.
  if(q.audio)add(q.audio,where+' '+kind+' listening',{wordStudy:false,required:true});
  if(q.model)add(q.model,where+' '+kind+' explicit Spanish model',{required:true});
  rendered(S.panel(model,escape),where+' '+kind+' feedback');
 }
}
const rows=[...targets.values()].map(t=>{
 const hit=E.matchRecording(local,remote,t.phrase,{wordStudy:t.wordStudy});
 const strict=hit&&E.matchRecording(local,remote,t.phrase,{wordStudy:false});
 return {...t,where:[...t.where],match:!hit?'missing':hit.recordedText===t.phrase?'exact':strict?'normalized':'word-alias',hit,availability:hit?'indexed':'missing'};
});
const audible=new Map();
let decoder;
async function verify(hit){
 const key=(hit.local?'local:':'remote:')+hit.file;
 if(audible.has(key))return audible.get(key);
 const result=(async()=>{try{
  let bytes;
  if(hit.local)bytes=readFileSync(new URL('audio/'+hit.file,root));
  else {const r=await fetch(endpoint+hit.file,{signal:AbortSignal.timeout(20000)});if(!r.ok)return 'HTTP '+r.status;bytes=Buffer.from(await r.arrayBuffer());}
  if(bytes.length<128||bytes.length>2*1024*1024)return 'invalid size';
  const signal=await decoder.evaluate(async bytes=>{
   const ctx=new OfflineAudioContext(1,16000,16000);
   const decoded=await ctx.decodeAudioData(Uint8Array.from(bytes).buffer);
   let peak=0,sum=0,n=0;
   for(let ch=0;ch<decoded.numberOfChannels;ch++)for(const v of decoded.getChannelData(ch)){peak=Math.max(peak,Math.abs(v));sum+=v*v;n++;}
   return {duration:decoded.duration,peak,rms:Math.sqrt(sum/n)};
  },Array.from(bytes));
  return signal.duration>=.1&&signal.peak>.03&&signal.rms>.005?'decoded audible':'near-silent or too short';
 }catch(err){return 'read failed: '+String(err.message).slice(0,100);}})();
 audible.set(key,result);return result;
}
if(live){
 const {chromium}=await import('playwright');
 const browser=await chromium.launch({headless:true});
 try{
  decoder=await browser.newPage();
  let cursor=0;
  await Promise.all(Array.from({length:5},async()=>{while(cursor<rows.length){const row=rows[cursor++];if(row.hit)row.availability=await verify(row.hit);}}));
 }finally{await browser.close();}
}
const count=(key,value)=>rows.filter(r=>r[key]===value).length;
const result={live,totalTargets:rows.length,uniqueFiles:live?audible.size:new Set(rows.filter(r=>r.hit).map(r=>r.hit.file)).size,inventoryKeys:Object.keys(inventory).length,exact:count('match','exact'),normalized:count('match','normalized'),wordAlias:count('match','word-alias'),unindexed:count('match','missing'),decoded:count('availability','decoded audible'),unavailable:rows.filter(r=>live?r.availability!=='decoded audible':r.availability==='missing').map(({phrase,wordStudy,where,required,availability})=>({phrase,wordStudy,where,required,availability}))};
console.log(JSON.stringify(result,null,2));
const out=args.find(x=>x.startsWith('--output='));if(out)writeFileSync(out.slice(9),JSON.stringify({...result,rows},null,2)+'\n');
const failedRequired=result.unavailable.filter(x=>x.required);
// Preserve pre-existing gaps for reporting; newly introduced related/model targets
// and all actual listening buttons must have a usable existing recording.
assert.equal(failedRequired.length,0,'Required foundation audio unavailable: '+failedRequired.map(x=>x.phrase+' ('+x.availability+')').join(', '));

// No validated foundation recording may regress. Two known old signal failures
// are tracked explicitly, not hidden behind a broad percentage threshold.
if(live){
 const remaining=new Set(['luego','más']);
 const unexpected=result.unavailable.filter(x=>!remaining.has(x.phrase.normalize('NFC').toLocaleLowerCase('es-MX')));
 assert.deepEqual(unexpected,[],'Repaired or previously working targets regressed');
 assert.ok(result.decoded>=90,'Foundation audible coverage must be at least 90/92');
}

import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
// Exercise the real backend logic with a one-recording queue, fake R2, and a
// fake provider. No credentials, network, storage operation or paid AI call.
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'facil-repair-test-'));
fs.copyFileSync(new URL('./course-audio.mjs',import.meta.url),path.join(dir,'course-audio.mjs'));
const original='a'.repeat(64)+'.mp3';
fs.writeFileSync(path.join(dir,'course-audio-queue.mjs'),`export const STATIC_COUNT=8;export const COURSE_QUEUE=[["Hola mundo","${original}"]];`);
const {courseStorage}=await import(pathToFileURL(path.join(dir,'course-audio.mjs')));
const frame=new Uint8Array(417);frame.set([255,251,144,0]);
const fixture=({enabled=true,cap=400000,chars=0,cursor=1,repairCursor=0,repairChars=0,failing=false}={})=>{
 const stateMap=new Map([['bulk:state',{cursor,chars,attempts:0,bytes:0,lastResult:'ready',lock:null,repairCursor,repairChars}],['bulk:page:0000',cursor?[['Hola mundo',original]]:[]]]);
 const store=new Map(),calls=[];
 const storage={get:async k=>structuredClone(stateMap.get(k)),put:async(k,v)=>{stateMap.set(k,structuredClone(v));},list:async({prefix})=>new Map([...stateMap].filter(([k])=>k.startsWith(prefix))),transaction:async f=>f(storage)};
 const env={COURSE_AUDIO_BUCKET:{get:async k=>store.has(k)?{arrayBuffer:async()=>store.get(k).slice(0),size:store.get(k).byteLength}:null,put:async(k,bytes)=>{assert.ok(!store.has(k),'must not overwrite existing object');store.set(k,bytes.slice(0));}},AI:{run:async(model,input)=>{calls.push({model,input});if(failing)throw Error('provider failure');return frame;}},COURSE_BULK_ENABLED:'true',COURSE_BULK_MAX_CHARS:String(cap),COURSE_BULK_BACKGROUND:'false',COURSE_AUDIO_AUTO:'false',COURSE_REPAIR_327_ENABLED:String(enabled)};
 const req=async(route,method='GET')=>{let res=await courseStorage(new Request('https://course.internal'+route,{method}),{storage},env);return res.json();};
 return {stateMap,store,calls,env,req};
};
test('disabled repair never invokes AI and leaves the ordinary queue intact',async()=>{
 const x=fixture({enabled:false});assert.equal((await x.req('/course/owner/step','POST')).result,'complete');assert.equal(x.calls.length,0);assert.equal((await x.req('/course/manifest')).recordings['Hola mundo'],original);
});
test('repair stages a fresh same-voice object with cumulative charge and never advertises it',async()=>{
 const x=fixture();const before=await x.req('/course/manifest'),job=await x.req('/course/owner/step','POST'),after=await x.req('/course/manifest');
 assert.equal(job.result,'recorded');assert.equal(job.phrase,'días');assert.match(job.file,/^[a-f0-9]{64}\.mp3$/);assert.notEqual(job.file,original);
 assert.deepEqual(x.calls,[{model:'@cf/deepgram/aura-2-es',input:{text:'días.',speaker:'javier'}}]);
 assert.equal(x.stateMap.get('bulk:state').chars,5);assert.equal(x.stateMap.get('bulk:state').repairChars,5);assert.equal(x.stateMap.get('bulk:state').cursor,1);
 assert.equal(after.repairStaged,1);assert.deepEqual(after.recordings,before.recordings);assert.equal(after.recorded,before.recorded);
 assert.ok(x.store.has('clips/'+job.file));
});
test('existing cumulative character cap blocks new repair requests',async()=>{
 const x=fixture({cap:100,chars:99});assert.equal((await x.req('/course/owner/step','POST')).result,'character-cap-reached');assert.equal(x.calls.length,0);assert.equal(x.stateMap.get('bulk:state').repairCursor,0);
});
test('independent 150-character repair allowance blocks retries beyond the fixed budget',async()=>{
 const x=fixture({repairChars:149});assert.equal((await x.req('/course/owner/step','POST')).result,'repair-cap-reached');assert.equal(x.calls.length,0);
});
test('a previously staged object recovers without recharging or overwriting',async()=>{
 const x=fixture();const job=await x.req('/course/owner/step','POST');x.stateMap.set('bulk:state',{...x.stateMap.get('bulk:state'),repairCursor:0});
 assert.equal((await x.req('/course/owner/step','POST')).result,'recovered');assert.equal(x.calls.length,1);assert.equal(x.stateMap.get('bulk:state').chars,5);assert.ok(x.store.has('clips/'+job.file));
});
test('the normal queue remains first and no audio is generated on a public GET',async()=>{
 const x=fixture({cursor:0});assert.equal((await x.req('/course/manifest')).repairStaged,0);assert.equal(x.calls.length,0);
 assert.equal((await x.req('/course/owner/step','POST')).phrase,'Hola mundo');assert.equal(x.stateMap.get('bulk:state').cursor,1);assert.equal(x.stateMap.get('bulk:state').repairCursor,0);
});
test('provider errors charge once then keep staged cursor unchanged; normal schedule latches',async()=>{
 const x=fixture({failing:true});assert.equal((await x.req('/course/owner/step','POST')).result,'generation-or-storage-error');assert.equal(x.stateMap.get('bulk:state').chars,5);assert.equal(x.stateMap.get('bulk:state').repairCursor,0);
 x.env.COURSE_BULK_BACKGROUND='true';let slot=Math.floor(Date.now()/60000);assert.equal((await x.req('/course/background?slot='+slot,'POST')).result,'background-paused');assert.equal(x.calls.length,1);
});
test('all nineteen targets stage only once within the fixed allowance',async()=>{
 const x=fixture();for(let i=0;i<19;i++){assert.equal((await x.req('/course/owner/step','POST')).result,'recorded');}
 assert.equal((await x.req('/course/owner/step','POST')).result,'complete');assert.equal(x.calls.length,19);assert.equal(x.stateMap.get('bulk:state').repairChars,150);assert.equal((await x.req('/course/manifest')).repairStaged,19);assert.deepEqual((await x.req('/course/manifest')).recordings,{'Hola mundo':original});
});
test.after(()=>fs.rmSync(dir,{recursive:true,force:true}));

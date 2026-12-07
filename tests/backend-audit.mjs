import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
// Tests use a temporary minimal queue, never the real account or provider.
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'facil-worker-test-'));
try{
 for(const name of ['worker.mjs','course-audio.mjs'])fs.copyFileSync(new URL('../backend/'+name,import.meta.url),path.join(dir,name));
 fs.writeFileSync(path.join(dir,'course-audio-queue.mjs'), 'export const STATIC_COUNT=8;export const COURSE_QUEUE=[["Hola mundo","'+ 'a'.repeat(64)+'.mp3"]];');
 const {default:worker,DailyQuota}=await import(pathToFileURL(path.join(dir,'worker.mjs')));
 const {getMP3}=await import(pathToFileURL(path.join(dir,'course-audio.mjs')));
 const frame=new Uint8Array(417);frame.set([255,251,144,0]);
 assert.equal((await getMP3(frame)).byteLength,417);
 const bad=new Uint8Array(200);bad.set([73,68,51]);
 await assert.rejects(getMP3(bad));
 const store=new Map(),storage={get:k=>store.get(k),put:(k,v)=>store.set(k,v),transaction:f=>f(storage)};
 const env={ALLOWED_ORIGIN:'https://blueniles.github.io',AI_MODEL:'fixture',TUTOR_ACCESS_TOKEN:'t'.repeat(32),COURSE_OWNER_TOKEN:'o'.repeat(32),DAILY_REQUEST_LIMIT:'1',VOICE_DAILY_LIMIT:'1',VOICE_CHARACTER_LIMIT:'600',AI:{run:async()=>{throw Error('must not be called');}}};
 const quota=new DailyQuota({storage},env);env.DAILY_QUOTA={idFromName:x=>x,get:()=>({fetch:(url,options)=>quota.fetch(new Request(url,options))})};
 const req=(route,method='GET',auth,body,origin=env.ALLOWED_ORIGIN)=>new Request('https://facil.example'+route,{method,headers:{Origin:origin,...(auth?{Authorization:'Bearer '+auth}:{}),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 assert.equal((await worker.fetch(req('/health'),env)).status,200);
 assert.equal((await worker.fetch(req('/tutor','POST',null,{}),env)).status,401);
 assert.equal((await worker.fetch(req('/tutor','POST',env.TUTOR_ACCESS_TOKEN,{},'https://other.example'),env)).status,403);
 assert.equal((await worker.fetch(req('/voice','POST',env.TUTOR_ACCESS_TOKEN,{text:'a'.repeat(601),speaker:'javier'}),env)).status,400);
 assert.equal((await worker.fetch(req('/course-audio/owner/status','GET',env.TUTOR_ACCESS_TOKEN),env)).status,401);
 assert.equal((await worker.fetch(req('/course-audio/owner/extra/status','GET',env.COURSE_OWNER_TOKEN),env)).status,404);
 assert.equal((await worker.fetch(req('/course-audio/owner/step','POST'),env)).status,401);
 assert.equal((await quota.fetch(new Request('https://quota.internal/nope',{method:'POST'}))).status,404);
 assert.equal((await quota.fetch(new Request('https://quota.internal/reserve',{method:'POST'}))).status,204);
 assert.equal((await quota.fetch(new Request('https://quota.internal/reserve',{method:'POST'}))).status,429);
 assert.equal((await quota.fetch(new Request('https://quota.internal/reserve-voice?chars=601',{method:'POST'}))).status,400);
 assert.equal((await quota.fetch(new Request('https://quota.internal/reserve-voice?chars=600',{method:'POST'}))).status,204);
 assert.equal((await quota.fetch(new Request('https://quota.internal/reserve-voice?chars=1',{method:'POST'}))).status,429);
 console.log('PASS: worker origin/auth boundaries, owner separation, exact internal routes, input limits, atomic quota and MP3 validation (mock only, no AI)');
}finally{fs.rmSync(dir,{recursive:true,force:true});}

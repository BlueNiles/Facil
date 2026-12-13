// Server-owned public course recordings. No user text is ever stored here.
// Only opted-in scheduled jobs or authenticated owner requests can invoke generation. A distinct instance of the
// already migrated SQLite Durable Object keeps audio separate from live quota.
import { COURSE_QUEUE, STATIC_COUNT } from "./course-audio-queue.mjs";
const AUTO_DAILY_LIMIT=16;
const MODEL="@cf/deepgram/aura-2-es";
const LIMIT_BYTES=2_000_000;
const CLIP=/^[a-f0-9]{64}\.mp3$/;
const CRON="0 0-15 * * *";
const BACKGROUND_CRON="* * * * *";
const BACKGROUND_BATCH_LIMIT=20;
const BACKGROUND_WINDOW_MS=45000;
const BACKGROUND_STOP_RESULTS=new Set(["provider-quota-reached","generation-or-storage-error","background-error"]);
const audioObject=env=>env.DAILY_QUOTA.get(env.DAILY_QUOTA.idFromName("facil-course-audio-v1"));
const response=(body,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}});
// Normalize only presentation differences. Accents, ñ and question marks matter.
const keyFor=phrase=>phrase.normalize("NFC").trim().toLocaleLowerCase("es-MX").replace(/\s+/g," ").replace(/\.$/,"");
const starter=new Set(["¡Qué gusto verte! Vamos a aprender español.","Hola, ¿cómo estás?","Buenos días.","Mucho gusto.","Hasta luego.","Me llamo Ana.","Soy de México.","Soy estudiante."].map(keyFor));
if(starter.size!==STATIC_COUNT)throw Error("Starter audio count mismatch");
const distinct=new Map();
for(const [phrase,file] of COURSE_QUEUE){const key=keyFor(phrase);if(!starter.has(key)&&!distinct.has(key))distinct.set(key,[phrase,file]);}
// Keep the original ordered queue and cursor intact for migration/rollback.
// New successful recordings are tracked separately; no nonexistent file is advertised.
const rows=p=>[...COURSE_QUEUE.slice(0,p.cursor||0),...(p.additional||[])];
const completed=p=>new Set(rows(p).map(([phrase])=>keyFor(phrase)));
const nextClip=p=>{const existing=completed(p);return [...distinct.entries()].find(([key])=>!existing.has(key))?.[1];};
const bulkQueue=[...distinct.values()];
// Explicitly approved, bounded repair batch. Kept separate from the historical
// queue and public manifest until candidate recordings pass playback inspection.
// The existing bulk character ledger and lock cover every generation attempt.
const REPAIR_QUEUE=Object.freeze([
 [
  "días",
  "c4ff04cd3b0ada545918f62d4ffc6c68f6c80e2b0bcb5b04420d72f79b8ca2ba.mp3"
 ],
 [
  "me",
  "7de82707b8ccebdc08139582e74550b255dbad4ca910fa69a82b2ed173384f5e.mp3"
 ],
 [
  "Ana",
  "0e2d354fde003018d3ec508aebb6e115e4bf3ae5b97e27ab8303d4ef6aee4b14.mp3"
 ],
 [
  "me llamo",
  "794e8d9df8dee82844d7a3b55b66a54f4480d4d0ccf00ea7ad2363e38b03532e.mp3"
 ],
 [
  "Me llamo María.",
  "0e0d16ecd14b6d8c0a003170268280ba3a3da17945c1e1aca6937851cc6d3dcd.mp3"
 ],
 [
  "Me llamo Abel.",
  "029aa19d9f569f0b6b90a2134ed28817de92c277d127763a1ba901d302df5038.mp3"
 ],
 [
  "Abel",
  "326e4fc1e5b7946d94e3450e3b2131f8b903ffe8b7bc3d8330bf9662f9620861.mp3"
 ],
 [
  "luego",
  "c96ac7b16687519e0bb83289c5576fc93fb12fd038ca3c1717a61cfd5779f6d2.mp3"
 ],
 [
  "cómo",
  "9867c2cfa05a73cb380a15eec3a3d09f6c7845b8d9877e605723a2520a820f80.mp3"
 ],
 [
  "Un taco",
  "47eceaba94aff7da23ae0f40688db793fea84974a856ffc024f5f6209a384d09.mp3"
 ],
 [
  "taco",
  "67b7909c242a9c3ba768b2574538f355e575fe15b3a84a583b3eacd061d52da0.mp3"
 ],
 [
  "Tres tacos",
  "b91e4f061b7e91c614afee1dfc9534998195f4900c0092bc06db46c0e83690ba.mp3"
 ],
 [
  "Me llamo Lupe.",
  "3e76d5c607221342d07e1a3aee577b04ee3b0dc1997ee79a035a119c1c53f98e.mp3"
 ],
 [
  "Lupe",
  "6f1caa20aae3011250d36ce6bc635b822362765a8f7ad2ddfbc8e2a42674d939.mp3"
 ],
 [
  "soy",
  "cd0157e69608a5bf8368c44cc8f4737798eaf9991f3ff3f5fd57a84b98306bd9.mp3"
 ],
 [
  "Quiero dos tacos.",
  "91048e4594e1c3fcdd34a97eceaefbc6a6e2791d32bb288d51436872bedfad42.mp3"
 ],
 [
  "no",
  "2e1cb0505e370ec1925a0a07a08463782b064fca9dec38a9b304f2b29821f04f.mp3"
 ],
 [
  "más",
  "2f4b7a0f4f2af7d9ba9a6e6b5c11374c439129aef9b55dfc68ac75c46a42e5b2.mp3"
 ],
 [
  "más despacio",
  "b702e1b5cb7b234e5e23bc378e55d71201f1cf3602ef1447fe4d33193099cf1b.mp3"
 ]
]);
// A terminal period is a safe display normalization and gives the TTS
// provider a natural utterance boundary for isolated words and expressions.
const repairInput=phrase=>phrase.endsWith(".")?phrase:phrase+".";
const REPAIR_CHAR_CAP=REPAIR_QUEUE.reduce((n,[phrase])=>n+repairInput(phrase).length,0);
const repairEnabled=env=>env.COURSE_REPAIR_327_ENABLED==="true";
const repairIndex=b=>Number.isSafeInteger(b.repairCursor)?Math.max(0,Math.min(REPAIR_QUEUE.length,b.repairCursor)):0;
const pendingRepair=(b,env)=>repairEnabled(env)?REPAIR_QUEUE[repairIndex(b)]:null;

const PAGE_SIZE=100;
const bulkInitial=()=>({cursor:0,attempts:0,chars:0,bytes:0,lastResult:"ready",lock:null});
const bulkKey=i=>"bulk:page:"+String(Math.floor(i/PAGE_SIZE)).padStart(4,"0");
const bulkCap=env=>{const v=Number(env.COURSE_BULK_MAX_CHARS);return Number.isSafeInteger(v)&&v>0&&v<=1_000_000?v:0;};
const bulkEnabled=env=>env.COURSE_BULK_ENABLED==="true"&&bulkCap(env)>0&&!!env.COURSE_AUDIO_BUCKET;
// Explicit opt-in; no new paid work unless both existing bulk controls and
// the background flag are enabled. Keep the cumulative cap across deployments.
const backgroundEnabled=env=>env.COURSE_BULK_BACKGROUND==="true"&&bulkEnabled(env)&&env.COURSE_AUDIO_AUTO!=="true";
function backgroundCanRun(b,env){
 if(!backgroundEnabled(env)||BACKGROUND_STOP_RESULTS.has(b.lastResult))return false;
 const current=bulkQueue[b.cursor],repair=!current&&pendingRepair(b,env);
 if(!current&&!repair)return false;
 const phrase=(current||repair)[0],length=repair?repairInput(phrase).length:phrase.length;
 if(b.lastResult==="character-cap-reached"&&b.chars+length>bulkCap(env))return false;
 if(repair&&b.lastResult==="repair-cap-reached"&&(b.repairChars||0)+length>REPAIR_CHAR_CAP)return false;
 return true;
}
async function bulkRows(storage){
 const pages=await storage.list({prefix:"bulk:page:",limit:200});
 return [...pages.values()].flat();
}
async function bulkStatus(storage,env){
 const p=await storage.get("course-progress")||initial();
 const b=await storage.get("bulk:state")||bulkInitial();
 const existing=[...rows(p),...await bulkRows(storage)];
 const known=new Set(existing.map(([phrase])=>keyFor(phrase)).filter(k=>!starter.has(k)));
 const missing=bulkQueue.filter(([phrase])=>!known.has(keyFor(phrase)));
 return {version:1,enabled:bulkEnabled(env),bucketBound:!!env.COURSE_AUDIO_BUCKET,
  scheduledEnabled:backgroundCanRun(b,env)||(env.COURSE_AUDIO_AUTO==="true"&&env.COURSE_BULK_ENABLED!=="true"&&!b.cursor&&!b.lock),
  backgroundEnabled:backgroundEnabled(env),backgroundLastSlot:await storage.get("background:slot")??null,
  total:STATIC_COUNT+bulkQueue.length,recorded:STATIC_COUNT+known.size,staticCount:STATIC_COUNT,
  missing:missing.length,remainingChars:missing.reduce((n,[phrase])=>n+phrase.length,0),
  cap:bulkCap(env),attemptedChars:b.chars,attempts:b.attempts,storedBytes:b.bytes,
  lastResult:b.lastResult,locked:!!b.lock,recoverable:!!b.lock&&Date.now()-b.lock.at>=600000,
  repairEnabled:repairEnabled(env),repairTotal:REPAIR_QUEUE.length,repairStaged:repairIndex(b),
  repairAttemptedChars:b.repairChars||0,repairCharacterCap:REPAIR_CHAR_CAP,
  next:missing[0]?.[0]||pendingRepair(b,env)?.[0]||null,recordings:Object.fromEntries(existing)};
}
// One approved clip per step. Both owner and scheduler share the same lock,
// queue, R2 recovery and cumulative character reservation.
async function bulkStep(storage,env,backgroundSlot=null){
 if(!bulkEnabled(env))return response({result:"disabled"},409);
 const job=await storage.transaction(async t=>{
  const b=await t.get("bulk:state")||bulkInitial();
  if(b.lock)return {result:"busy"};
  if(backgroundSlot!==null&&(!backgroundCanRun(b,env)||await t.get("background:slot")!==backgroundSlot))return {result:"background-paused"};
  if(backgroundSlot===null&&backgroundCanRun(b,env))return {result:"background-active"};
  const p=await t.get("course-progress")||initial();
  if(p.lastResult==="generating"&&Date.now()-p.lastSlot*3600000<7200000)return {result:"scheduled-job-active"};
  const known=completed(p);
  while(b.cursor<bulkQueue.length&&known.has(keyFor(bulkQueue[b.cursor][0])))b.cursor++;
  const regular=bulkQueue[b.cursor],repair=!regular&&pendingRepair(b,env);
  if(!regular&&!repair){b.lastResult="complete";await t.put("bulk:state",b);return {result:"complete"};}
  const [phrase,file]=regular||repair;
  b.lock={id:crypto.randomUUID(),at:Date.now(),index:repair?repairIndex(b):b.cursor,...(repair?{repair:true}:{})};b.lastResult="checking-storage";
  await t.put("bulk:state",b);return {phrase,file,lock:b.lock};
 });
 if(job.result)return response({result:job.result});
 const {phrase,file,lock}=job,text=lock.repair?repairInput(phrase):phrase;
 let result="generation-error",bytes=null,stored=false;
 try{
  const existing=await env.COURSE_AUDIO_BUCKET.get("clips/"+file);
  if(existing){bytes=await getMP3(await existing.arrayBuffer());stored=true;result="recovered";}
  else{
   const reserved=await storage.transaction(async t=>{
    const b=await t.get("bulk:state");
    if(b?.lock?.id!==lock.id)return false;
    if(b.chars+text.length>bulkCap(env))return "character-cap-reached";
    if(lock.repair&&(b.repairChars||0)+text.length>REPAIR_CHAR_CAP)return "repair-cap-reached";
    b.chars+=text.length;b.attempts++;
    if(lock.repair)b.repairChars=(b.repairChars||0)+text.length;
    b.lastResult="generating";await t.put("bulk:state",b);return true;
   });
   if(reserved!==true)result=typeof reserved==="string"?reserved:"generation-or-storage-error";
   else{
    bytes=await getMP3(await env.AI.run(MODEL,{text,speaker:"javier"}));
    if((await storage.get("bulk:state"))?.lock?.id!==lock.id)throw Error("stale job");
    await env.COURSE_AUDIO_BUCKET.put("clips/"+file,bytes,{httpMetadata:{contentType:"audio/mpeg"}});
    stored=true;result="recorded";
   }
  }
 }catch(err){result=Number(err?.code)===3036||/\b3036\s*:/.test(String(err?.message||""))?"provider-quota-reached":"generation-or-storage-error";}
 await storage.transaction(async t=>{
  const b=await t.get("bulk:state");if(b?.lock?.id!==lock.id)return;
  if(stored){
   if(lock.repair){
    // New deterministic R2 object only. Never overwrite or advertise
    // the old recording; the browser release independently validates candidates.
    b.repairCursor=lock.index+1;
   }else{
    const key=bulkKey(lock.index),page=await t.get(key)||[];page.push([phrase,file]);await t.put(key,page);b.cursor=lock.index+1;
   }
   b.bytes+=bytes.byteLength;
  }
  b.lock=null;b.lastResult=result;await t.put("bulk:state",b);
 });
 return response({result,phrase,file});
}
// Internal-only cron route. One claim per UTC minute; overlapping events
// cannot charge twice because every clip uses the existing persistent lock.
// Stop on any non-success. Provider/storage errors latch until the owner
// explicitly retries a single clip; a raised cap can resume a capped queue.
async function backgroundBatch(storage,env,slot){
 const now=Date.now(),minute=Math.floor(now/60000);
 if(!Number.isSafeInteger(slot)||slot<minute-1||slot>minute)return response({result:"stale"});
 if(!backgroundEnabled(env))return response({result:"disabled"});
 const claim=await storage.transaction(async t=>{
  const b=await t.get("bulk:state")||bulkInitial();
  if(b.lock)return "busy";
  if(!backgroundCanRun(b,env))return "background-paused";
  const last=await t.get("background:slot");
  if(last!==undefined&&last>=slot)return "duplicate-slot";
  await t.put("background:slot",slot);return "claimed";
 });
 if(claim!=="claimed")return response({result:claim});
 let count=0,result="batch-limit";
 try{
  while(count<BACKGROUND_BATCH_LIMIT&&Date.now()-now<BACKGROUND_WINDOW_MS){
   const r=await bulkStep(storage,env,slot),d=await r.json();
   result=d.result;
   if(!r.ok||!["recorded","recovered"].includes(result))return response({result,count});
   count++;
  }
  return response({result:"batch-finished",count});
 }catch(err){
  // If storage itself is unavailable this write can fail, but no new AI
  // attempt is made here. A persisted in-flight lock still blocks future jobs.
  await storage.transaction(async t=>{
   const b=await t.get("bulk:state")||bulkInitial();
   if(!b.lock){b.lastResult="background-error";await t.put("bulk:state",b);}
  });
  return response({result:"background-error",count},503);
 }
}
async function bulkRecover(storage){
 return storage.transaction(async t=>{
  const b=await t.get("bulk:state")||bulkInitial();
  if(!b.lock||Date.now()-b.lock.at<600000)return response({result:"not-recoverable"},409);
  b.lock=null;b.lastResult="recovered-lock";await t.put("bulk:state",b);return response({result:"recovered-lock"});
 });
}
const initial=()=>({cursor:0,day:"",attempts:0,failures:0,lastSlot:-1,lastResult:"waiting"});
const audioHeaders={"Content-Type":"audio/mpeg","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"};
export async function getMP3(result){
 if(result instanceof Response&&!result.ok)throw Error("provider");
 const data=result instanceof Response?result.body:result;
 let bytes;
 if(data instanceof ArrayBuffer)bytes=new Uint8Array(data);
 else if(ArrayBuffer.isView(data))bytes=new Uint8Array(data.buffer,data.byteOffset,data.byteLength);
 else if(data&&typeof data.getReader==="function"){
  const reader=data.getReader();const parts=[];let total=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>LIMIT_BYTES){await reader.cancel();throw Error("size");}parts.push(value);}}
  finally{reader.releaseLock();}
  bytes=new Uint8Array(total);let pos=0;for(const p of parts){bytes.set(p,pos);pos+=p.byteLength;}
 }else throw Error("format");
 if(bytes.length<129||bytes.length>LIMIT_BYTES)throw Error("format");
 // ID3 metadata alone is not audio. Require an MPEG frame after the tag.
 let offset=0;if(bytes[0]===73&&bytes[1]===68&&bytes[2]===51)offset=10+((bytes[6]&127)<<21)+((bytes[7]&127)<<14)+((bytes[8]&127)<<7)+(bytes[9]&127);
 if(!(offset+4<bytes.length&&bytes[offset]===255&&(bytes[offset+1]&224)===224&&(bytes[offset+1]&6)!==0&&(bytes[offset+2]&240)!==240&&(bytes[offset+2]&240)!==0))throw Error("format");
 return bytes.slice().buffer;
}
export async function courseStorage(request,state,env) {
 const url=new URL(request.url),storage=state.storage,path=url.pathname;
 if(request.method==="GET"&&path==="/course/owner/status")return response(await bulkStatus(storage,env));
 if(request.method==="POST"&&path==="/course/owner/step")return bulkStep(storage,env);
 if(request.method==="POST"&&path==="/course/owner/recover")return bulkRecover(storage);
 if(request.method==="POST"&&path==="/course/background"){
  const raw=url.searchParams.get("slot");
  return backgroundBatch(storage,env,raw!==null&&/^\d+$/.test(raw)?Number(raw):NaN);
 }
 if(request.method==="GET"&&path==="/course/manifest"){
  const p=await storage.get("course-progress")||initial();
  const existing=[...rows(p),...await bulkRows(storage)],unique=new Set(existing.map(([phrase])=>keyFor(phrase)).filter(key=>!starter.has(key)));
  return response({version:1,total:STATIC_COUNT+distinct.size,recorded:STATIC_COUNT+unique.size,
   automatic:unique.size,storedAutomaticFiles:existing.length,duplicatesAvoided:COURSE_QUEUE.length-distinct.size,
   lastResult:(await storage.get("bulk:state"))?.lastResult||p.lastResult,day:p.day,enabled:env.COURSE_AUDIO_AUTO==="true"||bulkEnabled(env),
   repairTotal:REPAIR_QUEUE.length,repairStaged:repairIndex(await storage.get("bulk:state")||bulkInitial()),
   recordings:Object.fromEntries(existing)});
 }
 if((request.method==="GET"||request.method==="HEAD")&&path.startsWith("/course/clip/")){
  const file=path.slice("/course/clip/".length);if(!CLIP.test(file))return response({error:"Not found"},404);
  let bytes=await storage.get("clip:"+file);
  if(!bytes&&env.COURSE_AUDIO_BUCKET){const obj=await env.COURSE_AUDIO_BUCKET.get("clips/"+file);if(obj&&obj.size<=LIMIT_BYTES)bytes=await obj.arrayBuffer();}
  if(!bytes)return response({error:"Not found"},404);
  // Explicit range support for Safari/iOS media playback.
  const size=bytes.byteLength, range=request.headers.get("Range");
  const headers={...audioHeaders,"Accept-Ranges":"bytes","Content-Length":String(size)};
  if(range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(range);
   let start=0,end=size-1;
   if(match&&(match[1]||match[2])){
    if(match[1]){start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]));}
    else start=Math.max(0,size-Number(match[2]));
    if(Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<=end&&start<size)
     return new Response(request.method==="HEAD"?null:bytes.slice(start,end+1),{status:206,headers:{...headers,"Content-Length":String(end-start+1),"Content-Range":`bytes ${start}-${end}/${size}`}});
   }
   return new Response(null,{status:416,headers:{"Content-Range":`bytes */${size}`}});
  }
  return new Response(request.method==="HEAD"?null:bytes,{headers});
 }
 if(request.method!=="POST"||path!=="/course/generate")return response({error:"Not found"},404);
 // Scheduled event time (not an HTTP public argument); reject duplicates and
 // late replays. One attempt per hour, 16 max/day; shared quota still applies.
 const slot=Number(url.searchParams.get("slot")),now=Date.now(),day=new Date(now).toISOString().slice(0,10);
 if(!Number.isSafeInteger(slot)||slot>Math.floor(now/3600000)||slot<Math.floor(now/3600000)-1||new Date(slot*3600000).toISOString().slice(0,10)!==day||new Date(slot*3600000).getUTCHours()>15)return response({result:"stale"});
 if(env.COURSE_AUDIO_AUTO!=="true"||env.COURSE_BULK_ENABLED==="true")return response({result:"disabled"});
 const job=await storage.transaction(async t=>{
  const bulk=await t.get("bulk:state");if(bulk?.lock||bulk?.cursor>0)return null;
  let p=await t.get("course-progress")||initial();
  if(p.day!==day)p={...p,day,attempts:0,failures:0,lastResult:"waiting"};
  if(!nextClip(p)||p.lastSlot>=slot||p.attempts>=AUTO_DAILY_LIMIT||p.failures>=3||p.lastResult==="quota-reached"&&p.day===day)return null;
  // No replay of the same slot. A new hour can recover from interrupted jobs.
  p={...p,lastSlot:slot,attempts:p.attempts+1,lastResult:"generating"};await t.put("course-progress",p);return p;
 });
 if(!job)return response({result:"idle"});
 const [phrase,file]=nextClip(job);
 let bytes,result="recorded";
 try{
  const quota=env.DAILY_QUOTA.get(env.DAILY_QUOTA.idFromName("facil-private-beta"));
  const permit=await quota.fetch("https://quota.internal/reserve-voice?chars="+phrase.length,{method:"POST"});
  if(permit.status===429)result="quota-reached";
  else if(permit.status!==204)result="quota-error";
  else bytes=await getMP3(await env.AI.run(MODEL,{text:phrase,speaker:"javier"}));
 }catch(err){result=Number(err?.code)===3036||/\b3036\s*:/.test(String(err?.message||""))?"quota-reached":"generation-error";}
 await storage.transaction(async t=>{
  const p=await t.get("course-progress");
  if(!p||p.lastSlot!==job.lastSlot||p.cursor!==job.cursor)return;
  if(bytes){await t.put("clip:"+file,bytes);p.additional=[...(p.additional||[]),[phrase,file]];p.failures=0;}
  else if(result!=="quota-reached")p.failures++;
  p.lastResult=result;await t.put("course-progress",p);
 });
 return response({result});
}
export async function publicCourseAudio(request,env){
 const url=new URL(request.url),origin=request.headers.get("Origin");
 if(origin&&origin!==env.ALLOWED_ORIGIN)return response({error:"Origin not allowed"},403);
 if(url.pathname.startsWith("/course-audio/owner/"))return ownerCourseAudio(request,env);
 if(!["GET","HEAD"].includes(request.method))return response({error:"Method not allowed"},405);
 const file=url.pathname.slice("/course-audio/".length);
 const path=file==="manifest"?"/course/manifest":CLIP.test(file)?"/course/clip/"+file:null;
 if(!path)return response({error:"Not found"},404);
 try{
  const upstream=await audioObject(env).fetch("https://course.internal"+path,{method:request.method==="HEAD"&&file==="manifest"?"GET":request.method,headers:request.headers.has("Range")?{"Range":request.headers.get("Range")}:{}});
  const headers=new Headers(upstream.headers);
  if(origin){headers.set("Access-Control-Allow-Origin",origin);headers.set("Vary","Origin");}
  if(file==="manifest"&&upstream.ok)headers.set("Cache-Control","public, max-age=60");
  return new Response(request.method==="HEAD"?null:upstream.body,{status:upstream.status,headers});
 }catch{return response({error:"Course audio temporarily unavailable"},503);}
}
// Only the public gateway can reach the internal Durable Object routes.
// Use a separate owner secret; the learner's tutor token never grants bulk access.
async function ownerCourseAudio(request,env){
 const origin=request.headers.get("Origin"),cors={"Access-Control-Allow-Origin":env.ALLOWED_ORIGIN,"Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type","Vary":"Origin","Cache-Control":"no-store"};
 const reply=(body,status=200)=>Response.json(body,{status,headers:cors});
 if(!origin||origin!==env.ALLOWED_ORIGIN)return response({error:"Origin not allowed"},403);
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 const auth=request.headers.get("Authorization")||"",secret=env.COURSE_OWNER_TOKEN;
 if(typeof secret!=="string"||secret.length<32||secret.length>256||!auth.startsWith("Bearer ")||auth.length>263)return reply({error:"Unauthorized"},401);
 const enc=new TextEncoder(),[a,b]=await Promise.all([crypto.subtle.digest("SHA-256",enc.encode(auth.slice(7))),crypto.subtle.digest("SHA-256",enc.encode(secret))]);
 const aa=new Uint8Array(a),bb=new Uint8Array(b);let diff=0;for(let i=0;i<aa.length;i++)diff|=aa[i]^bb[i];if(diff)return reply({error:"Unauthorized"},401);
 const action=new URL(request.url).pathname.slice("/course-audio/owner/".length);
 if(!((action==="status"&&request.method==="GET")||(["step","recover"].includes(action)&&request.method==="POST")))return reply({error:"Not found"},404);
 try{const upstream=await audioObject(env).fetch("https://course.internal/course/owner/"+action,{method:request.method});return new Response(upstream.body,{status:upstream.status,headers:{...cors,"Content-Type":"application/json"}});}catch{return reply({error:"Owner service unavailable"},503);}
}
export async function scheduleCourseAudio(controller,env){
 if(controller.cron===BACKGROUND_CRON){
  if(!backgroundEnabled(env))return;
  const slot=Math.floor(controller.scheduledTime/60000);
  const result=await audioObject(env).fetch("https://course.internal/course/background?slot="+slot,{method:"POST"});
  const data=await result.json();
  console.log("Fácil background audio:",data.result,data.count||0);
  if(!result.ok)throw Error("Background audio job unavailable");
  return;
 }
 if(controller.cron!==CRON||env.COURSE_AUDIO_AUTO!=="true"||env.COURSE_BULK_ENABLED==="true")return;
 const slot=Math.floor(controller.scheduledTime/3600000);
 const result=await audioObject(env).fetch("https://course.internal/course/generate?slot="+slot,{method:"POST"});
 if(!result.ok)throw Error("Course audio job unavailable");
 console.log("Fácil scheduled audio:",(await result.json()).result);
}

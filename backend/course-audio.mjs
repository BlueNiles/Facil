// Server-owned public course recordings. No user text is ever stored here.
// Only the scheduled handler can invoke generation. A distinct instance of the
// already migrated SQLite Durable Object keeps audio separate from live quota.
import { COURSE_QUEUE, STATIC_COUNT } from "./course-audio-queue.mjs";
const AUTO_DAILY_LIMIT=16;
const MODEL="@cf/deepgram/aura-2-es";
const LIMIT_BYTES=2_000_000;
const CLIP=/^[a-f0-9]{64}\.mp3$/;
const CRON="0 0-15 * * *";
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
const initial=()=>({cursor:0,day:"",attempts:0,failures:0,lastSlot:-1,lastResult:"waiting"});
const audioHeaders={"Content-Type":"audio/mpeg","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"};
async function getMP3(result){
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
 if(bytes.length<129||bytes.length>LIMIT_BYTES||!(bytes[0]===255&&(bytes[1]&224)===224||bytes[0]===73&&bytes[1]===68&&bytes[2]===51))throw Error("format");
 return bytes.slice().buffer;
}
export async function courseStorage(request,state,env) {
 const url=new URL(request.url),storage=state.storage,path=url.pathname;
 if(request.method==="GET"&&path==="/course/manifest"){
  const p=await storage.get("course-progress")||initial();
  const existing=rows(p),unique=new Set(existing.map(([phrase])=>keyFor(phrase)).filter(key=>!starter.has(key)));
  return response({version:1,total:STATIC_COUNT+distinct.size,recorded:STATIC_COUNT+unique.size,
   automatic:unique.size,storedAutomaticFiles:existing.length,duplicatesAvoided:COURSE_QUEUE.length-distinct.size,
   lastResult:p.lastResult,day:p.day,enabled:env.COURSE_AUDIO_AUTO==="true",recordings:Object.fromEntries(existing)});
 }
 if((request.method==="GET"||request.method==="HEAD")&&path.startsWith("/course/clip/")){
  const file=path.slice("/course/clip/".length);if(!CLIP.test(file))return response({error:"Not found"},404);
  const bytes=await storage.get("clip:"+file);if(!bytes)return response({error:"Not found"},404);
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
 if(env.COURSE_AUDIO_AUTO!=="true")return response({result:"disabled"});
 const job=await storage.transaction(async t=>{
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
export async function scheduleCourseAudio(controller,env){
 if(controller.cron!==CRON||env.COURSE_AUDIO_AUTO!=="true")return;
 const slot=Math.floor(controller.scheduledTime/3600000);
 const result=await audioObject(env).fetch("https://course.internal/course/generate?slot="+slot,{method:"POST"});
 if(!result.ok)throw Error("Course audio job unavailable");
 console.log("Fácil scheduled audio:",(await result.json()).result);
}

/* Fácil 2.3 — versioned offline course shell. Public static files only. */
"use strict";
const VERSION="514-cruz3d-default";
const SCOPE=new URL(self.registration.scope);
const ROOT=SCOPE.href;
const PREFIX="facil-pwa:"+SCOPE.pathname+":";
const SHELL=PREFIX+"shell-"+VERSION;
const AUDIO=PREFIX+"public-audio-v1";
const FILES=[
 "index.html",
 "knowledge.js",
 "course-expansion.js",
 "b1-curriculum.js",
 "b2-curriculum.js?v=120",
 "c1-c2-curriculum.js?v=160",
 "curriculum.js?v=2111",
 "curriculum-29.js?v=290",
 "vocabulary.js",
 "feedback.js?v=231",
 "conjugations.js?v=319-repair",
 "advanced.js?v=231",
 "roleplays.js?v=140",
 "audio/javier-manifest.js",
 "javier-mascot.png?v=220",
 "experience.js?v=513-cruz3d-pilot",
 "quality.js?v=319-repair",
 "study-tools.js?v=319-repair",
 "lesson-variants.js?v=319-repair",
 "adaptive.js?v=319-repair",
 "learning.js?v=260",
 "coach.js?v=319-repair",
 "stories.js?v=160",
 "patterns.js?v=210",
 "conversation-data.js?v=270",
 "conversation-simulator.js?v=319-repair",
 "pathway-data.js?v=2210-expressive-javier",
 "foundation-pilot.js?v=326-foundations-audit",
 "pathway.js?v=326-foundations-audit",
 "adventure.js?v=502-living-cast",
 "world.js?v=502-living-cast",
 "mundo.js?v=512-conversation-missions",
 "character-motion.js?v=502-living-cast",
 "l-3d.js?v=505-l3d-contact-basketball",
 "l-voice-v10.js?v=508",
 "l-3d-v10.js?v=510",
 "cruz-3d.js?v=2",
 "l-court-v10.js?v=510",
 "l-play.js?v=504",
 "l-court.js?v=505",
 "audio/chico-bark.mp3",
 "audio/perro-bark.mp3",
 "arcade.js?v=502-living-cast",
 "progress-tools.js?v=502-living-cast",
 "audio-lab-data.js?v=250",
 "audio-lab.js?v=250",
 "experience-210.js?v=319-repair",
 "immersion-data.js?v=2111",
 "immersion.js?v=319-repair",
 "explorer.js?v=319-repair",
 "app.js?v=502-living-cast",
 "pwa.js?v=220",
 "manifest.webmanifest?v=200",
 "facil-icon-192.png?v=200",
 "facil-icon-512.png?v=200",
 "facil-icon-180.png?v=200",
 "styles.css?v=324-audio-integrity",
 "arcade.css?v=502-living-cast",
 "adventure.css?v=502-living-cast",
 "villa-facil.webp",
 "world.css?v=502-living-cast",
 "mexico-atlas.webp",
 "mundo.css?v=512-conversation-missions",
 "mundo-character-0.webp",
 "mundo-character-1.webp",
 "mundo-character-2.webp"
];
const STARTER_AUDIO=[
 "audio/13fe23bbab5b565e2756214ea723a003fcc2bdd2270dfaed21c034f27a7e3d18.mp3",
 "audio/4a92e554fcadbb47bd37f8d7512017db305e1fd0fecc37bb862f4ddd4a321121.mp3",
 "audio/4fa6d8aa9b3008d478e9a359d3cbdce99aa2653fdd4d1deffb3206cde54897e2.mp3",
 "audio/86871caec21e7dc04f19e8b01181caa38a2655d648202e00e11c387a95405731.mp3",
 "audio/9be1f705bd194ac9cb3e369d1879a5717a465a80489d00ad3e1c088595995e0d.mp3",
 "audio/9cb5061c74c76f23b2e848c5784e0d3f982d3bd9767c0f5bac6a11678f3bd5fb.mp3",
 "audio/a023ed60efcc6c16a74ff266d72d624e66059d36321aa319e3f9b2c205d39cf8.mp3",
 "audio/ad500b0c49a76ec9484fa973766c85b8d5ee77b6e3c3ded56da1fa9d23d080cd.mp3"
];
const staticURLs=new Set(FILES.map(p=>new URL(p,ROOT).href));
const shellURL=new URL("index.html",ROOT).href;
const starterAudioURLs=new Set(STARTER_AUDIO.map(path=>new URL(path,ROOT).href));
const MAX_AUDIO=80;
const MAX_BYTES=3*1024*1024;
function scopePath(url){return url.origin===SCOPE.origin&&url.pathname.startsWith(SCOPE.pathname)?url.pathname.slice(SCOPE.pathname.length):null;}
async function cleanResponse(res,kind){
 if(!res.ok||res.status!==200||res.type==="opaque"||res.redirected)return false;
 const content=(res.headers.get("Content-Type")||"").toLowerCase();
 if(kind==="audio")return /^(audio\/|application\/octet-stream)/.test(content);
 if(kind==="js")return /javascript|ecmascript/.test(content);
 if(kind==="css")return content.includes("text/css");
 if(kind==="png")return content.includes("image/png");
 if(kind==="webp")return content.includes("image/webp");
 if(kind==="manifest")return /json|manifest/.test(content);
 return content.includes("text/html");
}
function kind(path){const name=path.split("?")[0];return name.endsWith(".js")?"js":name.endsWith(".css")?"css":name.endsWith(".png")?"png":name.endsWith(".webp")?"webp":name.endsWith(".webmanifest")?"manifest":name.endsWith(".mp3")?"audio":"html";}
async function fetchStatic(path){
 const url=new URL(path,ROOT).href;
 const res=await fetch(url,{cache:"reload",credentials:"same-origin"});
 if(!await cleanResponse(res,kind(path)))throw Error("Offline asset unavailable: "+path);
 if(kind(path)==="audio"&&!validAudioBytes(await res.clone().arrayBuffer()))throw Error("Offline sound effect invalid: "+path);
 if(path==="index.html"&&!(await res.clone().text()).includes('<meta name="facil-build" content="'+VERSION+'">'))throw Error("The deployment is not yet ready.");
 return [url,res];
}
function validAudioBytes(bytes){
 if(bytes.byteLength<16||bytes.byteLength>MAX_BYTES)return false;
 const b=new Uint8Array(bytes);let offset=0;
 if(b[0]===73&&b[1]===68&&b[2]===51)offset=10+((b[6]&127)<<21)+((b[7]&127)<<14)+((b[8]&127)<<7)+(b[9]&127);
 return (offset+4<b.length&&b[offset]===255&&(b[offset+1]&224)===224&&(b[offset+1]&6)!==0&&(b[offset+2]&240)!==240&&(b[offset+2]&240)!==0)||(b.length>=44&&b[0]===82&&b[1]===73&&b[2]===70&&b[3]===70&&b[8]===87&&b[9]===65&&b[10]===86&&b[11]===69);
}
async function cacheAudio(url,res){
 if(!await cleanResponse(res,"audio"))return null;
 const length=Number(res.headers.get("Content-Length")||0);
 if(length>MAX_BYTES)return null;
 const bytes=await res.clone().arrayBuffer();
 if(bytes.byteLength<16||bytes.byteLength>MAX_BYTES)return null;
 if(!validAudioBytes(bytes))return null;
 // Keep the full body even if the original request was a byte range.
 const complete=new Response(bytes,{status:200,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Length":String(bytes.byteLength),"Accept-Ranges":"bytes"}});
 try{
  const cache=await caches.open(AUDIO);await cache.put(url,complete.clone());
  const keys=await cache.keys();
  const removable=keys.filter(key=>!starterAudioURLs.has(key.url));
  for(const key of removable.slice(0,Math.max(0,keys.length-MAX_AUDIO)))await cache.delete(key);
 }catch{/* Quota errors must not break playback. */}
 return complete;
}
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  // A failed or partial deployment never replaces the previous working shell.
  try{
   const cache=await caches.open(SHELL);
   for(const file of FILES){const [url,res]=await fetchStatic(file);await cache.put(url,res);}
  }catch(err){await caches.delete(SHELL);throw err;}
  // Seed only bundled public recordings; missing clips do not prevent installation.
  await Promise.all(STARTER_AUDIO.map(async p=>{
   const url=new URL(p,ROOT).href;try{const cache=await caches.open(AUDIO);if(!await cache.match(url))await cacheAudio(url,await fetch(url,{cache:"reload",credentials:"same-origin"}));}catch{}
  }));
  // The first install activates naturally. Updates wait until clients close or the learner chooses reload.
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX+"shell-")&&key!==SHELL)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener("message",event=>{if(event.data?.type==="FACIL_ACTIVATE_UPDATE")event.waitUntil(self.skipWaiting());});
async function rangeResponse(req,response){
 const range=req.headers.get("Range");
 if(!range)return response;
 const blob=await response.blob(),size=blob.size;
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
 let start,end;
 if(!match[1]){const suffix=Number(match[2]);start=Math.max(0,size-suffix);end=size-1;}
 else{start=Number(match[1]);end=match[2]?Math.min(size-1,Number(match[2])):size-1;}
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
 const part=blob.slice(start,end+1,response.headers.get("Content-Type")||"audio/mpeg");
 return new Response(part,{status:206,headers:{"Content-Type":part.type,"Content-Range":`bytes ${start}-${end}/${size}`,"Content-Length":String(part.size),"Accept-Ranges":"bytes"}});
}
const pendingAudio=new Map();
async function fullAudio(url){
 try{
  const cache=await caches.open(AUDIO),hit=await cache.match(url);
  if(hit){if(await cleanResponse(hit,"audio")&&validAudioBytes(await hit.clone().arrayBuffer()))return hit;await cache.delete(url);}
 }catch{}
 try{
  const res=await fetch(url,{credentials:"same-origin"});
  const full=await cacheAudio(url,res);
  return full||new Response(null,{status:res.ok?502:res.status});
 }catch{return new Response(null,{status:503});}
}
async function publicAudio(req,url){
 if(!pendingAudio.has(url))pendingAudio.set(url,fullAudio(url).finally(()=>pendingAudio.delete(url)));
 const response=(await pendingAudio.get(url)).clone();
 return response.ok?rangeResponse(req,response):response;
}
async function publicManifest(req){
 // The owner can add recordings without a full app release. Refresh the
 // independent public manifest online, and retain the last valid copy offline.
 const timer=new AbortController(),timeout=setTimeout(()=>timer.abort(),4000);
 try{
  const res=await fetch(req,{cache:"no-cache",signal:timer.signal});
  if(await cleanResponse(res,"js")){
   try{await (await caches.open(SHELL)).put(req.url,res.clone());}catch{}
   return res;
  }
 }catch{}finally{clearTimeout(timeout);}
 return staticAsset(req,req.url);
}
async function staticAsset(req,key){
 try{const cache=await caches.open(SHELL),hit=await cache.match(key);if(hit)return hit;}catch{}
 return fetch(req);
}
self.addEventListener("fetch",event=>{
 const req=event.request;
 // Never cache API traffic, private requests, external sources, or owner tools.
 if(req.method!=="GET"||req.headers.has("Authorization"))return;
 const url=new URL(req.url),path=scopePath(url);
 if(path===null)return;
 if(req.mode==="navigate"&&(path===""||path==="index.html")){event.respondWith(staticAsset(req,shellURL));return;}
 if(path==="audio/javier-manifest.js"&&!url.search){event.respondWith(publicManifest(req));return;}
 if(staticURLs.has(url.href)){event.respondWith(path.endsWith("-bark.mp3")?staticAsset(req,url.href).then(res=>res.status===200?rangeResponse(req,res):res):staticAsset(req,url.href));return;}
 if(/^audio\/[a-f0-9]{64}\.mp3$/.test(path)&&!url.search)event.respondWith(publicAudio(req,url.href));
});


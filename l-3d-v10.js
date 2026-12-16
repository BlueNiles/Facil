/* Fácil L 3D pilot. Explicit URL opt-in. Retains approved portrait and all audio/progress paths. */
(()=>{
"use strict";
const scriptURL=document.currentScript?.src||location.href;
const version="4";
if(new URL(location.href).searchParams.get("l3d")!=="10")return;
if(!["1","2","3","4"].includes(version))return;
const enhanced=version==="3"||version==="4",refined=version!=="1";
const asset=async()=>{const load=async path=>{const r=await fetch(new URL(path,scriptURL));if(!r.ok)throw Error("L asset unavailable");return r;};const [base,patch]=await Promise.all([load("models/Facil_L_Talking_V2.glb").then(r=>r.arrayBuffer()),load("models/l-v5-patch.json").then(r=>r.json())]);const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",b)),x=>x.toString(16).padStart(2,"0")).join("");if(base.byteLength!==patch.size||await hash(base)!==patch.baseSha)throw Error("L base model checksum mismatch");const bytes=new Uint8Array(base);for(const [i,data] of patch.ranges)bytes.set(Uint8Array.from(atob(data),c=>c.charCodeAt(0)),i);if(await hash(bytes)!==patch.targetSha)throw Error("L model checksum mismatch");return URL.createObjectURL(new Blob([bytes],{type:"model/gltf-binary"}));};
const selector='.mundo-mission [data-cast="l"] .mundo-character-view';
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
const reduced=()=>motionQuery.matches||document.documentElement.dataset.facilMotion==="reduce";
const CLIPS={idle:"Idle",walk:"Walking",run:"Running",talk:"Talk_with_Hands_Open",cheer:"Cheer_with_Both_Hands_Up",encourage:"Agree_Gesture",clap:"Facil_L___Happy_Clap",point:"Facil_L___Point_and_Present",listen:"Listening_Gesture",look:"Look_Around_Dumbfounded",wave:"Wave_One_Hand",jump:"Jump_with_Arms_Open"};
const VISEME={a:"viseme_A",e:"viseme_E",i:"viseme_I",o:"viseme_O",u:"viseme_U",closed:"viseme_MBP",teeth:"viseme_FV",neutral:"viseme_E",rest:"viseme_MBP"};
const THREE_URL=new URL("vendor/three.module.min.js",scriptURL).href;
const PLAY_URL=new URL("l-court-v10.js",scriptURL).href;
const LOADER_URL=new URL("vendor/loaders/GLTFLoader.js",scriptURL).href;
let current=null,dependencies=null,failed=false,queued=false;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const smooth=t=>t*t*(3-2*t);
function disposeObject(root){
 const textures=new Set(),materials=new Set(),geometries=new Set();
 root?.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of [o.material].flat().filter(Boolean)){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});
 textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());
}
function teardown(s){
 if(!s||s.disposed)return;s.disposed=true;
 cancelAnimationFrame(s.raf);s.play?.dispose();s.ro?.disconnect();s.mixer?.stopAllAction();
 if(s.root)s.mixer?.uncacheRoot(s.root);disposeObject(s.root);
 s.renderer?.dispose();s.renderer?.forceContextLoss();
 s.canvas?.remove();if(s.portrait)s.portrait.style.visibility="";
 s.host.style.rotate="";delete s.host.dataset.l3dReady;delete s.host.dataset.l3dClip;delete s.host.dataset.l3dMouth;delete s.host.dataset.l3dTravel;delete s.host.dataset.l3dReaction;
 if(current===s)current=null;
}
function choose(s,key,loop=false){
 const action=s.actions.get(key)||s.actions.get("idle");if(!action||s.action===action)return;
 const previous=s.action;s.action=action;s.clip=key;s.host.dataset.l3dClip=key;if(key==="cheer"||key==="encourage")s.host.dataset.l3dReaction=key;
 action.reset().setEffectiveTimeScale(1).setEffectiveWeight(1);
 action.setLoop(loop?s.T.LoopRepeat:s.T.LoopOnce,loop?Infinity:1);action.clampWhenFinished=!loop;action.play();
 if(previous)action.crossFadeFrom(previous,.18,false);else action.fadeIn(.12);
 s.until=loop?Infinity:s.elapsed+Math.max(.35,action.getClip().duration-.05);
}
function goIdle(s){choose(s,"idle",true);s.next=s.elapsed+3.5+Math.random()*3;}
function morph(s,pose,dt){
 const name=VISEME[pose?.name]||"viseme_MBP";
 s.host.dataset.l3dMouth=pose?.name||"rest";
 const weight=pose?.name==="rest"?.92:pose?.name==="closed"?1:enhanced?clamp(.25+.40*(pose?.energy||0)+.35*(pose?.open||0),.27,1):clamp(.38+.62*(pose?.energy||0),.35,1);
 for(const m of s.morphs){
  const values=m.morphTargetInfluences,dict=m.morphTargetDictionary;
  for(const [key,i] of Object.entries(dict)){
   const target=pose?(pose.weights?pose.weights[key]||0:key===name?weight:0):key==="SmileSoft"?(s.clip==="cheer"?.52:.36):key==="viseme_MBP"?(s.clip==="cheer"?.05:.32):0;
   if(key!=="Blink")values[i]+=(target-values[i])*(1-Math.exp(-dt*(pose?25:12)));
  }
 }
}
function update(s,now){
 if(s.disposed)return;
 if(!s.host.isConnected){scan();if(s.disposed||!s.host.isConnected)return;}
 s.raf=requestAnimationFrame(t=>update(s,t));
 const dt=Math.min(.05,Math.max(0,(now-s.last)/1000));s.last=now;
 if(document.hidden)return;
 if(reduced()){
  if(!s.wasReduced){s.play?.reduce();s.wasReduced=true;s.host.dataset.l3dClip="reduced";s.host.dataset.l3dMouth="rest";s.host.dataset.l3dTravel="0";s.action?.stop();s.mixer.stopAllAction();s.root.position.x=0;s.root.rotation.y=0;s.root.traverse(o=>{if(o.morphTargetInfluences)o.morphTargetInfluences.fill(0);});s.renderer.render(s.scene,s.camera);}
  return;
 }
 if(s.wasReduced){s.wasReduced=false;s.action=null;goIdle(s);}
 s.elapsed+=dt;
 const stage=s.host.closest("[data-cast]");
 const voice=stage?.closest(".mundo-dialog")?window.FacilLVoicePose?.():null;
 const mood=stage?.classList.contains("mood-cheer")?"cheer":stage?.classList.contains("mood-encourage")?"encourage":"idle";
 if(voice?.active){
  if(!s.talking){s.talking=true;s.travel=null;s.host.dataset.l3dTravel="0";choose(s,"talk",true);}
  morph(s,voice,dt);s.root.position.x*=Math.exp(-dt*7);s.root.rotation.y*=Math.exp(-dt*6);
 }else{
  morph(s,null,dt);
  if(s.talking){s.talking=false;goIdle(s);}
  if(mood!==s.mood){s.mood=mood;if(mood!=="idle"){s.travel=null;choose(s,mood,false);}}
  if(s.travel){
   const p=clamp((s.elapsed-s.travel.start)/s.travel.duration,0,1);
   const t=smooth(p<.5?p*2:(1-p)*2);
   s.root.position.x=s.travel.x*t;s.host.dataset.l3dTravel=s.root.position.x.toFixed(3);
   const direction=p<.5?Math.sign(s.travel.x):-Math.sign(s.travel.x);
   s.root.rotation.y+=(direction*.9-s.root.rotation.y)*(1-Math.exp(-dt*8));
   if(p===1){s.travel=null;s.root.position.x=0;s.host.dataset.l3dTravel="0";goIdle(s);}
  }else{
   s.root.position.x*=Math.exp(-dt*7);
   const angle=s.spin?Math.PI*2*(1-clamp((s.spin-s.elapsed)/1,0,1)):0;
   if(!s.play?.active())s.root.rotation.y+=(angle-s.root.rotation.y)*(1-Math.exp(-dt*10));
   if(s.spin&&s.elapsed>=s.spin){s.spin=0;s.root.rotation.y=0;}
   if(s.elapsed>=s.until){goIdle(s);}
   if(s.clip==="idle"&&mood==="idle"&&!s.closeup&&!s.play?.active()&&s.elapsed>=s.next&&s.elapsed>=(s.manualUntil||0)&&window.FacilLAuto!==false){
    // An idle character can choose a sport in the court. Never auto-play speech.
    if(s.elapsed>=(s.nextSport||0)){
     const sports=["dribble","shoot","pass","catch"];const sport=sports[(s.sportIndex||0)%sports.length];
     s.sportIndex=(s.sportIndex||0)+1;s.nextSport=s.elapsed+12;
     if(s.play?.start(sport)){s.host.dataset.l3dAutoSport=sport;}
    }
    if(!s.play?.active()){
    const choices=["wave","point","clap","walk","run","jump"];
    const key=choices[Math.floor(Math.random()*choices.length)];
    if(key==="walk"||key==="run"){
     s.travel={start:s.elapsed,duration:key==="run"?1.8:2.8,x:(Math.random()<.5?1:-1)*Math.min(s.host.dataset.setting==="court"?.32:.19,s.camera.right*.36)};choose(s,key,true);
    }else choose(s,key,false);
    }
   }
  }
 }
 try{s.mixer.update(dt);s.play?.tick(dt,voice,mood);s.renderer.render(s.scene,s.camera);}catch(err){console.warn("L 3D render fallback:",err);failed=true;teardown(s);}
}
async function mount(host){
 const portrait=host.querySelector(".mundo-portrait");
 // Local private artwork is never overridden.
 if(!portrait||portrait.classList.contains("mundo-private"))return;
 host.dataset.setting="green";const s={host,portrait,closeup:false,disposed:false,raf:0,morphs:[],actions:new Map(),elapsed:0,last:performance.now(),next:5,mood:"",spin:0};current=s;
 try{
  const [T,{GLTFLoader}]=await(dependencies??=Promise.all([import(THREE_URL),import(LOADER_URL)]));
  if(s.disposed||!host.isConnected)return;
  s.T=T;const url=await asset();let gltf;try{gltf=await new GLTFLoader().loadAsync(url);}finally{URL.revokeObjectURL(url);}
  if(s.disposed||!host.isConnected){disposeObject(gltf.scene);return;}
  s.root=gltf.scene;s.scene=new T.Scene();s.scene.add(s.root);
  s.scene.add(new T.HemisphereLight(0xffffff,0xb5b1aa,refined?1.55:2.0));
  const key=new T.DirectionalLight(0xfff5e6,refined?1.95:2.4);key.position.set(2,3,4);s.scene.add(key);
  const fill=new T.DirectionalLight(0xe7f0ff,refined?.65:.85);fill.position.set(-2,1,2);s.scene.add(fill);
  s.camera=new T.OrthographicCamera(-.8,.8,.8,-.8,.01,20);
  s.camera.position.set(0,.73,3);s.camera.lookAt(0,.64,0);
  s.renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
  s.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));s.renderer.setClearColor(0,0);s.renderer.outputColorSpace=T.SRGBColorSpace;
  if(refined){s.renderer.toneMapping=T.NeutralToneMapping;s.renderer.toneMappingExposure=1.03;}
  s.canvas=s.renderer.domElement;s.canvas.setAttribute("aria-hidden","true");s.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  s.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();if(!s.disposed){failed=true;teardown(s);}});
  host.style.position="relative";host.append(s.canvas);
  s.mixer=new T.AnimationMixer(s.root);
  for(const [name,clipName] of Object.entries(CLIPS)){
   const clip=gltf.animations.find(a=>a.name===clipName);if(!clip)throw Error("Missing L clip: "+clipName);s.actions.set(name,s.mixer.clipAction(clip));
  }
  s.root.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(refined)for(const mat of [o.material].flat()){if(mat?.map)mat.map.anisotropy=Math.min(8,s.renderer.capabilities.getMaxAnisotropy());}if(o.morphTargetDictionary&&o.morphTargetInfluences)s.morphs.push(o);}});
  if(!s.morphs.length)throw Error("Missing facial targets");
  if(enhanced){const {setupPlay}=await import(PLAY_URL);if(s.disposed||!host.isConnected)return;s.play=setupPlay(s,T,goIdle,reduced);s.play.reattach();}
  const resize=()=>{
   const w=Math.max(1,s.host.clientWidth),h=Math.max(1,s.host.clientHeight);
   if(refined)s.renderer.setPixelRatio(Math.min(devicePixelRatio||1,2.5,Math.sqrt(600000/(w*h))));
   const half=s.closeup?.29:.80;const center=s.closeup?1.04:.64;s.camera.position.set(0,center+.04,3);s.camera.lookAt(0,center,0);s.camera.left=-half*w/h;s.camera.right=half*w/h;s.camera.top=half;s.camera.bottom=-half;s.camera.updateProjectionMatrix();s.renderer.setSize(w,h,false);s.renderer.render(s.scene,s.camera);
  };
  s.resize=resize;host.dataset.l3dAutoplay=String(window.FacilLAuto!==false);s.ro=new ResizeObserver(resize);s.ro.observe(host);resize();
  // Only swap the portrait after complete loading and successful first render.
  portrait.style.visibility="hidden";host.dataset.l3dReady="true";
  if(!reduced())goIdle(s);s.raf=requestAnimationFrame(t=>update(s,t));
 }catch(err){console.warn("L 3D pilot fallback:",err);failed=true;teardown(s);}
}
function scan(){
 queued=false;const host=document.querySelector(selector);
 const portrait=host?.querySelector(".mundo-portrait");
 if(current&&current.host!==host){
  // Mission rendering replaces its DOM on every answer. Preserve the loaded scene,
  // texture GPU memory, mouth controls and context instead of downloading it again.
  if(host&&portrait&&!portrait.classList.contains("mundo-private")&&current.canvas&&current.host.dataset.l3dReady==="true"){
   const s=current,old=s.host;s.ro?.disconnect();s.portrait.style.visibility="";
   delete old.dataset.l3dReady;delete old.dataset.l3dClip;delete old.dataset.l3dMouth;delete old.dataset.l3dTravel;
   s.host=host;s.portrait=portrait;host.dataset.setting="green";host.style.position="relative";host.append(s.canvas);
   host.dataset.l3dReady="true";host.dataset.l3dClip=s.wasReduced?"reduced":s.clip||"idle";portrait.style.visibility="hidden";
   s.mood="";s.travel=null;s.spin=0;s.root.position.x=0;s.root.rotation.y=0;s.ro?.observe(host);s.play?.cancel();s.play?.reattach();s.resize?.();
  }else teardown(current);
 }
 if(host&&!current&&!failed)void mount(host);
}
const queue=()=>{if(!queued){queued=true;queueMicrotask(scan);}};
new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",e=>{
 const test=e.target.closest?.('[data-demo],#close-up');if(test&&current&&current.host.dataset.l3dReady==="true"&&!reduced()){
 const s=current;s.manualUntil=s.elapsed+14;if(s.talking&&test.id!=="close-up")return;
 if(test.id==="close-up"){s.play?.cancel();s.travel=null;goIdle(s);s.closeup=!s.closeup;test.setAttribute("aria-pressed",String(s.closeup));s.resize();s.next=s.elapsed+15;return;}
 const kind=test.dataset.demo;if(kind==="blink"){s.play?.blinkNow?.();return;}
 s.closeup=false;document.getElementById("close-up")?.setAttribute("aria-pressed","false");s.resize();s.play?.cancel();s.travel=null;s.spin=0;
 if(kind==="idle"){goIdle(s);s.next=s.elapsed+12;}else if(kind==="walk"||kind==="run"){s.travel={start:s.elapsed,duration:kind==="run"?2.3:3.2,x:Math.min(.25,s.camera.right*.42)};choose(s,kind,true);}else{choose(s,kind,false);}
 return;
 }
 const auto=e.target.closest?.("#auto-motion");
 if(auto&&current){window.FacilLAuto=window.FacilLAuto===false;auto.setAttribute("aria-pressed",String(window.FacilLAuto));auto.textContent=window.FacilLAuto?"Autoplay on":"Autoplay off";current.host.dataset.l3dAutoplay=String(window.FacilLAuto);
 if(!window.FacilLAuto&&!current.talking){current.play?.cancel();current.travel=null;goIdle(current);}else current.next=current.elapsed+2;return;}
 const b=e.target.closest?.('[data-character-spin]');
 if(!b||!current||b.closest("[data-cast]")!==current.host.closest("[data-cast]")||current.host.dataset.l3dReady!=="true")return;
 e.preventDefault();e.stopImmediatePropagation();if(!reduced()){current.play?.cancel();current.travel=null;goIdle(current);current.spin=current.elapsed+1;}
},true);
window.addEventListener("facil-l-setting",()=>{if(current){current.play?.cancel();current.resize?.();current.next=current.elapsed+2;}});
window.addEventListener("pagehide",()=>teardown(current),{once:true});
queue();
})();


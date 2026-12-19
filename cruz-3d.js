/* Fácil Cruz 3D pilot. Explicit URL opt-in (?cruz3d=1), same pattern as the L pilot.
   Keeps the approved portrait as the fallback and never changes audio, scoring or progress.
   Mouth timing reads the existing Javier narration pose (transcript + recording energy). */
(()=>{
"use strict";
if(new URL(location.href).searchParams.get("cruz3d")!=="1")return;
const scriptURL=document.currentScript?.src||location.href;
const selector='.mundo-mission [data-cast="cruz"] .mundo-character-view';
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
const reduced=()=>motionQuery.matches||document.documentElement.dataset.facilMotion==="reduce";
const THREE_URL=new URL("vendor/three.module.min.js",scriptURL).href;
const LOADER_URL=new URL("vendor/loaders/GLTFLoader.js",scriptURL).href;
const MODELS={body:"models/Facil_Cruz_Talking.glb",idle:"models/cruz-idle.glb",jump:"models/cruz-jump.glb"};
const VISEME={a:"viseme_A",e:"viseme_E",i:"viseme_I",o:"viseme_O",u:"viseme_U",closed:"viseme_MBP",teeth:"viseme_FV",neutral:"viseme_E"};
let current=null,dependencies=null,failed=false,queued=false;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const style=document.createElement("style");
style.textContent='.mundo-character-view[data-cruz3d-ready="true"]{rotate:none!important}.mundo-character-view[data-cruz3d-ready="true"] .mundo-portrait{visibility:hidden}';
document.head.append(style);
function disposeObject(root){
 const textures=new Set(),materials=new Set(),geometries=new Set();
 root?.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of [o.material].flat().filter(Boolean)){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});
 textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());
}
function clearHost(host){for(const k of ["cruz3dReady","cruz3dClip","cruz3dMouth"])delete host.dataset[k];}
function teardown(s){
 if(!s||s.disposed)return;s.disposed=true;
 cancelAnimationFrame(s.raf);s.ro?.disconnect();s.mixer?.stopAllAction();
 if(s.root)s.mixer?.uncacheRoot(s.root);disposeObject(s.root);
 s.renderer?.dispose();s.renderer?.forceContextLoss();s.canvas?.remove();clearHost(s.host);
 if(current===s)current=null;
}
function choose(s,key){
 const action=s.actions[key]||s.actions.idle;if(s.action===action)return;
 const previous=s.action;s.action=action;s.clip=key;s.host.dataset.cruz3dClip=key;
 action.reset().setEffectiveWeight(1).play();
 if(previous)action.crossFadeFrom(previous,.22,false);else action.fadeIn(.12);
}
// Spin control and drag-to-turn: the shared turntable sets rotate on the view; turn the model instead.
function turnAngle(host){
 const anim=host.getAnimations?.().find(a=>a.playState==="running");
 if(anim){const t=anim.effect?.getComputedTiming?.();if(t&&Number.isFinite(t.progress))return t.progress*360;}
 const m=/y\s+(-?[\d.]+)deg/.exec(host.style.rotate||"");return m?Number(m[1]):0;
}
function mouth(s,pose,dt){
 let target={};
 if(pose&&pose.name!=="rest"){
  const key=VISEME[pose.name]||"viseme_E";
  target[key]=pose.name==="closed"?.95:clamp(.3+.55*(pose.energy||0)+.35*(pose.open||0),.3,1);
  target.SmileSoft=.15;
  s.host.dataset.cruz3dMouth=pose.name;
 }else{
  target=pose?{viseme_MBP:.55,SmileSoft:.25}:s.clip==="jump"?{SmileSoft:.7}:{viseme_MBP:.3,SmileSoft:.4};
  s.host.dataset.cruz3dMouth="rest";
 }
 const k=1-Math.exp(-dt*(pose?24:10));
 for(const m of s.morphs){const v=m.morphTargetInfluences;for(const [name,i] of Object.entries(m.morphTargetDictionary))v[i]+=((target[name]||0)-v[i])*k;}
}
function update(s,now){
 if(s.disposed)return;
 if(!s.host.isConnected){scan();if(s.disposed||!s.host.isConnected)return;}
 s.raf=requestAnimationFrame(t=>update(s,t));
 const dt=Math.min(.05,Math.max(0,(now-s.last)/1000));s.last=now;
 if(document.hidden)return;
 if(reduced()){
  if(!s.wasReduced){s.wasReduced=true;s.mixer.stopAllAction();s.action=null;s.host.dataset.cruz3dClip="reduced";
   for(const m of s.morphs)m.morphTargetInfluences.fill(0);s.renderer.render(s.scene,s.camera);}
  return;
 }
 if(s.wasReduced){s.wasReduced=false;choose(s,"idle");}
 s.elapsed+=dt;
 const stage=s.host.closest("[data-cast]");
 const pose=window.FacilTeacherPose?.()||null;
 const mood=stage?.classList.contains("mood-cheer")?"cheer":stage?.classList.contains("mood-encourage")?"encourage":"idle";
 if(mood!==s.mood){s.mood=mood;s.moodAt=s.elapsed;if(mood==="cheer")choose(s,"jump");}
 if(s.clip==="jump"&&s.elapsed-s.moodAt>s.actions.jump.getClip().duration-.25)choose(s,"idle");
 const talking=!!(pose&&pose.name!=="rest");
 if(s.clip==="idle"){const a=s.actions.idle;if(talking||s.holdFace>0){s.holdFace=talking?.6:s.holdFace-dt;a.timeScale=0;a.time+=(s.faceT-a.time)*(1-Math.exp(-dt*5));}else a.timeScale=1;}
 mouth(s,pose,dt);
 if(s.host.clientWidth!==s.lastW||s.host.clientHeight!==s.lastH)s.resize();
 try{
  s.mixer.update(dt);
  if(s.head){
   // Small additive head motion: a nod when encouraging, a little life while talking.
   const t=s.elapsed-(s.moodAt||0),talk=pose&&pose.name!=="rest"?(pose.energy||0):0;
   const nod=mood==="encourage"&&t<1.6?Math.sin(t*Math.PI*2.5)*.16*(1-t/1.6):0;
   s.head.rotateX(nod+talk*.05*Math.sin(s.elapsed*9));s.head.rotateY(talk*.04*Math.sin(s.elapsed*3.7));
  }
  s.root.rotation.y=turnAngle(s.host)*Math.PI/180;
  s.renderer.render(s.scene,s.camera);
 }catch(err){console.warn("Cruz 3D render fallback:",err);failed=true;teardown(s);}
}
async function mount(host){
 const portrait=host.querySelector(".mundo-portrait");
 if(!portrait||portrait.classList.contains("mundo-private"))return; // local private artwork is never overridden
 const s={host,portrait,disposed:false,raf:0,morphs:[],actions:{},elapsed:0,last:performance.now(),mood:"",moodAt:0};current=s;
 try{
  const [T,{GLTFLoader}]=await(dependencies??=Promise.all([import(THREE_URL),import(LOADER_URL)]));
  if(s.disposed||!host.isConnected)return;
  const loader=new GLTFLoader(),load=p=>loader.loadAsync(new URL(p,scriptURL).href);
  const [body,idle,jump]=await Promise.all([load(MODELS.body),load(MODELS.idle),load(MODELS.jump)]);
  if(s.disposed||!host.isConnected){disposeObject(body.scene);return;}
  s.root=body.scene;s.scene=new T.Scene();s.scene.add(s.root);
  s.scene.add(new T.HemisphereLight(0xffffff,0xb5b1aa,1.55));
  const key=new T.DirectionalLight(0xfff5e6,1.95);key.position.set(2,3,4);s.scene.add(key);
  const fill=new T.DirectionalLight(0xe7f0ff,.65);fill.position.set(-2,1,2);s.scene.add(fill);
  const box=new T.Box3().setFromObject(s.root),size=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());
  s.root.position.set(-c.x,-box.min.y,-c.z);s.height=size.y;
  s.camera=new T.OrthographicCamera(-1,1,1,-1,.01,20);
  s.renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
  s.renderer.setClearColor(0,0);s.renderer.outputColorSpace=T.SRGBColorSpace;s.renderer.toneMapping=T.NeutralToneMapping;s.renderer.toneMappingExposure=1.03;
  s.canvas=s.renderer.domElement;s.canvas.setAttribute("aria-hidden","true");s.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  s.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();if(!s.disposed){failed=true;teardown(s);}});
  host.style.position="relative";host.append(s.canvas);
  s.mixer=new T.AnimationMixer(s.root);
  s.actions.idle=s.mixer.clipAction(idle.animations[0]);
  s.actions.jump=s.mixer.clipAction(jump.animations[0]);s.actions.jump.setLoop(T.LoopOnce,1);s.actions.jump.clampWhenFinished=true;
  s.root.traverse(o=>{if(o.isMesh){o.frustumCulled=false;if(o.morphTargetDictionary)s.morphs.push(o);}if(o.isBone&&o.name==="Head")s.head=o;});
  if(!s.morphs.length)throw Error("Missing Cruz facial targets");
  // Find the idle moment where his face points most toward the camera; hold near it while he speaks.
  s.faceT=0;if(s.head){let best=-2;const dir=new T.Vector3(),q=new T.Quaternion(),dur=s.actions.idle.getClip().duration;s.actions.idle.play();
   for(let t=0;t<dur;t+=.05){s.mixer.setTime(t);s.root.updateMatrixWorld(true);s.head.getWorldQuaternion(q);dir.set(0,0,1).applyQuaternion(q);if(dir.z>best){best=dir.z;s.faceT=t;}}
   s.actions.idle.stop();s.mixer.setTime(0);}
  const resize=()=>{
   const w=Math.max(1,s.host.clientWidth),h=Math.max(1,s.host.clientHeight);
   s.renderer.setPixelRatio(Math.min(2.5,Math.max(1,devicePixelRatio||1),Math.sqrt(600000/(w*h))));
   const half=s.height*.53,center=s.height*.5;
   s.camera.position.set(0,center,3);s.camera.lookAt(0,center,0);
   s.camera.left=-half*w/h;s.camera.right=half*w/h;s.camera.top=half;s.camera.bottom=-half;s.camera.updateProjectionMatrix();
   s.renderer.setSize(w,h,false);s.lastW=s.host.clientWidth;s.lastH=s.host.clientHeight;
  };
  s.resize=resize;s.ro=new ResizeObserver(resize);s.ro.observe(host);resize();
  choose(s,"idle");s.mixer.update(0);s.renderer.render(s.scene,s.camera);
  host.dataset.cruz3dReady="true"; // swap the portrait only after a successful first render
  s.raf=requestAnimationFrame(t=>update(s,t));
 }catch(err){console.warn("Cruz 3D pilot fallback:",err);failed=true;teardown(s);}
}
function scan(){
 queued=false;const host=document.querySelector(selector);
 const portrait=host?.querySelector(".mundo-portrait");
 if(current&&current.host!==host){
  // The mission re-renders its DOM on every answer: move the loaded scene instead of reloading it.
  if(host&&portrait&&!portrait.classList.contains("mundo-private")&&current.host.dataset.cruz3dReady==="true"){
   const s=current;s.ro?.disconnect();clearHost(s.host);
   s.host=host;s.portrait=portrait;host.style.position="relative";host.append(s.canvas);host.dataset.cruz3dReady="true";
   s.mood="";s.ro.observe(host);s.resize();
  }else teardown(current);
 }
 if(host&&!current&&!failed)void mount(host);
}
const queue=()=>{if(!queued){queued=true;queueMicrotask(scan);}};
new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});
window.addEventListener("pagehide",()=>teardown(current),{once:true});
queue();
})();

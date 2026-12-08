/* Fácil 1.7 — animated educator, illustrated vocabulary, achievements,
   and a real AI client with an explicit offline reference mode. */
(() => {
"use strict";
const art={
tacos:'<path d="M28 87Q56 29 92 42Q119 52 134 87Z" fill="#e0ab52" stroke="#b57d37" stroke-width="3"/><path d="M30 84Q60 37 86 49L111 58 131 84" fill="#76a85b"/><path d="M35 84l13-16 12 5 11-14 14 15 15-14 19 23" fill="#a7593b"/><path d="M36 89h96" stroke="#b57d37" stroke-width="4"/><circle cx="64" cy="64" r="4" fill="#d15137"/><circle cx="102" cy="68" r="4" fill="#d15137"/>',
aguacate:'<path d="M76 24C55 24 44 55 39 69C27 106 61 119 82 118C110 118 129 93 117 68C109 49 99 24 76 24Z" fill="#46805a"/><path d="M76 34C57 34 50 57 47 73C39 98 62 109 81 108C101 108 118 90 109 70C101 47 94 34 76 34Z" fill="#cce285"/><circle cx="81" cy="84" r="19" fill="#98643d"/>',
jitomate:'<path d="M80 50C52 31 24 63 38 92C51 118 77 115 81 112C112 125 140 85 119 58C107 44 92 43 80 50Z" fill="#d85b4b"/><path d="M79 49l-18-18 20 7 5-18 6 21 17-9-14 18" fill="#43805a"/><path d="M48 63Q40 77 49 91" stroke="#f6af91" stroke-width="4" fill="none" stroke-linecap="round"/>',
pan:'<rect x="43" y="45" width="78" height="68" rx="15" fill="#bd8041"/><path d="M43 68Q25 59 39 41Q59 22 81 33Q103 22 123 41Q137 59 121 68V107H43Z" fill="#e4b976"/><path d="M60 43l-7 14m31-18-7 18m31-14-7 14" stroke="#fff0c3" stroke-width="5" stroke-linecap="round"/>',
agua:'<path d="M63 22h34v15l10 16 3 59H50l3-59 10-16Z" fill="#d7eef1" stroke="#438da7" stroke-width="3"/><rect x="62" y="18" width="36" height="13" rx="3" fill="#325c78"/><path d="M54 74Q66 65 82 74T107 74v35H53Z" fill="#7cc9e1"/><path d="M63 52v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
libro:'<path d="M19 39Q53 26 80 43Q107 26 141 39V105Q108 94 80 111Q52 94 19 105Z" fill="#fff1d3" stroke="#557961" stroke-width="4"/><path d="M80 43v68M30 52l36 5M30 65l36 5M30 78l36 5M95 57l35-5M95 70l35-5M95 83l35-5" stroke="#a4ad9a" stroke-width="3" fill="none" stroke-linecap="round"/>',
mochila:'<path d="M65 30V19Q65 8 80 8T95 19v11" fill="none" stroke="#2f655c" stroke-width="6"/><rect x="35" y="30" width="90" height="88" rx="20" fill="#3d8479"/><rect x="48" y="74" width="64" height="32" rx="8" fill="#72ac95"/><path d="M48 82h64M65 30v29h30V30" fill="none" stroke="#d6e9ce" stroke-width="3"/>',
llaves:'<g transform="rotate(-30 80 70)"><circle cx="69" cy="43" r="20" fill="#d8ae61" stroke="#986b35" stroke-width="4"/><circle cx="69" cy="43" r="7" fill="#f7f0df"/><path d="M63 61v56h15V99h12V86H78V61Z" fill="#d8ae61" stroke="#986b35" stroke-width="3"/></g><path d="M86 31q32-4 29 22" stroke="#617b81" stroke-width="5" fill="none"/>',
autobus:'<rect x="18" y="37" width="125" height="63" rx="15" fill="#e4aa50" stroke="#9b773f" stroke-width="3"/><rect x="27" y="45" width="35" height="30" rx="5" fill="#d0e9e8"/><rect x="68" y="45" width="31" height="30" rx="4" fill="#d0e9e8"/><rect x="105" y="45" width="28" height="30" rx="4" fill="#d0e9e8"/><circle cx="44" cy="102" r="13" fill="#334641"/><circle cx="118" cy="102" r="13" fill="#334641"/><path d="M20 86h122" stroke="#fff4d3" stroke-width="5"/>',
boleto:'<path d="M23 42h114v18a12 12 0 0 0 0 24v18H23V84a12 12 0 0 0 0-24Z" fill="#dfc383" stroke="#b5914b" stroke-width="3"/><path d="M105 43v58" stroke="#a78347" stroke-width="2" stroke-dasharray="5 5"/><path d="M39 57h50M39 69h37M39 84h14m6 0h4m5 0h12" stroke="#516d62" stroke-width="4" stroke-linecap="round"/>',
reloj:'<circle cx="80" cy="70" r="51" fill="#e3dfcd" stroke="#3e7167" stroke-width="5"/><circle cx="80" cy="70" r="42" fill="#fff8e8"/><path d="M80 31v5m0 68v5M42 70h5m66 0h5" stroke="#4d655d" stroke-width="4" stroke-linecap="round"/><path d="M80 47v24l24 12" fill="none" stroke="#3e7167" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="70" r="4" fill="#d89142"/>',
chamarra:'<path d="M50 25l-26 24-12 48 25 9 12-31v43h62V75l12 31 25-9-12-48-26-24-19 17H69Z" fill="#547d93" stroke="#345b73" stroke-width="3"/><path d="M80 42v75M50 26l19 18-13 18M110 26L91 44l13 18M56 90h15m18 0h15" fill="none" stroke="#dce5e9" stroke-width="3"/>',
celular:'<rect x="47" y="12" width="66" height="111" rx="13" fill="#344e56"/><rect x="54" y="25" width="52" height="83" rx="4" fill="#badfdb"/><rect x="62" y="40" width="15" height="15" rx="3" fill="#4e8c73"/><rect x="83" y="40" width="15" height="15" rx="3" fill="#cda75f"/><rect x="62" y="63" width="15" height="15" rx="3" fill="#7e9eb8"/><rect x="83" y="63" width="15" height="15" rx="3" fill="#b78a80"/><circle cx="80" cy="115" r="3" fill="#e6e6de"/>',
taza:'<path d="M102 48h13q25 0 19 23-4 17-32 16" fill="none" stroke="#5b8b85" stroke-width="9"/><path d="M31 44h76v29q0 34-38 34T31 73Z" fill="#75a9a0" stroke="#4e837a" stroke-width="3"/><ellipse cx="69" cy="44" rx="38" ry="9" fill="#7d5238"/><path d="M56 29q-10-12 2-20m22 20q-10-12 2-20" stroke="#a2b4b0" stroke-width="3" fill="none" stroke-linecap="round"/>',
paraguas:'<path d="M17 65q10-47 63-47t63 47q-17-12-31 0-16-12-32 0-16-12-32 0-16-12-31 0Z" fill="#d78665" stroke="#a55f4b" stroke-width="3"/><path d="M80 65v44q0 15 13 11 9-3 9-13" stroke="#466c67" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 65q5-38 32-47 26 9 32 47M80 18v47" stroke="#f0bca5" stroke-width="2" fill="none"/>',
maleta:'<rect x="63" y="16" width="34" height="24" rx="6" stroke="#4a675c" stroke-width="5" fill="none"/><rect x="35" y="35" width="90" height="79" rx="12" fill="#a77f57" stroke="#7b593b" stroke-width="3"/><path d="M57 36v78m46-78v78" stroke="#e3c598" stroke-width="8"/><rect x="54" y="69" width="9" height="13" rx="2" fill="#f5dea4"/><rect x="98" y="69" width="9" height="13" rx="2" fill="#f5dea4"/>'
};
const cards=[
["tacos","los tacos","tacos","Me gustan los tacos de pescado.","I like fish tacos.","Food"],
["aguacate","el aguacate","avocado","Compré un aguacate maduro.","I bought a ripe avocado.","Food"],
["jitomate","el jitomate","red tomato","Pica el jitomate para la salsa.","Chop the tomato for the salsa.","Food"],
["pan","el pan","bread","Quiero pan recién hecho.","I want freshly made bread.","Food"],
["agua","el agua","water","¿Me da una botella de agua?","Can you give me a bottle of water?","Food"],
["taza","la taza","cup","La taza está sobre la mesa.","The cup is on the table.","Home"],
["libro","el libro","book","Leo un libro por las noches.","I read a book at night.","School"],
["mochila","la mochila","backpack","Guardé el cuaderno en la mochila.","I put the notebook in the backpack.","School"],
["llaves","las llaves","keys","¿Dónde dejaste las llaves?","Where did you leave the keys?","Home"],
["autobus","el autobús","bus","El autobús sale a las ocho.","The bus leaves at eight.","Travel"],
["boleto","el boleto","ticket","Necesito comprar un boleto.","I need to buy a ticket.","Travel"],
["reloj","el reloj","clock / watch","El reloj marca las siete.","The clock shows seven.","Home"],
["chamarra","la chamarra","jacket","Llévate una chamarra; hace frío.","Take a jacket; it's cold.","Everyday"],
["celular","el celular","cell phone","Mi celular se quedó sin batería.","My cell phone ran out of battery.","Everyday"],
["paraguas","el paraguas","umbrella","Necesito un paraguas porque llueve.","I need an umbrella because it's raining.","Everyday"],
["maleta","la maleta","suitcase","Preparé la maleta para el viaje.","I packed the suitcase for the trip.","Travel"]
];
// Faithful reference-based CGI render. The original texture is never swapped for a different face.
// Embedded for one-file deployment; the canvas uses modest, local image-space deformation.
const teacherMedia="javier-mascot.png?v=220";
// Animation observes playback; it never routes or changes the audible signal.
let teacherSpeaking=false, teacherVoice=null, teacherFrame=0, teacherTarget=null, teacherMotion=null, lastTeacherFrame=0;
const reducedMotion=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches===true||document.documentElement?.dataset?.facilMotion==="reduce";
const clock=()=>window.performance?.now?.()??Date.now();
function teacher(mood="welcome",small=false){
 const m=["welcome","celebrate","encourage","thinking"].includes(mood)?mood:"welcome";
 return `<div class="facil-teacher ${small?"teacher-small":""} teacher-mood-${m}" data-teacher-mood="${m}" aria-hidden="true"><img width="1199" height="1312" alt="" decoding="async" src="${teacherMedia}"></div>`;
}
function activeTeacher(){
 return document.querySelector(".teacher-question .facil-teacher")||
  document.querySelector("#facil-lesson-audio:not([hidden]) .facil-teacher")||
  document.querySelector(".tutor-intro .facil-teacher")||
  document.querySelector(".facil-teacher");
}
// Transcript-guided mouth shapes plus recording energy. This is a lightweight
// local viseme estimate, not a forced-alignment or phoneme-timestamp service.
const visemes={a:{open:1,width:1},e:{open:.62,width:1.06},i:{open:.38,width:1.12},o:{open:.72,width:.72},u:{open:.44,width:.65},closed:{open:.035,width:.93},teeth:{open:.24,width:1.05},neutral:{open:.46,width:.94}};
function speechCues(text){
 const raw=String(text||"").toLowerCase().normalize("NFC"),out=[];
 let total=0;
 for(let i=0;i<raw.length&&out.length<900;i++){
  const c=raw[i],next=raw[i+1]||"",plain=c.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  if(!/\p{L}/u.test(c))continue;
  if(c==="h"&&raw[i-1]!=="c")continue;
  if((c==="q"||c==="g")&&next==="u"&&/[eéií]/.test(raw[i+2]||"")){i++;}
  else if(["ch","ll","rr"].includes(c+next))i++;
  const shape="aeiou".includes(plain)?plain:/[bmp]/.test(plain)?"closed":/[fsz]/.test(plain)?"teeth":"neutral";
  const weight="aeiou".includes(plain)?1.35:shape==="closed"?.62:.8;
  out.push({shape,start:total,end:total+weight,char:i});total+=weight;
 }
 return {items:out,total};
}
function cueAt(plan,position){
 if(!plan?.items.length)return {name:"neutral",...visemes.neutral};
 const at=Math.min(plan.total-.0001,Math.max(0,position*plan.total));
 let lo=0,hi=plan.items.length-1;
 while(lo<hi){const mid=(lo+hi)>>1;if(plan.items[mid].end<=at)lo=mid+1;else hi=mid;}
 const c=plan.items[lo],a=visemes[c.shape],b=visemes[plan.items[lo+1]?.shape]||a;
 const mix=Math.max(0,Math.min(1,((at-c.start)/(c.end-c.start)-.72)/.28));
 return {name:c.shape,open:a.open+(b.open-a.open)*mix,width:a.width+(b.width-a.width)*mix};
}
function voicedTimeline(frames){
 const cumulative=[0];
 for(const v of frames)cumulative.push(cumulative.at(-1)+(v>.065?.35+.65*v:0));
 return cumulative;
}
function speechPose(now){
 const v=teacherVoice,a=v?.audio,energy=speechEnergy(now);
 if(!v||energy<.025)return {name:"rest",open:.015,width:1,energy};
 let p=0;
 if(a&&v.voiced?.at(-1)>0){
  const frame=Math.min(v.voiced.length-2,Math.max(0,a.currentTime/.04)),i=Math.floor(frame);
  p=(v.voiced[i]+(v.voiced[i+1]-v.voiced[i])*(frame-i))/v.voiced.at(-1);
 }else if(a&&Number.isFinite(a.duration)&&a.duration>0)p=a.currentTime/a.duration;
 else{const elapsed=Math.max(0,(now-v.started)/1000),plan=v.cues;const index=v.boundaryChar;
  const anchor=Number.isFinite(index)?plan?.items.find(c=>c.char>=index):null;
  p=anchor?anchor.start/plan.total+Math.max(0,(now-v.boundary)/1000)*(v.rate||1)*9/plan.total:elapsed*(v.rate||1)*9/Math.max(1,plan?.total||1);}
 const pose=cueAt(v.cues,p);
 return {...pose,open:Math.max(.018,pose.open*(.28+.72*energy)),energy};
}
function mouthPosition(y,open){
 const lip=404,lower=439,bottom=463;
 const end=lip+(lower-lip)*(.055+1.04*Math.max(0,Math.min(1,open)));
 return y<=lip?y:y<=lower?lip+(y-lip)*(end-lip)/(lower-lip):end+(y-lower)*(bottom-end)/(bottom-lower);
}
function blinkAmount(elapsed,first=1.2){
 const period=3.7,phase=elapsed<first?-1:(elapsed-first)%period;
 return phase>=0&&phase<.19?Math.sin(Math.PI*phase/.19)**1.5:0;
}
function gestureAmount(elapsed,mood,energy=0){
 if(mood==="celebrate")return Math.sin(Math.PI*Math.min(1,elapsed/.85))*.95;
 if(mood==="encourage")return Math.sin(Math.PI*Math.min(1,elapsed/.95))*.45;
 return Math.sin(elapsed*2.4)*Math.min(.75,energy*.9);
}
let teacherIdleTimer=0,teacherIdleUntil=0,teacherIdleStart=0,teacherIdleReaction=false,teacherWalkUntil=0,teacherWalkStart=0; 
function resetTeacherMotion(){
 if(teacherFrame)window.cancelAnimationFrame?.(teacherFrame);
 teacherFrame=0;
 if(teacherIdleTimer)window.clearTimeout(teacherIdleTimer);
 teacherIdleTimer=0;teacherIdleUntil=0;
 if(teacherTarget){teacherTarget.classList.remove("teacher-canvas-ready");teacherMotion?.canvas.remove();}
 teacherTarget=null;teacherMotion=null;lastTeacherFrame=0;
}
function idleTeacher(){return document.querySelector(".teacher-question .facil-teacher,.tutor-intro .facil-teacher,.teacher-result .facil-teacher,.pilot-celebration .facil-teacher,.home-stage .facil-teacher");}
function scheduleIdle(){
 if(teacherSpeaking||reducedMotion()||!window.requestAnimationFrame||!idleTeacher()||teacherIdleTimer||teacherFrame)return;
 teacherIdleTimer=window.setTimeout(()=>{
  teacherIdleTimer=0;teacherIdleReaction=false;
  if(teacherSpeaking||reducedMotion()||!idleTeacher()||document.hidden)return;
  teacherIdleStart=clock();teacherIdleUntil=teacherIdleStart+240;
  teacherFrame=window.requestAnimationFrame(animateTeacher);
 },3000+Math.random()*2200);
}
function maskPatch(pc,w,h){
 pc.globalCompositeOperation="destination-in";
 let g=pc.createLinearGradient(0,0,w,0);for(const [n,c] of [[0,"transparent"],[.13,"black"],[.87,"black"],[1,"transparent"]])g.addColorStop(n,c);pc.fillStyle=g;pc.fillRect(0,0,w,h);
 g=pc.createLinearGradient(0,0,0,h);for(const [n,c] of [[0,"transparent"],[.12,"black"],[.88,"black"],[1,"transparent"]])g.addColorStop(n,c);pc.fillStyle=g;pc.fillRect(0,0,w,h);pc.globalCompositeOperation="source-over";
}
// Original eye pixels close through a vertical eyelid warp; skin above the
// eye stretches down while the iris compresses to the closing lid line.
function drawEye(ctx,img,patch,pc,x,y,w,h,upper,lower,blink,lift,scale){
 patch.width=w;patch.height=h;
 const mid=upper+(lower-upper)*.79,top=upper+(mid-upper)*blink,bottom=lower-(lower-mid)*blink;
 const map=t=>t<=upper?t+(top-upper)*(t/upper):t<=lower?top+(t-upper)*(bottom-top)/(lower-upper):bottom+(t-lower)*(h-bottom)/(h-lower);
 for(let t=0;t<h;t+=2){const end=Math.min(h,t+2),dy=map(t),dh=map(end)-dy;pc.drawImage(img,x,y+t,w,end-t,0,dy,w,Math.max(.4,dh)+.25);}
 maskPatch(pc,w,h);ctx.drawImage(patch,x*scale,(y-lift)*scale,w*scale,h*scale);
}
function drawBrow(ctx,img,patch,pc,x,y,w,h,amount,scale){
 if(Math.abs(amount)<.05)return;
 patch.width=w;patch.height=h;
 const map=t=>t-amount*6*Math.sin(Math.PI*t/h)**2;
 for(let t=0;t<h;t+=2){const end=Math.min(h,t+2),dy=map(t),dh=map(end)-dy;pc.drawImage(img,x,y+t,w,end-t,0,dy,w,dh+.25);}
 maskPatch(pc,w,h);ctx.drawImage(patch,x*scale,y*scale,w*scale,h*scale);
}
function drawArm(ctx,img,scale,gesture){
 if(Math.abs(gesture)<.025)return;
 // Deform the outstretched forearm progressively toward the shoulder pivot.
 // The book-holding hand and torso remain static.
 const x0=150,x1=470,y0=465,y1=735;
 ctx.clearRect(x0*scale,y0*scale,(x1-x0)*scale,(y1-y0)*scale);
 for(let x=x0;x<x1;x+=5){
  const width=Math.min(5,x1-x),weight=Math.pow(Math.max(0,(x1-x-8)/(x1-x0-8)),1.25),dy=-gesture*49*weight;
  ctx.drawImage(img,x,y0,width,y1-y0,x*scale,(y0+dy)*scale,(width+.32)*scale,(y1-y0)*scale);
 }
}
// Front-facing articulated step cycle using the original transparent texture.
function walkPose(progress){
 const p=Math.max(0,Math.min(1,progress)),envelope=Math.sin(Math.PI*p)**.6,phase=p*Math.PI*6;
 return {left:Math.sin(phase)*envelope,right:-Math.sin(phase)*envelope,travel:(1-p)*-22,arm:Math.sin(phase+.7)*envelope*.48};
}
function drawWalk(ctx,img,scale,pose){
 // Lower legs and shoes move independently; hips overlap the unchanged torso.
 const y0=830,y1=1312,x0=390,x1=770,split=596;
 ctx.clearRect(x0*scale,y0*scale,(x1-x0)*scale,(y1-y0)*scale);
 for(const [x,w,step] of [[x0,split-x0,pose.left],[split,x1-split,pose.right]]){
  for(let y=y0;y<y1;y+=6){
   const h=Math.min(6,y1-y),weight=Math.pow((y-y0)/(y1-y0),1.45);
   const dx=step*25*weight,dy=-Math.max(0,step)*38*weight;
   ctx.drawImage(img,x,y,w,h,(x+dx)*scale,(y+dy)*scale,w*scale,(h+.5)*scale);
  }
 }
 drawArm(ctx,img,scale,pose.arm);
}
function animateTeacher(now){
 teacherFrame=0;
 const walking=!teacherSpeaking&&teacherWalkUntil>now;
 const active=teacherSpeaking||walking||teacherIdleUntil>now;
 if(!active||reducedMotion()||document.hidden){resetTeacherMotion();scheduleIdle();return;}
 const target=teacherSpeaking?activeTeacher():idleTeacher();
 if(target!==teacherTarget){
  const until=teacherIdleUntil,started=teacherIdleStart;resetTeacherMotion();teacherIdleUntil=until;teacherIdleStart=started;teacherTarget=target;
 }
 const img=target?.querySelector("img");
 if(img?.complete&&img.naturalWidth===1199&&img.naturalHeight===1312){
  try{
   if(!teacherMotion){
    const canvas=document.createElement("canvas"),patch=document.createElement("canvas");
    canvas.className="teacher-motion-canvas";canvas.setAttribute("aria-hidden","true");
    canvas.width=540;canvas.height=Math.round(540*1312/1199);
    const ctx=canvas.getContext("2d"),pc=patch.getContext("2d");
    if(!ctx||!pc)throw Error("Canvas unavailable");
    teacherMotion={canvas,ctx,patch,pc,open:.2,width:1,energy:0,started:now};
    target.append(canvas);
   }
   if(now-lastTeacherFrame>=32||!lastTeacherFrame){
    const m=teacherMotion,{canvas,ctx,patch,pc}=m,elapsed=(now-m.started)/1000;
    const pose=teacherSpeaking?speechPose(now):{name:"rest",open:.02,width:1,energy:0};
    m.open+=(pose.open-m.open)*.65;m.width+=(pose.width-m.width)*.65;m.energy+=(pose.energy-m.energy)*.5;
    const mood=teacherSpeaking||teacherIdleReaction?target.dataset.teacherMood:"thinking",scale=canvas.width/1199;
    const blink=teacherSpeaking?blinkAmount(elapsed):Math.sin(Math.PI*Math.min(1,Math.max(0,(now-teacherIdleStart)/240)))**1.5;
    const expression=mood==="celebrate"?Math.max(0,Math.sin(Math.PI*Math.min(1,elapsed/.85))):mood==="encourage"?-.4*Math.max(0,Math.sin(Math.PI*Math.min(1,elapsed/.95))):m.energy*.45;
    const gesture=target.closest(".teacher-question,.teacher-result,.pilot-celebration")?gestureAmount(elapsed,mood,m.energy):0;
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    if(walking){const gait=walkPose((now-teacherWalkStart)/(teacherWalkUntil-teacherWalkStart));drawWalk(ctx,img,scale,gait);canvas.dataset.walking="true";target.dataset.walkFrames=String(Number(target.dataset.walkFrames||0)+1);canvas.style.transform=`translateX(${gait.travel}%)`;}else{delete canvas.dataset.walking;drawArm(ctx,img,scale,gesture);}
    if(teacherSpeaking){
     patch.width=146;patch.height=73;
     const center=73,inner=51,half=inner*m.width;
     for(let y=390;y<463;y+=2){
      const end=Math.min(463,y+2),dy=mouthPosition(y,m.open)-390,dh=mouthPosition(end,m.open)-390-dy;
      const left=center-half,right=center+half;
      pc.drawImage(img,540,y,22,end-y,0,dy,left+.3,dh+.3);
      pc.drawImage(img,562,y,102,end-y,left,dy,right-left+.3,dh+.3);
      pc.drawImage(img,664,y,22,end-y,right,dy,146-right,dh+.3);
     }
     maskPatch(pc,146,73);ctx.drawImage(patch,540*scale,390*scale,146*scale,73*scale);
    }
    drawBrow(ctx,img,patch,pc,505,243,96,49,expression,scale);
    drawBrow(ctx,img,patch,pc,611,239,99,50,expression,scale);
    if(blink>.02){
     drawEye(ctx,img,patch,pc,514,278,78,81,17,67,blink,0,scale);
     drawEye(ctx,img,patch,pc,623,275,78,81,17,67,blink,0,scale);
    }
    canvas.dataset.viseme=pose.name;canvas.dataset.blink=blink.toFixed(2);canvas.dataset.gesture=gesture.toFixed(2);canvas.dataset.expression=expression.toFixed(2);
    if(!walking)canvas.style.transform=target.closest(".teacher-question,.teacher-result,.pilot-celebration")?`translateY(${-m.energy*1.1-Math.max(0,gesture)*.6}%) rotate(${Math.sin(now/410)*.7*m.energy+gesture*.45}deg)`:"";
    target.classList.add("teacher-canvas-ready");lastTeacherFrame=now;
   }
  }catch{resetTeacherMotion();return;} // Static artwork and audio remain usable.
 }
 if(teacherSpeaking||teacherWalkUntil>now||teacherIdleUntil>now)teacherFrame=window.requestAnimationFrame(animateTeacher);else{resetTeacherMotion();scheduleIdle();}
}
function setSpeaking(on){
 teacherSpeaking=!!on;if(teacherSpeaking)teacherWalkUntil=0;
 const active=teacherSpeaking?activeTeacher():null;
 for(const el of document.querySelectorAll(".facil-teacher"))el.classList.toggle("teacher-speaking",el===active);
 if(!teacherSpeaking||reducedMotion()){resetTeacherMotion();scheduleIdle();return;}
 if(teacherIdleTimer){window.clearTimeout(teacherIdleTimer);teacherIdleTimer=0;}
 if(!teacherFrame&&window.requestAnimationFrame)teacherFrame=window.requestAnimationFrame(animateTeacher);
}
// 40 ms RMS frames, normalized against the recording's own loudness.
// Only public recordings or already-returned audio bytes are decoded.
function audioEnvelope(buffer){
 const step=Math.max(1,Math.round(buffer.sampleRate*.04)), frames=[];
 const channels=Array.from({length:Math.min(2,buffer.numberOfChannels)},(_,i)=>buffer.getChannelData(i));
 for(let i=0;i<buffer.length;i+=step){
  let sum=0,n=0;
  for(const channel of channels)for(let j=i;j<Math.min(i+step,buffer.length);j+=4){sum+=channel[j]*channel[j];n++;}
  frames.push(Math.sqrt(sum/Math.max(1,n)));
 }
 const sorted=frames.slice().sort((a,b)=>a-b),peak=Math.max(.015,sorted[Math.floor(sorted.length*.90)]||0);
 return frames.map(v=>Math.min(1,Math.max(0,(v/peak-.08)/.92)));
}
function stopTeacherVoice(){
 const previous=teacherVoice;teacherVoice=null;
 previous?.abort?.abort();
 if(previous?.context)void previous.context.close().catch(()=>{});
 setSpeaking(false);
}
function prepareTeacherAudio(audio,text,blob=null,url=null){
 stopTeacherVoice();
 const voice=teacherVoice={audio,text,envelope:null,cues:speechCues(text),started:clock(),boundary:null};
 const AudioContext=window.AudioContext||window.webkitAudioContext;
 if(!AudioContext||reducedMotion())return;
 // No MediaElementSource: even a CORS failure or suspended context cannot mute playback.
 void (async()=>{
  try{
   let bytes;
   if(blob)bytes=await blob.arrayBuffer();
   else if(url){
    voice.abort=new AbortController();
    const result=await fetch(url,{credentials:"omit",signal:voice.abort.signal});
    if(!result.ok)return;
    const size=Number(result.headers?.get("Content-Length")||0);
    if(size>3000000)return;
    bytes=await result.arrayBuffer();
   }
   if(teacherVoice!==voice||!bytes||bytes.byteLength>3000000)return;
   const context=voice.context=new AudioContext();
   try{
    const decoded=await context.decodeAudioData(bytes);
    if(teacherVoice===voice&&decoded.duration<=300){voice.envelope=audioEnvelope(decoded);voice.voiced=voicedTimeline(voice.envelope);}
   }finally{if(voice.context===context){voice.context=null;try{await context.close();}catch{}}}
  }catch{/* Browsers without decodable/CORS-enabled audio retain timed mouth movement. */}
 })();
}
function speechEnergy(now){
 if(!teacherSpeaking||!teacherVoice)return 0;
 const v=teacherVoice,a=v.audio;
 if(a&&(a.paused||a.ended||a.seeking||a.readyState<2))return 0;
 const t=a?Math.max(0,a.currentTime||0):Math.max(0,(now-v.started)/1000);
 if(v.envelope?.length){
  const f=t/.04, index=Math.floor(f), mix=f-index;
  return (v.envelope[index]||0)*(1-mix)+(v.envelope[index+1]||0)*mix;
 }
 // Device voices generally expose word boundaries, but not PCM samples.
 // Approximate syllable motion between those boundaries, not true phoneme lip-sync.
 const rate=a?.playbackRate||v.rate||1;
 const elapsed=v.boundary===null?t:Math.max(0,(now-v.boundary)/1000);
 const phase=elapsed*rate*5.2;
 return .16+.70*Math.pow(Math.max(0,Math.sin(phase*Math.PI)),1.5);
}
let deviceUtterance=null,deviceTimer=null;
function stopDeviceSpeech(){
 if(deviceTimer!==null){window.clearTimeout?.(deviceTimer);deviceTimer=null;}
 if(deviceUtterance){deviceUtterance.onstart=deviceUtterance.onend=deviceUtterance.onerror=deviceUtterance.onboundary=deviceUtterance.onpause=deviceUtterance.onresume=null;deviceUtterance=null;try{window.speechSynthesis.cancel();}catch{}}
 stopTeacherVoice();
}
function hasSpanishDeviceVoice(){try{return (window.speechSynthesis?.getVoices?.()||[]).some(v=>/^es(?:[-_]|$)/i.test(v.lang));}catch{return false;}}
function deviceSpeak(text,rate,report){
 stopDeviceSpeech();
 const system=window.speechSynthesis,Utterance=window.SpeechSynthesisUtterance;
 if(!system||!Utterance){report("error","Device speech is unavailable in this browser.");return;}
 const fail=(message)=>{stopDeviceSpeech();report("error",message);};
 try{
  const u=new Utterance(text);deviceUtterance=u;u.lang="es-MX";u.rate=rate;u.volume=1;
  const voices=system.getVoices?.()||[],spanish=voices.filter(v=>/^es(?:[-_]|$)/i.test(v.lang));
  const voice=spanish.find(v=>/^es[-_]mx$/i.test(v.lang))||spanish.find(v=>/^es[-_]us$/i.test(v.lang))||spanish[0];
  if(voice){u.voice=voice;u.lang=voice.lang;}
  system.cancel();system.resume?.();
  u.onstart=()=>{if(deviceUtterance!==u)return;window.clearTimeout?.(deviceTimer);deviceTimer=null;teacherVoice={text,cues:speechCues(text),started:clock(),boundary:null,rate};setSpeaking(true);report("playing","Playing device voice.");};
  u.onboundary=event=>{if(deviceUtterance===u&&teacherVoice){teacherVoice.boundary=clock();teacherVoice.boundaryChar=event.charIndex;}};
  u.onpause=()=>{if(deviceUtterance===u)setSpeaking(false);};
  u.onresume=()=>{if(deviceUtterance===u)setSpeaking(true);};
  u.onend=()=>{if(deviceUtterance!==u)return;stopDeviceSpeech();report("done","Playback finished.");};
  u.onerror=event=>{if(deviceUtterance!==u)return;fail("Device audio failed ("+(event.error||"speech unavailable")+"). Check your Spanish voice and sound settings.");};
  report("loading","Starting device voice…");
  deviceTimer=window.setTimeout?.(()=>{if(deviceUtterance===u)fail("No device speech started. Check your Spanish voice and sound settings, then retry.");},4500)??null;
  system.speak(u);
 }catch{fail("Device audio could not play. Check your Spanish voice and sound settings.");}
}
try{window.speechSynthesis?.getVoices();}catch{}
// Keep the original portrait intact on every GPU; CSS provides gentle motion.
try{document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(teacherSpeaking)setSpeaking(true);else scheduleIdle();}});}catch{}
function mountTeachers(){
 const home=document.querySelector(".home-stage .facil-teacher");
 if(home&&!home.dataset.entered){
  home.dataset.entered="true";
  if(!teacherSpeaking&&!reducedMotion()&&window.requestAnimationFrame){
   const startWalk=()=>{if(!home.isConnected||teacherSpeaking||reducedMotion())return;resetTeacherMotion();teacherWalkStart=clock();teacherWalkUntil=teacherWalkStart+1800;teacherFrame=window.requestAnimationFrame(animateTeacher);};
   const img=home.querySelector("img");
   if(img?.complete&&img.naturalWidth)startWalk();else img?.addEventListener("load",startWalk,{once:true});
   return;
  }
 }
 if(home&&teacherWalkUntil>clock()&&!teacherSpeaking&&teacherFrame)return;
 teacherWalkUntil=0;setSpeaking(teacherSpeaking);
 if(!teacherSpeaking){const target=idleTeacher();if(target&&["celebrate","encourage"].includes(target.dataset.teacherMood)&&!reducedMotion()&&window.requestAnimationFrame){resetTeacherMotion();teacherIdleReaction=true;teacherIdleStart=clock();teacherIdleUntil=teacherIdleStart+1000;teacherFrame=window.requestAnimationFrame(animateTeacher);}}
}
const sharedCourseRoot="https://facil-tutor.tygaman.workers.dev/course-audio/";
let remoteCourse=Object.create(null),remoteRequest=null,lastFetch=0,remoteLoaded=false,remoteStatus=null;
const libraryStorage="facil-public-javier-manifest-v1";
const sharedCache="facil-public-javier-clips-v1";
const maxSharedBytes=2*1024*1024,maxSharedClips=200;
// Keep accents and question/exclamation intonation distinct. Ignore only
// display formatting: capitalization, Unicode composition, terminal periods,
// paired quotation marks, spaces and equivalent comma/semicolon spacing.
const audioKey=phrase=>String(phrase).normalize("NFC").trim().toLocaleLowerCase("es-MX")
 .replace(/[“”„«»]/g,'"').replace(/[‘’]/g,"'").replace(/^["']+|["']+$/g,"").trim()
 .replace(/^¿(?=[\s\S]*\?$)|^¡(?=[\s\S]*!$)/u,"").trim()
 .replace(/\s+/g," ").replace(/\s+([,;:.?!])/g,"$1").replace(/([,;:])(?=\p{L})/gu,"$1 ").replace(/\.$/,"");
const wordKey=phrase=>audioKey(phrase).replace(/^[¿¡]+|[¿¡?!,;:.]+$/g,"").trim();
const validFile=file=>typeof file==="string"&&/^[a-f0-9]{64}\.mp3$/.test(file);
const indexCache=new WeakMap(),article=/^(el|la|los|las|un|una|unos|unas) (\p{L}+(?:-\p{L}+)*)$/u;
function recordingIndex(library){
 if(indexCache.has(library))return indexCache.get(library);
 const normal=new Map(),words=new Map(),articles=new Map();
 for(const [name,file] of Object.entries(library)){
  if(!validFile(file))continue;
  const key=audioKey(name),word=wordKey(name),entry={file,recordedText:name,kind:"same"};
  if(!normal.has(key))normal.set(key,entry);
  if(/^\p{L}+(?:-\p{L}+)*$/u.test(word)&&!words.has(word))words.set(word,entry);
  const m=key.match(article);if(m){const list=articles.get(m[2])||[];list.push({...entry,kind:"article"});articles.set(m[2],list);}
 }
 const index={normal,words,articles};indexCache.set(library,index);return index;
}
function matchRecording(local,remote,phrase,{wordStudy=false,allowArticle=wordStudy}={}){
 const libraries=[[local,true],[remote,false]];
 // Exact recordings win over any alias, regardless of where they are stored.
 for(const [library,isLocal] of libraries){
  const file=Object.hasOwn(library,phrase)?library[phrase]:null;
  if(validFile(file))return {file,recordedText:phrase,kind:"same",local:isLocal};
 }
 const key=audioKey(phrase),word=wordKey(phrase),single=/^\p{L}+(?:-\p{L}+)*$/u.test(word);
 for(const [library,isLocal] of libraries){
  const hit=recordingIndex(library).normal.get(key);
  if(hit)return {...hit,local:isLocal};
 }
 // Prefer normalized exact recordings in either library before word aliases.
 if(wordStudy&&single)for(const [library,isLocal] of libraries){
  const hit=recordingIndex(library).words.get(word);
  if(hit)return {...hit,local:isLocal};
 }
 // For vocabulary only, reuse a noun recorded with its article. Do not
 // substitute a different conjugation, singular/plural, accent or sentence.
 // If articles differ, avoid choosing an ambiguous gender/meaning.
 if(allowArticle&&single){
  const hits=libraries.flatMap(([library,isLocal])=>(recordingIndex(library).articles.get(word)||[]).map(h=>({...h,local:isLocal})));
  const genders=new Set(hits.map(h=>audioKey(h.recordedText).split(" ")[0]).map(a=>/^(el|los|un|unos)$/.test(a)?"m":"f"));
  if(genders.size===1&&hits.length)return hits.find(h=>/^(el|la|los|las) /.test(audioKey(h.recordedText)))||hits[0];
 }
 return null;
}
function acceptManifest(m,live=false){
 if(m?.version!==1||!m.recordings||typeof m.recordings!=="object"||Array.isArray(m.recordings))return false;
 const entries=Object.entries(m.recordings);
 if(entries.length>15000||entries.some(([phrase,file])=>!phrase.trim()||phrase.length>600||!validFile(file))||(!entries.length&&Object.keys(remoteCourse).length))return false;
 const next=Object.create(null);
 for(const [phrase,file] of entries)if(phrase.length<=600&&validFile(file))next[phrase]=file;
 remoteCourse=next;remoteLoaded=live;
 const keys=new Set([...Object.keys(window.FacilJavierLibrary||{}),...Object.keys(next)].map(audioKey));
 const total=Number.isSafeInteger(m.total)&&m.total>=keys.size&&m.total<=15008?m.total:null;
 remoteStatus={recorded:keys.size,total,lastResult:typeof m.lastResult==="string"?m.lastResult:"unknown",enabled:m.enabled!==false};
 if(live)try{window.localStorage?.setItem(libraryStorage,JSON.stringify({version:1,recordings:next,total,lastResult:remoteStatus.lastResult,enabled:remoteStatus.enabled}));}catch{}
 return true;
}
try{const raw=window.localStorage?.getItem(libraryStorage);if(raw&&raw.length<2000000)acceptManifest(JSON.parse(raw));}catch{}
function loadShared(force=false){
 if(remoteRequest)return remoteRequest;
 if(window.navigator?.onLine===false||!force&&Date.now()-lastFetch<15000)return Promise.resolve(remoteLoaded);
 lastFetch=Date.now();
 const controller=typeof AbortController==="function"?new AbortController():null;
 const timeout=window.setTimeout?.(()=>controller?.abort(),8000);
 remoteRequest=Promise.resolve().then(()=>fetch(sharedCourseRoot+"manifest",{credentials:"omit",cache:"no-store",signal:controller?.signal})).then(r=>r.ok?r.json():null).then(m=>{
  if(!acceptManifest(m,true)){remoteLoaded=false;return false;}return true;
 }).catch(()=>{remoteLoaded=false;return false;}).finally(()=>{remoteRequest=null;if(timeout!==undefined)window.clearTimeout?.(timeout);});
 return remoteRequest;
}
const clipRequests=new Map();
async function validAudioBlob(blob){
 if(!blob||blob.size<16||blob.size>maxSharedBytes||!/^audio\/(mpeg|mp3|x-mpeg|wav|x-wav)$/.test(blob.type))return false;
 const b=new Uint8Array(await blob.arrayBuffer());
 if(b[0]===82&&b[1]===73&&b[2]===70&&b[3]===70&&b[8]===87&&b[9]===65&&b[10]===86&&b[11]===69)return b.length>=44;
 let offset=0;if(b[0]===73&&b[1]===68&&b[2]===51)offset=10+((b[6]&127)<<21)+((b[7]&127)<<14)+((b[8]&127)<<7)+(b[9]&127);
 return offset+4<b.length&&b[offset]===255&&(b[offset+1]&224)===224&&(b[offset+1]&6)!==0&&(b[offset+2]&240)!==240&&(b[offset+2]&240)!==0;
}
function publicClip(file,allowNetwork){
 if(!allowNetwork)return readPublicClip(file,false);
 if(!clipRequests.has(file)){
  clipRequests.set(file,readPublicClip(file,true).finally(()=>clipRequests.delete(file)));
 }
 return clipRequests.get(file);
}
async function readPublicClip(file,allowNetwork){
 if(!validFile(file)||!window.URL?.createObjectURL)return null;
 const url=sharedCourseRoot+file;
 let cache;
 try{cache=await window.caches?.open(sharedCache);const hit=await cache?.match(url);if(hit){const blob=await hit.blob();if(await validAudioBlob(blob))return blob;await cache.delete(url);}}catch{}
 if(!allowNetwork)return null;
 const ctrl=new AbortController(),timer=window.setTimeout?.(()=>ctrl.abort(),10000);
 try{
  const res=await fetch(url,{credentials:"omit",signal:ctrl.signal});
  if(!res.ok||res.status!==200||res.redirected||!String(res.headers.get("Content-Type")).startsWith("audio/")||Number(res.headers.get("Content-Length")||0)>maxSharedBytes)return null;
  const blob=await res.blob();if(!blob.size||blob.size>maxSharedBytes||!blob.type.startsWith("audio/"))return null;
  if(!await validAudioBlob(blob))return null;
  if(cache)try{await cache.put(url,new Response(blob,{headers:{"Content-Type":blob.type}}));const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-maxSharedClips)))await cache.delete(key);}catch{}
  return blob;
 }catch{return null;}finally{if(timer!==undefined)window.clearTimeout?.(timer);}
}
// Shared playback resolver for immersion: no live generation or private credentials.
async function resolveRecording(phrase,{wordStudy=false,forceRefresh=false}={}){
 const local=window.FacilJavierLibrary||{};
 let hit=matchRecording(local,remoteCourse,phrase,{wordStudy});
 // A newer inventory may contain the exact isolated word, so refresh before
 // choosing an article fallback; never regenerate existing public recordings.
 if((forceRefresh||!hit||hit.kind==="article")&&window.navigator?.onLine!==false){
  await loadShared(forceRefresh);hit=matchRecording(local,remoteCourse,phrase,{wordStudy});
 }
 if(!hit)return null;
 const meta={recordedText:hit.recordedText,kind:hit.kind};
 if(hit.local)return {...meta,url:"audio/"+hit.file};
 const blob=await publicClip(hit.file,window.navigator?.onLine!==false);
 if(blob)return {...meta,blob};
 return null;
}
void loadShared();
let playbackOwner=null;
function claimPlayback(owner,stop){if(playbackOwner?.owner!==owner){const old=playbackOwner;playbackOwner=null;old?.stop();}playbackOwner={owner,stop};}
function releasePlayback(owner){if(playbackOwner?.owner===owner){playbackOwner=null;return true;}return !playbackOwner;}
function create(api){
 const {escapeHTML:e,bar,lessons,course,getProgress,save,render,navigate,audioButtons,shuffle,todayKey,addDays,markStudyDay,getPage}=api;
 const st={visualCategory:"All",visualQuiz:null,query:"",matches:null,aiEndpoint:"",token:"",mode:"reference",messages:[],busy:false,error:"",aiLevel:"A1",aiTask:"grammar",requestId:0,aiVerified:false,backendVersion:"",draft:"",voiceSpeed:1,voiceMode:"neural",autoRead:false,voiceStatus:"",voicePlaying:false,voiceLoading:false,voiceReady:false,voiceSettings:false,connectionOpen:false,voiceRetry:"",micActive:false,micStatus:""};
 const progress=()=>getProgress();
 const visualStats=()=>progress().visualPractice||{};
 const descriptions=["A folded tortilla filled with greens and meat","A sliced green pear-shaped fruit with a large pit","A round red fruit with a green stem","A golden baked loaf","A clear bottle filled with liquid","A handled drinking vessel","Two open pages bound together","A bag with straps and pockets","A metal object for unlocking a door","A large passenger vehicle with wheels and windows","A perforated paper pass","A round face with hands and hour marks","An outer garment with sleeves and zipper","A handheld touchscreen device","A curved canopy on a handle for rain","A rectangular travel case with handle and straps"];
 const svg=c=>`<svg class="visual-picture" viewBox="0 0 160 140" role="img" aria-label="${e(descriptions[cards.indexOf(c)])}" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="152" height="132" rx="22" fill="#f4ead5"/><ellipse cx="80" cy="123" rx="54" ry="6" fill="#c1b69c" opacity=".25"/>${art[c[0]]}</svg>`;
 const categories=["All",...new Set(cards.map(c=>c[5]))];
 const chosenCards=()=>cards.filter(c=>st.visualCategory==="All"||c[5]===st.visualCategory);
 function visualPage(){
 const stats=visualStats(),q=st.visualQuiz;
 if(q){if(q.index>=q.deck.length)return `<section class="page classroom"><div class="teacher-result">${teacher("celebrate")}<div><p class="eyebrow">PICTURE PRACTICE COMPLETE</p><h1>¡Muy bien!</h1><h2>${q.score}/${q.deck.length} first-try answers</h2><p>Practice again to strengthen recall. These results are separate from course mastery.</p><button class="primary-button" data-action="exp-visual-catalog">Back to picture cards</button></div></div></section>`;
 const c=q.deck[q.index];return `<section class="page classroom"><button class="text-button" data-action="exp-visual-catalog">← Picture cards</button><p class="eyebrow">PICTURE CHALLENGE · ${q.index+1} OF ${q.deck.length}</p><h1>What do you see?</h1>${bar(Math.round(q.index/q.deck.length*100))}<article class="card visual-quiz">${svg(c)}<div class="answer-list">${q.options.map(o=>`<button class="answer-option" data-action="exp-visual-answer" data-value="${e(o[0])}" ${q.answered?"disabled":""}>${e(o[1])}</button>`).join("")}</div>${q.answered?`<div class="feedback ${q.correct?"":"incorrect"}"><h3>${q.correct?"¡Exacto!":"Let's remember this one."}</h3><p><strong>${e(c[1])}</strong> · ${e(c[2])}</p><p>${e(c[3])} — ${e(c[4])}</p>${audioButtons(c[1])}</div><button class="primary-button" data-action="exp-visual-next">Continue →</button>`:""}</article></section>`;}
 return `<section class="page"><p class="eyebrow">LEARN BY SEEING</p><h1>Picture vocabulary</h1><p>Illustrated everyday objects, Mexican Spanish examples and audio. Study their articles, then recognize the pictures without English.</p><div class="visual-banner">${teacher("welcome",true)}<div><h2>¡Mira y aprende!</h2><p>${cards.filter(c=>stats[c[0]]?.correct>0).length}/${cards.length} images recognized correctly at least once.</p><button class="primary-button" data-action="exp-visual-start">Picture challenge →</button></div></div><div class="hero-actions">${categories.map(c=>`<button class="secondary-button ${st.visualCategory===c?"selected-filter":""}" data-action="exp-visual-filter" data-value="${e(c)}" aria-pressed="${st.visualCategory===c}">${e(c)}</button>`).join("")}</div><div class="visual-grid">${chosenCards().map(c=>`<article class="visual-card">${svg(c)}<p class="eyebrow">${e(c[5])}</p><h2 lang="es-MX">${e(c[1])}</h2><p class="muted">${e(c[2])}</p><p lang="es-MX">${e(c[3])}</p><small>${e(c[4])}</small><div>${audioButtons(c[1])}</div><button class="secondary-button" data-action="exp-visual-save" data-value="${e(c[0])}">Save to review</button></article>`).join("")}</div></section>`;
 }
 const badges=[
 ["first","✦","First steps","Master one teaching lesson.",p=>lessons.filter(l=>!l.assessment&&p.mastered.includes(l.id)).length,1],
 ["ten","✎","Dedicated learner","Master ten teaching lessons.",p=>lessons.filter(l=>!l.assessment&&p.mastered.includes(l.id)).length,10],
 ["unit","▤","Unit explorer","Master every item in one unit.",p=>course.filter(u=>u.lessons.every(l=>p.mastered.includes(l.id))).length,1],
 ["hundred","✓","Century club","Answer 100 course exercises correctly.",p=>p.totalCorrect,100],
 ["vocab","Aa","Word collector","Save 25 words for recall.",p=>p.vocabulary.length,25],
 ["review","↻","Comeback","Correct five distinct previously missed exercises.",p=>Object.values(p.mistakes).filter(m=>m.streak>0).length,5],
 ["streak","◈","Three-day rhythm","Study on three consecutive days.",p=>Math.max(p.bestStreak||0,p.streak||0),3],
 ["picture","▣","Visual explorer","Recognize eight different images.",p=>Object.values(p.visualPractice||{}).filter(m=>m.correct>0).length,8],
 ["talk","☏","Conversation star","Finish a four-turn roleplay with all first answers correct.",p=>Object.values(p.roleplays||{}).filter(v=>v===4).length,1],
 ["immersion-listen","♫","Escucha sin traducir","Complete four distinct passages with every comprehension answer correct, without transcript or translation.",p=>Object.entries(p.immersion||{}).filter(([k,r])=>k.endsWith(":listen")&&r.best===r.total).length,4],
 ["immersion-scenes","▣","Scene explorer","Complete three distinct visual scenes with all answers correct and no preview help.",p=>Object.entries(p.immersion||{}).filter(([k,r])=>k.endsWith(":visual")&&r.best===r.total).length,3],
 ["immersion-dictation","✎","Dictado","Spell four different dictation sentences correctly.",p=>Object.entries(p.immersion||{}).filter(([k,r])=>k.endsWith(":dictation")&&r.best===1).length,4],
 ["a1","A1","A1 course mastery","Master every A1 course item.",p=>lessons.filter(l=>l.level==="A1"&&p.mastered.includes(l.id)).length,lessons.filter(l=>l.level==="A1").length],
 ["a2","A2","A2 course mastery","Master every A2 course item.",p=>lessons.filter(l=>l.level==="A2"&&p.mastered.includes(l.id)).length,lessons.filter(l=>l.level==="A2").length],
 ["b1","B1","B1 course mastery","Master every B1 course item.",p=>lessons.filter(l=>l.level==="B1"&&p.mastered.includes(l.id)).length,lessons.filter(l=>l.level==="B1").length]
 ];
 function unlockBadges(){const p=progress();p.achievements||={};let changed=false;for(const [id,icon,title,desc,count,target] of badges){if(!p.achievements[id]&&count(p)>=target){p.achievements[id]=todayKey();changed=true;}}return changed;}
 function achievementsPage(){const p=progress(),date=todayKey(),days=Array.from({length:7},(_,i)=>addDays(date,i-6)),recent=p.history.filter(h=>days.includes(h.date)),max=Math.max(1,...days.map(d=>recent.filter(h=>h.date===d).length));
 return `<section class="page"><p class="eyebrow">YOUR MILESTONES</p><h1>Achievements</h1><p>Earn badges by mastering skills, remembering difficult exercises and establishing a learning routine—not just opening pages.</p><article class="card weekly-card"><h2>Past seven days</h2><div class="stats-grid"><div class="stat-card"><span>Course answers</span><strong>${recent.length}</strong></div><div class="stat-card"><span>Correct</span><strong>${recent.filter(h=>h.correct).length}</strong></div><div class="stat-card"><span>Practice days</span><strong>${new Set(recent.map(h=>h.date)).size}/7</strong></div></div><div class="week-chart" aria-label="Course exercise answers by date">${days.map(d=>{const n=recent.filter(h=>h.date===d).length;return `<div class="week-day"><strong>${n}</strong><div class="week-track"><div style="height:${n/max*100}%"></div></div><small>${e(d.slice(5))}</small></div>`;}).join("")}</div><p class="muted">Based on recent course exercise records stored on this device.</p></article><div class="section-heading"><h2>Milestones</h2><span class="skill-tag">${badges.filter(b=>p.achievements?.[b[0]]).length}/${badges.length} earned</span></div><div class="badge-grid">${badges.map(([id,icon,title,desc,count,target])=>{const earned=p.achievements?.[id],n=Math.min(target,count(p)||0);return `<article class="achievement-card ${earned?"earned":""}"><div class="achievement-icon">${icon}</div><h3>${e(title)}</h3><p>${e(desc)}</p>${earned?`<strong class="achievement-earned">✓ Earned ${e(earned)}</strong>`:`${bar(Math.round(n/target*100))}<small>${n}/${target}</small>`}</article>`;}).join("")}</div></section>`;}
 const fold=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 function reference(query){const q=fold(query).trim(),words=q.match(/[a-zñ]{3,}/g)||[];if(!q)return [];
 return (window.FacilKnowledge||[]).map(x=>{const title=fold(x.title),kw=fold((x.keywords||[]).join(" "));let score=title.includes(q)?8:0;for(const w of words){if(["the","what","how","why","que","como","por","use","can","with","and","una","los","las","for","are","does","explain","difference"].includes(w))continue;score+=title.includes(w)?4:kw.includes(w)?2:0;}return {x,score};}).filter(v=>v.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(v=>v.x);}
 const examples=["When do I use ser and estar?","Explain por and para","How do direct object pronouns work?"];
 // Voice classroom. Credentials and chats stay tab-local; only built-in course audio is cached on device.
 const sample="¡Qué gusto verte! Vamos a aprender español.";
 let recognition=null,recognitionTimer=null,audio=null,objectUrl=null,voiceAbort=null,voiceId=0;
 const voiceCache=new Map();
 const tutorVisible=()=>getPage()==="tutor"&&st.mode==="ai";
 let lessonVoicePage=null,lessonRate=1,lessonAllowLive=true,lessonForceRecorded=false,lessonAutoDevice=false,playingLabel="Playing Javier · Mexican Spanish.";
 const voiceVisible=()=>getPage()==="tutor"||(lessonVoicePage!==null&&getPage()===lessonVoicePage);
 const refresh=()=>{if(getPage()==="tutor")render();else if(lessonVoicePage===getPage()){
  const el=document.querySelector("#facil-lesson-audio");if(el){
   el.hidden=false;
   if(!el.querySelector(".lesson-voice-copy"))el.innerHTML=`<div class="lesson-voice-copy"></div>`;
   el.querySelector(".lesson-voice-copy").innerHTML=lessonAudioPanel();mountTeachers();
   if(st.voiceRetry&&!st.voiceLoading&&!st.voicePlaying&&!st.voiceReady&&!lessonAutoDevice)el.scrollIntoView?.({block:"nearest"});}
 }};
 function lessonAudioPanel(){return `<p role="status">${e(st.voiceStatus||"Ready")}</p><div class="voice-toolbar">${st.voiceReady?'<button class="primary-button" data-action="exp-voice-resume">▶ Play audio</button>':""}${st.voicePlaying||st.voiceLoading?'<button class="text-button" data-action="exp-voice-stop">■ Stop</button>':""}${st.voiceRetry&&!st.voicePlaying&&!st.voiceLoading&&!st.voiceReady?`${lessonForceRecorded?"":'<button class="secondary-button" data-action="exp-lesson-device">Use device voice</button>'}<button class="secondary-button" data-action="exp-lesson-neural">Retry Javier</button>`:""}</div>`;}
 function speakLesson(text,rate=1,allowLive=true,forceRecorded=false,autoDevice=false,forceRefresh=false){
  const page=getPage(),phrase=String(text||"").trim().slice(0,600);
  if(!forceRefresh&&st.voiceLoading&&page===lessonVoicePage&&phrase===st.voiceRetry
   &&rate===lessonRate&&allowLive===lessonAllowLive&&forceRecorded===lessonForceRecorded&&autoDevice===lessonAutoDevice)return;
  lessonVoicePage=page;lessonRate=rate;lessonAllowLive=allowLive;lessonForceRecorded=forceRecorded;lessonAutoDevice=autoDevice;
  return speakShared(text,rate,allowLive,true,forceRecorded,autoDevice,forceRefresh);
 }
 async function speakShared(text,rate,allowLive,lesson,forceRecorded=false,autoDevice=false,forceRefresh=false){
  stopVoice();claimPlayback(st,()=>{stopVoice("Stopped.");refresh();});st.voiceRetry=String(text||"").trim().slice(0,600);
  if(!st.voiceRetry)return;
  const phrase=st.voiceRetry.normalize("NFC"),id=voiceId;
  if(st.voiceMode==="browser"&&!forceRecorded){browserSpeak(phrase,"Device voice selected.",rate);return;}
  if(typeof window.Audio!=="function"){st.voiceStatus=forceRecorded?"Recorded audio is unsupported in this browser.":"Recorded audio is unsupported in this browser. You can choose device voice.";refresh();return;}
  st.voiceLoading=true;st.voiceStatus="Loading audio…";refresh();
  const clip=await resolveRecording(phrase,{wordStudy:!forceRecorded&&/^\p{L}+(?:-\p{L}+)*$/u.test(wordKey(phrase)),forceRefresh}).catch(()=>null);
  if(id!==voiceId||!voiceVisible())return;
  if(clip){
   const label=clip.kind==="article"?"Playing Javier · "+clip.recordedText+" (with article).":"Playing Javier · shared course recording.";
   if(clip.blob){objectUrl=window.URL.createObjectURL(clip.blob);playRecordedLesson(objectUrl,phrase,rate,clip.blob,label,clip.recordedText);}
   else playRecordedLesson(clip.url,phrase,rate,null,label,clip.recordedText);
   return;
  }
  // Reuse previously saved course speech without a new billable request.
  // Do not consult the private tutor conversation cache.
  if(lesson&&st.aiEndpoint&&window.URL?.createObjectURL){
   const saved=await readCourseAudio(new URL("/voice",st.aiEndpoint).href,phrase);
   if(id!==voiceId||!voiceVisible())return;
   if(saved?.size&&saved.type.startsWith("audio/")){
    objectUrl=window.URL.createObjectURL(saved);playRecordedLesson(objectUrl,phrase,rate,saved,"Playing Javier · saved course recording.");return;
   }
  }
  
  if(lesson&&autoDevice&&!forceRecorded&&hasSpanishDeviceVoice()){browserSpeak(phrase,"No Javier recording matched.",rate);return;}
  if(allowLive&&!lesson&&st.token&&st.aiEndpoint){void speakText(phrase,false,lesson,true);return;}
  st.voiceLoading=false;
  st.voiceStatus=forceRecorded?(window.navigator?.onLine===false?"This Javier recording is not saved for offline use. Reconnect to play it.":"The shared Javier recording is not available right now. Retry Javier."):(window.navigator?.onLine===false?"This Javier recording is not saved for offline use. Reconnect or choose device voice.":remoteLoaded?"Javier audio isn’t ready yet.":"Javier audio is unavailable.");
  refresh();
 }
 function playRecordedLesson(url,text,rate,blob=null,label="Playing Javier · shared course recording.",recordedText=text){
  const id=voiceId;playingLabel=label;
  try{
   audio=new window.Audio(url);audio.playbackRate=rate;audio.volume=1;audio.muted=false;prepareTeacherAudio(audio,recordedText,blob,url);
   if("preservesPitch" in audio)audio.preservesPitch=true;
   audio.onplaying=()=>{if(id!==voiceId)return;st.voicePlaying=true;st.voiceReady=false;st.voiceLoading=false;st.voiceStatus=playingLabel;setSpeaking(true);refresh();};
   audio.onpause=audio.onwaiting=audio.onseeking=()=>{if(id===voiceId)setSpeaking(false);};
   audio.onended=()=>{if(id!==voiceId)return;stopVoice("Playback finished.");st.voiceRetry="";refresh();};
   audio.onerror=()=>{if(id!==voiceId)return;if(lessonAutoDevice&&!lessonForceRecorded&&hasSpanishDeviceVoice()){browserSpeak(text,"Javier recording could not play.",rate);return;}stopVoice(lessonForceRecorded?"Shared Javier recording could not load. Retry Javier.":"Shared Javier recording could not load. Retry Javier or choose device voice.");st.voiceRetry=text;refresh();};
   st.voiceLoading=false;st.voiceReady=true;st.voiceStatus="Loading shared Javier recording…";void resumeAudio();refresh();
  }catch{stopVoice(lessonForceRecorded?"Shared audio unavailable. Retry Javier.":"Shared audio unavailable. Try device voice.");st.voiceRetry=text;refresh();}
 }
 function leavePage(){stopVoice();st.voiceRetry="";st.voiceStatus="";lessonVoicePage=null;}

 const supportedMic=()=>typeof (window.SpeechRecognition||window.webkitSpeechRecognition)==="function";
 function captureTutorControls(){
  const field=document.querySelector("#facil-ai-message");if(field&&!st.busy)st.draft=field.value.slice(0,1200);
  st.aiLevel=document.querySelector("#facil-ai-level")?.value||st.aiLevel;
  st.aiTask=document.querySelector("#facil-ai-task")?.value||st.aiTask;
 }
 function tutorChange(target){
  if(target.id==="facil-ai-message"){st.draft=String(target.value||"").slice(0,1200);return true;}
  if(target.id==="facil-ai-level"){st.aiLevel=target.value;return true;}
  if(target.id==="facil-ai-task"){st.aiTask=target.value;return true;}
  if(target.id==="facil-voice-speed"){st.voiceSpeed=target.value==="0.8"?.8:1;return true;}
  if(target.id==="facil-voice-mode"){st.voiceMode=target.value==="browser"?"browser":"neural";return true;}
  if(target.id==="facil-voice-auto"){st.autoRead=!!target.checked;return true;}
  return false;
 }
 function stopRecognition(message=""){
  const r=recognition;recognition=null;
  if(recognitionTimer!==null){window.clearTimeout?.(recognitionTimer);recognitionTimer=null;}
  if(r){r.onend=r.onerror=r.onresult=null;try{r.abort();}catch{}}
  st.micActive=false;if(message)st.micStatus=message;
 }
 function startRecognition(){
  captureTutorControls();if(st.busy||!tutorVisible())return;
  if(recognition){stopRecognition("Microphone stopped.");refresh();return;}
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){st.micStatus="Microphone transcription is not supported in this browser. Type your message instead.";refresh();return;}
  stopVoice();let r;
  try{r=new Recognition();}catch{st.micStatus="Microphone could not start. Type your message instead.";refresh();return;}
  recognition=r;st.micActive=true;st.micStatus="Listening… speak Spanish, then review the transcript.";
  r.lang="es-MX";r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
  r.onresult=event=>{if(recognition!==r||!tutorVisible())return;const spoken=Array.from(event.results||[]).filter(x=>x.isFinal!==false).map(x=>x[0]?.transcript||"").join(" ").trim();if(spoken){st.draft=(st.draft?st.draft.trim()+" ":"")+spoken;st.draft=st.draft.slice(0,1200);stopRecognition("Transcript ready. Review it, then send.");refresh();}};
  r.onerror=()=>{if(recognition!==r)return;stopRecognition("Microphone unavailable or speech was not recognized. You can type instead.");refresh();};
  r.onend=()=>{if(recognition!==r)return;stopRecognition("Microphone stopped. Review your message.");refresh();};
  try{r.start();recognitionTimer=window.setTimeout?.(()=>{if(recognition===r){stopRecognition("Listening timed out. Try again or type.");refresh();}},20000)??null;}catch{stopRecognition("Microphone permission or service unavailable. Type your message instead.");}
  refresh();
 }
 function stopVoice(message=""){
  voiceId++;voiceAbort?.abort();voiceAbort=null;
  if(audio){audio.onplaying=audio.onpause=audio.onwaiting=audio.onseeking=audio.onended=audio.onerror=null;try{audio.pause();audio.src="";}catch{}audio=null;}
  if(objectUrl){try{window.URL.revokeObjectURL(objectUrl);}catch{}objectUrl=null;}
  if(releasePlayback(st))stopDeviceSpeech();st.voiceLoading=false;st.voicePlaying=false;st.voiceReady=false;
  if(message)st.voiceStatus=message;
 }
 function leaveTutor(){captureTutorControls();stopRecognition();stopVoice();st.micStatus="";st.voiceStatus="";st.voiceRetry="";}
 function browserSpeak(text,reason="",rate=st.voiceSpeed){
  stopVoice();claimPlayback(st,()=>{stopVoice("Stopped.");refresh();});const id=voiceId;st.voiceRetry=text;
  deviceSpeak(lessonVoicePage!==null?(window.FacilAdaptive?.speechText(text)||text):text,rate,(phase,message)=>{
   if(id!==voiceId)return;
   st.voiceLoading=phase==="loading";st.voicePlaying=phase==="playing";
   st.voiceStatus=(reason?reason+" ":"")+message;
   if(phase==="done")st.voiceRetry="";
   refresh();
  });
 }
 // Only course phrases are saved; private AI chat and credentials never enter this cache.
 const courseCacheName="facil-javier-course-v1";
 async function courseCacheKey(endpoint,text){
  if(!window.caches||!window.crypto?.subtle||!window.TextEncoder||!window.location?.href)return null;
  const bytes=await window.crypto.subtle.digest("SHA-256",new window.TextEncoder().encode(endpoint+"|javier|"+text));
  const hash=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,"0")).join("");
  return new URL("./.facil-audio-cache/"+hash+".mp3",window.location.href).href;
 }
 async function readCourseAudio(endpoint,text){
  try{const key=await courseCacheKey(endpoint,text);if(!key)return null;const cache=await window.caches.open(courseCacheName);const r=await cache.match(key);return r?await r.blob():null;}catch{return null;}
 }
 async function writeCourseAudio(endpoint,text,blob){
  try{const key=await courseCacheKey(endpoint,text);if(!key)return;const cache=await window.caches.open(courseCacheName);await cache.put(key,new Response(blob,{headers:{"Content-Type":"audio/mpeg"}}));const keys=await cache.keys();for(const old of keys.slice(0,Math.max(0,keys.length-200)))await cache.delete(old);}catch{}
 }
 async function removeCourseAudio(endpoint,text){
  try{const key=await courseCacheKey(endpoint,text);if(key)await (await window.caches.open(courseCacheName)).delete(key);}catch{}
 }
 async function resumeAudio(){
  if(!audio)return;const id=voiceId;try{await audio.play(); /* onplaying drives status and movement */}
  catch(err){if(id===voiceId){st.voicePlaying=false;if(err?.name==="NotSupportedError"||audio?.error){stopVoice("Audio format could not play. Try device voice.");}else{st.voiceReady=true;st.voiceStatus="Tap Play audio to hear the prepared recording.";}refresh();}}
 }
 async function speakText(text,forceBrowser=false,lesson=false,sharedChecked=false){
  captureTutorControls();stopRecognition();text=String(text||"").trim().slice(0,600);
  if(!text){st.voiceStatus="No Spanish speech excerpt is available.";refresh();return;}
  if(!voiceVisible())return;

  if(forceBrowser||st.voiceMode==="browser"){browserSpeak(text,"",lesson?lessonRate:st.voiceSpeed);return;}
  if(!sharedChecked)return speakShared(text,lesson?lessonRate:st.voiceSpeed,true,lesson);
  if(!st.token||!st.aiEndpoint||typeof window.Audio!=="function"||!window.URL?.createObjectURL){st.voiceLoading=false;st.voiceStatus="Live Javier is unavailable. Choose device voice if needed.";refresh();return;}
  stopVoice();claimPlayback(st,()=>{stopVoice("Stopped.");refresh();});playingLabel="Playing Javier · Mexican Spanish.";st.voiceRetry=text;const id=voiceId,speaker="javier",endpoint=new URL("/voice",st.aiEndpoint).href,key=endpoint+"|"+speaker+"|"+text;
  st.voiceLoading=true;st.voiceStatus="Preparing Javier’s voice…";refresh();
  try{
   let blob=voiceCache.get(key);
   if(!blob&&lesson)blob=await readCourseAudio(endpoint,text);
   if(id!==voiceId||!voiceVisible())return;
   if(!blob){
    if(window.navigator?.onLine===false){throw Error("Live Javier requires internet.");}
    const controller=new AbortController();voiceAbort=controller;
    const timeout=window.setTimeout?.(()=>controller.abort(),30000);
    let res;
    try{res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+st.token},body:JSON.stringify({speaker,text:lesson?(window.FacilAdaptive?.speechText(text)||text):text}),signal:controller.signal});
     if(!res.ok)throw Error(res.status===429?"Daily AI voice allowance reached.":res.status===404?"Voice endpoint not deployed.":res.status===401?"Voice access token rejected.":"AI voice unavailable (HTTP "+res.status+").");
     if(!String(res.headers.get("Content-Type")||"").startsWith("audio/"))throw Error("No AI audio was returned.");
     blob=await res.blob();if(!blob.size||blob.size>3000000)throw Error("Invalid audio response.");
    }finally{if(timeout!==undefined)window.clearTimeout?.(timeout);}
    if(id!==voiceId||!voiceVisible())return;
    if(lesson)void writeCourseAudio(endpoint,text,blob);
   }
   if(id!==voiceId||!voiceVisible())return;
   voiceCache.set(key,blob);while(voiceCache.size>20)voiceCache.delete(voiceCache.keys().next().value);
   objectUrl=window.URL.createObjectURL(blob);audio=new window.Audio(objectUrl);audio.playbackRate=lesson?lessonRate:st.voiceSpeed;audio.volume=1;audio.muted=false;prepareTeacherAudio(audio,text,blob);
   if("preservesPitch" in audio)audio.preservesPitch=true;
   audio.onplaying=()=>{if(id!==voiceId)return;st.voicePlaying=true;st.voiceReady=false;st.voiceStatus=playingLabel;setSpeaking(true);refresh();};
   audio.onpause=audio.onwaiting=audio.onseeking=()=>{if(id===voiceId)setSpeaking(false);};
   audio.onended=()=>{if(id!==voiceId)return;stopVoice("Playback finished.");st.voiceRetry="";refresh();};
   audio.onerror=()=>{if(id===voiceId){voiceCache.delete(key);if(lesson)void removeCourseAudio(endpoint,text);stopVoice("AI audio could not play. Try device voice.");st.voiceRetry=text;refresh();}};
   st.voiceLoading=false;st.voiceReady=true;await resumeAudio();
  }catch(err){if(id===voiceId&&voiceVisible()){stopVoice((err.message||"AI voice unavailable.")+" Try device voice.");st.voiceRetry=text;refresh();}}
  finally{if(id===voiceId){st.voiceLoading=false;voiceAbort=null;refresh();}}
 }
 function libraryPanel(){
  const d=remoteStatus,local=new Set(Object.keys(window.FacilJavierLibrary||{}).map(audioKey)).size;
  const label=d?.lastResult==="quota-reached"?"Daily allowance reached — resumes on a later scheduled run.":d?.enabled===false?"Automatic recording paused.":["generation-error","generation-or-storage-error"].includes(d?.lastResult)?"Recording service encountered an error.":d?"Shared library available.":"Check the shared library for recording progress.";
  const count=d?.recorded??local;
  return `<div class="voice-library"><div><strong>Javier voice library</strong><p>${count}${d?.total?" / "+d.total:""} distinct phrases recorded ${remoteLoaded?"":"· last available data"}</p>${d?.total?`<progress aria-label="Recorded phrases" value="${count}" max="${d.total}"></progress>`:""}<small>${e(label)} Shared recordings use no AI allowance. Recently played public clips can be saved offline (up to 60).</small></div><button class="secondary-button" data-action="exp-library-status">Check library</button></div>`;
 }
 function voicePanel(){
  return `<div class="voice-studio">${libraryPanel()}<div class="voice-toolbar"><button class="text-button" data-action="exp-voice-preview">▶ Test Javier</button><button class="text-button" data-action="exp-voice-settings" aria-expanded="${st.voiceSettings}">⚙ Voice settings</button>${st.voiceReady?'<button class="primary-button" data-action="exp-voice-resume">▶ Play audio</button>':""}${st.voicePlaying||st.voiceLoading||st.voiceReady?'<button class="text-button" data-action="exp-voice-stop">■ Stop</button>':""}</div>${st.voiceStatus?`<p class="voice-status" role="status">${e(st.voiceStatus)}</p>`:""}${st.voiceRetry&&!st.voicePlaying&&!st.voiceLoading?`<button class="secondary-button" data-action="exp-voice-device-retry">▶ Use device voice</button> <button class="secondary-button" data-action="exp-voice-retry">Retry Javier</button>`:""}${st.voiceSettings?`<div class="voice-settings"><label>Playback<select id="facil-voice-mode"><option value="neural" ${st.voiceMode==="neural"?"selected":""}>Javier · Mexican Spanish</option><option value="browser" ${st.voiceMode==="browser"?"selected":""}>Device voice</option></select></label><label>Speed<select id="facil-voice-speed"><option value="1" ${st.voiceSpeed===1?"selected":""}>Natural</option><option value="0.8" ${st.voiceSpeed===.8?"selected":""}>Slow</option></select></label></div><label class="voice-auto"><input id="facil-voice-auto" type="checkbox" ${st.autoRead?"checked":""}> Automatically play replies</label><small>Shared Javier recordings play without a token or AI allowance. New live recordings require a private tutor connection and share its daily allowance. If a recording is missing, choose device voice explicitly. Shared course recordings and previously saved lesson audio can replay without new requests. Device voice uses no AI quota. Microphone recognition may use your browser's speech service.</small>`:""}</div>`;
 }
 function plainReply(value){return String(value||"").replace(/\\([*#>!._-])/g,"$1").replace(/(^|\n)\s*#{1,6}\s*/g,"$1").replace(/^\s*[*_-]{3,}\s*$/gm,"").replace(/^\s*[*-]\s+/gm,"• ").replace(/>!([\s\S]*?)!</g,"$1").replace(/\*{1,3}|__|\`/g,"").replace(/\n{3,}/g,"\n\n").trim();}
 function replyMarkup(m){
  if(m.role!=="assistant")return `<p>${e(m.content)}</p>`;
  if(m.lesson)return `<div class="tutor-structured"><strong class="tutor-spanish" lang="es-MX">${e(m.lesson.spanish)}</strong><p class="tutor-translation">${e(m.lesson.english)}</p>${m.lesson.tip?`<p class="tutor-tip">${e(m.lesson.tip)}</p>`:""}</div>`;
  return `<p>${e(plainReply(m.content))}</p>`;
 }
 function prepareExercise(level,prompt){
  if(st.busy)return false;
  if(st.draft.trim()&&st.draft!==prompt&&!window.confirm?.("Replace the unsent tutor draft with your personalized exercise request?"))return false;
  st.mode="ai";st.aiLevel=level;st.aiTask="exercise";st.draft=String(prompt).slice(0,1200);st.error="";return true;
 }
 function tutorPage(){const connected=st.mode==="ai"&&st.aiEndpoint&&st.token;
 return `<section class="page tutor-page"><p class="eyebrow">YOUR SPANISH TEACHER</p><h1>Fácil tutor</h1><div class="tutor-intro">${teacher(st.busy?"thinking":"welcome",true)}<div><h2>¡Hola! ¿En qué te ayudo?</h2><p>Practice Spanish, ask a question, or get a quick correction.</p><span class="skill-tag">${connected?(st.aiVerified?"AI backend connected":"AI backend configured · not verified"):st.mode==="ai"?"AI backend not connected":"Offline reference mode · not AI"}</span></div></div><div class="hero-actions"><button class="secondary-button ${st.mode==="reference"?"selected-filter":""}" data-action="exp-tutor-mode" data-value="reference">Reference tutor (free)</button><button class="secondary-button ${st.mode==="ai"?"selected-filter":""}" data-action="exp-tutor-mode" data-value="ai">AI tutor (private beta)</button></div>${st.mode==="reference"?`<article class="card"><h2>Find an explanation</h2><p>Search the bundled teaching library. Results are written reference entries, not generated answers.</p><label for="facil-reference">Grammar question or topic</label><textarea id="facil-reference" rows="3" placeholder="Why do we use estar?">${e(st.query)}</textarea><div class="hero-actions"><button class="primary-button" data-action="exp-ref-search">Find relevant lessons</button>${examples.map(q=>`<button class="secondary-button" data-action="exp-ref-example" data-value="${e(q)}">${e(q)}</button>`).join("")}</div></article>${st.matches===null?"":st.matches.length?st.matches.map(x=>`<article class="card"><span class="level-tag">${e(x.level||"Reference")}</span><h2>${e(x.title)}</h2><p>${e(x.body)}</p></article>`).join(""):'<article class="card"><p>No close reference entry. Try a shorter topic like “subjunctive” or “preterite”.</p><button class="secondary-button" data-page="library">Browse all references</button></article>'}`:`<article class="card tutor-connection"><button class="text-button" data-action="exp-connection-settings" aria-expanded="${!connected||st.connectionOpen}">${connected?"⚙ Connection settings":"Connect to your AI tutor"}</button>${!connected||st.connectionOpen?`<p>Use your private tutor token. Never enter a provider API key.</p><label for="facil-endpoint">Tutor backend URL</label><input id="facil-endpoint" type="url" placeholder="https://your-worker.workers.dev/tutor" value="${e(st.aiEndpoint||"https://facil-tutor.tygaman.workers.dev/tutor")}"><label for="facil-token">Private beta access token</label><input id="facil-token" type="password" autocomplete="off" placeholder="${st.token?"Token held in memory":"Enter your private beta token"}"><button class="secondary-button" data-action="exp-ai-connect" ${st.busy?"disabled":""}>Connect</button>${connected?'<button class="text-button" data-action="exp-ai-disconnect">Disconnect and clear chat</button>':""}<p class="muted">Messages and relevant references go to the AI service. Do not share sensitive information.</p>`:""}</article>${connected?`<article class="card tutor-chat"><h2>Talk with your tutor</h2>${st.backendVersion==="older"?'<div class="note" role="status">Older AI backend detected. Deploy the 0.9.1 Worker to get short, formatted replies and live voice.</div>':""}<div class="tutor-settings"><label for="facil-ai-level">Learning level<select id="facil-ai-level">${["A1","A2","B1","B2","C1","C2"].map(l=>`<option ${l===st.aiLevel?"selected":""}>${l}</option>`).join("")}</select></label><label for="facil-ai-task">Goal<select id="facil-ai-task">${[["grammar","Grammar help"],["correction","Correct my Spanish"],["conversation","Conversation practice"],["exercise","Generate practice"]].map(([v,n])=>`<option value="${v}" ${v===st.aiTask?"selected":""}>${n}</option>`).join("")}</select></label></div><div class="tutor-messages" aria-live="polite">${st.messages.map((m,i)=>`<div class="tutor-message ${m.role}"><strong>${m.role==="user"?"You":"AI tutor"}</strong>${replyMarkup(m)}${m.role==="assistant"?(m.speech?`<button class="text-button voice-listen" data-action="exp-voice-listen" data-value="${i}" ${st.voiceLoading?"disabled":""}>🔊 Listen to Spanish</button>${plainReply(m.content).includes(m.speech)?"":`<details class="voice-transcript"><summary>Spoken Spanish</summary><p lang="es-MX">${e(m.speech)}</p></details>`}`:`<button class="secondary-button voice-listen" data-action="exp-voice-read" data-value="${i}" ${st.voiceLoading?"disabled":""}>🔊 Read reply</button>`):""}</div>`).join("")||"<p>Ask me anything about Spanish.</p>"}${st.busy?'<p class="muted">Waiting for AI tutor…</p>':""}</div><label for="facil-ai-message">Your message</label><textarea id="facil-ai-message" rows="2" maxlength="1200" placeholder="Escribe tu pregunta..." ${st.busy?"disabled":""}>${e(st.draft)}</textarea><div class="hero-actions"><button class="secondary-button mic-button" data-action="exp-voice-mic" ${st.busy?"disabled":""}>${st.micActive?"■ Stop microphone":"🎙 Speak"}</button><button class="primary-button" data-action="exp-ai-send" ${st.busy?"disabled":""}>Send</button><button class="text-button" data-action="exp-ai-clear" ${st.busy?"disabled":""}>Clear chat</button></div><p class="voice-status" role="status">${e(st.micStatus||(!supportedMic()?"Microphone may be unsupported in this browser; typing always works.":""))}</p>${voicePanel()}</article>`:'<article class="note">AI is not connected. The free reference tutor is fully usable while the owner sets up the backend.</article>'}`}${(!connected||st.mode==="reference")?voicePanel():""}${st.error?`<div class="note" role="alert">${e(st.error)}</div>`:""}</section>`;
 }
 async function sendAI(){
 if(st.busy||!st.token||!st.aiEndpoint)return;
 captureTutorControls();if(window.navigator?.onLine===false){st.error="You appear to be offline. Your message is preserved. Reconnect to use live AI, or try the free reference tutor.";render();return;}const q=st.draft.trim();if(!q||q.length>1200){st.error="Enter a message of 1–1,200 characters.";render();return;}
 st.aiLevel=document.querySelector("#facil-ai-level")?.value||st.aiLevel;st.aiTask=document.querySelector("#facil-ai-task")?.value||st.aiTask;
 stopRecognition();stopVoice();st.voiceStatus="";st.voiceRetry="";st.draft="";st.messages.push({role:"user",content:q});st.messages=st.messages.slice(-12);const recent=st.messages.slice(-6);while(recent.length>1&&recent.reduce((n,m)=>n+m.content.length,0)>12000)recent.shift();st.busy=true;st.error="";const id=++st.requestId;render();
 try{const res=await fetch(st.aiEndpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+st.token},body:JSON.stringify({level:st.aiLevel,task:st.aiTask,messages:recent.map(m=>({role:m.role,content:m.content})),voice:true,format:"compact-v1",reference:reference(q).map(x=>({title:x.title,body:String(x.body).slice(0,750)}))}),signal:typeof AbortSignal!=="undefined"&&typeof AbortSignal.timeout==="function"?AbortSignal.timeout(35000):undefined});
 if(!res.ok)throw Error(res.status===401?"Access token rejected.":res.status===429?"The tutor's daily request limit was reached.":"The AI backend could not complete this request ("+res.status+").");
 const d=await res.json();if(typeof d.reply!=="string"||!d.reply.trim())throw Error("The backend returned no reply.");
 if(id===st.requestId){st.aiVerified=true;st.backendVersion=typeof d.version==="string"?d.version:"older";
 const valid=d.lesson&&typeof d.lesson.spanish==="string"&&typeof d.lesson.english==="string";
 const lesson=valid?{spanish:plainReply(d.lesson.spanish).slice(0,240),english:plainReply(d.lesson.english).slice(0,240),tip:plainReply(d.lesson.tip).slice(0,220)}:null;
 const speech=lesson?.spanish|| (typeof d.speech==="string"?d.speech.trim().slice(0,600):"");
 st.messages.push({role:"assistant",content:d.reply.slice(0,5000),speech,lesson});}
 }catch(err){if(id===st.requestId){st.error=String(err.message||"Connection failed")+". Check the connection or try the reference tutor.";if(st.messages.at(-1)?.role==="user"&&st.messages.at(-1)?.content===q)st.messages.pop();st.draft=q;};}finally{if(id===st.requestId){st.busy=false;if(getPage()==="tutor")render();if(st.autoRead&&tutorVisible()&&!st.error&&st.messages.at(-1)?.speech)void speakText(st.messages.at(-1).speech);}}
 }
 function handle(action,d){
 if(!action.startsWith("exp-"))return false;
 switch(action){
 case "exp-visual-filter":st.visualCategory=categories.includes(d.value)?d.value:"All";break;
 case "exp-visual-catalog":st.visualQuiz=null;break;
 case "exp-visual-start":{const deck=shuffle(chosenCards()).slice(0,8);st.visualQuiz={deck,index:0,score:0,answered:false,options:shuffle([deck[0],...shuffle(cards.filter(c=>c!==deck[0])).slice(0,3)])};break;}
 case "exp-visual-answer":{const q=st.visualQuiz;if(!q||q.answered||q.index>=q.deck.length||!q.options.some(c=>c[0]===d.value))return true;const c=q.deck[q.index];q.answered=true;q.correct=c[0]===d.value;window.FacilFeedback?.play(q.correct);q.score+=Number(q.correct);const p=progress();p.visualPractice||={};const r=p.visualPractice[c[0]]||={attempts:0,correct:0};r.attempts++;r.correct+=Number(q.correct);markStudyDay();save();break;}
 case "exp-visual-next":{const q=st.visualQuiz;if(!q||!q.answered||q.index>=q.deck.length)return true;q.index++;q.answered=false;if(q.index<q.deck.length){const c=q.deck[q.index];q.options=shuffle([c,...shuffle(cards.filter(x=>x!==c)).slice(0,3)]);}break;}
 case "exp-visual-save":{const c=cards.find(x=>x[0]===d.value);if(c)api.saveWord({word:c[1],meaning:c[2],example:c[3],translation:c[4],category:c[5],level:"A1"});return true;}
 case "exp-tutor-mode":if(st.busy)return true;captureTutorControls();leaveTutor();st.mode=d.value==="ai"?"ai":"reference";st.error="";break;
 case "exp-ref-example":st.query=d.value;st.matches=reference(st.query);break;
 case "exp-ref-search":st.query=(document.querySelector("#facil-reference")?.value||"").trim().slice(0,1200);st.matches=reference(st.query);break;
 case "exp-ai-connect":{const endpoint=document.querySelector("#facil-endpoint")?.value.trim()||"",entered=document.querySelector("#facil-token")?.value.trim()||"",token=entered||(endpoint===st.aiEndpoint?st.token:"");try{const u=new URL(endpoint);if(u.protocol!=="https:"||u.username||u.password||u.search||u.hash||u.pathname!=="/tutor"||token.length<24||token.length>256)throw Error();if(st.aiEndpoint!==u.href||st.token!==token){leaveTutor();voiceCache.clear();st.messages=[];st.aiVerified=false;st.backendVersion="";}st.aiEndpoint=u.href;st.token=token;st.connectionOpen=false;st.error="";}catch{st.error="Use a valid HTTPS backend URL ending in /tutor, and a private token of at least 24 characters.";}break;}
 case "exp-ai-disconnect":leaveTutor();voiceCache.clear();st.draft="";st.requestId++;st.busy=false;st.aiEndpoint="";st.token="";st.aiVerified=false;st.backendVersion="";st.messages=[];st.error="";break;
 case "exp-ai-clear":leaveTutor();voiceCache.clear();st.draft="";st.messages=[];st.error="";break;
 case "exp-ai-send":void sendAI();return true;
 case "exp-connection-settings":st.connectionOpen=!st.connectionOpen;break;
 case "exp-voice-settings":st.voiceSettings=!st.voiceSettings;break;
 case "exp-lesson-device":if(st.voiceRetry&&!lessonForceRecorded)browserSpeak(st.voiceRetry,"",lessonRate);return true;
 case "exp-lesson-neural":if(st.voiceRetry){st.voiceMode="neural";void speakLesson(st.voiceRetry,lessonRate,lessonAllowLive,lessonForceRecorded,lessonAutoDevice,true);}return true;
 case "exp-library-status":captureTutorControls();void loadShared(true).then(()=>{if(getPage()==="tutor"){captureTutorControls();render();}});return true;
 case "exp-voice-retry":if(st.voiceRetry){st.voiceMode="neural";void speakText(st.voiceRetry);}return true;
 case "exp-voice-device-retry":if(st.voiceRetry)browserSpeak(st.voiceRetry);return true;
 case "exp-voice-preview":st.voiceMode="neural";void speakText(sample);return true;
 case "exp-voice-listen":{const m=st.messages[Number(d.value)];if(m?.role==="assistant")void speakText(m.speech);return true;}
 case "exp-voice-read":{const m=st.messages[Number(d.value)];if(m?.role==="assistant")void speakText(m.content,true);return true;}
 case "exp-voice-stop":captureTutorControls();stopVoice("Playback stopped.");st.voiceRetry="";refresh();return true;
 case "exp-voice-resume":captureTutorControls();void resumeAudio();return true;
 case "exp-voice-mic":startRecognition();return true;
 default:return false;
 }render();return true;
 }
 return {prepareExercise,visualPage,achievementsPage,tutorPage,speakLesson,leavePage,lessonAudioPanel,handle,tutorChange,leaveTutor,unlockBadges,teacher,reference,cards,badges,state:st,reset(){leaveTutor();voiceCache.clear();st.draft="";st.requestId++;st.busy=false;st.token="";st.aiEndpoint="";st.aiVerified=false;st.backendVersion="";st.messages=[];st.error="";st.visualQuiz=null;st.matches=null;st.query="";st.mode="reference";}};
}
window.FacilExperience={motionModel:{walkPose,speechCues,cueAt,voicedTimeline,mouthPosition,blinkAmount,gestureAmount},create,resolveRecording,matchRecording,validAudioBlob,claimPlayback,releasePlayback,teacher,setSpeaking,mountTeachers,prepareTeacherAudio,deviceSpeak,stopDeviceSpeech,recordedKeys:()=>new Set([...Object.keys(window.FacilJavierLibrary||{}),...Object.keys(remoteCourse)].map(audioKey)),refreshLibrary:loadShared};
})();

/* Local turntable effect: flat approved art, no reconstructed back or 3D mesh.
   Rotation is separate from the existing Javier audio/canvas and cast gestures. */
(()=>{
"use strict";
const turns=new WeakMap();
const reduced=()=>document.documentElement.dataset.facilMotion==="reduce"||matchMedia("(prefers-reduced-motion: reduce)").matches;
const targetFor=b=>b.closest(".mundo-character-stage")?.querySelector("[data-character-turn]")||b.closest(".home-stage")?.querySelector(".facil-teacher");
const state=n=>{if(!turns.has(n))turns.set(n,{angle:0,animation:null});return turns.get(n);};
function setAngle(n,angle){const s=state(n);s.animation?.cancel();s.animation=null;s.angle=angle%360;n.style.rotate="y "+s.angle+"deg";}
function spin(n){
 if(!n)return;
 const s=state(n);s.animation?.cancel();s.animation=null;
 const start=s.angle;
 if(reduced()||!n.animate){setAngle(n,start+360);return;}
 const a=n.animate([{rotate:"y "+start+"deg"},{rotate:"y "+(start+360)+"deg"}],{duration:1000,easing:"ease-in-out"});
 s.animation=a;a.onfinish=()=>{if(s.animation===a)setAngle(n,start+360);};
}
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-character-spin]");if(b){e.preventDefault();spin(targetFor(b));}});
document.addEventListener("keydown",e=>{const n=e.target.closest?.("[data-character-turn]");if(!n||!["ArrowLeft","ArrowRight","Home"].includes(e.key))return;e.preventDefault();setAngle(n,e.key==="Home"?0:state(n).angle+(e.key==="ArrowLeft"?-30:30));});
let drag=null;
document.addEventListener("pointerdown",e=>{
 const n=e.target.closest?.("[data-character-turn],.home-stage .facil-teacher");if(!n||!e.isPrimary||e.button!==0)return;
 drag={n,id:e.pointerId,x:e.clientX,y:e.clientY,start:state(n).angle,active:false};
});
document.addEventListener("pointermove",e=>{
 if(!drag||e.pointerId!==drag.id||!drag.n.isConnected)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.active){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){drag=null;return;}if(Math.abs(dx)<10)return;drag.active=true;try{drag.n.setPointerCapture(e.pointerId);}catch{}}
 if(e.cancelable)e.preventDefault();
 setAngle(drag.n,drag.start+dx*1.6);
},{passive:false});
function finish(e){if(!drag||drag.id!==e.pointerId)return;if(drag.active&&drag.n.isConnected){const n=drag.n;const a=state(n).angle;setAngle(n,Math.round(a/30)*30);if(e.type==="pointerup"&&n.matches(".facil-teacher")){const suppress=ev=>{ev.stopPropagation();ev.preventDefault();};n.addEventListener("click",suppress,{once:true,capture:true});setTimeout(()=>n.removeEventListener("click",suppress,true),250);}}drag=null;}
document.addEventListener("pointerup",finish);
document.addEventListener("pointercancel",finish);
})();

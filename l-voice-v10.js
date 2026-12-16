/* L v10: approved recordings only. No TTS or generated fallbacks. */
(()=>{"use strict";
if(new URL(location.href).searchParams.get("l3d")!=="10")return;
const root=new URL("audio/l-v10/",document.currentScript.src);
let clips=[],active=null,serial=0,chooser=null,stage=null,last={};
const audio=new Audio();audio.preload="none";
const stop=()=>{serial++;audio.pause();audio.removeAttribute("src");audio.load();active=null;};
const status=msg=>{const el=stage?.querySelector(".l-voice-status");if(el)el.textContent=msg;};
const poses={a:'a',e:'e',i:'i',o:'o',u:'u',m:'closed',p:'closed',b:'closed',v:'closed',f:'teeth'};
function cues(text){const t=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/qu([ei])/g,'k$1').replace(/gu([ei])/g,'g$1').replace(/h/g,'');let a=[],n=0;for(const x of t){if(!/[a-z]/.test(x))continue;const weight=/[aeiou]/.test(x)?1.35:poses[x]?.length?.65:.4;a.push({name:poses[x]||'e',weight,start:n});n+=weight;}return {a,n};}
function play(id){const clip=clips.find(x=>x.phraseId===id);if(!clip)return false;stop();const token=serial;active=clip;audio.src=new URL(id+".mp3",root).href;audio.play().catch(()=>{if(token===serial){stop();status("L’s recording is unavailable. Try again.");}});return true;}
function react(kind){const ids=kind==="cheer"?["29","30","31","32","34","38","45"]:["04","07","25","35","37"];const i=((last[kind]??-1)+1)%ids.length;last[kind]=i;return play(ids[i]);}
window.FacilLVoice={stop,play,react};
window.FacilLVoicePose=()=>{if(!active||audio.paused||audio.ended||!Number.isFinite(audio.duration))return null;const c=active,idx=Math.min(c.envelope.length-1,Math.floor(audio.currentTime/.02)),energy=Math.min(1,c.envelope[idx]||0),p=c.speechProgress[idx]||0;const list=c.cues.a,total=c.cues.n||1,pos=Math.min(total-.0001,p*total);let j=list.findIndex(q=>pos<q.start+q.weight);if(j<0)j=Math.max(0,list.length-1);const q=list[j]||{name:'e',start:0,weight:1};if(energy<.065)return {active:true,name:'rest',energy,open:0,weights:{viseme_MBP:.68}};const name=q.name,open=Math.min(.9,.18+.72*energy),names={a:'viseme_A',e:'viseme_E',i:'viseme_I',o:'viseme_O',u:'viseme_U',closed:'viseme_MBP',teeth:'viseme_FV'};return {active:true,name,energy,open,weights:{[names[name]]:name==='closed'?.9:Math.min(.86,.23+open*.62)}};};
function add(){const next=document.querySelector('.mundo-mission [data-cast="l"]');if(next===stage&&chooser?.isConnected)return;if(next!==stage&&active&&!next)stop();stage=next;chooser=null;if(!stage||!clips.length)return;chooser=document.createElement("div");chooser.className="l-voice-picker";const select=document.createElement("select");select.setAttribute("aria-label","Choose L’s Spanish phrase");for(const c of clips){const o=document.createElement("option");o.value=c.phraseId;o.textContent=c.text;select.append(o);}const button=document.createElement("button");button.type="button";button.textContent="Hear L";button.addEventListener("click",()=>{window.FacilLStopJavier?.();play(select.value);});const message=document.createElement("span");message.className="l-voice-status";message.setAttribute("role","status");chooser.append(select,button,message);stage.append(chooser);}
audio.addEventListener("ended",()=>{active=null;});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});window.addEventListener("pagehide",stop);
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
fetch(new URL("manifest.json",root)).then(r=>{if(!r.ok)throw Error("manifest");return r.json()}).then(c=>{if(c.length!==39)throw Error("manifest count");clips=c.map(x=>({...x,cues:cues(x.spokenText)}));add();}).catch(()=>{});
})();

"use strict";
const ROOT="https://facil-tutor.tygaman.workers.dev/course-audio/";
const STARTERS={"¡Qué gusto verte! Vamos a aprender español.": "a023ed60efcc6c16a74ff266d72d624e66059d36321aa319e3f9b2c205d39cf8.mp3", "Hola, ¿cómo estás?": "ad500b0c49a76ec9484fa973766c85b8d5ee77b6e3c3ded56da1fa9d23d080cd.mp3", "Buenos días.": "13fe23bbab5b565e2756214ea723a003fcc2bdd2270dfaed21c034f27a7e3d18.mp3", "Mucho gusto.": "9be1f705bd194ac9cb3e369d1879a5717a465a80489d00ad3e1c088595995e0d.mp3", "Hasta luego.": "4fa6d8aa9b3008d478e9a359d3cbdce99aa2653fdd4d1deffb3206cde54897e2.mp3", "Me llamo Ana.": "4a92e554fcadbb47bd37f8d7512017db305e1fd0fecc37bb862f4ddd4a321121.mp3", "Soy de México.": "9cb5061c74c76f23b2e848c5784e0d3f982d3bd9767c0f5bac6a11678f3bd5fb.mp3", "Soy estudiante.": "86871caec21e7dc04f19e8b01181caa38a2655d648202e00e11c387a95405731.mp3"};
const $=id=>document.getElementById(id),fmt=n=>Number(n).toLocaleString("en-US");
let token="",status=null,running=false,pauseRequested=false,inFlight=false,epoch=0;
const validFile=f=>/^[a-f0-9]{64}\.mp3$/.test(f);
async function api(action,method="GET"){
 const r=await fetch(ROOT+"owner/"+action,{method,headers:{Authorization:"Bearer "+token},cache:"no-store",credentials:"omit",redirect:"error"});
 const d=await r.json();if(!r.ok)throw Error(d.error||d.result||`HTTP ${r.status}`);return d;
}
// Server remains the authority; this only explains why the queue may pause.
function queueState(d){
 if(d.missing===0)return "Complete — all planned clips are indexed.";
 if(!d.bucketBound)return "Paused — audio storage is not connected.";
 if(!d.enabled)return "Paused — bulk generation is disabled on the server.";
 if(d.locked)return "Paused — another audio job holds the lock.";
 const available=Math.max(0,d.cap-d.attemptedChars);
 if(available===0||(typeof d.next==="string"&&available<d.next.length))return "Character cap reached — raise the server cap before generating more new clips. Existing recordings are safe.";
 if(available<d.remainingChars)return "Ready — the remaining character allowance may not cover the whole queue.";
 return "Ready — the remaining allowance covers the current queue estimate.";
}
function controls(){
 const busy=running||inFlight,ready=!!token&&!!status?.enabled&&!status.locked&&status.missing>0;
 $("one").disabled=!ready||busy;$("start").disabled=!ready||busy;$("pause").disabled=!running||pauseRequested;$("refresh").disabled=busy;
 $("recover").disabled=busy||!status?.recoverable;$("connect").disabled=busy;$("disconnect").disabled=!token||busy;
}
function fillClips(){
 const q=$("search").value.toLocaleLowerCase("es-MX");const list=$("clips"),selected=list.value;list.replaceChildren();
 for(const [library,local] of [[STARTERS,true],[status?.recordings||{},false]])for(const [phrase,file] of Object.entries(library))if(validFile(file)&&phrase.toLocaleLowerCase("es-MX").includes(q)){
  const option=document.createElement("option");option.value=(local?"static:":"")+file;option.textContent=phrase;list.append(option);
 }
 if([...list.options].some(o=>o.value===selected))list.value=selected;
}
function show(d){
 status=d;for(const id of ["studio","controls","library"])$(id).hidden=false;
 $("count").textContent=`${fmt(d.recorded)} / ${fmt(d.total)}`;$("remaining").textContent=fmt(d.remainingChars);
 $("budget").textContent=`${fmt(d.attemptedChars)} / ${fmt(d.cap)}`;$("headroom").textContent=fmt(Math.max(0,d.cap-d.attemptedChars));$("queue-state").textContent=queueState(d);$("size").textContent=(d.storedBytes/1e6).toFixed(2)+" MB";
 $("progress").max=d.total||1;$("progress").value=d.recorded;$("next").textContent=d.next||"Complete";
 $("config").textContent=`R2: ${d.bucketBound?"connected":"not connected"} · Bulk generation: ${d.enabled?"enabled":"disabled"} · Scheduled generation: ${d.scheduledEnabled?"enabled":"paused"}${d.locked?" · A job is locked":""}`;
 $("estimate").textContent=`Estimated remaining model usage: $${(d.remainingChars*.03/1000).toFixed(2)} · Estimated attempted usage: $${(d.attemptedChars*.03/1000).toFixed(2)} (before allowances, excludes other services).`;
 fillClips();controls();
}
async function refresh(){const id=epoch,d=await api("status");if(id===epoch)show(d);}
function error(e){$("message").textContent="Error: "+e.message;}
$("connect").onclick=async()=>{
 const entered=$("token").value.trim();if(!entered){$("message").textContent="Enter the owner token.";return;}
 token=entered;$("token").value="";epoch++;inFlight=true;controls();
 try{await refresh();$("message").textContent="Connected. Check the queue status above; no generation started.";}catch(e){token="";status=null;for(const id of ["studio","controls","library"])$(id).hidden=true;error(e);}finally{inFlight=false;controls();}
};
$("disconnect").onclick=()=>{epoch++;token="";status=null;$("audio").pause();$("audio").removeAttribute("src");for(const id of ["studio","controls","library"])$(id).hidden=true;$("message").textContent="Disconnected.";controls();};
$("refresh").onclick=async()=>{inFlight=true;controls();try{await refresh();}catch(e){error(e);}finally{inFlight=false;controls();}};
async function run(all){
 if(running||inFlight||!status?.enabled)return;
 if(!confirm(all?"Generate the remaining approved course phrases, within the server character cap? This may incur Cloudflare charges.":"Generate one approved course clip? This may incur Cloudflare charges."))return;
 running=true;pauseRequested=false;controls();$("message").textContent="";
 try{
  let batch=0;
  do{
   inFlight=true;controls();const d=await api("step","POST");
   const success=["recorded","recovered"].includes(d.result);
   if(success)batch++;
   $("last").textContent=d.result+(d.phrase?": "+d.phrase:"")+(batch?` · ${batch} clips since last inventory refresh`:"");
   // Avoid sending the growing 10,000-entry manifest on every single clip.
   // Server still enforces the character cap and lock on every request.
   if(!success||!all||pauseRequested||batch>=25||batch>=status.missing){await refresh();batch=0;}
   inFlight=false;controls();
   if(!success||status.missing===0||!status.enabled){$("last").textContent+= " · "+queueState(status);break;}
   if(all&&!pauseRequested)await new Promise(r=>setTimeout(r,350));
  }while(all&&!pauseRequested);
  if(batch)await refresh();
 }catch(e){error(e);$("last").textContent="Stopped. Refresh before manually resuming; no automatic retry.";}
 finally{running=false;pauseRequested=false;inFlight=false;controls();}
}
$("one").onclick=()=>run(false);$("start").onclick=()=>run(true);$("pause").onclick=()=>{pauseRequested=true;$("last").textContent="Pausing after current request…";controls();};
$("recover").onclick=async()=>{if(!confirm("Release a job locked for at least 10 minutes? A previous provider attempt may already have been billed. Existing R2 clips will be recovered before any new generation."))return;inFlight=true;controls();try{await api("recover","POST");await refresh();}catch(e){error(e);}finally{inFlight=false;controls();}};
$("search").oninput=fillClips;$("preview").onclick=()=>{const selected=$("clips").value,local=selected.startsWith("static:"),file=local?selected.slice(7):selected;if(validFile(file)){$("audio").src=(local?"audio/":ROOT)+file;$("audio").play().catch(()=>{$("message").textContent="Press play in the audio controls.";});}};
$("export").onclick=()=>{if(!status)return;const blob=new Blob([JSON.stringify({version:1,starterRecordings:STARTERS,recordings:status.recordings},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="facil-javier-remote-manifest.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
controls();

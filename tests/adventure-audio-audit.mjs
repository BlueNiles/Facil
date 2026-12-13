// Read-only: test every explicit arcade audio button against the actual shared recordings.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const root=new URL("../",import.meta.url),ctx=vm.createContext({window:{navigator:{onLine:false}}});
for(const f of ["adventure.js","audio/javier-manifest.js","experience.js"])vm.runInContext(fs.readFileSync(new URL(f,root),"utf8"),ctx);
const {FacilAdventure:A,FacilExperience:E,FacilJavierLibrary:L}=ctx.window;
const endpoint="https://facil-tutor.tygaman.workers.dev/course-audio/";
const manifest=await fetch(endpoint+"manifest",{signal:AbortSignal.timeout(30000)});
assert.ok(manifest.ok,"Manifest HTTP "+manifest.status);const m=await manifest.json(),remote=E.mergeRemoteCourse(m.recordings);
const rows=A.audioTargets().map(text=>({text,hit:E.matchRecording(L,remote,text,{wordStudy:false})}));
const {chromium}=await import("playwright"),browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();let cursor=0;
 await Promise.all(Array.from({length:4},async()=>{while(cursor<rows.length){
  const row=rows[cursor++];try{
   assert.ok(row.hit,"No exact or normalized recording");
   let bytes;if(row.hit.local)bytes=fs.readFileSync(new URL("audio/"+row.hit.file,root));else{
    const res=await fetch(endpoint+row.hit.file,{signal:AbortSignal.timeout(20000)});assert.ok(res.ok,"HTTP "+res.status);bytes=Buffer.from(await res.arrayBuffer());
   }
   assert.ok(bytes.length>128&&bytes.length<=2e6,"invalid size");
   row.signal=await page.evaluate(async bytes=>{const ctx=new OfflineAudioContext(1,16000,16000),decoded=await ctx.decodeAudioData(Uint8Array.from(bytes).buffer);let peak=0,sum=0,n=0;for(let ch=0;ch<decoded.numberOfChannels;ch++)for(const x of decoded.getChannelData(ch)){peak=Math.max(peak,Math.abs(x));sum+=x*x;n++;}return {duration:decoded.duration,peak,rms:Math.sqrt(sum/n)};},Array.from(bytes));
   row.pass=row.signal.duration>=.1&&row.signal.peak>.03&&row.signal.rms>.005;
  }catch(e){row.pass=false;row.error=String(e.message);}
 }}));
}finally{await browser.close();}
const failures=rows.filter(r=>!r.pass);
console.log(JSON.stringify({total:rows.length,passed:rows.length-failures.length,failures},null,2));
fs.writeFileSync("adventure-audio-audit.json",JSON.stringify(rows,null,2));
assert.equal(failures.length,0,"Adventure audio must decode with usable signal: "+failures.map(x=>x.text).join(", "));

// Read-only verification of the explicitly staged repair batch. This never
// invokes AI, changes R2, or claims that signal levels prove a transcript.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const source=readFileSync(new URL('../backend/course-audio.mjs',import.meta.url),'utf8');
const raw=source.match(/const REPAIR_QUEUE=Object.freeze\((\[[\s\S]*?\])\);/);
assert.ok(raw,'Repair target list missing');
const targets=JSON.parse(raw[1]);
assert.equal(targets.length,19);
assert.equal(new Set(targets.map(([t])=>t.normalize('NFC').toLocaleLowerCase('es-MX'))).size,19);
assert.equal(targets.reduce((n,[t])=>n+(t.endsWith('.')?t.length:t.length+1),0),150);
for(const [phrase,file] of targets)assert.equal(file,createHash('sha256').update('facil-javier-repair-327:'+phrase).digest('hex')+'.mp3');
if(!process.argv.includes('--live')){console.log('PASS: fixed nineteen distinct repair targets, deterministic files, 150-character budget');process.exit(0);}
const {chromium}=await import('playwright');
const root='https://facil-tutor.tygaman.workers.dev/course-audio/';
const manifestResponse=await fetch(root+'manifest',{signal:AbortSignal.timeout(30000)});
assert.ok(manifestResponse.ok,'Manifest HTTP '+manifestResponse.status);
const manifest=await manifestResponse.json();
const browser=await chromium.launch({headless:true}),rows=[];
try{
 const page=await browser.newPage();
 for(const [phrase,file] of targets){
  const row={phrase,file};
  try{
   const r=await fetch(root+file,{signal:AbortSignal.timeout(20000)});row.status=r.status;
   if(!r.ok){row.result='unavailable';rows.push(row);continue;}
   const bytes=new Uint8Array(await r.arrayBuffer());row.bytes=bytes.length;
   row.sha256=createHash('sha256').update(bytes).digest('hex');
   if(bytes.length<128||bytes.length>2*1024*1024)throw Error('invalid size');
   row.signal=await page.evaluate(async data=>{
    const ctx=new OfflineAudioContext(1,16000,16000);
    const a=await ctx.decodeAudioData(Uint8Array.from(data).buffer);
    let peak=0,sum=0,n=0,active=0;
    for(let ch=0;ch<a.numberOfChannels;ch++){
     const x=a.getChannelData(ch),window=Math.max(1,Math.floor(a.sampleRate/100));
     for(let i=0;i<x.length;i+=window){let ss=0,count=0;for(let j=i;j<Math.min(i+window,x.length);j++){const v=x[j];peak=Math.max(peak,Math.abs(v));ss+=v*v;sum+=v*v;n++;count++;}if(Math.sqrt(ss/count)>.008)active+=count/a.sampleRate/a.numberOfChannels;}
    }
    return {duration:a.duration,peak,rms:Math.sqrt(sum/n),active};
   },Array.from(bytes));
   const {duration,peak,rms,active}=row.signal;
   row.result=duration>=.1&&peak>.03&&rms>.005&&active>=.06?'audible':'suspect';
  }catch(e){row.result='invalid';row.error=String(e.message).slice(0,160);}
  rows.push(row);
 }
}finally{await browser.close();}
const result={staged:manifest.repairStaged??null,total:rows.length,passed:rows.filter(x=>x.result==='audible').length,rows};
console.log(JSON.stringify(result,null,2));
const out=process.argv.find(x=>x.startsWith('--output='));if(out)writeFileSync(out.slice(9),JSON.stringify(result,null,2)+'\n');
if(process.argv.includes('--require-all'))assert.equal(result.passed,result.total,'Candidate repair recordings not all audible');

if(process.argv.includes('--require-verified')){
 const expected=new Set(['luego','más']);
 assert.equal(result.passed,17,'Expected seventeen validated candidates; do not publish suspect files');
 assert.deepEqual(result.rows.filter(r=>r.result!=='audible').map(r=>r.phrase).sort(),[...expected].sort());
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const code=readFileSync(new URL('../experience.js',import.meta.url),'utf8');
const root='https://facil-tutor.tygaman.workers.dev/course-audio/';
const old='a'.repeat(64)+'.mp3',fresh='b'.repeat(64)+'.mp3';
const frame=new Uint8Array(417); frame.set([255,251,144,0]);
function harness(){
 let now=100000,manifestCalls=0,inventory={'prueba aislada':old},clipCalls=[];
 class Clock extends Date{static now(){return now;}}
 const context=vm.createContext({window:{navigator:{onLine:true},URL:{createObjectURL(){return 'blob:test'}}},Date:Clock,AbortController,Blob,Response,fetch:async url=>{
  if(url===root+'manifest'){manifestCalls++;return Response.json({version:1,recordings:inventory,total:20000});}
  clipCalls.push(url);
  return url===root+fresh?new Response(frame,{headers:{'Content-Type':'audio/mpeg'}}):new Response('',{status:404});
 }});
 vm.runInContext(code,context);
 return {resolve:context.window.FacilExperience.resolveRecording,window:context.window,advance:ms=>now+=ms,inventory:a=>inventory=a,calls:()=>manifestCalls,clips:()=>clipCalls};
}
test('many unknown word taps do not repeatedly fetch the manifest',async()=>{
 const h=harness();
 await Promise.all(Array.from({length:12},()=>h.resolve('zzinexistente',{wordStudy:true})));
 assert.equal(h.calls(),1);
 h.advance(16000);
 await Promise.all(Array.from({length:12},()=>h.resolve('zzinexistente',{wordStudy:true})));
 assert.equal(h.calls(),2);
 assert.equal(h.clips().length,0);
});
test('a stale recording URL can recover through refreshed inventory without generating audio',async()=>{
 const h=harness();await h.resolve('zzinexistente');
 h.inventory({'prueba aislada':fresh});h.advance(16000);
 const result=await h.resolve('prueba aislada');
 assert.equal(result.recordedText,'prueba aislada');assert.equal(result.blob.size,417);assert.equal(h.calls(),2);
 assert.deepEqual(h.clips(),[root+old,root+fresh]);
});
test('explicit refresh and offline lookup behave predictably',async()=>{
 const h=harness();await h.resolve('zzinexistente');
 h.inventory({'prueba aislada':fresh});
 assert.ok((await h.resolve('prueba aislada',{forceRefresh:true})).blob);assert.equal(h.calls(),2);
 h.window.navigator.onLine=false;await h.resolve('zzinexistente',{forceRefresh:true});assert.equal(h.calls(),2);
});

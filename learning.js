/* Fácil 2.6 — local retention evidence, not a fluency score. */
(() => {
 "use strict";
 const validDate=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 const addDays=(date,n)=>{const d=new Date(date+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
 const confidence=x=>["sure","unsure","guess"].includes(x)?x:null;
 const blank=()=>({attempts:0,correct:0,wrong:0,streak:0,interval:0,due:null,last:null,lastCorrect:null,lastConfidence:null,lastMiss:null,missAnswer:""});
 const safeInt=x=>Number.isSafeInteger(x)&&x>=0;
 function valid(r){return !!r&&["attempts","correct","wrong","streak","interval"].every(k=>safeInt(r[k]))&&r.attempts>0&&r.correct+r.wrong===r.attempts&&r.streak<=r.correct&&r.interval<=60&&validDate(r.due)&&validDate(r.last)&&typeof r.lastCorrect==="boolean"&&(r.lastConfidence===null||confidence(r.lastConfidence)===r.lastConfidence)&&(r.lastMiss===null||validDate(r.lastMiss))&&typeof r.missAnswer==="string"&&r.missAnswer.length<=300;}
 function record(prior,{correct,date,confidence:rating=null,answer="",minor=false}){
  const r=prior?{...prior}:blank(),sameDay=r.last===date,early=r.due&&r.due>date;
  rating=confidence(rating);r.attempts++;r.correct+=Number(correct);r.wrong+=Number(!correct);
  if(!correct){r.streak=0;r.interval=0;r.due=date;r.lastMiss=date;r.missAnswer=String(answer).slice(0,300);}
  else if(rating==="guess"||rating==="unsure"||minor){r.streak=0;r.interval=1;r.due=addDays(date,1);}
  else if(!sameDay&&!early){r.streak++;r.interval=[1,3,7,14,30,60][Math.min(5,r.streak-1)];r.due=addDays(date,r.interval);}
  else if(!r.lastCorrect||r.interval===0){r.interval=1;r.due=addDays(date,1);}
  // A same-day or early correct retry cannot increase retention streak or interval.
  r.last=date;r.lastCorrect=correct;r.lastConfidence=rating;return r;
 }
 function migrate(progress,index){
  const existing=progress.retention;
  if(existing&&typeof existing==="object"&&!Array.isArray(existing))return Object.fromEntries(Object.entries(existing).filter(([id,r])=>index.has(id)&&!index.get(id).l.assessment&&valid(r)));
  const out={};
  for(const h of progress.history||[]){const x=index.get(h?.activityId);if(!x||x.l.assessment||!validDate(h.date)||typeof h.correct!=="boolean")continue;out[h.activityId]=record(out[h.activityId],{correct:h.correct,date:h.date});}
  // Preserve old mistake schedules and counts; do not invent previous answers or spaced successes.
  for(const [id,m] of Object.entries(progress.mistakes||{})){
   const x=index.get(id);if(!x||x.l.assessment||!validDate(m?.due)||!safeInt(m.wrong)||m.wrong===0)continue;
   const r=out[id]||blank();r.wrong=Math.max(r.wrong,m.wrong);r.attempts=r.correct+r.wrong;
   if(!r.last){r.last=addDays(m.due,-Math.min(60,Math.max(0,Number(m.interval)||0)));r.lastCorrect=(m.streak||0)>0;r.lastMiss=null;}
   r.due=m.due;r.interval=Math.min(60,Math.max(0,Number.isSafeInteger(m.interval)?m.interval:0));out[id]=r;
  }
  return out;
 }
 const stage=(r,today)=>!r?"New":r.due<=today?"Due":r.streak>=3?"Retaining":r.lastCorrect?"Building recall":"Needs review";
 function due(retention,index,today,eligible=()=>true){return Object.entries(retention||{}).filter(([id,r])=>r.due<=today&&index.has(id)&&!index.get(id).l.assessment&&eligible(index.get(id).l)).sort((a,b)=>Number(a[1].lastCorrect)-Number(b[1].lastCorrect)||a[1].due.localeCompare(b[1].due)||b[1].wrong-a[1].wrong);}
 function summary(retention,index,today,eligible){const rows=Object.entries(retention||{}).filter(([id])=>index.has(id));return {tracked:rows.length,due:due(retention,index,today,eligible).length,missed:rows.filter(([,r])=>r.wrong>0).length,retaining:rows.filter(([,r])=>r.streak>=3&&r.due>today).length,uncertain:rows.filter(([,r])=>["guess","unsure"].includes(r.lastConfidence)).length};}
 function week(history,today){const start=addDays(today,-6),dates=new Set((history||[]).filter(h=>h.date>=start&&h.date<=today).map(h=>h.date));return Array.from({length:7},(_,i)=>{const date=addDays(start,i);return {date,active:dates.has(date)};});}
 window.FacilLearning={record,migrate,valid,stage,due,summary,week,confidence,addDays};
})();

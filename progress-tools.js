/* Fácil 2.1 — private, portable progress and honest local analytics. */
(() => {
 "use strict";
 const LEVELS=["A1","A2","B1","B2","C1","C2"];
 const SKILLS=["Sentence building","Listening","Reading","Written Spanish","Grammar & recognition"];
 const KEYS=["facil-progress-v2","facil-advanced-v1","facil_conj_score","facil_conj_attempts","facil-explorer-v1"];
 const RECOVERY="facil-restore-recovery-v1";
 const MAX_BYTES=4*1024*1024;
 const fail=()=>{throw Error("This file is not a valid Fácil progress backup.");};
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const safeKey=k=>typeof k==="string"&&k.length>0&&k.length<=240&&!["__proto__","prototype","constructor"].includes(k);
 const text=(x,max=200000)=>typeof x==="string"&&x.length<=max?x:fail();
 const num=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max?x:fail();
 const bool=x=>typeof x==="boolean"?x:fail();
 const allowed=(x,a)=>a.includes(x)?x:fail();
 const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x?x:fail();
 const nullable=f=>x=>x===null?null:f(x);
 const list=(x,f,max=10000)=>Array.isArray(x)&&x.length<=max?x.map(v=>f(v)):fail();
 const map=(x,f)=>obj(x)&&Object.keys(x).length<=10000?Object.fromEntries(Object.entries(x).map(([k,v])=>safeKey(k)?[k,f(v,k)]:fail())):fail();
 const record=(x,required,optional={})=>{
  if(!obj(x))fail();
  const out={};
  for(const [k,f] of Object.entries(required)){if(!Object.hasOwn(x,k))fail();out[k]=f(x[k]);}
  for(const [k,f] of Object.entries(optional))if(Object.hasOwn(x,k)&&x[k]!==undefined)out[k]=f(x[k]);
  return out;
 };
 const id=x=>safeKey(x)?x:fail();
 const level=x=>allowed(x,LEVELS);
 const skill=x=>allowed(x,SKILLS);
 const tally=x=>{const y=record(x,{correct:num,attempts:num});if(y.correct>y.attempts)fail();return y;};
 const checkup=x=>{
  const y=record(x,{level,date,correct:num,total:num,rows:v=>list(v,t=>record(t,{skill,correct:num,total:num}),5)});
  if(y.correct>y.total||y.rows.some(r=>r.correct>r.total)||y.rows.reduce((s,r)=>s+r.total,0)!==y.total||y.rows.reduce((s,r)=>s+r.correct,0)!==y.correct)fail();return y;
 };
 function progressData(p){
  const y=record(p,{
   schema:x=>allowed(x,[7]),completedLessons:x=>list(x,id),mastered:x=>list(x,id),
   vocabulary:x=>list(x,v=>record(v,{word:text},{meaning:text,example:text,translation:text,category:text,grammar:text,collocation:text,level:text,due:date,interval:num,streak:num,lapses:num})),
   streak:num,lastActivity:nullable(date),totalCorrect:num,totalAnswered:num,
   history:x=>list(x,h=>record(h,{date,correct:bool},{lesson:text,skill:text,activityId:id,practiceSkill:skill,level,difficulty:v=>num(v,3)}),1000),
   dailyGoal:x=>{const n=num(x,1000);return n>0?n:fail();},xp:num,
   lessonBest:x=>map(x,v=>num(v,100)),mistakes:x=>map(x,(v,k)=>{const r=record(v,{id,lessonId:id,wrong:num,streak:num,interval:num,due:date});if(r.id!==k)fail();return r;}),
   placementStart:nullable(id),workshops:x=>map(x,v=>record(v,{}, {draft:text,checks:a=>list(a,num,100),reviewed:bool})),
   roleplays:x=>map(x,v=>num(v,4)),visualPractice:x=>map(x,tally),achievements:x=>map(x,date),bestStreak:num,
   lessonAttempts:x=>map(x,v=>num(v)),lessonSessions:x=>map(x,v=>{const r=record(v,{variant:num,next:num,correct:num});if(r.correct>r.next)fail();return r;}),
   adaptiveMode:x=>allowed(x,["auto","supported","challenge"]),checkups:x=>list(x,checkup,24),
   stories:x=>map(x,v=>record(v,{node:id,trail:a=>list(a,t=>record(t,{node:id,index:num}),100),endings:a=>list(a,id,100),attempts:num}))
  },{mundo:x=>{if(!window.FacilMundo?.valid(x))fail();return window.FacilMundo.clean(x);},world:x=>{if(!window.FacilWorld?.valid(x))fail();return window.FacilWorld.clean(x);},adventure:x=>{if(!window.FacilAdventure?.valid(x))fail();return window.FacilAdventure.clean(x);},arcade:x=>{if(!window.FacilArcade?.valid(x))fail();return window.FacilArcade.clean(x);},concepts:x=>map(x,(v,k)=>{if(!/^(estar-plural|estar-singular|ser-plural|location-en|article-feminine|article-masculine)$/.test(k))fail();const r=record(v,{round:n=>num(n,1000000),streak:n=>num(n,60),due:date});if(!r.round)fail();return r;}),immersion:x=>map(x,(v,k)=>{const r=record(v,{attempts:num,best:num,total:num,last:date});if(!window.FacilImmersion.validRecord(r,k))fail();return r;}),pathway:nullable(x=>{if(!window.FacilPathway.validProfile(x))fail();return window.FacilPathway.cleanProfile(x);}),simulator:x=>map(x,v=>{const r=record(v,{completed:num,best:n=>num(n,3),routes:a=>list(a,t=>allowed(t,["left","right"]),2),last:date});if(!window.FacilSimulator.validStats(r))fail();return r;}),weeklyGoal:x=>{const n=num(x,7);return n>0?n:fail();},retention:x=>map(x,v=>{const r=record(v,{attempts:num,correct:num,wrong:num,streak:num,interval:n=>num(n,60),due:date,last:date,lastCorrect:bool,lastConfidence:nullable(n=>allowed(n,["sure","unsure","guess"])),lastMiss:nullable(date),missAnswer:n=>text(n,300)});if(!window.FacilLearning.valid(r))fail();return r;}),onboarding:nullable(x=>record(x,{completed:bool,skipped:bool,level:v=>allowed(v,["new","some","advanced"]),goal:v=>allowed(v,["conversation","family","travel","work","general"])})),gradingMode:x=>allowed(x,["relaxed","balanced","strict"]),typingStats:x=>record(x,{exact:num,minor:num,incorrect:num}),patternStats:x=>map(x,(v,k)=>{if(!/^(cognates|families|false|formulas|grammar)-\d+$/.test(k))fail();const r=record(v,{attempts:num,correct:num,minor:num,streak:v=>num(v,2)});if(r.correct>r.attempts||r.minor>r.correct||r.streak>r.correct)fail();return r;})});
  y.weeklyGoal??=5;y.gradingMode??="balanced";y.patternStats??={};y.typingStats??={exact:0,minor:0,incorrect:0};
  if(y.totalCorrect>y.totalAnswered||y.history.length>y.totalAnswered||y.bestStreak<y.streak)fail();
  return y;
 }
 function advancedData(p){
  const y=record(p,{grammar:x=>map(x,v=>record(v,{best:v=>num(v,2)})),speaking:x=>map(x,v=>num(v)),placement:nullable(x=>{
   const r=record(x,{correct:v=>num(v,36),scores:v=>list(v,n=>num(n,4),9),unit:nullable(v=>num(v,10)),date});
   if(r.scores.length!==9||r.scores.reduce((s,n)=>s+n,0)!==r.correct||r.unit===0)fail();return r;
  })});
  return y;
 }
 function validate(x){
  const y=record(x,{format:v=>allowed(v,["Facil-progress"]),version:v=>allowed(v,[1]),createdAt:v=>{if(typeof v!=="string"||v.length>40||!Number.isFinite(Date.parse(v)))fail();return new Date(v).toISOString();},
   progress:progressData,advanced:advancedData,conjugations:v=>record(v,{score:num,attempts:num})},{explorer:v=>record(v,{recent:x=>list(x,t=>text(t,200),15),favorites:x=>list(x,t=>text(t,1200),50)})});
  if(y.conjugations.score>y.conjugations.attempts)fail();return y;
 }
 function snapshot(progress,advanced,conjugations,now=new Date(),explorer){
  // JSON round-trip omits non-persisted optional fields. Validation also strips
  // everything outside the explicit progress whitelist (e.g. credentials).
  return validate(JSON.parse(JSON.stringify({format:"Facil-progress",version:1,createdAt:now.toISOString(),progress,advanced:advanced||{grammar:{},speaking:{},placement:null},conjugations:conjugations||{score:0,attempts:0},explorer})));
 }
 function parse(raw){if(typeof raw!=="string"||raw.length>MAX_BYTES)throw Error("Backup is too large.");let data;try{data=JSON.parse(raw);}catch{fail();}return validate(data);}
 function summary(b){return {mastered:b.progress.mastered.length,answers:b.progress.totalAnswered,vocabulary:b.progress.vocabulary.length,started:Object.keys(b.progress.lessonSessions).length,stories:Object.keys(b.progress.stories).length,drafts:Object.values(b.progress.workshops).filter(x=>x.draft).length};}
 function restore(storage,backup,current){
  const incoming=validate(backup),safety=validate(current);
  const next=[JSON.stringify(incoming.progress),JSON.stringify(incoming.advanced),String(incoming.conjugations.score),String(incoming.conjugations.attempts),incoming.explorer?JSON.stringify(incoming.explorer):undefined];
  const old=KEYS.map(k=>storage.getItem(k));
  // Never modify live data if the recovery snapshot cannot be saved.
  storage.setItem(RECOVERY,JSON.stringify(safety));
  if(!storage.getItem(RECOVERY))throw Error("Could not save the recovery copy.");
  try{KEYS.forEach((k,i)=>{if(next[i]!==undefined)storage.setItem(k,next[i]);});}
  catch(error){
   let recovered=true;
   for(let i=0;i<KEYS.length;i++)try{if(storage.getItem(KEYS[i])!==old[i]){if(old[i]===null)storage.removeItem(KEYS[i]);else storage.setItem(KEYS[i],old[i]);}}catch{recovered=false;}
   throw Error(recovered?"Restore failed. Your existing progress was kept.":"Restore failed. A recovery copy was saved; download it before closing this tab.");
  }
  return incoming;
 }
 const recovery=storage=>{try{const raw=storage.getItem(RECOVERY);return raw?parse(raw):null;}catch{return null;}};
 function analytics(history,today,days,addDays,resolveSkill){
  const series=Array.from({length:days},(_,i)=>({date:addDays(today,i-days+1),answers:0,correct:0}));
  const byDate=new Map(series.map(d=>[d.date,d])),skills=SKILLS.map(skill=>({skill,answers:0,correct:0}));
  const bySkill=new Map(skills.map(s=>[s.skill,s]));
  for(const h of history){const d=byDate.get(h.date);if(!d)continue;d.answers++;d.correct+=Number(h.correct===true);const s=bySkill.get(resolveSkill(h));if(s){s.answers++;s.correct+=Number(h.correct===true);}}
  const answers=series.reduce((s,d)=>s+d.answers,0),correct=series.reduce((s,d)=>s+d.correct,0);
  return {series,skills,answers,correct,activeDays:series.filter(d=>d.answers).length,accuracy:answers?Math.round(100*correct/answers):null};
 }
 window.FacilProgressTools={MAX_BYTES,SKILLS,snapshot,parse,validate,summary,restore,recovery,analytics};
})();

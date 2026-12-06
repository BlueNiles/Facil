/* Personal study planning, entirely local. Only a draft is passed to the optional AI tutor. */
(() => {
 "use strict";
 const A=window.FacilAdaptive;
 const skills=["Sentence building","Listening","Reading","Written Spanish","Grammar & recognition"];
 const topic=x=>x.a.sourceLesson||x.l.id;
 const kind=x=>A.skill(x.a);
 const signature=x=>JSON.stringify([x.a.type,x.a.prompt,x.a.passage,x.a.audio,x.a.answers??x.a.answer??x.a.pairs]);
 const latest=history=>{const map=new Map();history.slice(-200).forEach((h,i)=>{if(h?.activityId)map.set(h.activityId,{...h,order:i});});return map;};
 function profile(history,index,level){
  const last=latest(history),byTopic=new Map();
  for(const [id,h] of last){const x=index.get(id);if(!x||x.l.level!==level)continue;const key=topic(x),r=byTopic.get(key)||{id:key,n:0,correct:0};r.n++;r.correct+=Number(h.correct===true);byTopic.set(key,r);}
  const topics=[...byTopic.values()].map(r=>({...r,accuracy:r.correct/r.n})).filter(r=>r.n>=2).sort((a,b)=>a.accuracy-b.accuracy||b.n-a.n);
  const rows=skills.map(skill=>({skill,...A.evidence(history,id=>index.get(id),skill,level)}));
  const weak=rows.filter(r=>r.n>=3).sort((a,b)=>a.accuracy-b.accuracy||b.n-a.n)[0]||null;
  return {rows,topics,weak};
 }
 function plan({history,index,mistakes,today,level,eligible,limit=5}){
  const last=latest(history),p=profile(history,index,level),out=[],used=new Set(),usedText=new Set(),counts=new Map();
  const recentText=new Set([...last.keys()].map(id=>index.get(id)).filter(Boolean).map(signature));
  const add=(x,reason)=>{if(!x||used.has(x.a.id)||usedText.has(signature(x))||out.length>=limit)return;used.add(x.a.id);usedText.add(signature(x));counts.set(topic(x),(counts.get(topic(x))||0)+1);out.push({...x,reason});};
  const due=Object.values(mistakes||{}).filter(m=>m&&m.due<=today&&index.has(m.id)).sort((a,b)=>(a.streak||0)-(b.streak||0)||String(a.due).localeCompare(String(b.due))||(b.wrong||0)-(a.wrong||0));
  const pool=[...index.values()].filter(x=>!x.l.assessment&&eligible(x.l)&&x.l.level===level&&!(mistakes[x.a.id]?.due>today));
  // Mix exact recall with different examples rather than spending an entire session on one missed question.
  for(const m of due.slice(0,Math.min(2,limit)))add(index.get(m.id),"Due mistake");
  const weaknesses=new Map(p.topics.filter(x=>x.accuracy<.8).map(x=>[x.id,1-x.accuracy]));
  const score=x=> (weaknesses.get(topic(x))||0)*6+(p.weak?.accuracy<.8&&kind(x)===p.weak.skill?2:0)+(recentText.has(signature(x))?0:2)-(counts.get(topic(x))||0)*3;
  while(out.length<limit){const next=pool.filter(x=>!used.has(x.a.id)&&!usedText.has(signature(x))).sort((a,b)=>score(b)-score(a)||(last.get(a.a.id)?.order??-1)-(last.get(b.a.id)?.order??-1))[0];if(!next)break;add(next,weaknesses.has(topic(next))?"Fresh practice on a weaker topic":p.weak?.accuracy<.8&&kind(next)===p.weak.skill?"Recommended skill practice":recentText.has(signature(next))?"Recall practice":"New example");}
  for(const m of due)add(index.get(m.id),"Due mistake");
  return out;
 }
 function checkup({history,index,level,shuffle}){
  const last=latest(history),pool=shuffle([...index.values()].filter(x=>x.l.level===level&&!x.l.assessment));
  const used=new Set(),usedText=new Set(),topics=new Set(),out=[];
  for(let round=0;round<2;round++)for(const skill of skills){
   const next=pool.filter(x=>kind(x)===skill&&!used.has(x.a.id)&&!usedText.has(signature(x))).sort((a,b)=>Number(topics.has(topic(a)))-Number(topics.has(topic(b)))||Number(last.has(a.a.id))-Number(last.has(b.a.id)))[0];
   if(next){used.add(next.a.id);usedText.add(signature(next));topics.add(topic(next));out.push({...next,reason:"Skill check"});}
  }
  return out;
 }
 function summarize(queue,answers,level,date){
  const rows=skills.map(skill=>{let correct=0,total=0;queue.forEach((x,i)=>{if(kind(x)===skill&&typeof answers[i]==="boolean"){total++;correct+=Number(answers[i]);}});return {skill,correct,total};});
  return {level,date,correct:answers.filter(Boolean).length,total:answers.length,rows};
 }
 function prompt(level,profile,lesson){
  const target=profile.weak?.accuracy<.8?profile.weak.skill:"mixed grammar and sentence practice";
  return "Create one new Mexican Spanish practice exercise for level "+level+", targeting "+target+(lesson?" and the topic "+lesson.title:"")+". Use an everyday situation with fresh wording. Give only the question, no answer or hint yet. Wait for my response, then briefly correct it and explain why.";
 }
 window.FacilCoach={skills,profile,plan,checkup,summarize,prompt};
})();

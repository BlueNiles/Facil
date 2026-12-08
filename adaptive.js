/* Local adaptive practice. No network, no AI claims, and no change to mastery thresholds. */
(() => {
 const levels=["A1","A2","B1","B2","C1","C2"];
 const labels=["Supported","Developing","Stretch","Challenge"];
 const baseline=level=>Math.min(3,Math.max(1,Math.floor(Math.max(0,levels.indexOf(level))/2)+1));
 function skill(a){
  if(a?.type==="build")return "Sentence building";
  if(a?.type==="listening")return "Listening";
  if(a?.type==="reading")return "Reading";
  if(a?.type==="translation"||a?.type==="text"||a?.type==="correction")return "Written Spanish";
  return "Grammar & recognition";
 }
 function evidence(history,lookup,wanted,level){
  const entries=[],seen=new Set();
  for(const h of [...history].reverse()){
   const info=lookup(h.activityId),kind=h.practiceSkill||skill(info?.a);
   if(!info&&!h.practiceSkill)continue;
   const at=h.level||info?.l?.level;
   if(kind!==wanted||level&&at!==level||seen.has(h.activityId))continue;
   seen.add(h.activityId);entries.push(!!h.correct);
   if(entries.length===12)break;
  }
  return {n:entries.length,accuracy:entries.length?entries.filter(Boolean).length/entries.length:null};
 }
 function difficulty(history,lookup,a,level,assessment,mode){
  const base=baseline(level),kind=skill(a),e=evidence(history,lookup,kind,level);
  const previous=levels[levels.indexOf(level)-1],prior=previous?evidence(history,lookup,kind,previous):null;
  let tier=base;
  if(!assessment){
   if(mode==="supported")tier=Math.max(0,base-1);
   else if(mode==="challenge")tier=Math.min(3,base+1);
   else if(e.n<5&&prior?.n>=8&&prior.accuracy>=.9){tier=Math.min(3,base+1);}
   else if(e.n>=5){
    if(e.n>=8&&e.accuracy>=.92)tier=Math.min(3,base+2);
    else if(e.accuracy>=.85)tier=Math.min(3,base+1);
    else if(e.accuracy<=.60)tier=Math.max(0,base-1);
   }
  }
  return {tier,label:labels[tier],...e,kind,base};
 }
 const filler=["ayer","mañana","también","nunca","siempre","pero","porque","aunque","entonces","todavía","aquí","allá","cerca","lejos","mucho","poco","muy","otro","otra","unos","unas","ellos","ellas","nosotros","usted","ustedes","tengo","tienes","tienen","estoy","estás","están","soy","somos","son","fui","fueron","vamos","van","hablo","hablas","hablan","comer","comemos","comen","comprar","compras","compra","casa","trabajo","libro","mesa","calle","parque","mercado","escuela","café"];
 const clean=s=>String(s).toLowerCase().normalize("NFC").replace(/[¿¡?!.,;:]/g,"");
 function distractors(words,tier,shuffle){
  const used=new Set(words.map(clean)),pool=[];
  const add=w=>{if(w&&!used.has(clean(w))){used.add(clean(w));pool.push(w);}};
  const confusions={soy:["estoy","es","son"],estoy:["soy","está","están"],es:["está","son","soy"],está:["es","están","estoy"],el:["la","los","un"],la:["el","las","una"],los:["las","el","unos"],las:["los","la","unas"],un:["una","el","unos"],una:["un","la","unas"],mi:["mis","tu","su"],me:["te","se","le"],te:["me","se","lo"],de:["a","en","por"],por:["para","con","a"],para:["por","con","de"],a:["en","de","por"],en:["a","con","de"],y:["o","pero","ni"],no:["sí","nunca"],ayer:["mañana","hoy"]};
  for(const w of words){const k=clean(w);for(const v of confusions[k]||[])add(v);}
  const near=shuffle(pool),extra=[];
  for(const w of shuffle(filler.slice())){const k=clean(w);if(k&&!used.has(k)){used.add(k);extra.push(w);}}
  const amount=[1,3,6,9][Math.max(0,Math.min(3,tier))];
  return [...near,...extra].slice(0,amount);
 }
 function sentenceBank(words,tier,shuffle){return [...words,...distractors(words,tier,shuffle)];}
 // Spanish speech approximation of the English name L (/ɛl/), not Spanish ele.
 const speechText=text=>String(text).replace(/\bL\b/g,"el").replace(/\bIsaiah\b/g,"Aisáia");
 const names=new Set(["Hannia","Lupe","Hoka","María","Abel","Pillo","Isaiah","Cruz","L"]);
 const tileLabel=(word,tier)=>{if(tier<2)return word;const w=String(word).replace(/[¿¡?!.,;:]/g,"");return names.has(w)?w:w.toLowerCase();};
 window.FacilAdaptive={speechText,tileLabel,levels,labels,skill,evidence,difficulty,sentenceBank};
})();

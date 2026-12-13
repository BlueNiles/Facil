/* Fácil 4.0 — offline-first arcade and the first three town missions.
   The course and XP ledger are intentionally independent from game results. */
(() => {
"use strict";
const GAMES=[
 {id:"memory",title:"Memory Match",icon:"🃏",color:"plum",desc:"Flip cards and pair pictures with Spanish words.",skill:"Vocabulary"},
 {id:"rush",title:"Word Rush",icon:"⚡",color:"amber",desc:"Race your own best score, or play without a timer.",skill:"Quick recall"},
 {id:"detective",title:"Spanish Detective",icon:"🔎",color:"blue",desc:"Follow Javier’s clues to find the missing objects.",skill:"Comprehension"},
 {id:"scramble",title:"Sentence Scramble",icon:"🧩",color:"green",desc:"Put Spanish words in the right order.",skill:"Sentence building"},
 {id:"taco",title:"Taco Shop",icon:"🌮",color:"coral",desc:"Listen to customer orders and prepare their food.",skill:"Listening"},
 {id:"showdown",title:"Spanish Showdown",icon:"🏆",color:"gold",desc:"A mixed round of vocabulary and phrases.",skill:"Mixed practice"}
];
const WORDS=[
 ["apple","la manzana","apple","🍎"],["bread","el pan","bread","🍞"],["cheese","el queso","cheese","🧀"],["milk","la leche","milk","🥛"],
 ["water","el agua","water","💧"],["rice","el arroz","rice","🍚"],["orange","la naranja","orange","🍊"],["egg","el huevo","egg","🥚"],
 ["banana","el plátano","banana","🍌"],["strawberry","la fresa","strawberry","🍓"],["door","la puerta","door","🚪"],["bed","la cama","bed","🛏️"],
 ["chair","la silla","chair","🪑"],["book","el libro","book","📕"],["pencil","el lápiz","pencil","✏️"],["backpack","la mochila","backpack","🎒"],
 ["key","la llave","key","🔑"],["coffee","el café","coffee","☕"],["taco","el taco","taco","🌮"],["suitcase","la maleta","suitcase","🧳"],
 ["passport","el pasaporte","passport","🛂"],["onion","la cebolla","onion","🧅"],["chili","el chile","chili pepper","🌶️"],["chicken","el pollo","chicken","🍗"]
].map(([id,es,en,icon])=>({id:"w-"+id,es,en,icon}));
const SENTENCES=[
 ["name","Me llamo Ana.","My name is Ana.","Start with Me llamo, then give the name."],
 ["coffee","Quisiera un café.","I would like a coffee.","Quisiera is a polite way to request something."],
 ["pencil","Necesito un lápiz.","I need a pencil.","Necesito + noun expresses what you need."],
 ["bathroom","¿Dónde está el baño?","Where is the bathroom?","Dónde asks where; use estar for location."],
 ["store","Voy al supermercado.","I am going to the supermarket.","Al = a + el."],
 ["tacos","Me gustan los tacos.","I like tacos.","Gustan agrees with the plural los tacos."],
 ["ticket","Necesito un boleto a Puebla.","I need a ticket to Puebla.","A Puebla gives the destination."],
 ["spanish","Quiero aprender español.","I want to learn Spanish.","Quiero + infinitive expresses a wish."],
 ["study","Voy a estudiar mañana.","I am going to study tomorrow.","Ir a + infinitive expresses a future plan."],
 ["work","Tengo que trabajar mañana.","I have to work tomorrow.","Tener que + infinitive expresses obligation."],
 ["past","Fui al supermercado.","I went to the supermarket.","Fui is the preterite of ir here."],
 ["keys","Busqué mis llaves.","I looked for my keys.","Busqué is the first-person preterite of buscar."],
 ["appointment","Quisiera hacer una cita.","I would like to make an appointment.","Quisiera + infinitive is a polite request."],
 ["date","Necesito cambiar la fecha.","I need to change the date.","Cambiar stays in the infinitive after necesito."],
 ["refund","Quisiera solicitar un reembolso.","I would like to request a refund.","Solicitar is a more formal way to ask for something."],
 ["call","Estaba en el mercado cuando me llamó Ana.","I was at the market when Ana called me.","Estaba sets the background; llamó is the completed event."]
].map(([id,es,en,why],i)=>({id:"s-"+id,es,en,why,advanced:i>=8}));
const CLUES=[
 ["table","Pon las llaves en la mesa.","Put the keys on the table.","Where should the keys go?",["On the table","In the bag","On the bed"],0],
 ["kitchen","Hay una silla en la cocina.","There is a chair in the kitchen.","Where is the chair?",["In the kitchen","In the bathroom","In the office"],0],
 ["bag","Necesito buscar la mochila.","I need to look for the backpack.","Which object is missing?",["Backpack","Passport","Pencil"],0],
 ["station","¿Dónde está la parada?","Where is the stop?","What place is being sought?",["The stop","The market","The pharmacy"],0],
 ["passport","Si fuera posible, me gustaría revisar el pasaporte.","If possible, I would like to check the passport.","Which document do you need?",["Passport","Receipt","Ticket"],1],
 ["market","Estaba en el mercado cuando me llamó Ana.","I was at the market when Ana called me.","Where was the speaker when Ana called?",["At the market","At the station","At the office"],1],
 ["flight","Tengo que buscar el vuelo antes de salir.","I have to look for the flight before leaving.","What should the speaker look up?",["The flight","The address","The appointment"],1],
 ["leak","Hay una fuga debajo del lavabo.","There is a leak under the sink.","Where is the leak?",["Under the sink","Above the sink","Next to the door"],1]
].map(([id,es,en,prompt,options,advanced])=>({id:"d-"+id,es,en,prompt,options,answer:options[0],advanced:!!advanced}));
const ORDERS=[
 ["coffee","Quisiera un café.","I would like a coffee.",["coffee"],["taco","water"]],
 ["two","Dos tacos, por favor.","Two tacos, please.",["two tacos"],["one taco","three tacos"]],
 ["onion","Quisiera tacos sin cebolla.","I would like tacos without onion.",["tacos without onion"],["tacos with onion","coffee"]],
 ["salsa","Con poquita salsa, gracias.","With a little salsa, thanks.",["a little salsa"],["no salsa","lots of salsa"]],
 ["cheese","Quiero comprar el queso.","I want to buy the cheese.",["cheese"],["milk","bread"]],
 ["tortillas","¿Me da un kilo de tortillas?","Could you give me a kilo of tortillas?",["1 kg tortillas"],["2 kg tortillas","1 kg rice"]],
 ["chicken","¿Podría comprar el pollo, por favor?","Could I buy the chicken, please?",["chicken"],["fish","beef"]],
 ["salsa2","Quiero comprar la salsa.","I want to buy the salsa.",["salsa"],["water","onion"]]
].map(([id,es,en,items,other],i)=>({id:"t-"+id,es,en,answer:items[0],options:[...items,...other],advanced:i>=4}));
const MENU_ICONS={"taco plate":"🌮🌮","coffee":"☕","taco":"🌮","water":"💧","one taco":"🌮","two tacos":"🌮🌮","three tacos":"🌮🌮🌮","tacos without onion":"🌮","tacos with onion":"🌮🧅","a little salsa":"🥄","no salsa":"◯","lots of salsa":"🥣","cheese":"🧀","milk":"🥛","bread":"🍞","1 kg tortillas":"🫓","2 kg tortillas":"🫓","1 kg rice":"🍚","chicken":"🍗","fish":"🐟","beef":"🥩","salsa":"🥣","onion":"🧅"};
const TOWN=[
 {id:"plaza",name:"Plaza",es:"La plaza",icon:"⛲",game:"detective",desc:"Find the missing objects by following Javier’s clues."},
 {id:"taqueria",name:"Taquería",es:"La taquería",icon:"🌮",game:"taco",desc:"Help at the food stand and complete customer orders."},
 {id:"cafe",name:"Café",es:"El café",icon:"☕",game:"scramble",desc:"Build useful phrases for speaking with people in town."}
];
const ALL=[...WORDS,...SENTENCES,...CLUES,...ORDERS], IDs=new Set(ALL.map(x=>x.id)), gameIDs=new Set(GAMES.map(x=>x.id)), townIDs=new Set(TOWN.map(x=>x.id));
const n=(v,max=1000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
const blank=()=>({records:{},words:{},stamps:[]});
function clean(raw){
 const out=blank();if(!obj(raw))return out;
 for(const [id,r] of Object.entries(obj(raw.records)?raw.records:{}))if(gameIDs.has(id)&&obj(r)&&n(r.played)&&n(r.best,100)&&n(r.correct)&&n(r.attempts)&&r.correct<=r.attempts)out.records[id]={played:r.played,best:r.best,correct:r.correct,attempts:r.attempts,bestTimed:n(r.bestTimed,10)?r.bestTimed:0};
 for(const [id,r] of Object.entries(obj(raw.words)?raw.words:{}))if(IDs.has(id)&&obj(r)&&n(r.correct)&&n(r.attempts)&&r.correct<=r.attempts)out.words[id]={correct:r.correct,attempts:r.attempts};
 if(Array.isArray(raw.stamps))for(const m of TOWN){if(raw.stamps.includes(m.id)&&out.stamps.length===TOWN.indexOf(m))out.stamps.push(m.id);else break;}
 return out;
}
function valid(raw){if(!obj(raw)||!obj(raw.records)||!obj(raw.words)||!Array.isArray(raw.stamps))return false;const c=clean(raw);return Object.keys(raw).length===3&&Object.keys(c.records).length===Object.keys(raw.records).length&&Object.keys(c.words).length===Object.keys(raw.words).length&&c.stamps.length===raw.stamps.length&&c.stamps.every((s,i)=>s===raw.stamps[i]);}
const bump=(v,plus=1)=>Math.min(1000000,(v||0)+plus);
function prioritize(pool,stats,shuffle){
 return shuffle(pool.slice()).sort((a,b)=>{const x=stats[a.id],y=stats[b.id];const weight=r=>r?2*(r.attempts-r.correct)-r.correct*.3:1;return weight(y)-weight(x);});
}
const wordChoices=(q,pool,shuffle,count)=>shuffle([q,...shuffle(pool.filter(x=>x.id!==q.id)).slice(0,count-1)]);
function normalize(s){return String(s).normalize("NFC").toLowerCase().replace(/^[¿¡]+|[?.!,;:]+$/gu,"").replace(/\s+/g," ").trim();}
function acceptedSentence(q,answer){return normalize(answer)===normalize(q.es);}
function audioTargets(){return [...new Set(ALL.map(x=>x.es))];}
function create({e,render,getProgress,save,markStudyDay,shuffle,getLevel,experience,adventure,todayKey}){
 let mode="arcade",session=null,last=null,setup=false,levelOverride=null,timed=false,clock=null,started=0,audioToken=0,audioTimer=null;
 document.addEventListener?.("visibilitychange",()=>{if(clock!==null)started=Date.now();});
 const stats=()=>{const p=getProgress();return p.arcade??=blank();};
 const level=()=>levelOverride||(["B1","B2","C1","C2"].includes(getLevel())?"challenge":"starter");
 const stopAudio=()=>{audioToken++;if(audioTimer!==null)clearTimeout(audioTimer);audioTimer=null;experience.leavePage();};
 function stopClock(){if(clock!==null)clearInterval(clock);clock=null;started=0;}
 function leave(){stopClock();stopAudio();}
 function reset(){leave();session=null;last=null;setup=false;mode="arcade";levelOverride=null;timed=false;}
 const percent=(c,a)=>a?Math.round(c/a*100):0;
 const game=id=>GAMES.find(g=>g.id===id);
 const mission=id=>TOWN.find(m=>m.id===id);
 const unlock=m=>TOWN.indexOf(m)<=stats().stamps.length;
 const attr=(action,value)=>`data-action="arcade-${action}"${value==null?"":` data-value="${e(value)}"`}`;
 const btn=(label,action,value,cls="secondary-button",extra="")=>`<button type="button" class="${cls}" ${attr(action,value)} ${extra}>${label}</button>`;
 const listen=es=>btn("🔊","audio",es,"arcade-audio",`aria-label="Hear Javier: ${e(es)}" lang="es-MX"`);
 function callout(){return `<button class="arcade-home" data-page="arcade"><span class="arcade-home-icon" aria-hidden="true">🎮</span><span><strong>Play &amp; explore</strong><small>Six games, a town to explore and virtual rewards</small></span><span aria-hidden="true">→</span></button>`;}
 function catalog(){
  const p=stats(),resume=session&&!session.finished;
  return `<section class="page arcade-page"><header class="arcade-heading"><div><p class="eyebrow">Fácil Play</p><h1>Ready to play?</h1><p>Build your Spanish with quick games and real-life missions.</p></div><div class="arcade-passport" aria-label="${p.stamps.length} of ${TOWN.length} passport stamps">✦ <strong>${p.stamps.length}/${TOWN.length}</strong><small>Classic stamps</small></div></header>
  <div class="arcade-tabs" aria-label="Play area">${btn("Game arcade","tab","arcade",mode==="arcade"?"primary-button":"secondary-button",`aria-pressed="${mode==="arcade"}"`)}${btn("Explore town","tab","town",mode==="town"?"primary-button":"secondary-button",`aria-pressed="${mode==="town"}"`)}</div>
  ${resume?`<div class="arcade-resume"><div><strong>Continue ${e(game(session.id).title)}</strong><small>Your current round is paused.</small></div>${btn("Resume","resume",null,"primary-button")}</div>`:""}
  ${mode==="town"?(adventure?.map()||"")+townPage():`<div class="world-gateway"><div><strong>Mi Mundo</strong><small>Meet your neighbors, work, play and discover Spanish</small></div><button class="primary-button" data-page="mundo">Visit Mi Mundo →</button></div><div class="world-gateway"><div><strong>Explore México</strong><small>Visit Chihuahua, the hospital, your home and more</small></div><button class="primary-button" data-page="world">Explore Mexico →</button></div><div class="arcade-settings"><div><strong>Game difficulty</strong><small>Missed items return in future rounds.</small></div><div class="arcade-levels">${["starter","challenge"].map(x=>btn(x==="starter"?"Starter":"Challenge","level",x,level()===x?"primary-button":"secondary-button",`aria-pressed="${level()===x}"`)).join("")}</div></div>
  <div class="arcade-grid">${GAMES.map(g=>{const r=p.records[g.id];return `<article class="arcade-game arcade-${g.color}"><div class="arcade-art" aria-hidden="true"><span>${g.icon}</span></div><div class="arcade-game-info"><span class="arcade-skill">${e(g.skill)}</span><h2>${e(g.title)}</h2><p>${e(g.desc)}</p><small>${r?.played?`Best ${r.best}% · ${r.played} rounds${g.id==="rush"&&r.bestTimed?" · timed best "+r.bestTimed:""}`:"No rounds played yet"}</small>${btn("Play","start",g.id,"primary-button",`aria-label="Play ${e(g.title)}"`)}</div></article>`;}).join("")}</div>`}</section>`;
 }
 function townPage(){const stamp=stats().stamps;return `<div class="arcade-town"><header><div><h2>Classic town missions</h2><p>Visit three places in your first Mexican town. Earn a stamp with 75% or better in each mission.</p></div><span aria-hidden="true">🇲🇽</span></header><div class="arcade-town-road">${TOWN.map((m,i)=>`<article class="arcade-stop ${stamp.includes(m.id)?"stamped":""}"><div class="arcade-stop-art" aria-hidden="true">${m.icon}</div><div><small>${stamp.includes(m.id)?"Stamp earned":unlock(m)?"Mission ready":"Finish the previous mission"}</small><h3 lang="es-MX">${e(m.es)}</h3><p>${e(m.desc)}</p></div>${btn(stamp.includes(m.id)?"Revisit":unlock(m)?"Visit":"Locked","mission",m.id,"secondary-button",unlock(m)?"":"disabled")}</article>`).join("")}</div></div>`;}
 function start(id,missionID=null,retry=null){
  if(!gameIDs.has(id))return;
  if(missionID&&(!mission(missionID)||!unlock(mission(missionID))||mission(missionID).game!==id))return;
  leave();setup=false;const challenge=level()==="challenge",s=stats().words;
  const base=id==="detective"?CLUES:id==="taco"?ORDERS:id==="scramble"?SENTENCES:WORDS;
  let pool=base.filter(q=>!Object.hasOwn(q,"advanced")||challenge===!!q.advanced);
  if(id==="showdown")pool=[...WORDS,...SENTENCES.filter(q=>challenge===q.advanced),...CLUES.filter(q=>challenge===q.advanced)];
  if(missionID)pool=base.filter(q=>!q.advanced);
  if(retry?.length)pool=retry.filter(q=>pool.some(p=>p.id===q.id));
  const count=id==="memory"?(challenge?6:4):id==="rush"?10:missionID?4:6;
  const ordered=prioritize(pool,s,shuffle);if(window.FacilAdventure&&adventure&&!retry)ordered.sort((a,b)=>window.FacilAdventure.priority(getProgress(),window.FacilAdventure.topicOf(b))-window.FacilAdventure.priority(getProgress(),window.FacilAdventure.topicOf(a)));const questions=ordered.slice(0,count);
  if(!questions.length)return;
  session={id,mission:missionID,questions,index:0,correct:0,attempts:0,missed:new Set(),feedback:null,finished:false,paused:false,selected:[],matched:new Set(),cards:[],wrongPair:false,remaining:id==="rush"&&timed?45:null,tiles:[],options:[],transcript:false};
  if(id==="memory")session.cards=shuffle(questions.flatMap(q=>[{q,kind:"picture"},{q,kind:"word"}]));
  else prepareQuestion();last=null;render();if(session.remaining!==null)startClock();focusHeading();
 }
 const focusHeading=()=>document.querySelector("#arcade-question")?.focus({preventScroll:true});
 function prepareQuestion(){
  const s=session,q=s.questions[s.index];s.feedback=null;s.selected=[];s.transcript=false;
  s.tiles=s.id==="scramble"?shuffle(q.es.replace(/^[¿¡]|[?.!,;:]$/gu,"").split(" ").map((word,i)=>({word,i}))):[];
  if(s.tiles.length>1&&s.tiles.every((x,i)=>x.i===i))s.tiles.push(s.tiles.shift());
  if(s.id==="taco"){s.tray=[];s.required=q.id==="t-two"?["taco","taco"]:q.id==="t-onion"?["taco plate"]: [q.answer];s.options=shuffle(q.id==="t-two"?["taco","water","coffee"]:q.id==="t-onion"?["taco plate","onion","coffee"]:q.options.slice());}
  else if(q.options)s.options=shuffle(q.options.slice());
  else if(q.id.startsWith("w-"))s.options=wordChoices(q,WORDS,shuffle,level()==="challenge"?4:3).map(x=>x.en);
  else s.options=shuffle([q,...shuffle(SENTENCES.filter(x=>x.id!==q.id)).slice(0,2)]).map(x=>x.en);
 }
 function record(q,correct){
  const s=session,p=stats();s.attempts++;s.correct+=Number(correct);if(!correct)s.missed.add(q.id);
  const r=p.words[q.id]||{correct:0,attempts:0};r.attempts=bump(r.attempts);r.correct=Math.min(r.attempts,bump(r.correct,Number(correct)));p.words[q.id]=r;save();
 }
 function finish(){
  const s=session;if(!s||s.finished)return;leave();s.finished=true;const p=stats(),score=percent(s.correct,s.attempts),r=p.records[s.id]||{played:0,best:0,correct:0,attempts:0};
  if(s.id==="rush"&&s.remaining!==null)r.bestTimed=Math.max(r.bestTimed||0,s.correct);r.bestTimed??=0;r.played=bump(r.played);r.best=Math.max(r.best,score);r.attempts=bump(r.attempts,s.attempts);r.correct=Math.min(r.attempts,bump(r.correct,s.correct));p.records[s.id]=r;
  const earned=!!(s.mission&&s.index>=s.questions.length&&score>=75&&!p.stamps.includes(s.mission)&&unlock(mission(s.mission)));if(earned)p.stamps.push(s.mission);
  last={id:s.id,mission:s.mission,correct:s.correct,attempts:s.attempts,score,earned,missed:s.questions.filter(q=>s.missed.has(q.id)),review:s.questions,completed:s.id==="memory"?s.matched.size===s.questions.length:s.index>=s.questions.length};
  if(s.attempts)markStudyDay(false);if(adventure&&todayKey)window.FacilAdventure.recordGame(getProgress(),s.correct,todayKey());save();render();focusHeading();
 }
 function answer(value){
  const s=session;if(!s||s.feedback||s.finished||s.paused)return;const q=s.questions[s.index];let correct;
  if(s.id==="scramble"){if(s.selected.length!==s.tiles.length)return;correct=acceptedSentence(q,s.selected.map(i=>s.tiles[i].word).join(" "));}
  else if(s.id==="taco"){if(!s.tray.length)return;correct=JSON.stringify(s.tray.slice().sort())===JSON.stringify(s.required.slice().sort());value=s.tray.join(", ");}
  else{if(!s.options.includes(value))return;correct=value===(q.answer||q.en);}
  stopAudio();record(q,correct);s.feedback={correct,choice:value};render();document.querySelector("#arcade-feedback")?.focus({preventScroll:true});
 }
 function next(){const s=session;if(!s?.feedback||s.finished)return;stopAudio();s.index++;if(s.index>=s.questions.length){finish();return;}prepareQuestion();render();focusHeading();}
 function focusControl(selector){document.querySelector(selector)?.focus({preventScroll:true});}
 function flip(i){
  const s=session;if(s?.id!=="memory"||s.finished||s.paused||s.selected.length>=2||!Number.isInteger(i)||!s.cards[i]||s.selected.includes(i)||s.matched.has(s.cards[i].q.id))return;
  s.selected.push(i);
  if(s.selected.length===2){const [a,b]=s.selected.map(x=>s.cards[x]);const correct=a.q.id===b.q.id;s.wrongPair=!correct;record(a.q,correct);if(correct){s.matched.add(a.q.id);s.selected=[];s.index=s.matched.size;} }
  render();if(s.matched.size===s.questions.length)finish();else focusControl(s.wrongPair?'[data-action="arcade-flip-back"]':'.arcade-flip:not(:disabled)');
 }
 function startClock(){
  stopClock();if(!session||session.remaining===null||session.finished||session.paused)return;started=Date.now();clock=setInterval(()=>{
   const s=session;if(!s||s.finished||s.paused){stopClock();return;}const now=Date.now();
   if(document.hidden){started=now;return;}
   const seconds=Math.floor((now-started)/1000);if(seconds<1)return;started+=seconds*1000;s.remaining=Math.max(0,s.remaining-seconds);
   const node=document.querySelector("#arcade-clock");if(node)node.textContent=s.remaining+"s";if(!s.remaining){if(s.feedback)s.index++;finish();}
  },200);
 }
 function pause(){if(!session||session.finished)return;leave();session.paused=true;render();}
 function resume(){if(!session||session.finished)return;session.paused=false;render();startClock();focusHeading();}
 function feedback(q){const f=session.feedback;if(!f)return "";return `<div tabindex="-1" id="arcade-feedback" class="arcade-feedback ${f.correct?"good":"miss"}"><strong>${f.correct?"¡Bien hecho!":"Keep practicing!"}</strong><div class="arcade-model"><span lang="es-MX">${e(q.es)}</span>${listen(q.es)}</div><p>${e(q.en)}${q.why?" · "+e(q.why):""}</p>${btn(session.index+1===session.questions.length?"See results":"Next","next",null,"primary-button")}</div>`;}
 function memory(){const s=session;return `<h2 id="arcade-question" tabindex="-1">Find the matching pairs</h2><p>Flip one picture and its Spanish word. You can try again without losing the round.</p><div class="arcade-memory">${s.cards.map((c,i)=>{const match=s.matched.has(c.q.id),open=match||s.selected.includes(i);return `<button type="button" class="arcade-flip ${match?"matched":open?"flipped":""}" ${attr("flip",i)} aria-label="${open?e(c.kind==="picture"?c.q.en+" picture":c.q.es):"Flip card "+(i+1)}" ${match||s.selected.includes(i)||s.selected.length===2?"disabled":""}>${open?c.kind==="picture"?`<span class="arcade-picture" aria-hidden="true">${c.q.icon}</span><small>${e(c.q.en)}</small>`:`<span lang="es-MX">${e(c.q.es)}</span>`:"?"}</button>`;}).join("")}</div><div class="arcade-memory-result" aria-live="polite">${s.wrongPair?`<p>Not a pair. Try another match.</p>${btn("Flip back","flip-back",null,"primary-button")}`:`<p>${s.matched.size} / ${s.questions.length} pairs found</p>`}</div><div class="arcade-matched-list">${s.questions.filter(q=>s.matched.has(q.id)).map(q=>`<span>${e(q.es)} ${listen(q.es)}</span>`).join("")}</div>`;}
 function question(){
  const s=session,q=s.questions[s.index];const isOrder=s.id==="taco",isClue=s.id==="detective"||q.id.startsWith("d-"),isBuild=s.id==="scramble";
  const prompt=isBuild?"Build the Spanish sentence":isOrder?"Prepare the order":isClue?q.prompt:"Choose the meaning";
  const audioOnly=isOrder||isClue;
  return `<h2 id="arcade-question" tabindex="-1">${e(prompt)}</h2>${audioOnly?`<div class="arcade-dialog"><div class="arcade-javier">${experience.teacher("thinking",false,false)}</div><div class="arcade-clue"><button class="arcade-listen" ${attr("audio",q.es)} aria-label="Hear Javier’s ${isOrder?"order":"clue"}">🔊 Hear ${isOrder?"order":"clue"}</button>${s.transcript||s.feedback?`<p lang="es-MX">${e(q.es)}</p>`:`<button class="text-button" ${attr("transcript")}>Read Spanish instead</button>`}</div></div>`:`<div class="arcade-prompt">${isBuild?`<span>${e(q.en)}</span>`:`<span lang="es-MX">${e(q.es)}</span>${listen(q.es)}`}</div>`}
  ${isBuild?`<p class="muted">Use every tile to rebuild the model sentence. Tap a selected tile to move it back.</p><div class="arcade-build" aria-label="Your sentence">${s.selected.map(i=>btn(e(s.tiles[i].word),"remove",i,"word-tile",s.feedback?"disabled":"")).join("")||"<span class='muted'>Your sentence</span>"}</div><div class="arcade-bank">${s.tiles.map((t,i)=>btn(e(t.word),"tile",i,"word-tile",s.selected.includes(i)||s.feedback?"disabled":"")).join("")}</div>${!s.feedback?btn("Check","answer","build","primary-button",s.selected.length!==s.tiles.length?"disabled":""):""}` :isOrder?`<div class="arcade-tray"><strong>Order tray</strong><div>${s.tray.map((v,i)=>btn((MENU_ICONS[v]||"🍽️")+" "+e(v),"tray-remove",i,"word-tile",s.feedback?"disabled":"")).join("")||'<span class="muted">Add items from the menu</span>'}</div></div><div class="arcade-options arcade-menu">${s.options.map(v=>btn(`<span class="arcade-menu-icon" aria-hidden="true">${MENU_ICONS[v]||"🍽️"}</span>`+e(v),"tray-add",v,"arcade-option",s.feedback||s.tray.length>=4?"disabled":"")).join("")}</div>${!s.feedback?btn("Serve order","answer","serve","primary-button",s.tray.length?"":"disabled"):""}`:`<div class="arcade-options">${s.options.map(v=>btn(e(v),"answer",v,"arcade-option"+(s.feedback&&v===(q.answer||q.en)?" right":s.feedback&&s.feedback.choice===v?" wrong":""),s.feedback?"disabled":"")).join("")}</div>`}
  ${feedback(q)}`;
 }
 function active(){const s=session,g=game(s.id);return `<section class="page arcade-page arcade-active"><header class="arcade-round-head">${btn("← Games","back",null,"text-button")}<strong>${e(g.title)}</strong>${s.remaining!==null?`<span id="arcade-clock" aria-label="Seconds remaining">${s.remaining}s</span>`:`<span>${s.index}/${s.questions.length}</span>`}</header><progress class="arcade-progress" value="${s.index}" max="${s.questions.length}" aria-label="Game progress"></progress><div class="arcade-board">${s.id==="memory"?memory():question()}<p id="arcade-audio-note" class="arcade-audio-note" role="status"></p></div></section>`;}
 function result(){return `<section class="page arcade-page arcade-results"><div class="arcade-result-art" aria-hidden="true">${last.earned?"✦":last.score>=75?"🏆":"🎮"}</div><h1 id="arcade-question" tabindex="-1">${last.earned?"Passport stamp earned!":last.completed?"Round complete!":"Time is up!"}</h1><p>${e(game(last.id).title)} · ${last.correct} correct of ${last.attempts} attempts</p><div class="arcade-score">${last.score}%</div>${last.missed.length?`<div class="arcade-review"><h2>Practice these again</h2>${last.missed.map(q=>`<div><span><strong lang="es-MX">${e(q.es)}</strong><small>${e(q.en)}</small></span>${listen(q.es)}</div>`).join("")}</div>`:"<p>Great work! Try another round to keep building recall.</p>"}<details class="arcade-review"><summary>Review all Spanish from this round</summary>${last.review.map(q=>`<div><span><strong lang="es-MX">${e(q.es)}</strong><small>${e(q.en)}</small></span>${listen(q.es)}</div>`).join("")}</details><div class="arcade-result-actions">${btn("Play again","again",null,"primary-button")}${last.missed.length?btn("Practice missed items","retry"):""}${btn(last.mission?"Return to town":"All games","back")}</div><p id="arcade-audio-note" role="status" class="arcade-audio-note"></p></section>`;}
 function page(){return setup?rushSetup():last?result():session&&!session.paused&&!session.finished?active():catalog();}
 function playAudio(es){
  if(!audioTargets().includes(es))return;
  stopAudio();const token=audioToken,note=document.querySelector("#arcade-audio-note");if(note)note.textContent="";
  const started=()=>{if(token!==audioToken)return;if(audioTimer!==null)clearTimeout(audioTimer);audioTimer=null;};
  // Reuse the exact/normalized centralized recorded-only path. Never generate or use a device voice.
  audioTimer=setTimeout(()=>{if(token!==audioToken)return;const node=document.querySelector("#arcade-audio-note");if(node)node.textContent="Javier recording unavailable. You can keep playing with the written Spanish.";audioTimer=null;},11000);
  void experience.speakLesson(es,1,false,true,false,false,started);
 }
 function handle(action,d){
  if(!action.startsWith("arcade-"))return false;
  const a=action.slice(7),v=d.value,s=session;
  if(a==="audio"){playAudio(v);return true;}
  if(a==="tab"){if(["arcade","town"].includes(v)){mode=v;last=null;render();}return true;}
  if(a==="level"){if(["starter","challenge"].includes(v)){levelOverride=v;render();}return true;}
  if(a==="start"){if(!gameIDs.has(v))return true;if(s&&!s.finished&&!confirm("Start a new round? Your paused round will be replaced."))return true;if(v==="rush"){leave();timed=false;session=null;last=null;setup=true;mode="arcade";render();}else start(v);return true;}
  if(a==="rush-timed"||a==="rush-untimed"){timed=a==="rush-timed";start("rush");return true;}
  if(a==="mission"){const m=mission(v);if(m&&unlock(m)){if(s&&!s.finished&&!confirm("Start this mission? Your paused round will be replaced."))return true;mode="town";start(m.game,m.id);}return true;}
  if(a==="resume"){resume();return true;}
  if(a==="back"){setup=false;leave();if(s&&!s.finished)s.paused=true;last=null;if(s?.finished)session=null;render();return true;}
  if(a==="again"&&last){start(last.id,last.mission);return true;}
  if(a==="retry"&&last){start(last.id,null,last.missed);return true;}
  if(!s||s.finished||s.paused)return true;
  if(a==="flip"){flip(Number(v));return true;}
  if(a==="flip-back"&&s.wrongPair){s.selected=[];s.wrongPair=false;render();focusControl('.arcade-flip:not(:disabled)');return true;}
  if(a==="transcript"){s.transcript=true;render();return true;}
  if(a==="tray-add"&&s.id==="taco"&&!s.feedback&&s.tray.length<4&&s.options.includes(v)){s.tray.push(v);render();focusControl('.arcade-menu button:not(:disabled), [data-action="arcade-answer"]:not(:disabled)');return true;}
  if(a==="tray-remove"&&s.id==="taco"&&!s.feedback&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<s.tray.length){s.tray.splice(Number(v),1);render();return true;}
  if(a==="tile"&&!s.feedback&&s.id==="scramble"&&Number.isInteger(Number(v))&&s.tiles[Number(v)]&&!s.selected.includes(Number(v))){s.selected.push(Number(v));render();focusControl('.arcade-bank button:not(:disabled), [data-action="arcade-answer"]:not(:disabled)');return true;}
  if(a==="remove"&&!s.feedback&&s.id==="scramble"){s.selected=s.selected.filter(i=>i!==Number(v));render();return true;}
  if(a==="answer"){answer(v);return true;}
  if(a==="next"){next();return true;}
  return true;
 }
 function rushSetup(){return `<section class="page arcade-page"><div class="arcade-board"><h1>⚡ Word Rush</h1><p>Choose quick Spanish meanings. The timed round lasts 45 seconds; the untimed round lets you focus on recall.</p><div class="arcade-result-actions">${btn("45-second challenge","rush-timed",null,"primary-button")}${btn("No timer","rush-untimed")}${btn("Back to games","back")}</div></div></section>`;}
 return {page,handle,leave:()=>{leave();if(session&&!session.finished)session.paused=true;},reset,callout};
}
window.FacilArcade={create,clean,valid,blank,prioritize,acceptedSentence,audioTargets,GAMES,WORDS,SENTENCES,CLUES,ORDERS,TOWN};
})();

/* Fácil 0.3 — native Mexican Spanish conjugations; five subject groups, no vosotros. */
(() => {
"use strict";
const subjects=[["Yo","I"],["Tú","you (informal)"],["Él / Ella / Usted","he / she / you (formal)"],["Nosotros / Nosotras","we"],["Ellos / Ellas / Ustedes","they / you all"]];
const rows=[
["hablar","to speak"],["comer","to eat"],["vivir","to live"],["estudiar","to study"],["aprender","to learn"],["escribir","to write",null,null,null,null,"escrito"],["trabajar","to work"],["escuchar","to listen"],["cocinar","to cook"],["caminar","to walk"],["viajar","to travel"],["comprar","to buy"],["vender","to sell"],["beber","to drink"],["recibir","to receive"],["decidir","to decide"],["abrir","to open",null,null,null,null,"abierto"],["subir","to go up"],["bajar","to go down"],["buscar","to look for"],["llegar","to arrive"],["empezar","to begin","empiezo empiezas empieza empezamos empiezan",null,null,"empiece empieces empiece empecemos empiecen"],["pagar","to pay"],["practicar","to practice"],["necesitar","to need"],["ayudar","to help"],["mirar","to look at"],["tomar","to take / drink"],
["ser","to be (identity)","soy eres es somos son","fui fuiste fue fuimos fueron",null,"sea seas sea seamos sean",null,"era eras era éramos eran"],
["estar","to be (state/location)","estoy estás está estamos están","estuve estuviste estuvo estuvimos estuvieron",null,"esté estés esté estemos estén"],
["tener","to have","tengo tienes tiene tenemos tienen","tuve tuviste tuvo tuvimos tuvieron","tendr","tenga tengas tenga tengamos tengan"],
["querer","to want / love","quiero quieres quiere queremos quieren","quise quisiste quiso quisimos quisieron","querr","quiera quieras quiera queramos quieran"],
["hacer","to do / make","hago haces hace hacemos hacen","hice hiciste hizo hicimos hicieron","har","haga hagas haga hagamos hagan","hecho"],
["ir","to go","voy vas va vamos van","fui fuiste fue fuimos fueron",null,"vaya vayas vaya vayamos vayan",null,"iba ibas iba íbamos iban"],
["poder","to be able to","puedo puedes puede podemos pueden","pude pudiste pudo pudimos pudieron","podr","pueda puedas pueda podamos puedan"],
["salir","to leave","salgo sales sale salimos salen",null,"saldr","salga salgas salga salgamos salgan"],
["venir","to come","vengo vienes viene venimos vienen","vine viniste vino vinimos vinieron","vendr","venga vengas venga vengamos vengan"],
["decir","to say","digo dices dice decimos dicen","dije dijiste dijo dijimos dijeron","dir","diga digas diga digamos digan","dicho"],
["conocer","to know / meet","conozco conoces conoce conocemos conocen",null,null,"conozca conozcas conozca conozcamos conozcan"],
["saber","to know a fact","sé sabes sabe sabemos saben","supe supiste supo supimos supieron","sabr","sepa sepas sepa sepamos sepan"],
["dar","to give","doy das da damos dan","di diste dio dimos dieron",null,"dé des dé demos den"],
["ver","to see","veo ves ve vemos ven","vi viste vio vimos vieron",null,"vea veas vea veamos vean","visto","veía veías veía veíamos veían"],
["poner","to put","pongo pones pone ponemos ponen","puse pusiste puso pusimos pusieron","pondr","ponga pongas ponga pongamos pongan","puesto"],
["traer","to bring","traigo traes trae traemos traen","traje trajiste trajo trajimos trajeron",null,"traiga traigas traiga traigamos traigan","traído"],
["dormir","to sleep","duermo duermes duerme dormimos duermen","dormí dormiste durmió dormimos durmieron",null,"duerma duermas duerma durmamos duerman"],
["pedir","to ask for","pido pides pide pedimos piden","pedí pediste pidió pedimos pidieron",null,"pida pidas pida pidamos pidan"],
["sentir","to feel","siento sientes siente sentimos sienten","sentí sentiste sintió sentimos sintieron",null,"sienta sientas sienta sintamos sientan"],
["pensar","to think","pienso piensas piensa pensamos piensan",null,null,"piense pienses piense pensemos piensen"],
["volver","to return","vuelvo vuelves vuelve volvemos vuelven",null,null,"vuelva vuelvas vuelva volvamos vuelvan","vuelto"],
["leer","to read",null,"leí leíste leyó leímos leyeron",null,null,"leído"],
["oír","to hear","oigo oyes oye oímos oyen","oí oíste oyó oímos oyeron","oir","oiga oigas oiga oigamos oigan","oído"],
["creer","to believe",null,"creí creíste creyó creímos creyeron",null,null,"creído"],
["construir","to build","construyo construyes construye construimos construyen","construí construiste construyó construimos construyeron",null,"construya construyas construya construyamos construyan"],
["entender","to understand","entiendo entiendes entiende entendemos entienden",null,null,"entienda entiendas entienda entendamos entiendan"]
];
const tenseData=[
["present","Present","A1","Habits, facts and current states.","Todos los días estudio.","Every day I study."],
["preterite","Preterite","A2","Completed past events with a defined endpoint.","Ayer estudié.","Yesterday I studied."],
["imperfect","Imperfect","A2","Past habits, background descriptions and ongoing situations.","De niña estudiaba por la tarde.","As a child I used to study in the afternoon."],
["future","Future","A2","Future actions, predictions or conjecture.","Mañana estudiaré.","Tomorrow I will study."],
["conditional","Conditional","B1","Hypothetical actions and polite requests.","Estudiaría más si tuviera tiempo.","I would study more if I had time."],
["perfect","Present perfect","A2","Past events connected with the present; haber + participle.","He estudiado mucho hoy.","I have studied a lot today."],
["pluperfect","Past perfect","B1","An action already completed before another past event.","Ya había estudiado cuando llegaste.","I had already studied when you arrived."],
["subjunctive","Present subjunctive","B1/B2","Wishes, recommendations, uncertainty and some dependent clauses.","Espero que estudies.","I hope you study."],
["imperfectSubj","Imperfect subjunctive (-ra)","B2","Past-context wishes and hypothetical conditions.","Si estudiara más, aprendería más.","If I studied more, I would learn more."],
["futurePerfect","Future perfect","B2","Completion by a future point or conjecture about a past event.","Para mañana habré estudiado.","By tomorrow I will have studied."]
];
const end=(stem,list)=>list.split(" ").map(x=>stem+x), split=s=>s?s.split(" "):null;
const verbs=rows.map(r=>({infinitive:r[0],meaning:r[1],type:(r[2]||r[3]||r[4]||r[5]||r[6]||r[7]||/(car|gar|zar)$/.test(r[0]))?"Irregular / spelling change":r[0].slice(-2).toUpperCase(),p:split(r[2]),pr:split(r[3]),f:r[4],s:split(r[5]),part:r[6],imp:split(r[7])}));
const accents={"a":"á","e":"é","i":"í","o":"ó","u":"ú"};
function accentLastVowel(s){return s.replace(/[aeiou](?!.*[aeiou])/,(c)=>accents[c]);}
function forms(v,t){const inf=v.infinitive,stem=inf.slice(0,-2),kind=inf.slice(-2),ar=kind==="ar";let base;
 switch(t){
 case "present":return v.p||end(stem,ar?"o as a amos an":kind==="er"?"o es e emos en":"o es e imos en");
 case "preterite":{let f=v.pr||end(stem,ar?"é aste ó amos aron":"í iste ió imos ieron");if(!v.pr){if(inf.endsWith("car"))f[0]=stem.slice(0,-1)+"qué";if(inf.endsWith("gar"))f[0]=stem+"ué";if(inf.endsWith("zar"))f[0]=stem.slice(0,-1)+"cé";}if(inf==="empezar")f[0]="empecé";return f;}
 case "imperfect":return v.imp||end(stem,ar?"aba abas aba ábamos aban":"ía ías ía íamos ían");
 case "future":return end(v.f||inf,"é ás á emos án");
 case "conditional":return end(v.f||inf,"ía ías ía íamos ían");
 case "subjunctive":{if(v.s)return v.s;let st=stem;if(ar&&inf.endsWith("car"))st=stem.slice(0,-1)+"qu";if(ar&&inf.endsWith("gar"))st=stem+"u";if(ar&&inf.endsWith("zar"))st=stem.slice(0,-1)+"c";return end(st,ar?"e es e emos en":"a as a amos an");}
 case "imperfectSubj":base=forms(v,"preterite")[4].slice(0,-3);return [base+"ra",base+"ras",base+"ra",accentLastVowel(base)+"ramos",base+"ran"];
 case "perfect":case "pluperfect":case "futurePerfect":{const aux=t==="perfect"?"he has ha hemos han":t==="pluperfect"?"había habías había habíamos habían":"habré habrás habrá habremos habrán";const part=v.part||stem+(ar?"ado":"ido");return aux.split(" ").map(x=>x+" "+part);}
 default:return [];
 }}
verbs.forEach(v=>v.forms=forms(v,"present"));
const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
const state={verbIndex:0,subjectIndex:0,tense:"present",filter:"all",level:"all",mode:"choice",score:Number(load("facil_conj_score",0)),attempts:Number(load("facil_conj_attempts",0)),feedback:"",selected:"",showTable:false,options:null,asked:new Set()};
const curr=()=>verbs[state.verbIndex],tInfo=()=>tenseData.find(x=>x[0]===state.tense),currentForms=()=>forms(curr(),state.tense);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
const norm=s=>String(s).trim().toLowerCase().normalize("NFC").replace(/\s+/g," ");
function persist(){try{localStorage.setItem("facil_conj_score",String(state.score));localStorage.setItem("facil_conj_attempts",String(state.attempts));}catch{}}
function pool(){return verbs.map((v,i)=>({v,i})).filter(({v})=>state.filter==="all"||state.filter==="regular"&&["AR","ER","IR"].includes(v.type)||state.filter==="irregular"&&!["AR","ER","IR"].includes(v.type)||state.filter===v.infinitive);}
function chooseQuestion(){const allowed=pool(),all=allowed.flatMap(({i})=>subjects.map((_,j)=>[i,j])),available=all.filter(([i,j])=>!state.asked.has(state.tense+"-"+i+"-"+j));if(!available.length)state.asked.clear();const [i,j]=shuffle(available.length?available:all)[0];state.verbIndex=i;state.subjectIndex=j;state.asked.add(state.tense+"-"+i+"-"+j);state.feedback="";state.selected="";state.options=null;render();}
function options(){const f=currentForms(),ans=f[state.subjectIndex],others=[...new Set(f.filter(x=>x!==ans))];return shuffle([ans,...shuffle(others).slice(0,3)]);}
function render(){const root=document.getElementById("app");if(!root)return;const v=curr(),t=tInfo(),f=currentForms(),ans=f[state.subjectIndex],opts=state.options||(state.options=options());root.innerHTML=`<section class="page conjugation-page"><p class="eyebrow">VERB LAB · MEXICAN SPANISH</p><h1>Conjugation trainer</h1><p>${verbs.length} verbs · ${tenseData.length} tenses · Choose your focus, then practice actively.</p><div class="stats-grid"><article class="stat-card"><span>Correct</span><strong>${state.score}</strong></article><article class="stat-card"><span>Attempts</span><strong>${state.attempts}</strong></article><article class="stat-card"><span>Accuracy</span><strong>${state.attempts?Math.round(100*state.score/state.attempts):0}%</strong></article></div><article class="card"><div class="advanced-filter"><label>Level<select id="conj-level">${["all","A1","A2","B1","B2"].map(x=>`<option value="${x}" ${x===state.level?"selected":""}>${x==="all"?"All levels":x}</option>`).join("")}</select></label><label>Tense<select id="conj-tense">${tenseData.filter(x=>state.level==="all"||x[2].includes(state.level)).map(x=>`<option value="${x[0]}" ${x[0]===state.tense?"selected":""}>${e(x[1])} · ${x[2]}</option>`).join("")}</select></label><label>Verb<select id="conj-verb">${[["all","All verbs"],["regular","Regular verbs"],["irregular","Irregular & spelling changes"],...verbs.map(x=>[x.infinitive,x.infinitive+" — "+x.meaning])].map(([k,l])=>`<option value="${e(k)}" ${k===state.filter?"selected":""}>${e(l)}</option>`).join("")}</select></label><label>Difficulty<select id="conj-mode"><option value="choice" ${state.mode==="choice"?"selected":""}>Guided choices</option><option value="written" ${state.mode==="written"?"selected":""}>Recall & type</option></select></label></div></article><article class="teaching-card"><p class="eyebrow">${e(t[1])} · ${t[2]}</p><h2>${e(v.infinitive)} — ${e(v.meaning)}</h2><p>${e(t[3])}</p><div class="example-row"><div><strong lang="es-MX">${e(t[4])}</strong><span>${e(t[5])}</span></div></div><button id="toggle-table" class="secondary-button">${state.showTable?"Hide":"Show"} conjugation table</button> <button class="text-button" id="pick-verb">New question</button>${state.showTable?`<div class="conjugation-table">${subjects.map((sub,i)=>`<div class="conjugation-row"><span>${e(sub[0])}</span><strong lang="es-MX">${e(f[i])}</strong><small>${e(sub[1])}</small></div>`).join("")}</div>`:""}</article><article class="question-card"><p class="eyebrow">YOUR TURN · ${e(t[1])}</p><h2>${e(subjects[state.subjectIndex][0])} + ${e(v.infinitive)}</h2>${state.mode==="choice"?`<div class="answer-list">${opts.map(o=>`<button class="answer-option" data-conjugation-answer="${e(o)}" ${state.feedback?"disabled":""} ${state.feedback&&o===ans?'data-correct="true"':""} ${state.feedback&&o===state.selected&&o!==ans?'data-wrong="true"':""}>${e(o)}</button>`).join("")}</div>`:`<div class="text-answer-row"><input id="conj-input" aria-label="Conjugated verb" value="${e(state.selected)}" ${state.feedback?"disabled":""} placeholder="Type the full verb form" spellcheck="false" autocomplete="off"><button id="conj-submit" class="primary-button" ${state.feedback?"disabled":""}>Check answer</button></div><div class="accent-keys">${["á","é","í","ó","ú","ü","ñ"].map(c=>`<button class="word-tile" data-conj-accent="${c}" ${state.feedback?"disabled":""}>${c}</button>`).join("")}</div>`}${state.feedback?`<div class="feedback ${state.feedback==="correct"?"":"incorrect"}"><h3>${state.feedback==="correct"?"¡Muy bien!":"Not quite — keep learning"}</h3><p>Answer: <strong lang="es-MX">${e(ans)}</strong>. ${e(t[3])} ${e(v.infinitive)} is ${e(v.type.toLowerCase())}.</p><button id="next-conjugation" class="primary-button">Next question →</button></div>`:""}</article></section>`;if(!root.querySelector("#facil-lesson-audio"))root.insertAdjacentHTML("afterbegin",'<div id="facil-lesson-audio" class="lesson-voice-status" hidden></div>');window.FacilStudy?.enhanceAudio(root);}
function answer(value){if(state.feedback||!norm(value))return;state.selected=value;state.attempts++;const correct=norm(value)===norm(currentForms()[state.subjectIndex]);if(correct)state.score++;window.FacilFeedback?.play(correct);state.feedback=correct?"correct":"incorrect";persist();render();}
document.addEventListener("click",event=>{const b=event.target.closest("button");if(!b)return;if(b.matches("[data-conjugation-answer]"))answer(b.dataset.conjugationAnswer);else if(b.id==="next-conjugation"||b.id==="pick-verb")chooseQuestion();else if(b.id==="toggle-table"){state.showTable=!state.showTable;state.selected=document.querySelector("#conj-input")?.value||state.selected;render();}else if(b.id==="conj-submit")answer(document.querySelector("#conj-input")?.value||"");else if(b.dataset.conjAccent){const i=document.querySelector("#conj-input");if(i&&!i.disabled){i.setRangeText(b.dataset.conjAccent,i.selectionStart,i.selectionEnd,"end");i.focus();}}});
document.addEventListener("change",event=>{const {id,value}=event.target;if(id==="conj-level"){state.level=value;const permitted=tenseData.filter(x=>value==="all"||x[2].includes(value));if(!permitted.some(x=>x[0]===state.tense))state.tense=permitted[0][0];chooseQuestion();}else if(id==="conj-tense"){state.tense=value;chooseQuestion();}else if(id==="conj-verb"){state.filter=value;chooseQuestion();}else if(id==="conj-mode"){state.mode=value;chooseQuestion();}});
document.addEventListener("keydown",event=>{if(event.target.id==="conj-input"&&event.key==="Enter"){event.preventDefault();answer(event.target.value);}});
window.FacilConjugations={render,verbs,state,tenseData,forms};
})();

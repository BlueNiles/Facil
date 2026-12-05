/* FÁCIL — independent conjugation trainer */
(() => {
  "use strict";
  const verbs=[
    {infinitive:"hablar",meaning:"to speak",type:"AR",forms:["hablo","hablas","habla","hablamos","hablan"],example:"Yo hablo español.",translation:"I speak Spanish."},
    {infinitive:"comer",meaning:"to eat",type:"ER",forms:["como","comes","come","comemos","comen"],example:"Nosotros comemos juntos.",translation:"We eat together."},
    {infinitive:"vivir",meaning:"to live",type:"IR",forms:["vivo","vives","vive","vivimos","viven"],example:"Ella vive en México.",translation:"She lives in Mexico."},
    {infinitive:"ser",meaning:"to be",type:"IRREGULAR",forms:["soy","eres","es","somos","son"],example:"Yo soy estudiante.",translation:"I am a student."},
    {infinitive:"estar",meaning:"to be",type:"IRREGULAR",forms:["estoy","estás","está","estamos","están"],example:"Ellos están en casa.",translation:"They are at home."},
    {infinitive:"tener",meaning:"to have",type:"IRREGULAR",forms:["tengo","tienes","tiene","tenemos","tienen"],example:"Yo tengo una pregunta.",translation:"I have a question."}
  ];
  const subjects=[
    {label:"Yo",english:"I",index:0},{label:"Tú",english:"You (informal)",index:1},
    {label:"Él / Ella / Usted",english:"He / She / You (formal)",index:2},
    {label:"Nosotros / Nosotras",english:"We",index:3},
    {label:"Ellos / Ellas / Ustedes",english:"They / You all",index:4}
  ];
  const saved=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
  const state={verbIndex:0,subjectIndex:0,score:Number(localStorage.getItem("facil_conj_score")||0),attempts:Number(localStorage.getItem("facil_conj_attempts")||0),feedback:"",selected:"",showTable:false,asked:new Set()};
  const currentVerb=()=>verbs[state.verbIndex];
  const escape=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function persist(){localStorage.setItem("facil_conj_score",String(state.score));localStorage.setItem("facil_conj_attempts",String(state.attempts));}
  function chooseQuestion(){
    let key,tries=0;
    do{state.verbIndex=Math.floor(Math.random()*verbs.length);state.subjectIndex=Math.floor(Math.random()*subjects.length);key=state.verbIndex+"-"+state.subjectIndex;tries++;}while(state.asked.has(key)&&state.asked.size<verbs.length*subjects.length&&tries<50);
    if(state.asked.size>=verbs.length*subjects.length)state.asked.clear();
    state.asked.add(key);state.feedback="";state.selected="";render();
  }
  function renderTable(verb){
    return subjects.map((subject,i)=>`<div class="conjugation-row"><span>${subject.label}</span><strong>${verb.forms[i]}</strong><small>${subject.english}</small></div>`).join("");
  }
  function optionsFor(verb,index){
    const correct=verb.forms[index],pool=verb.forms.filter((form,i)=>i!==index);
    const wrong=pool.sort(()=>Math.random()-.5).slice(0,2);
    return [correct,...wrong].sort(()=>Math.random()-.5);
  }
  function render(){
    const root=document.getElementById("app");if(!root)return;
    const verb=currentVerb(),subject=subjects[state.subjectIndex],correctForm=verb.forms[subject.index];
    const options=optionsFor(verb,subject.index);
    root.innerHTML=`<section class="page conjugation-page">
      <p class="eyebrow">Independent practice · A1 foundations</p><h1>Conjugation trainer</h1><p>Build recall one verb form at a time. Try answering before revealing the table.</p>
      <div class="conjugation-stats"><article class="stat-card"><span>Correct answers</span><strong>${state.score}</strong></article><article class="stat-card"><span>Questions attempted</span><strong>${state.attempts}</strong></article><article class="stat-card"><span>Accuracy</span><strong>${state.attempts?Math.round(state.score/state.attempts*100):0}%</strong></article></div>
      <article class="teaching-card"><p class="eyebrow">${verb.type} VERB</p><h2>${verb.infinitive}</h2><p>Meaning: <strong>${verb.meaning}</strong></p><h3>Example</h3><div class="example-row"><div><strong>${verb.example}</strong><span>${verb.translation}</span></div></div>
      <div class="conjugation-controls"><button class="secondary-button" id="toggle-table">${state.showTable?"Hide":"Show"} conjugation table</button><button class="secondary-button" id="pick-verb">Choose a different verb</button></div>
      ${state.showTable?`<h3>Present tense</h3><div class="conjugation-table">${renderTable(verb)}</div>`:""}
      </article>
      <article class="question-card"><p class="eyebrow">Your turn</p><h2>How do you conjugate <strong>${verb.infinitive}</strong> for:</h2><h2 class="conjugation-subject">${subject.label}?</h2><p class="conjugation-hint">Choose the correct present-tense form.</p>
      <div class="answer-list">${options.map(option=>`<button class="answer-option" data-conjugation-answer="${escape(option)}" ${state.feedback?"disabled":""} ${state.feedback&&option===correctForm?'data-correct="true"':""} ${state.feedback&&option===state.selected&&option!==correctForm?'data-wrong="true"':""}>${option}</button>`).join("")}</div>
      ${state.feedback?`<div class="feedback ${state.feedback}"><h3>${state.feedback==="correct"?"¡Muy bien! 🎉":"Not quite — keep learning!"}</h3><p>${state.feedback==="correct"?`Correct! ${subject.label} ${correctForm} is the right form.`:`The correct answer is “${correctForm}.” ${verb.infinitive} is a ${verb.type} verb. Study the pattern, then try another.`}</p><button class="primary-button" id="next-conjugation">Next question →</button></div>`:""}
      </article></section>`;
  }
  function answer(value){
    if(state.feedback)return;
    const expected=currentVerb().forms[state.subjectIndex];state.selected=value;state.attempts++;
    if(value===expected)state.score++;
    state.feedback=value===expected?"correct":"incorrect";persist();render();
  }
  document.addEventListener("click",event=>{
    const target=event.target.closest("button");if(!target)return;
    if(target.matches("[data-conjugation-answer]"))answer(target.dataset.conjugationAnswer);
    else if(target.id==="next-conjugation")chooseQuestion();
    else if(target.id==="pick-verb"){state.verbIndex=(state.verbIndex+1)%verbs.length;state.subjectIndex=0;state.feedback="";state.selected="";render();}
    else if(target.id==="toggle-table"){state.showTable=!state.showTable;render();}
  });
  window.FacilConjugations={render,verbs,state};
})();

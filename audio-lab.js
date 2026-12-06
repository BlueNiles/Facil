/* Fácil 2.5 — public, fixed-phrase learning lab. No owner or tutor credentials. */
(()=>{
'use strict';
const data=window.FacilAudioLabData||[];
const levels=['All','A1','A2','B1','B2','C1','C2'];
const topics=['All',...new Set(data.map(r=>r[3]))];
const types=['All',...new Set(data.map(r=>r[4]))];
const key=s=>String(s).normalize('NFC').trim().toLocaleLowerCase('es-MX').replace(/\s+/g,' ').replace(/\.$/,'');
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const indexed=data.map((r,i)=>({r,i,k:key(r[0]),search:fold(r.slice(0,6).join(' '))}));
const pageSize=20;
const state={level:'All',topic:'All',type:'All',query:'',only:false,page:0,quiz:null,loading:false,notice:''};
function shuffled(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function filter(keys){const q=fold(state.query.trim());return indexed.filter(x=>(state.level==='All'||x.r[2]===state.level)&&(state.topic==='All'||x.r[3]===state.topic)&&(state.type==='All'||x.r[4]===state.type)&&(!q||x.search.includes(q))&&(!state.only||keys.has(x.k)));}
function makeQuiz(pool){
 // Only recordings indexed by the public library; choices are distinct translations.
 const all=shuffled(pool),deck=[],seen=new Set();
 for(const x of all){if(seen.has(x.r[1]))continue;
  const other=shuffled(all.filter(y=>y.i!==x.i&&y.r[1]!==x.r[1]&&y.r[4]===x.r[4]&&y.r[3]===x.r[3]));
  const broad=shuffled(all.filter(y=>y.i!==x.i&&y.r[1]!==x.r[1]));
  const choices=[x.r[1]];for(const y of [...other,...broad]){if(!choices.includes(y.r[1]))choices.push(y.r[1]);if(choices.length===4)break;}
  if(choices.length<2)continue;deck.push({x,choices:shuffled(choices)});seen.add(x.r[1]);if(deck.length===10)break;
 }return deck;
}
function create(api){
 const {e,render,experience,saveWord,savedWord,getPage}=api;
 const keys=()=>window.FacilExperience.recordedKeys();
 const btn=(action,label,extra='')=>`<button type="button" class="secondary-button" data-action="lab-${action}" ${extra}>${label}</button>`;
 const select=(id,label,values,value)=>`<label>${label}<select id="lab-${id}">${values.map(v=>`<option value="${e(v)}" ${v===value?'selected':''}>${e(v==='All'?'All '+label.toLowerCase()+'s':v)}</option>`).join('')}</select></label>`;
 const audio=(i,available)=>available?`<div class="hero-actions">${btn('play','🔊 Javier',`data-index="${i}"`)}${btn('slow','Slow',`data-index="${i}"`)}</div>`:'<small class="muted">Javier recording pending</small>';
 function page(){
  const q=state.quiz;
  if(q){const item=q.deck[q.index];if(!item)return `<section class="page classroom"><p class="eyebrow">AUDIO LAB · SESSION COMPLETE</p><h1>¡Muy bien!</h1><article class="card"><h2>${q.score} / ${q.deck.length} correct</h2><p>These are practice-session results, not a course mastery or pronunciation score.</p>${btn('exit','Back to Audio Lab')}</article></section>`;
   const {x,choices}=item;const r=x.r;
   return `<section class="page classroom">${btn('exit','← Audio Lab')}<p class="eyebrow">LISTENING CHALLENGE · ${q.index+1} / ${q.deck.length}</p><h1>What did Javier say?</h1><article class="card"><p>Listen first, then choose the closest English meaning.</p><div class="hero-actions">${btn('quiz-play','🔊 Play Javier')}${btn('quiz-slow','Slow')}</div><div class="answer-list">${choices.map((c,i)=>`<button class="answer-option" data-action="lab-answer" data-index="${i}" ${q.answer!==null?'disabled':''}>${e(c)}</button>`).join('')}</div>${q.answer!==null?`<div class="feedback ${q.answer===r[1]?'':'incorrect'}"><h3>${q.answer===r[1]?'¡Correcto!':'Not quite'}</h3><p lang="es-MX"><strong>${e(r[0])}</strong></p><p>${e(r[1])}</p><small>${e(r[5])}</small></div>${btn('next','Continue →')}`:''}</article></section>`;
  }
  const available=keys(),matches=filter(available),recorded=indexed.filter(x=>available.has(x.k)).length,playable=matches.filter(x=>available.has(x.k));
  const pages=Math.max(1,Math.ceil(matches.length/pageSize));state.page=Math.min(state.page,pages-1);
  return `<section class="page"><button class="text-button" data-page="practice">← Practice</button><p class="eyebrow">FÁCIL 2.5 · IMMERSIVE SPANISH</p><h1>Javier’s Audio Lab</h1><p>Explore Mexican Spanish by topic, level and sentence pattern. Study text now and listen as the shared recordings become available. No tutor token or paid live generation is used here.</p><div class="stats-grid"><div class="stat-card"><span>Study examples</span><strong>${data.length.toLocaleString()}</strong></div><div class="stat-card"><span>Recorded lab examples</span><strong>${recorded.toLocaleString()}</strong></div><div class="stat-card"><span>Matching your filters</span><strong>${matches.length.toLocaleString()}</strong></div></div><article class="card"><h2>Find your next practice</h2><div class="lab-filters">${select('level','Level',levels,state.level)}${select('topic','Topic',topics,state.topic)}${select('type','Type',types,state.type)}<label>Search Spanish or English<input id="lab-query" value="${e(state.query)}" placeholder="e.g. tortilla, appointment, subjunctive" maxlength="120"></label></div><label class="lab-check"><input type="checkbox" id="lab-only" ${state.only?'checked':''}> Show recorded examples only</label><div class="hero-actions">${btn('refresh',state.loading?'Checking…':'Refresh recordings',state.loading?'disabled':'')}${btn('start','Listening challenge',playable.length<2||navigator.onLine===false?'disabled':'')}</div><p class="muted" role="status">${e(navigator.onLine===false?'Offline: text is available; only previously cached recordings may play. Listening challenges need a connection.':(state.notice|| (playable.length<2?'At least two recorded examples matching your filters are needed for a listening challenge.':'Challenge uses up to ten recorded examples with distinct answer choices.')))}</p><p class="muted">Levels are approximate practice bands, not a certified CEFR assessment. Many examples are systematic variations of reusable sentence frames.</p></article><div class="section-heading"><h2>Study collection</h2><span class="skill-tag">Page ${state.page+1} / ${pages}</span></div>${matches.slice(state.page*pageSize,(state.page+1)*pageSize).map(({r,i,k})=>`<article class="card lab-item"><div class="lab-meta"><span class="skill-tag">${e(r[2])} · ${e(r[4])}</span><small>${e(r[3])}</small></div><h3 lang="es-MX">${e(r[0])}</h3><p>${e(r[1])}</p><small class="muted">${e(r[5])}</small>${audio(i,available.has(k))}${r[4]==='Vocabulary'?btn('save',savedWord(r[0])?'✓ Saved to review':'Save word to review',`data-index="${i}" ${savedWord(r[0])?'disabled':''}`):''}</article>`).join('')||'<article class="card"><p>No matching examples. Try clearing a filter or searching a different word.</p></article>'}<div class="hero-actions">${btn('prev','← Previous',state.page===0?'disabled':'')}${btn('more','Next →',state.page>=pages-1?'disabled':'')}</div></section>`;
 }
 async function refresh(){if(state.loading)return;state.loading=true;state.notice='Checking the shared public library…';if(getPage()==='audio-lab')render();try{const ok=await window.FacilExperience.refreshLibrary();state.notice=ok?'Recording inventory refreshed.':'Live inventory unavailable; showing the last saved recording index.';}catch{state.notice='Live inventory unavailable; showing the last saved recording index.';}finally{state.loading=false;if(getPage()==='audio-lab'&&!state.quiz)render();}}
 function play(r,rate){if(r&&keys().has(key(r[0])))void experience.speakLesson(r[0],rate,false,true);}
 function handle(action,d){if(!action.startsWith('lab-'))return false;
  const q=state.quiz,item=q?.deck[q.index];const row=data[Number(d.index)];
  switch(action){
   case 'lab-refresh':void refresh();return true;
   case 'lab-play':case 'lab-slow':play(row,action==='lab-slow'?.75:1);return true;
   case 'lab-save':if(row?.[4]==='Vocabulary')saveWord({word:row[0],meaning:row[1],example:row[0],translation:row[1],category:row[3]});return true;
   case 'lab-start':{if(navigator.onLine===false)return true;const available=keys(),pool=filter(available).filter(x=>available.has(x.k));const deck=makeQuiz(pool);if(deck.length){experience.leavePage();state.quiz={deck,index:0,score:0,answer:null};}break;}
   case 'lab-quiz-play':case 'lab-quiz-slow':play(item?.x.r,action==='lab-quiz-slow'?.75:1);return true;
   case 'lab-answer':{if(!item||q.answer!==null)return true;const choice=item.choices[Number(d.index)];if(choice===undefined)return true;experience.leavePage();q.answer=choice;const correct=choice===item.x.r[1];q.score+=Number(correct);window.FacilFeedback?.play(correct);break;}
   case 'lab-next':if(q&&q.answer!==null){experience.leavePage();q.index++;q.answer=null;}break;
   case 'lab-exit':experience.leavePage();state.quiz=null;break;
   case 'lab-prev':state.page=Math.max(0,state.page-1);experience.leavePage();break;
   case 'lab-more':state.page++;experience.leavePage();break;
   default:return false;
  }render();return true;
 }
 function change(el){if(getPage()!=='audio-lab'||!el.id?.startsWith('lab-'))return false;const k=el.id.slice(4);if(k==='only')state.only=el.checked;else if(k==='query')state.query=el.value.slice(0,120);else if(k==='level'&&levels.includes(el.value)||k==='topic'&&topics.includes(el.value)||k==='type'&&types.includes(el.value))state[k]=el.value;else return false;state.page=0;experience.leavePage();render();if(k==='query'){const input=document.getElementById('lab-query');input?.focus();input?.setSelectionRange(state.query.length,state.query.length);}return true;}
 return {page,handle,change,refresh,leave(){state.quiz=null;}};
}
window.FacilAudioLab={create,makeQuiz,filter,data,key};
})();

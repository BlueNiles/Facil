const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {chromium}=require('playwright');
const http=require('node:http');
const root=path.resolve(__dirname,'..');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync(path.join(root,'foundation-pilot.js'),'utf8'),context);
const P=context.window.FacilFoundationPilot;
assert.equal(P.valid(P.fresh()),true);
let s=P.fresh();
for(let i=0;i<P.count;i++){assert.ok(P.valid(s));assert.equal(P.current(s).answers.length,1);s=P.advance(s,true);}
assert.equal(s.points,6);
assert.equal(P.valid(s),false);
s=P.fresh();for(let i=0;i<3;i++)s=P.advance(s,i===0);
assert.equal(P.current(s).kind,'choice');
assert.equal(P.current(s,'challenge').kind,'text');
assert.equal(P.current(s,'supported').kind,'choice');
assert.equal(P.valid({...s,missed:[1,1]}),false);
for(let i=3;i<P.count;i++)s=P.advance(s,true);
assert.equal(s.missed.length,2);assert.ok(P.valid(s));
assert.ok(P.current(s).prompt.includes('Abel'));s=P.advance(s,true);assert.ok(P.current(s).prompt.includes('Ana'));
assert.equal(P.valid(P.advance(s,true)),false);
for(let i=0;i<P.units.length;i++){
 const u=P.units[i];let state=P.fresh(i);
 assert.equal(P.lessonIndex(state),i);assert.ok(P.valid(state));assert.equal(P.countFor(state),u.stages.length);
 assert.equal(u.repairs.length,u.stages.length);
 for(const stage of u.stages){
  for(const q of [stage.q,stage.support].filter(Boolean)){
   assert.ok(q.prompt&&q.why&&q.answers.length);
   if(q.options){assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.options.includes(q.answers[0]));}
   if(q.kind==='build'){const wanted=q.answers[0].replace(/[.,!?]+$/,'').split(' ');const bank=[...q.tiles];for(const w of wanted){const index=bank.indexOf(w);assert.ok(index>=0,'Missing tile: '+w);bank.splice(index,1);}}
   if(q.kind==='listen')assert.ok(q.audio);
  }
  assert.ok(P.valid(state));state=P.advance(state,false);
 }
 for(const repair of u.repairs){assert.ok(P.valid(state));assert.equal(P.current(state).prompt,repair.prompt);assert.ok(repair.options.includes(repair.answers[0]));state=P.advance(state,true);}
 assert.ok(!P.valid(state));
}
console.log('PASS: all six foundation lesson datasets, adaptive branches, distinct contextual reviews, checkpoint validity');

// A deterministic audio clip with alternating speech-energy and silence.
function speechFixture(){
 const rate=16000,count=rate*7,b=Buffer.alloc(44+count*2);
 b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);
 b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);
 b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(count*2,40);
 for(let i=0;i<count;i++)b.writeInt16LE(Math.floor(i/(rate*.4))%2?Math.round(Math.sin(i*2*Math.PI*220/rate)*8000):0,44+i*2);
 return b;
}
const server=http.createServer((req,res)=>{
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/Facil\//,'')||'index.html';
 const file=path.join(root,name);
 // Recorded-audio path and large unrelated inventory are mocked only in local tests.
 if(name==='audio-lab-data.js'&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'application/javascript'});return res.end('window.FacilAudioLabData=[];');}
 if(name.endsWith('.mp3')&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'audio/mpeg'});return res.end(Buffer.from('ID3')); }
 if(name.endsWith('.png')&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'image/png'});return res.end(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64'));}
 if(!fs.existsSync(file)){res.writeHead(404);return res.end('Not found');}
 const ext=path.extname(file);res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'application/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg'}[ext]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/Facil/';
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--no-sandbox']});
 try{
  for(const mobile of (process.argv.includes("--offline-only")?[]:[false,true])){
   const ctx=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:'block'});
   await ctx.addInitScript(()=>{
    const Native=window.Audio,probe=window.__audioProbe={started:0,active:new Set(),seen:new WeakSet(),overlap:false,last:null};
    window.Audio=function(...args){const a=new Native(...args);a.addEventListener('playing',()=>{if(!probe.seen.has(a)){probe.started++;probe.seen.add(a);}probe.last=a;for(const old of probe.active){if(old.paused||old.ended)probe.active.delete(old);}probe.active.add(a);if(probe.active.size>1)probe.overlap=true;});for(const type of ['pause','ended','error','emptied'])a.addEventListener(type,()=>probe.active.delete(a));return a;};
    window.Audio.prototype=Native.prototype;
   });
   const repairWordClip='7de82707b8ccebdc08139582e74550b255dbad4ca910fa69a82b2ed173384f5e.mp3',oldRepairWordClip='319a00000000000000000000000000000000000000000000000000000000000b.mp3';
   const wordClip='c'.repeat(64)+'.mp3',placeClip='8'.repeat(64)+'.mp3',remoteBase='https://facil-tutor.tygaman.workers.dev/course-audio/';
   await ctx.route('**/*',route=>{
    const url=route.request().url();
    if(url.includes('13fe23bbab5b565e2756214ea723a003fcc2bdd2270dfaed21c034f27a7e3d18.mp3'))return route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}});
    if(url.includes('4a92e554fcadbb47bd37f8d7512017db305e1fd0fecc37bb862f4ddd4a321121.mp3'))return mobile?route.fulfill({status:404,body:'test missing clip'}):route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav'});
    if(url===remoteBase+repairWordClip)return route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}});
    if(url===remoteBase+'manifest')return route.fulfill({json:{version:1,total:10000,recordings:{'me':oldRepairWordClip,'¿Dónde está el baño?':placeClip,'zapato':wordClip,'antojo':'d'.repeat(64)+'.mp3','¿Mande?':'a'.repeat(64)+'.mp3','¿Qué onda?':'e'.repeat(64)+'.mp3','¡Ay, ay!':'f'.repeat(64)+'.mp3','¡Ay!':'b'.repeat(64)+'.mp3','¡Oye!':'9'.repeat(64)+'.mp3'}},headers:{'Access-Control-Allow-Origin':'*'}});
    if(url===remoteBase+'b'.repeat(64)+'.mp3'||url===remoteBase+'9'.repeat(64)+'.mp3'||url===remoteBase+'d'.repeat(64)+'.mp3'||url===remoteBase+'a'.repeat(64)+'.mp3'||url===remoteBase+'e'.repeat(64)+'.mp3'||url===remoteBase+'f'.repeat(64)+'.mp3')return route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}});
    if(url===remoteBase+placeClip)return mobile?route.fulfill({status:404,body:'test placement clip unavailable',headers:{'Access-Control-Allow-Origin':'*'}}):route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}});
    if(url===remoteBase+wordClip)return route.fulfill({status:200,body:speechFixture(),contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}});
    return url.startsWith(base)?route.continue():route.abort();
   });
   const page=await ctx.newPage(),errors=[],audio=[];
   page.on('pageerror',err=>errors.push(err.message));page.on('request',req=>{if(req.url().endsWith('.mp3'))audio.push(req.url());});
   await page.goto(base);
   const countPlayed=()=>page.evaluate(()=>window.__audioProbe.started);
   const waitPlayed=(before)=>page.waitForFunction(n=>window.__audioProbe.started>n,before,{timeout:15000});
   const finishClip=async()=>{await page.evaluate(()=>{const a=window.__audioProbe.last;if(a&&Number.isFinite(a.duration)&&!a.paused)a.currentTime=Math.max(0,a.duration-.04);});await page.waitForFunction(()=>window.__audioProbe.active.size===0);};
   await page.locator('.home-stage .facil-teacher img').waitFor();
   await page.locator('.home-hero').waitFor();
   assert.equal(await page.locator('.home-shortcuts button').count(),3);
   await page.getByRole('button',{name:'Browse all lessons'}).waitFor();
   assert.equal(await page.locator('.sidebar-javier').count(),1);
   const mascot=page.getByRole('button',{name:'Tap Javier',exact:true});
   await page.waitForFunction(()=>Number(document.querySelector('.home-stage .facil-teacher')?.dataset.walkFrames||0)>3,undefined,{timeout:18000});
   await page.waitForFunction(()=>!document.querySelector('.home-stage canvas[data-walking]'));
   const before=Number(await mascot.getAttribute('data-walk-position'));
   let lastPlayed=await countPlayed();
   await mascot.click();
   assert.ok(['¿Mande?','¿Qué onda?','¡Ay, ay!','¡Oye!'].includes(await page.locator('.javier-reaction').innerText()));
   assert.equal(before,0,'Idle walk returns to center');
   assert.equal(Math.abs(Number(await mascot.getAttribute('data-walk-destination'))),1);
   await waitPlayed(lastPlayed); lastPlayed=await countPlayed();
   assert.equal(await page.locator('#facil-lesson-audio').isVisible(),false);
   await finishClip();
   await page.waitForFunction(()=>!document.querySelector('.home-stage canvas[data-walking]'));
   // Verify the entire shuffled cycle, not just a single reaction.
   const seen=[await page.evaluate(()=>window.FacilLastReaction)];
   for(let n=0;n<3;n++){
    await mascot.click();
    seen.push(await page.locator('.javier-reaction').innerText());
    await waitPlayed(lastPlayed); lastPlayed=await countPlayed();
   assert.equal(await page.locator('#facil-lesson-audio').isVisible(),false);
    await finishClip();
   }
   assert.equal(new Set(seen).size,4,'All four reactions must play before reshuffling');
   await page.waitForFunction(()=>!document.querySelector('.home-stage canvas[data-walking]'));
   const click=async action=>page.locator('[data-action="'+action+'"]').first().click();
   await click('path-pilot-home');
   await page.getByRole('heading',{name:'Learn a new phrase'}).waitFor();
   assert.equal(await page.locator('.pilot-choice').count(),0,'No answer choices during instruction');
   assert.equal(await page.locator('.pilot-phrase .phrase-new').count(),2,'Both first-introduction words should be highlighted');
   assert.equal(await page.locator('.pilot-phrase .word-audio').count(),1,'One full-phrase speaker');
   await page.locator('.pilot-phrase .phrase-word').filter({hasText:'Buenos'}).click();
   await page.getByRole('heading',{name:'Learn a new phrase'}).waitFor();
   assert.equal(await page.locator('.pilot-choice').count(),0,'Pronunciation must never submit or advance');
   assert.equal(await page.locator('.pilot-phrase .phrase-word').count(),2);

   await click('path-pilot-audio');
   await page.locator('.teacher-question .teacher-speaking.teacher-canvas-ready canvas').waitFor({timeout:8000});
   const firstFrame=await page.locator('.teacher-question canvas').evaluate(c=>c.toDataURL());
   await page.waitForFunction(before=>document.querySelector('.teacher-question .teacher-speaking canvas')?.toDataURL()!==before,firstFrame,{timeout:4000});
   // Assert actual pixels differ locally, not just data attributes or whole-body CSS.
   const changedRegion=async (kind,region)=>page.waitForFunction(({kind,region})=>{
    const canvas=document.querySelector('.teacher-question .teacher-speaking canvas');
    if(!canvas||Math.abs(Number(canvas.dataset[kind]))<.2)return false;
    const img=canvas.parentElement.querySelector('img'),base=document.createElement('canvas');base.width=canvas.width;base.height=canvas.height;
    const ctx=base.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
    const k=canvas.width/1199,[x,y,w,h]=region.map(n=>Math.round(n*k));
    const a=ctx.getImageData(x,y,w,h).data,b=canvas.getContext('2d').getImageData(x,y,w,h).data;
    let diff=0;for(let j=0;j<a.length;j+=4)if(Math.abs(a[j]-b[j])+Math.abs(a[j+1]-b[j+1])+Math.abs(a[j+2]-b[j+2])+Math.abs(a[j+3]-b[j+3])>18)diff++;
    return diff>15;
   },{kind,region},{timeout:4500});
   await changedRegion('gesture',[155,515,270,170]);
   await changedRegion('blink',[518,290,70,62]);
   assert.ok(await page.locator('.teacher-question .teacher-speaking canvas').getAttribute('data-viseme'));

   await finishClip();
   await page.waitForFunction(()=>!document.querySelector('.teacher-question canvas'));
   await page.emulateMedia({reducedMotion:'reduce'});
   await click('path-pilot-audio');
   await page.locator('.teacher-question .teacher-speaking').waitFor();
   assert.equal(await page.locator('.teacher-question canvas').count(),0,'Reduced motion keeps static mascot');
   await finishClip();
   await page.emulateMedia({reducedMotion:'no-preference'});
   assert.equal(await page.locator('.pilot-choice').count(),0,'Animation must not advance instruction');
   assert.ok(audio.some(u=>u.includes('13fe23bbab5b565e2756214ea723a003fcc2bdd2270dfaed21c034f27a7e3d18.mp3')),'Javier recording not requested');
   await click('path-pilot-practice');
   await page.getByRole('button',{name:mobile?'Hasta luego.':'Buenos días.',exact:true}).click();
   await page.getByRole('status').filter({hasText:mobile?'Not quite':'Muy bien'}).waitFor();
   // Refresh during feedback, not after Continue: XP/history and resume cursor must agree.
   const checkpoint=await page.evaluate(()=>{const p=JSON.parse(localStorage.getItem('facil-progress-v2'));return {step:p.pathway.pilot.step,answered:p.totalAnswered,xp:p.xp};});
   assert.deepEqual(checkpoint,{step:1,answered:1,xp:mobile?0:10});
   await page.reload();
   await click('path-pilot-home');
   await page.locator('.pilot-phrase strong').filter({hasText:'Me llamo Ana.'}).waitFor();
   // The repaired word remains independent from the full phrase and answer.
   const repairBefore=await countPlayed();
   const repairedWord=page.locator('.pilot-phrase .phrase-word').filter({hasText:/^Me$/});
   await Promise.all([page.waitForRequest(r=>r.url()===remoteBase+repairWordClip),repairedWord.click()]);
   await waitPlayed(repairBefore);await finishClip();
   assert.ok(!audio.includes(remoteBase+oldRepairWordClip),'Stale manifest must not restore a quiet object');
   assert.equal(await page.locator('.pilot-choice').count(),0,'Word pronunciation cannot submit or advance');

   await click('path-pilot-practice');
   assert.equal(await page.locator('body.lesson-focus').count(),1,'Focused lesson shell');
   assert.equal(await page.locator('.sidebar').isVisible(),false);
   if(mobile)await page.getByRole('button',{name:'Hasta luego, María.',exact:true}).click();
   else{
     assert.equal(await page.locator('.pilot-bank .pilot-tile').count(),5);
     await page.locator('.pilot-bank').getByRole('button',{name:'gusto',exact:true}).click();
     await page.locator('.pilot-built').getByRole('button',{name:'gusto',exact:true}).click();
     for(const word of ['Me','llamo','María'])await page.locator('.pilot-bank').getByRole('button',{name:word,exact:true}).click();
     await click('path-pilot-submit-build');
     await page.getByRole('status').filter({hasText:'Muy bien'}).waitFor();
   }
   await click('path-pilot-next');await click('path-pilot-practice');
   assert.equal(await page.locator('.pilot-choice:not([disabled])').count(),0,'Listening must start or be assisted');
   const heardBefore=await countPlayed();
   if(mobile){
    await Promise.all([page.waitForResponse(r=>r.url().includes('4a92e554fcadbb47bd37f8d7512017db305e1fd0fecc37bb862f4ddd4a321121.mp3')&&r.status()===404),click('path-pilot-audio')]);
    await page.waitForTimeout(400);
    assert.equal(await countPlayed(),heardBefore,'Missing recording cannot start audio');
    assert.equal(await page.locator('.pilot-choice:not([disabled])').count(),0,'Failed media must not unlock listening answers');
    await click('path-pilot-transcript');
   }else{
    await click('path-pilot-audio');await waitPlayed(heardBefore);
    await page.locator('.pilot-choice:not([disabled])').first().waitFor();
   }
   await page.getByRole('button',{name:'My name is Ana.',exact:true}).click();await click('path-pilot-next');
   if(mobile){await page.getByRole('button',{name:'Buenos días.',exact:true}).click();}
   else {await page.locator('#pilot-answer').fill('Buenos días.');await page.locator('#pilot-answer').press('Enter');}
   await click('path-pilot-next');await click('path-pilot-practice');await page.getByRole('button',{name:'Hasta luego.',exact:true}).click();await click('path-pilot-next');
   if(mobile){await page.getByRole('button',{name:'Mucho gusto.',exact:true}).click();}
   else {await page.locator('#pilot-answer').fill('Mucho gusto.');await click('path-pilot-submit');}
   await click('path-pilot-next');
   if(mobile){
    await page.getByRole('heading',{name:'Practice a missed skill'}).waitFor();
    await page.getByRole('button',{name:'Hasta luego.',exact:true}).click();await click('path-pilot-next');
    await page.getByRole('button',{name:'Buenos días.',exact:true}).click();await click('path-pilot-next');
    await page.getByRole('button',{name:'Me llamo Abel.',exact:true}).click();await click('path-pilot-next');
   }
   await page.getByRole('heading',{name:'¡Excelente!'}).waitFor();
   assert.equal(await page.locator('.pilot-celebration .facil-teacher').count(),1,'Mascot joins lesson celebration');
   assert.equal(await page.locator('.pilot-result strong').first().textContent(),mobile?'4/6':'6/6');
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).pathway.foundationDone),1);
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).pathway.pilot),undefined);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow');
   assert.deepEqual(errors,[]);
   await click('path-pilot-continue');
   await page.getByRole('heading',{name:'Learn a new phrase'}).waitFor();
   const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).pathway);
   for(let i=1;i<P.units.length;i++){
    const unit=P.units[i],n=unit.stages.length;
    let state=P.fresh(i);
    assert.ok(await page.locator('body.lesson-focus').count());
    assert.equal((await saved()).foundationSessions[i].step,0);
    for(let j=0;j<n;j++){
     if(unit.stages[j].phrase==='zapato'){
      const before=(await saved()).foundationSessions[i].step;
      await Promise.all([page.waitForRequest(r=>r.url()===remoteBase+wordClip),page.locator('.pilot-phrase .phrase-word').filter({hasText:'zapato'}).click()]);
      assert.equal((await saved()).foundationSessions[i].step,before,'Word playback cannot advance the question');
     }
     for(const rel of unit.stages[j].related||[]){
      const control=page.locator('.pilot-teach').getByRole('button',{name:'Hear '+rel.phrase,exact:true});
      assert.equal(await control.count(),1,'Related number is introduced with independent pronunciation');
     }
     if(unit.stages[j].phrase)await click('path-pilot-practice');
     const q=P.current(state,'auto');
     assert.equal(await page.locator('.pilot-question h2').textContent(),q.prompt);
     if(q.kind==='listen')await click('path-pilot-transcript');
     const wrong=mobile&&j===0;
     if(q.options){const value=wrong?q.options.find(x=>x!==q.answers[0]):q.answers[0];await page.getByRole('button',{name:value,exact:true}).click();}
     else if(q.kind==='build'){
      for(const word of q.answers[0].replace(/[.,!?]+$/,'').split(' '))await page.locator('.pilot-bank').getByRole('button',{name:word,exact:true}).click();
      await click('path-pilot-submit-build');
     }else{await page.locator('#pilot-answer').fill(q.answers[0]);await click('path-pilot-submit');}
     await page.getByRole('status').filter({hasText:wrong?'Not quite':'Muy bien'}).waitFor();
     assert.equal(await page.locator('.pilot-feedback .word-study-model .word-audio').first().getAttribute('data-text'),P.modelSpanish(q),'Feedback uses authored Spanish audio, not English or numeric answers');
     await click('path-pilot-next');state=P.advance(state,!wrong);
     if(j===0){
      await click('path-foundation-list');
      await page.locator('[data-action="path-foundation"][data-value="0"]').click();
      await click('path-foundation-list');
      assert.equal((await saved()).foundationSessions[i].step,1);
      await page.reload();await click('path-foundation-home');
      assert.equal((await saved()).foundationSessions[i].step,1);
     }
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow');
    }
    if(mobile){const repair=P.current(state);await page.getByRole('heading',{name:'Practice a missed skill'}).waitFor();await page.getByRole('button',{name:repair.answers[0],exact:true}).click();await click('path-pilot-next');}
    await page.getByRole('heading',{name:'¡Excelente!'}).waitFor();
    assert.equal(await page.locator('.pilot-result strong').first().textContent(),(mobile?n-1:n)+'/'+n);
    assert.equal((await saved()).foundationDone,i+1);
    assert.equal((await saved()).foundationSessions?.[i],undefined);
    if(i<P.units.length-1)await click('path-pilot-continue');
   }
   assert.equal((await saved()).foundationDone,6);
   assert.equal(await page.getByRole('button',{name:'Start A1 →',exact:true}).isVisible(),true);
   await click('path-foundation-list');
   assert.equal(await page.locator('body.lesson-focus').count(),0);
   assert.equal(await page.getByRole('button',{name:'Review',exact:true}).count(),6);
   assert.deepEqual(errors,[]);
   // All foundation answers count toward real course activity, without modifying prior mastery.
   const p=await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')));
   assert.equal(p.totalCorrect,41);
   assert.equal(p.totalAnswered,mobile?49:41);
   assert.equal(p.xp,410);
   assert.equal(p.streak,1);
   assert.ok(p.history.some(h=>h.activityId.startsWith('foundation-')&&h.practiceSkill==='Reading'));
   assert.equal(p.history.filter(h=>h.practiceSkill==='Listening').length,mobile?0:1,'Only actually started audio may earn listening credit; reading assistance stays Reading');
   await page.locator('[data-page="dashboard"]:visible').first().click();
   assert.match(await page.locator('.daily-focus').innerText(),/\+410 XP/);
   assert.match(await page.locator('.daily-focus').innerText(),/Daily goal complete/);
   // The reported A1 question: load its real existing variant and resumption checkpoint.
   const question=await page.evaluate(()=>{
     const ls=window.FacilCurriculum.course.flatMap(u=>u.lessons),l=ls.find(l=>l.id==='a1-1-subject-pronouns');
     const bank=window.FacilLessonVariants.buildDecks([l]).get(l.id);
     let variant=0,next=-1;
     for(let i=0;i<bank.length;i++){const index=bank[i].findIndex(q=>q.prompt==='Translate into Spanish: They are at home (female group).');if(index>=0){variant=i;next=index;break;}}
     const progress=JSON.parse(localStorage.getItem('facil-progress-v2'));progress.pathway=null;progress.placementStart=l.id;progress.lessonSessions[l.id]={variant,next,correct:0};
     localStorage.setItem('facil-progress-v2',JSON.stringify(progress));return {variant,next};
   });
   assert.ok(question.next>=0);
   await page.reload();await click('resume');
   await page.getByRole('heading',{name:'Translate into Spanish: They are at home (female group).'}).waitFor();
   await page.locator('#text-answer').fill('estan es in casa');await click('submit-text');
   const correction=page.locator('.answer-coaching');
   await correction.waitFor();
   const detail=await correction.innerText();
   for(const text of ['estan es in casa','Ellas están en casa.','all-female group','don’t add es','accent on á','En casa'])assert.ok(detail.includes(text),text);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   const repair=page.locator('details').filter({has:page.getByText('Practice this mistake',{exact:true})});
   await repair.locator('summary').click();
   assert.match(await repair.innerText(),/biblioteca/);
   const concept=await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).concepts['estar-plural']);
   assert.equal(concept.round,1);assert.equal(concept.streak,0);
   await repair.getByRole('button',{name:'es',exact:true}).click();
   await repair.getByText('Try again.',{exact:false}).waitFor();
   await repair.getByRole('button',{name:'están',exact:true}).click();
   await repair.getByText('¡Muy bien!',{exact:false}).waitFor();
   await page.getByRole('button',{name:'← Exit'}).click();
   await page.locator('[data-page="practice"]:visible').first().click();
   await page.getByRole('button',{name:'Communication',exact:false}).first().click();
   await page.locator('[data-page="immersion"]:visible').first().click();
   await page.locator('[data-action="imm-level"][data-value="A1"]').click();
   await page.locator('[data-action="imm-start"][data-id="cocina"]').click();
   assert.equal(await page.locator('[data-action="imm-answer"]').isEnabled(),false);
   for(const ans of ['Dos','A la izquierda','a la izquierda']){
     const q=page.locator('.imm-question');
     await q.locator('[data-action="imm-word"]').first().click();
     assert.equal(await q.locator('[data-action="imm-answer"]').isEnabled(),false);
     if(ans==='Dos')assert.equal(await q.getByRole('button',{name:'Hear Dos',exact:true}).count(),1,'No redundant single-word audio');
     if(ans==='a la izquierda'){assert.equal(await q.locator('.imm-option-words .word-audio-row').isVisible(),false);await q.locator('.imm-option-words summary').click();assert.equal(await q.locator('.imm-option-words .word-audio-row').isVisible(),true);await q.locator('.imm-option-words').getByRole('button',{name:'Hear derecha',exact:true}).click();assert.equal(await q.locator('[data-action="imm-answer"]').isEnabled(),false);}
     assert.equal(await q.locator('.feedback').count(),0);
     await q.locator('[data-action="imm-select"]').filter({hasText:new RegExp('^'+ans+'$','i')}).click();
     assert.equal(await q.locator('.feedback').count(),0);
     await q.locator('[data-action="imm-answer"]').click();
     if(ans==='a la izquierda'){
       assert.match(await q.locator('.feedback').innerText(),/The bottle is to the right of the cups/);
       assert.equal(await q.locator('.word-study-item').count(),9);
       assert.equal(await q.locator('.word-study-grid').isVisible(),false,'Word rows should not crowd feedback by default');
       assert.match(await q.locator('.word-study-why').innerText(),/fixed expression/);
       assert.match(await q.locator('.word-study-why').innerText(),/feminine plural/);
       assert.equal(await q.locator('.word-study-example p').isVisible(),false);
       await q.locator('.word-study-example summary').click();
       assert.match(await q.locator('.word-study-example p').innerText(),/left of the cups/);
       await q.locator('.word-study-example summary').click();
       await q.locator('.word-study-more').filter({hasText:'Useful expressions'}).locator('summary').click();
       await q.locator('.word-study-words summary').click();
       assert.match(await q.locator('.word-study-chunks').innerText(),/a la derecha de/);
       await q.locator('.word-study-grid').getByRole('button',{name:'Hear botella',exact:true}).click();
       assert.equal(await q.locator('.feedback').count(),1);
     }
     await q.locator('[data-action="imm-next"]').click();
   }
   const bank=page.locator('.imm-word-bank');
   assert.equal(await bank.locator('[data-action="imm-build-add"]').count(),6);
   await bank.getByRole('button',{name:'Hear Hay',exact:true}).click();
   assert.equal(await page.locator('[data-action="imm-build-remove"]').count(),0);
   for(const w of ['Hay','dos','tazas','en','la','mesa'])await bank.getByRole('button',{name:w,exact:true}).click();
   await page.getByRole('button',{name:'Check sentence',exact:true}).click();
   assert.match(await page.locator('.imm-build-target').innerText(),/Hay\s+dos\s+tazas\s+en\s+la\s+mesa/);
   const sentenceStudy=page.locator('.word-study').filter({hasText:'There are two cups on the table.'});
   assert.match(await sentenceStudy.innerText(),/does not change for plural nouns/);
   await sentenceStudy.locator('.word-study-words summary').click();
   assert.match(await sentenceStudy.innerText(),/there is \/ there are/);
   await page.getByRole('button',{name:'Show example',exact:true}).click();
   await page.getByText('There is bread and there are two cups on the table.',{exact:true}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Visual word-study horizontal overflow');
   await page.locator('[data-action="imm-catalog"]').first().click();
   await page.locator('[data-page="practice"]:visible').first().click();
   await page.getByRole('button',{name:'Communication',exact:false}).first().click();
   await page.locator('[data-page="simulator"]:visible').first().click();
   await page.locator('[data-action="sim-start"][data-value="tacos"]').click();
   await page.getByRole('button',{name:'Me da dos tacos, por favor.',exact:true}).click();
   await page.getByRole('button',{name:'Continue conversation →',exact:true}).click();
   await page.locator('#sim-answer').waitFor();
   await page.locator('#sim-answer').fill('Sí, con todo, por favor.');
   await page.getByRole('button',{name:'Check reply',exact:true}).click();
   await page.getByRole('button',{name:'Continue conversation →',exact:true}).click();
   await page.locator('#sim-answer').fill('Nada más, gracias.');
   await page.getByRole('button',{name:'Check reply',exact:true}).click();
   await page.getByRole('button',{name:'Finish conversation →',exact:true}).click();
   await page.getByRole('heading',{name:'¡Bien hecho!'}).waitFor();
   assert.deepEqual(errors,[]);
   console.log('PASS: real kitchen exercise, separate word playback, word and phrase glosses, ordered sentence, open model, personalized repair and adaptive conversation');
   console.log('PASS: live app fixture, reported A1 answer correction, daily XP, history, streak and transcript attribution');
   await page.locator('[data-page="practice"]:visible').first().click();
   await page.locator('[data-action="practice-group"][data-value="Core language"]').click();
   await page.locator('button[data-page="explorer"]:visible').click();
   await page.getByRole('searchbox').fill('The apple is red.');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   await page.getByRole('heading',{name:'La manzana es roja.',exact:true}).waitFor();
   await page.getByRole('button',{name:'Add favorite',exact:true}).click();
   await page.getByRole('heading',{name:'Favorites',exact:true}).waitFor();
   await page.getByRole('button',{name:'Save for spaced review',exact:true}).click();
   await page.getByRole('button',{name:'Open spaced review',exact:true}).waitFor();
   await page.goto(base + '?explorer=1');
   await page.getByRole('heading',{name:'Fácil Explorer',exact:true}).waitFor();
   await page.getByRole('heading',{name:'Favorites',exact:true}).waitFor();
   await page.getByRole('searchbox').fill('hacer');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   await page.getByText('Conjugations',{exact:true}).last().click();
   await page.getByText('hago',{exact:true}).waitFor();
   assert.deepEqual(errors,[]);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Explorer horizontal overflow');
   await page.getByRole('searchbox').fill('antojo');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   lastPlayed=await countPlayed();
   await page.locator('.word-study-model').getByRole('button',{name:'Hear antojo',exact:true}).first().click();
   await waitPlayed(lastPlayed); lastPlayed=await countPlayed();
   assert.equal(await page.locator('#facil-lesson-audio').isVisible(),false);
   await finishClip();
   const beforeOffline=audio.filter(u=>u===remoteBase+'d'.repeat(64)+'.mp3').length;
   await ctx.setOffline(true);
   const cached=await page.evaluate(async()=>{const result=await window.FacilExperience.resolveRecording('antojo',{wordStudy:true});return !!result?.blob;});
   assert.equal(cached,true,'Previously downloaded Javier recording works offline');
   await ctx.setOffline(false);
   assert.equal(audio.filter(u=>u===remoteBase+'d'.repeat(64)+'.mp3').length,beforeOffline,'Offline playback did not download again');
   await page.getByRole('searchbox').fill('La taza está cerca de la ventana.');
   await page.getByRole('button',{name:'Break down Spanish',exact:true}).click();
   const breakdown=page.locator('article').filter({has:page.getByRole('heading',{name:'Spanish sentence breakdown'})});
   await breakdown.getByRole('button',{name:'Hear La taza está cerca de la ventana.',exact:true}).waitFor();
   assert.match(await breakdown.locator('.word-study-grid').innerText(),/taza/i);
   await page.evaluate(()=>Object.defineProperty(window.speechSynthesis,'getVoices',{configurable:true,value:()=>[]}));
   assert.equal(await page.evaluate(async()=>!!await window.FacilExperience.resolveRecording('ventana',{wordStudy:true})),false,'Mock library intentionally has no usable ventana clip');
   lastPlayed=await countPlayed();
   await breakdown.locator('.word-study-model').getByRole('button',{name:'Hear ventana',exact:true}).click();
   await page.waitForTimeout(350);
   assert.equal(await countPlayed(),lastPlayed,'A missing clip must not play a substitute');
   assert.equal(await page.locator('#facil-lesson-audio').isVisible(),false);
   await page.evaluate(()=>{
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
     getVoices:()=>[{lang:'es-MX',name:'Test Spanish voice'}],cancel(){},resume(){},
     speak(){window.robotVoiceCalled=true;}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:function(text){this.text=text;}});
   });
   lastPlayed=await countPlayed();
   await breakdown.locator('.word-study-model').getByRole('button',{name:'Hear ventana',exact:true}).click();
   await page.waitForTimeout(350);
   assert.equal(await countPlayed(),lastPlayed,'A missing clip must not start any other audio');
   assert.equal(await page.locator('#facil-lesson-audio').isVisible(),false);
   assert.equal(await page.evaluate(()=>!!window.robotVoiceCalled),false,'Missing clips never play robotic narration');
   assert.equal(await page.evaluate(()=>window.__audioProbe.overlap),false,'Javier recordings never overlap');

   await page.getByRole('searchbox').fill('mexico');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   assert.match(await page.locator('#explorer-status').innerText(),/course matches/);
   await page.getByRole('searchbox').fill('unfindable English phrase zzzz');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   await page.getByText('No match in the course library.',{exact:false}).waitFor();
   assert.equal(await page.getByRole('heading',{name:'Spanish sentence breakdown'}).count(),0);
   await page.getByRole('searchbox').fill('traer');
   await page.getByRole('button',{name:'Search',exact:true}).click();
   await page.getByText('Conjugations',{exact:true}).last().click();
   await page.getByText('he traído',{exact:true}).waitFor();
   // Placement must not award a listening score on a click with no recording.
   await page.evaluate(()=>window.Facil.navigate('placement'));await click('path-test');
   for(let i=0;i<9;i++)await click('path-unknown');
   const heard=page.locator('[data-action="path-heard"]');
   await heard.waitFor();assert.equal(await heard.isEnabled(),false);
   const placementBefore=await countPlayed();
   if(mobile){
    await Promise.all([page.waitForResponse(r=>r.url()===remoteBase+placeClip&&r.status()===404),click('path-listen')]);
    await page.waitForTimeout(350);
    assert.equal(await heard.isEnabled(),false,'Placement cannot claim a failed recording was heard');
    assert.equal(await countPlayed(),placementBefore);
   }else{
    await click('path-listen');await waitPlayed(placementBefore);assert.equal(await heard.isEnabled(),true);
    await heard.click();await page.getByRole('button',{name:'Where is the bathroom?',exact:true}).click();
   }
   await click('path-skip-listen');
   console.log('PASS: placement audio starts before self-confirmation; unavailable listening may be skipped without score');
   const pages=['dashboard','course','practice','arcade','display','explorer','progress','tutor','immersion','simulator','audio-lab','patterns','stories','coach','notebook','visual','achievements','workshops','sentences','vocabulary','review','library','conversation','roleplays','listening','writing','grammar','analysis','speaking','placement','pathway','foundations','conjugations'];
   await page.evaluate(()=>window.Facil.navigate('display'));
   await page.locator('[data-key="theme"][data-value="dark"]').click();
   assert.equal(await page.locator('html').getAttribute('data-facil-theme'),'dark');
   for(const target of pages){
     await page.evaluate(p=>window.Facil.navigate(p),target);
     assert.ok(await page.locator('#app h1').count(),target+' has no heading');
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),target+' horizontal overflow');
   }
   await page.evaluate(()=>window.Facil.navigate('display'));
   await page.locator('[data-key="theme"][data-value="light"]').click();
   assert.equal(await page.locator('html').getAttribute('data-facil-theme'),'light');
   // Tablet viewport navigation, including keyboard focus.
   if(mobile){await page.setViewportSize({width:768,height:1024});await page.evaluate(()=>window.Facil.navigate('practice'));await page.keyboard.press('Tab');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
   assert.deepEqual(errors,[]);
   console.log('PASS: Explorer search, complete conjugation tenses, dark/light preferences and '+pages.length+' major page render checks');
   console.log('PASS: Explorer reverse lookup, favorites across reload, spaced review, and Mexican Spanish verb forms');
   console.log('PASS:',mobile?'mobile: supported path, correction & retry':'desktop: challenge, typed recall, resume and recorded-audio request');
   await ctx.close();
  }
  const offline=await browser.newContext({serviceWorkers:'allow'});
  const offlinePage=await offline.newPage();
  await offlinePage.goto(base);
  await offlinePage.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:30000});
  const build=await offlinePage.locator('meta[name="facil-build"]').getAttribute('content');
  assert.ok(build);
  const bundled=await offlinePage.evaluate(()=>Object.values(window.FacilJavierLibrary)[0]);
  const url=base+'audio/'+bundled;
  const online=await offlinePage.evaluate(async url=>{const r=await fetch(url);return [r.status,(await r.arrayBuffer()).byteLength]},url);
  assert.equal(online[0],200);assert.ok(online[1]>128);
  await offline.setOffline(true);
  const cached=await offlinePage.evaluate(async url=>{const r=await fetch(url,{headers:{Range:'bytes=0-127'}});return [r.status,(await r.arrayBuffer()).byteLength]},url);
  assert.deepEqual(cached,[206,128]);
  await offlinePage.reload({waitUntil:'domcontentloaded'});
  assert.equal(await offlinePage.locator('meta[name="facil-build"]').getAttribute('content'),build);
  await offlinePage.locator('[data-page="arcade"]:visible').first().click();
  await offlinePage.locator('[data-action="arcade-tab"][data-value="town"]').click();
  await offlinePage.locator(".adventure-map img").evaluate(el=>el.decode());
  await offlinePage.locator('.adventure-pin[data-value="market"]').click();
  await offlinePage.locator('[data-action="adventure-answer"][data-value="1"]').click();
  await offlinePage.locator(".adventure-feedback.good").waitFor();
  await offlinePage.locator('[data-action="adventure-map"]').click();
  await offlinePage.locator('[data-page="world"]:visible').first().click();
  await offlinePage.evaluate(async()=>{const img=new Image();img.src="mexico-atlas.webp";await img.decode();if(img.naturalWidth!==1536)throw Error("Offline map atlas failed");});
  await offlinePage.locator('[data-action="world-visit"][data-value="chihuahua"]').click();
  await offlinePage.locator('[data-action="world-branch"][data-value="plaza"]').click();
  const choice=await offlinePage.evaluate(()=>FacilWorld.current(Facil.progress).correct);
  await offlinePage.locator('[data-action="world-answer"][data-value="'+choice+'"]').click();
  await offlinePage.locator(".adventure-feedback.good").waitFor();
  await offlinePage.locator('[data-page="mundo"]:visible').first().click();
  await offlinePage.evaluate(async()=>{for(let i=0;i<3;i++){const img=new Image();img.src="mundo-character-"+i+".webp";await img.decode();if(img.naturalWidth!==1536||img.naturalHeight!==1024)throw Error("Offline Mi Mundo artwork failed");}if(document.querySelectorAll(".mundo-approved").length!==11)throw Error("Approved cast not active offline");});
  // Dog audio and interactive turntable are part of the offline shell.
  await offlinePage.evaluate(async()=>{for(const dog of ["chico","perro"]){const r=await fetch("audio/"+dog+"-bark.mp3");if(!r.ok||(await r.arrayBuffer()).byteLength<1000)throw Error("Offline bark missing: "+dog);}if(document.querySelectorAll("[data-character-spin]").length!==11)throw Error("Offline turn controls missing");});
  await offlinePage.locator('[data-action="mundo-difficulty"][data-value="starter"]').click();
  await offlinePage.locator('[data-action="mundo-start"][data-value="lupe"]').first().click();
  await offlinePage.locator('[data-action="mundo-answer"][data-value="0"]').click();
  await offlinePage.locator(".adventure-feedback.good").waitFor();
  await offline.close();
  console.log('PASS: actual service worker installs, serves byte-range audio, reloads app, and opens Lupe’s Mi Mundo mission offline');
 }finally{await browser.close();server.close();}
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});

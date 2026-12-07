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
console.log('PASS: pilot adaptation, missed-skill follow-up, checkpoint validity');

const server=http.createServer((req,res)=>{
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/Facil\//,'')||'index.html';
 const file=path.join(root,name);
 // Recorded-audio path and large unrelated inventory are mocked only in local tests.
 if(name==='audio-lab-data.js'&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'application/javascript'});return res.end('window.FacilAudioLabData=[];');}
 if(name.endsWith('.mp3')&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'audio/mpeg'});return res.end(Buffer.from('ID3')); }
 if(name.endsWith('.png')&&!fs.existsSync(file)){res.writeHead(200,{'Content-Type':'image/png'});return res.end(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64'));}
 if(!fs.existsSync(file)){res.writeHead(404);return res.end('Not found');}
 const ext=path.extname(file);res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'application/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png','.mp3':'audio/mpeg'}[ext]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/Facil/';
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--no-sandbox']});
 try{
  for(const mobile of [false,true]){
   const ctx=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:'block'});
   await ctx.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
   const page=await ctx.newPage(),errors=[],audio=[];
   page.on('pageerror',err=>errors.push(err.message));page.on('request',req=>{if(req.url().endsWith('.mp3'))audio.push(req.url());});
   await page.goto(base);
   const click=async action=>page.locator('[data-action="'+action+'"]').first().click();
   await click('path-pilot-home');
   await page.getByRole('heading',{name:'Learn a new phrase'}).waitFor();
   assert.equal(await page.locator('.pilot-choice').count(),0,'No answer choices during instruction');
   await click('path-pilot-audio');
   await page.waitForTimeout(250);
   assert.ok(audio.some(u=>u.includes('13fe23bbab5b565e2756214ea723a003fcc2bdd2270dfaed21c034f27a7e3d18.mp3')),'Javier recording not requested');
   await click('path-pilot-practice');
   await page.getByRole('button',{name:mobile?'Hasta luego.':'Buenos días.',exact:true}).click();
   await page.getByRole('status').filter({hasText:mobile?'Not quite':'Muy bien'}).waitFor();
   await click('path-pilot-next');
   await page.reload();
   await click('path-pilot-home');
   await page.getByText('Me llamo Ana.',{exact:true}).waitFor();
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
   await click('path-pilot-transcript');await page.getByRole('button',{name:'My name is Ana.',exact:true}).click();await click('path-pilot-next');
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
   assert.equal(await page.locator('.pilot-result strong').first().textContent(),mobile?'4/6':'6/6');
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).pathway.foundationDone),1);
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('facil-progress-v2')).pathway.pilot),undefined);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow');
   assert.deepEqual(errors,[]);
   await click('path-pilot-continue');
   await page.getByRole('heading',{name:'Letters and accents',exact:true}).waitFor();
   assert.equal(await page.locator('body.lesson-focus').count(),0,'Other lessons unchanged');
   console.log('PASS:',mobile?'mobile: supported path, correction & retry':'desktop: challenge, typed recall, resume and recorded-audio request');
   await ctx.close();
  }
 }finally{await browser.close();server.close();}
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});

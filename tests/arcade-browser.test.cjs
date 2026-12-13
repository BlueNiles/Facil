const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".mp3":"audio/mpeg",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/Facil\//,"")||"index.html",file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return;}res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);
});
function wave(){const rate=16000,count=rate*3,b=Buffer.alloc(44+count*2);b.write("RIFF",0);b.writeUInt32LE(b.length-8,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(count*2,40);for(let i=0;i<count;i++)b.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*220/rate)*8000),44+i*2);return b;}
(async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port+"/Facil/";
 const browser=await chromium.launch({headless:true});
 try{
 for(const mobile of [false,true]){
  const c=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:"block"});
  await c.addInitScript(()=>{const Native=window.Audio,seen=new Set();window.audioTest={started:0,overlap:false};window.Audio=function(...args){const a=new Native(...args);a.addEventListener("playing",()=>{for(const b of seen)if(b.paused||b.ended)seen.delete(b);seen.add(a);window.audioTest.started++;if(seen.size>1)window.audioTest.overlap=true;});for(const name of ["pause","ended","error","emptied"])a.addEventListener(name,()=>seen.delete(a));return a;};window.Audio.prototype=Native.prototype;});
  const requests=[],errors=[];await c.route("**/*",r=>{const u=r.request().url();if(u.includes("/course-audio/manifest"))return r.fulfill({json:{version:1,recordings:{}},headers:{"Access-Control-Allow-Origin":"*"}});if(u.endsWith(".mp3"))return r.fulfill({contentType:"audio/wav",body:wave(),headers:{"Access-Control-Allow-Origin":"*"}});return u.startsWith(base)?r.continue():r.abort();});
  const p=await c.newPage();p.on("pageerror",e=>{errors.push(e.message);console.error("PAGE ERROR",e.message)});p.on("request",r=>requests.push(r.url()));
  await p.goto(base);await p.locator(".arcade-home").click();await p.getByRole("heading",{name:"Ready to play?"}).waitFor();
  const before=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered}));
  const click=(a,v)=>p.locator('[data-action="arcade-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')).first().click();
  const play=id=>click("start",id),back=()=>click("back"), next=()=>click("next");
  const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const bank=await p.evaluate(()=>({words:FacilArcade.WORDS,sentences:FacilArcade.SENTENCES,clues:FacilArcade.CLUES,orders:FacilArcade.ORDERS}));
  await noOverflow();await click("level","starter");
  await play("memory");assert.equal(await p.locator(".arcade-flip").count(),8);
  // Discover visible cards through actual flips; retain matching labels and finish.
  const memory={};for(let i=0;i<8;i+=2){await click("flip",i);memory[i]=await p.locator(".arcade-flip").nth(i).getAttribute("aria-label");await click("flip",i+1);if(await p.locator(".arcade-results").count())break;memory[i+1]=await p.locator(".arcade-flip").nth(i+1).getAttribute("aria-label");if(await p.locator('[data-action="arcade-flip-back"]').count())await click("flip-back");if(await p.locator(".arcade-results").count())break;}
  while(await p.locator(".arcade-memory").count()){
   const cards=await p.locator(".arcade-flip").evaluateAll(els=>els.map((el,i)=>({i,matched:el.classList.contains("matched")})));
   const a=cards.find(x=>!x.matched);if(!a)break;
   const item=bank.words.find(q=>[q.es,q.en+" picture"].includes(memory[a.i]));assert.ok(item,"Unidentified card "+memory[a.i]);
   const b=cards.find(x=>x.i!==a.i&&!x.matched&&[item.es,item.en+" picture"].includes(memory[x.i]));assert.ok(b,"missing pair");
   await click("flip",a.i);await click("flip",b.i);
  }
  await p.getByRole("heading",{name:"Round complete!"}).waitFor();await back();
  await play("rush");await click("rush-untimed");
  const firstText=await p.locator(".arcade-prompt span[lang]").innerText(),word=bank.words.find(q=>q.es===firstText);assert.ok(word);
  await p.locator(".arcade-option").filter({hasNotText:word.en}).first().click();await p.locator(".arcade-feedback.miss").waitFor();await next();
  // Pause on real navigation then resume the same round.
  await p.locator('[data-page="dashboard"]:visible').first().click();await p.locator(".arcade-home").click();await click("resume");await p.locator(".arcade-round-head").waitFor();
  while(await p.locator(".arcade-active").count()){
   const es=await p.locator(".arcade-prompt span[lang]").innerText(),q=bank.words.find(x=>x.es===es);
   await click("answer",q.en);await next();
  }
  await p.getByText("Practice these again",{exact:true}).waitFor();await back();
  await p.clock.install();await play("rush");await click("rush-timed");await p.locator("#arcade-clock").waitFor();await p.clock.fastForward(46000);await p.getByRole("heading",{name:"Time is up!"}).waitFor();await back();
  async function solveClues(){while(await p.locator(".arcade-active").count()){
   await click("transcript");const es=await p.locator(".arcade-clue p").innerText();const q=bank.clues.find(x=>x.es===es);
   assert.ok(q);await click("answer",q.answer);await next();
  }}
  await play("detective");
  const listened=await p.evaluate(()=>audioTest.started);
  await p.locator(".arcade-listen").click();await p.waitForFunction(n=>audioTest.started>n,listened);
  await p.locator(".arcade-listen").click();await p.waitForFunction(n=>audioTest.started>n+1,listened);
  assert.equal(await p.evaluate(()=>audioTest.overlap),false);await solveClues();await back();
  async function solveSentences(){while(await p.locator(".arcade-active").count()){
   const en=await p.locator(".arcade-prompt span").innerText(),q=bank.sentences.find(x=>x.en===en);assert.ok(q);
   for(const token of q.es.replace(/^[¿¡]|[?.!,;:]$/gu,"").split(" ")){const tile=p.locator(".arcade-bank button:not(:disabled)").filter({hasText:new RegExp("^"+token.replace(/[.*+?^$${}()|[\]\\]/g,"\\$&")+"$")});await tile.first().click();}
   await click("answer","build");await p.locator(".arcade-feedback.good").waitFor();await next();
  }}
  await play("scramble");await solveSentences();await back();
  async function solveTaco(){while(await p.locator(".arcade-active").count()){
   await click("transcript");const es=await p.locator(".arcade-clue p").innerText(),q=bank.orders.find(x=>x.es===es);assert.ok(q);
   const items=q.id==="t-two"?["taco","taco"]:q.id==="t-onion"?["taco plate"]:[q.answer];for(const item of items)await click("tray-add",item);await click("answer","serve");await p.locator(".arcade-feedback.good").waitFor();await next();
  }}
  await play("taco");await solveTaco();await back();
  await play("showdown");while(await p.locator(".arcade-active").count()){
   if(await p.locator(".arcade-clue").count()){await click("transcript");const es=await p.locator(".arcade-clue p").innerText();await click("answer",bank.clues.find(x=>x.es===es).answer);}
   else{const es=await p.locator(".arcade-prompt span[lang]").innerText(),q=[...bank.words,...bank.sentences].find(x=>x.es===es);await click("answer",q.en);}await next();
  }
  await back();await click("tab","town");assert.equal(await p.locator('[data-action="arcade-mission"]:disabled').count(),2);await click("mission","plaza");await solveClues();await p.getByRole("heading",{name:"Passport stamp earned!"}).waitFor();await back();assert.equal(await p.locator('[data-action="arcade-mission"]:disabled').count(),1);
  await click("mission","taqueria");await solveTaco();await back();await click("mission","cafe");await solveSentences();await back();
  assert.equal(await p.locator(".arcade-passport strong").innerText(),"3/3");
  const after=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered}));
  assert.deepEqual(after,before,"Course progress must not be changed by arcade scoring");
  await p.reload();await p.locator(".arcade-home").click();assert.equal(await p.locator(".arcade-passport strong").innerText(),"3/3");assert.equal(await p.evaluate(()=>Object.keys(Facil.progress.arcade.records).length),6);
  await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="theme"][data-value="dark"]').click();await p.locator('[data-page="arcade"]:visible').first().click();await noOverflow();
  assert.deepEqual(errors,[]);assert.ok(!requests.some(u=>/\/voice(?:\?|$)|\/generate(?:\?|$)/.test(u)),"No paid generation");
  console.log("PASS:",mobile?"mobile":"desktop","six games, three town missions, progress persistence, separate course XP, repeated Javier taps, dark mode and layout");await c.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());

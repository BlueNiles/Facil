const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg",".webmanifest":"application/manifest+json"};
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
  await p.goto(base+"?adventure=1");await p.getByRole("heading",{name:"Explore Villa Fácil"}).waitFor();
  const click=(a,v)=>p.locator('[data-action="adventure-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')+':visible').first().click();
  const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow");
  const A=await p.evaluate(()=>({missions:FacilAdventure.missions,bank:FacilAdventure.bank}));
  const before=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered,arcade:Facil.progress.arcade}));
  await p.locator(".adventure-map img").evaluate(el=>el.decode());assert.equal(await p.locator(".adventure-map img").evaluate(el=>el.naturalWidth>0),true);
  assert.equal(await p.locator(".adventure-pin").count(),9);assert.equal(await p.locator('[data-action="adventure-start"][data-value="puebla"]').isDisabled(),true);await noOverflow();
  const solve=async(ids,wrong=false,listen=false)=>{for(let i=0;i<ids.length;i++){const q=A.bank[ids[i]];if(listen&&i===0){
   const n=await p.evaluate(()=>audioTest.started);await click("audio");await p.waitForFunction(n=>audioTest.started>n,n);await click("audio");await p.waitForFunction(n=>audioTest.started>n+1,n);assert.equal(await p.evaluate(()=>audioTest.overlap),false);
   await p.waitForFunction(()=>!!document.querySelector(".adventure-javier .teacher-speaking"));
  }
  await click("answer",wrong?(q.answer+1)%q.options.length:q.answer);await p.locator(".adventure-feedback").waitFor();assert.equal(await p.locator(".adventure-feedback").evaluate((el,cls)=>el.classList.contains(cls),wrong?"miss":"good"),true);await click("next");
  }await p.getByRole("heading",{name:wrong?"Mission complete":"Passport stamp earned!"}).waitFor();await noOverflow();};
  await click("start","plaza");await click("branch","market");await solve(["bag","chair","keys"],false,true);await click("map");
  await click("start","market");await click("answer",0);assert.match(await p.locator(".adventure-budget").innerText(),/50 \/ 50 pesos left/);await click("next");await click("answer",2);assert.match(await p.locator(".adventure-budget").innerText(),/35 \/ 50 pesos left/);await click("next");await click("answer",0);await click("next");await p.getByRole("heading",{name:"Mission complete"}).waitFor();await click("map");
  await click("start","market");await solve(A.missions.find(m=>m.id==="market").ids);await click("map");
  for(const m of A.missions.filter(m=>!m.unlock&&!["market","plaza"].includes(m.id))){await click("start",m.id);await solve(m.ids);await click("map");}
  for(const m of A.missions.filter(m=>m.unlock)){await click("start",m.id);await solve(m.ids);await click("map");}
  assert.equal(await p.evaluate(()=>Facil.progress.adventure.stamps.length),11);
  const balance=await p.evaluate(()=>Facil.progress.adventure.coins);assert.equal(balance,132);
  await click("tab","rewards");await click("buy","compass");assert.equal(await p.evaluate(()=>Facil.progress.adventure.coins),balance-15);assert.equal(await p.locator(".adventure-accessory").innerText(),"🧭");
  await click("tab","challenges");await p.getByRole("heading",{name:"Daily challenge"}).waitFor();await noOverflow();
  await click("map");await click("start","plaza");await click("branch","plaza");await click("answer",A.bank.keys.answer);await click("next");await p.locator('[data-page="arcade"]:visible').first().click();await p.locator('[data-action="arcade-tab"][data-value="town"]').click();await click("resume");await p.getByRole("heading",{name:A.bank.station.prompt}).waitFor();await click("answer",A.bank.station.answer);await click("next");await click("answer",A.bank.chair.answer);await click("next");await p.getByRole("heading",{name:"Mission complete"}).waitFor();assert.equal(await p.evaluate(()=>Facil.progress.adventure.coins),balance-15);
  const after=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered,arcade:Facil.progress.arcade}));assert.deepEqual(after,before);
  await p.reload();await p.getByRole("heading",{name:"Explore Villa Fácil"}).waitFor();assert.equal(await p.evaluate(()=>Facil.progress.adventure.stamps.length),11);assert.equal(await p.evaluate(()=>Facil.progress.adventure.equipped),"compass");
  await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="theme"][data-value="dark"]').click();await p.goto(base+"?adventure=1");await noOverflow();
  assert.deepEqual(errors,[]);assert.ok(!requests.some(u=>/\/voice(?:\?|$)|\/generate(?:\?|$)/.test(u)));
  console.log("PASS:",mobile?"mobile":"desktop","all eleven adventures, two mystery routes, budget and incorrect feedback, coin ledger, rewards, challenge UI, persistence, audio overlap and mascot, dark mode, original course progress");await c.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());

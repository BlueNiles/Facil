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
  await c.addInitScript(()=>{const Native=window.Audio,seen=new Set();window.audioTest={started:0,overlap:false};window.Audio=function(...args){const a=new Native(...args);a.addEventListener("playing",()=>{for(const b of seen)if(b.paused||b.ended)seen.delete(b);seen.add(a);window.audioTest.started++;if(seen.size>1)window.audioTest.overlap=true;});for(const name of ["pause","ended","error","emptied"])a.addEventListener(name,()=>seen.delete(a));return a;};window.Audio.prototype=Native.prototype;
   window.SpeechRecognition=class{start(){window.setTimeout(()=>{this.onresult?.({results:[[{transcript:"Me llamo Ana."}]]});this.onend?.();},20);}abort(){}};
  });
  const requests=[],errors=[];await c.route("**/*",r=>{const u=r.request().url();if(u.includes("/course-audio/manifest"))return r.fulfill({json:{version:1,recordings:{}},headers:{"Access-Control-Allow-Origin":"*"}});if(u.endsWith(".mp3"))return r.fulfill({contentType:"audio/wav",body:wave(),headers:{"Access-Control-Allow-Origin":"*"}});return u.startsWith(base)?r.continue():r.abort();});
  const p=await c.newPage();p.on("pageerror",e=>{errors.push(e.message);console.error("PAGE ERROR",e.message)});p.on("request",r=>requests.push(r.url()));
  await p.goto(base+"?world=1");await p.getByRole("heading",{name:"Explore México"}).waitFor();
  const click=(a,v)=>p.locator('[data-action="world-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')+':visible').first().click();
  const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow");
  const W=await p.evaluate(()=>({places:FacilWorld.places,objects:Object.keys(FacilWorld.objects)}));
  const before=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered,arcade:Facil.progress.arcade}));
  assert.equal(await p.locator(".world-destination").count(),8);assert.equal(await p.locator('[data-action="world-visit"][data-value="chihuahua"]').isEnabled(),true);assert.equal(await p.locator('[data-action="world-visit"][data-value="hospital"]').isEnabled(),true);assert.equal(await p.locator('[data-action="world-visit"][data-value="cdmx"]').isEnabled(),false);
  const atlas=await p.evaluate(async()=>{const im=new Image();im.src="mexico-atlas.webp";await im.decode();return [im.naturalWidth,im.naturalHeight]});assert.deepEqual(atlas,[1536,1024]);await noOverflow();
  await click("visit","home");await p.getByRole("heading",{name:"Mi casa",exact:true}).waitFor();
  let n=await p.evaluate(()=>audioTest.started);await click("object","la mesa");await p.waitForFunction(n=>audioTest.started>n,n);assert.match(await p.locator(".world-word").innerText(),/la mesa/);
  await click("object","el refrigerador");await p.waitForFunction(n=>audioTest.started>n+1,n);assert.equal(await p.evaluate(()=>audioTest.overlap),false);
  await click("room","bedroom");await click("object","la cama");await p.locator(".world-word").waitFor();await noOverflow();await click("map");
  await click("visit","hospital");await p.getByRole("heading",{name:"Hospital picture vocabulary"}).waitFor();await click("object","el termómetro");await p.locator(".world-word").waitFor();await click("start","hospital");await click("branch","patient");
  let q=await p.evaluate(()=>FacilWorld.current(Facil.progress));await click("answer",q.correct);await p.locator(".adventure-feedback.good").waitFor();
  const saved=await p.evaluate(()=>Facil.progress.world.session);await p.reload();await click("resume");assert.deepEqual(await p.evaluate(()=>Facil.progress.world.session),saved);await p.locator(".adventure-feedback.good").waitFor();await click("next");
  async function solveRemaining(first=false){let limit=0;while(await p.locator(".world-mission-top").count()){assert.ok(++limit<6);const s=await p.evaluate(()=>Facil.progress.world.session);q=await p.evaluate(()=>FacilWorld.current(Facil.progress));if(!s.pending){await click("answer",q.correct);await p.locator(".adventure-feedback.good").waitFor();}await click("next");}await p.getByRole("heading",{name:first?"Passport stamp earned!":"Adventure complete"}).waitFor();await noOverflow();}
  await solveRemaining(true);await click("map");
  await click("difficulty","challenge");await click("visit","chihuahua");await click("branch","plaza");
  assert.match(await p.locator(".adventure-speech").innerText(),/Listen carefully/);n=await p.evaluate(()=>audioTest.started);await click("audio");await p.waitForFunction(n=>audioTest.started>n,n);await click("audio");await p.waitForFunction(n=>audioTest.started>n+1,n);assert.equal(await p.evaluate(()=>audioTest.overlap),false);await p.waitForFunction(()=>!!document.querySelector(".adventure-javier .teacher-speaking"));await click("transcript");assert.ok(await p.locator(".adventure-speech span[lang]").count());await solveRemaining(true);await click("map");
  await click("visit","conversation");await click("branch","neighbor");assert.equal((await p.evaluate(()=>FacilWorld.current(Facil.progress))).id,"intro");await click("mode","text");await click("mic");await p.waitForFunction(()=>document.querySelector("#world-response")?.value==="Me llamo Ana.");await click("submit");await p.locator(".adventure-feedback.good").waitFor();await click("next");await p.getByText("They understood you and continue the conversation.",{exact:true}).waitFor();await solveRemaining(true);await click("map");
  for(const m of W.places.filter(m=>!["hospital","chihuahua","conversation"].includes(m.id))){if(m.id==="home")await click("start",m.id);else await click("visit",m.id);await click("branch",m.routes[0].id);await solveRemaining(true);await click("map");}
  assert.equal(await p.evaluate(()=>Facil.progress.world.stamps.length),8);
  await click("visit","mystery");await click("branch","station");await solveRemaining();assert.match(await p.locator(".world-notice").innerText(),/station clerk/);await click("map");
  await click("collection");await click("buy","house-plant");assert.ok((await p.evaluate(()=>Facil.progress.adventure.owned)).includes("house-plant"));await click("room","kitchen");assert.equal(await p.locator(".world-decor span").count(),1);
  const after=await p.evaluate(()=>({completed:Facil.progress.completedLessons.slice(),mastered:Facil.progress.mastered.slice(),xp:Facil.progress.xp,answered:Facil.progress.totalAnswered,arcade:Facil.progress.arcade}));assert.deepEqual(after,before);
  await p.reload();await p.getByRole("heading",{name:"Explore México"}).waitFor();assert.equal(await p.evaluate(()=>Facil.progress.world.stamps.length),8);assert.ok((await p.evaluate(()=>Facil.progress.world.seen)).includes("la cama"));
  await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="theme"][data-value="dark"]').click();await p.goto(base+"?world=1");await noOverflow();
  assert.deepEqual(errors,[]);assert.ok(!requests.some(u=>/\/voice(?:\?|$)|\/generate(?:\?|$)/.test(u)));
  console.log("PASS:",mobile?"mobile":"desktop","eight destinations, home and hospital hotspots, actual UI transcript controls, mocked microphone transcript review, repeated audio, resume after reload and pending feedback, city unlocks, mystery alternate endings, furniture, wallet and old progress");await c.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());

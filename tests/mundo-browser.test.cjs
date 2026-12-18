const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/Facil\//,"")||"index.html",file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return;}res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);
});
function wave(){const rate=16000,count=rate*3,b=Buffer.alloc(44+count*2);b.write("RIFF",0);b.writeUInt32LE(b.length-8,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(count*2,40);for(let i=0;i<count;i++)b.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*220/rate)*8000),44+i*2);return b;}
(async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port+"/Facil/";
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{for(const mobile of [false,true]){
 const c=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:"block"});
 await c.addInitScript(()=>{const Native=window.Audio,seen=new Set();window.audioTest={started:0,overlap:false};window.Audio=function(...args){const a=new Native(...args);a.addEventListener("playing",()=>{for(const b of seen)if(b.paused||b.ended)seen.delete(b);seen.add(a);window.audioTest.started++;if(seen.size>1)window.audioTest.overlap=true;});for(const name of ["pause","ended","error","emptied"])a.addEventListener(name,()=>seen.delete(a));return a;};window.Audio.prototype=Native.prototype;});
 const requests=[],errors=[];await c.route("**/*",r=>{const u=r.request().url();if(u.includes("/course-audio/manifest"))return r.fulfill({json:{version:1,recordings:{}},headers:{"Access-Control-Allow-Origin":"*"}});if(u.endsWith(".mp3")&&!u.endsWith("-bark.mp3"))return r.fulfill({contentType:"audio/wav",body:wave(),headers:{"Access-Control-Allow-Origin":"*"}});return u.startsWith(base)?r.continue():r.abort();});
 const p=await c.newPage();p.on("pageerror",e=>errors.push(e.message));p.on("request",r=>requests.push(r.url()));await p.goto(base+"?mundo=1");await p.getByRole("heading",{name:"Mi Mundo",exact:true}).waitFor();
 const loc=(a,v)=>p.locator('[data-action="mundo-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')+':visible').first();
 const click=(a,v)=>loc(a,v).click(),noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow");
 const course=()=>p.evaluate(()=>({completed:Facil.progress.completedLessons,mastered:Facil.progress.mastered,xp:Facil.progress.xp,answered:Facil.progress.totalAnswered,arcade:Facil.progress.arcade,world:Facil.progress.world}));
 const before=await course(),wallet=await p.evaluate(()=>Facil.progress.adventure.coins);
 assert.equal(await p.locator(".mundo-card").count(),12);await p.getByText("Cleaning business owner",{exact:true}).waitFor();await noOverflow();
 const atlas=await p.evaluate(async()=>Promise.all([0,1,2].map(async i=>{const im=new Image();im.src="mundo-character-"+i+".webp";await im.decode();return [im.naturalWidth,im.naturalHeight]})));assert.deepEqual(atlas,[[1536,1024],[1536,1024],[1536,1024]]);
 assert.equal(await p.locator(".mundo-approved").count(),11);assert.equal(await p.locator(".mundo-approved[aria-label='Lupe']").count(),1);assert.match(await p.locator(".mundo-approved[aria-label='Lupe']").getAttribute("style"),/mundo-character-1\.webp/);assert.match(await p.locator(".mundo-approved[aria-label='Perro']").getAttribute("style"),/mundo-character-2\.webp/);
 const crops=await p.locator(".mundo-approved").evaluateAll(nodes=>nodes.map(n=>{const r=Number(n.style.getPropertyValue("--ratio"));return Math.abs(n.offsetWidth/n.offsetHeight-r)<.03&&n.offsetWidth>0&&n.offsetHeight>0}));assert.ok(crops.every(Boolean));
 // Every illustrated neighbor has a turntable, and barking uses real local audio files.
 assert.equal(await p.locator("[data-character-spin]").count(),11);
 const maria=p.locator('[data-cast="maria"] [data-character-turn]');
 assert.match(await maria.locator(".mundo-portrait").evaluate(n=>getComputedStyle(n).animationName),/cast-idle/);
 await p.getByRole("button",{name:"Spin Maria 360 degrees"}).click();
 await p.waitForFunction(()=>document.querySelector('[data-cast="maria"] [data-character-turn]').getAnimations().some(a=>a.effect?.getKeyframes().some(k=>k.rotate?.includes("360deg"))));
 await p.waitForFunction(()=>/^(?:y )?0deg$/.test(document.querySelector('[data-cast="maria"] [data-character-turn]').style.rotate));
 await maria.focus();await maria.press("ArrowRight");assert.match(await maria.evaluate(n=>n.style.rotate),/30deg/);await maria.press("Home");
 const bounds=await maria.boundingBox();await p.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await p.mouse.down();await p.mouse.move(bounds.x+bounds.width/2+35,bounds.y+bounds.height/2,{steps:5});await p.mouse.up();assert.ok(!/^(?:y )?0deg$/.test(await maria.evaluate(n=>n.style.rotate)));await p.getByRole("button",{name:"Spin Maria 360 degrees"}).click();await p.waitForFunction(()=>/^(?:y )?0deg$/.test(document.querySelector('[data-cast="maria"] [data-character-turn]').style.rotate)&&document.querySelector('[data-cast="maria"] [data-character-turn]').getAnimations().length===0);
 let barkCount=await p.evaluate(()=>audioTest.started);
 await p.getByRole("button",{name:"Hear Chico bark"}).click();await p.waitForFunction(n=>audioTest.started>n,barkCount);
 await p.getByRole("button",{name:"Hear Perro bark"}).click();await p.waitForFunction(n=>audioTest.started>n+1,barkCount);
 assert.equal(await p.evaluate(()=>audioTest.overlap),false);
 const contrast=()=>p.locator(".mundo-dialog-text .mundo-phrase strong").evaluate(n=>{const rgb=x=>x.match(/\d+/g).slice(0,3).map(Number);const lum=a=>a.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);const a=lum(rgb(getComputedStyle(n).color)),b=lum(rgb(getComputedStyle(n.closest(".mundo-dialog-text")).backgroundColor));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
 await click("difficulty","starter");await click("start","lupe");assert.ok(await contrast()>=7,"Light mode transcript contrast");await click("answer","0");await p.locator(".adventure-feedback.good").waitFor();assert.equal(await p.locator(".mood-cheer").count(),1);
 const saved=await p.evaluate(()=>Facil.progress.mundo.session);await p.reload();await click("resume");assert.deepEqual(await p.evaluate(()=>Facil.progress.mundo.session),saved);await p.locator(".adventure-feedback.good").waitFor();
 async function solve(){let i=0;while(await p.locator(".world-mission-top").count()){assert.ok(++i<6);const s=await p.evaluate(()=>Facil.progress.mundo.session);if(!s.pending){if(await p.locator("#mundo-reply").count()){if(await loc("reply").isDisabled())await click("transcript");const model=await p.evaluate(()=>FacilMundo.current(Facil.progress).reply.accept[0]);await p.locator("#mundo-reply").fill(model);await p.locator("#mundo-reply").press("Enter");}else{if(await loc("answer","0").isDisabled())await click("transcript");await click("answer","0");}await p.locator(".adventure-feedback.good").waitFor();}await click("next");}await p.getByRole("heading",{name:"Adventure complete!"}).waitFor();await noOverflow();await click("town");}
 await solve();await click("difficulty","challenge");await click("start","l");assert.equal(await loc("answer","0").isDisabled(),true);let n=await p.evaluate(()=>audioTest.started);await click("audio");await p.waitForFunction(n=>audioTest.started>n,n);await p.waitForFunction(()=>!document.querySelector('[data-action="mundo-answer"]').disabled);await click("audio");await p.waitForFunction(n=>audioTest.started>n+1,n);assert.equal(await p.evaluate(()=>audioTest.overlap),false);await solve();
 await click("difficulty","starter");const ids=await p.evaluate(()=>FacilMundo.people.map(x=>x.id));for(const id of ids.filter(id=>!["lupe","l"].includes(id))){await click("start",id);
 if(id==="perro"){
  const prior=await p.evaluate(()=>audioTest.started);
  await click("audio");await p.waitForFunction(v=>audioTest.started>v,prior);
  await click("bark",id);await p.waitForFunction(v=>audioTest.started>v+1,prior);
  await click("audio");await p.waitForFunction(v=>audioTest.started>v+2,prior);
  assert.equal(await p.evaluate(()=>audioTest.overlap),false);
 }
 await solve();}
 assert.equal(await p.evaluate(()=>Object.keys(Facil.progress.mundo.records).length),12);assert.equal(await p.evaluate(()=>Facil.progress.adventure.coins),wallet+144);await click("start","lupe");if(await loc("answer","1").isDisabled())await click("transcript");await click("answer","1");await p.locator(".adventure-feedback.miss").waitFor();assert.equal(await p.locator(".mood-encourage").count(),1);await solve();assert.equal(await p.evaluate(()=>Facil.progress.adventure.coins),wallet+144);assert.deepEqual(await course(),before);
 await click("week");await p.getByText("¡Excelente! Weekly star earned.").waitFor();await click("town");await click("difficulty","challenge");await click("start","hoka");for(let i=0;i<3;i++){if(await loc("answer","0").isDisabled())await click("transcript");await click("answer","0");await click("next");}await p.locator("#mundo-reply").waitFor();assert.ok(await loc("reply").isDisabled());await click("transcript");await p.locator("#mundo-reply").fill("Tengo sueño.");await click("reply");await p.locator(".adventure-feedback.miss").waitFor();await p.getByText("Model reply:",{exact:true}).waitFor();await click("next");await p.getByRole("heading",{name:"Adventure complete!"}).waitFor();await click("town");
 // Only synthetic artwork is loaded by this test; private photos and artwork are never committed.
 await click("privacy");
 const sample=await p.evaluate(()=>{const c=document.createElement("canvas");c.width=1536;c.height=1024;const ctx=c.getContext("2d");ctx.fillStyle="royalblue";ctx.fillRect(0,0,c.width,c.height);return c.toDataURL("image/webp").split(",")[1];});
 const pack={format:"facil-private-cast-v1",sheets:[sample,sample,sample]};
 const file=x=>({name:"test-cast.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(x))});
 await p.locator("#mundo-pack").setInputFiles(file(pack));await click("import");await p.getByText("Private artwork is active.",{exact:true}).waitFor();await click("town");assert.equal(await p.locator(".mundo-private").count(),9);assert.equal(await p.locator(".mundo-private-dog").count(),2);assert.match(await p.locator(".mundo-private").first().getAttribute("style"),/blob:/);
 await p.reload();await p.locator(".mundo-private").first().waitFor();await click("privacy");await p.locator("#mundo-pack").setInputFiles(file({...pack,sheets:["https://example.invalid/secret",sample,sample]}));await click("import");await p.getByText("Could not import this file. The existing cast was not changed.",{exact:true}).waitFor();await p.getByText("Private artwork is active.",{exact:true}).waitFor();
 await click("journal");const entry="Hola <script>alert(9)</script>";await p.locator("#mundo-journal").fill(entry);await click("save-journal");await p.getByText("Journal saved locally.",{exact:true}).waitFor();await p.reload();await click("journal");await p.waitForFunction(x=>document.querySelector("#mundo-journal")?.value===x,entry);
 assert.ok(!(await p.evaluate(()=>JSON.stringify(Facil.progress))).includes(entry));assert.ok(!(await p.evaluate(()=>JSON.stringify(Facil.progress))).includes(sample));assert.ok(!requests.some(u=>u.includes("example.invalid")||/\/voice(?:\?|$)|\/generate(?:\?|$)/.test(u)));
 await click("privacy");p.once("dialog",d=>d.accept());await click("remove");await p.getByText("Public characters are active.",{exact:true}).waitFor();await click("town");assert.equal(await p.locator(".mundo-approved").count(),11);await p.reload();await click("privacy");await p.getByText("Public characters are active.",{exact:true}).waitFor();await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="theme"][data-value="dark"]').click();await p.goto(base+"?mundo=1");await noOverflow();
 await click("difficulty","starter");await click("start","maria");assert.ok(await contrast()>=7,"Dark mode transcript contrast");
 await p.getByRole("button",{name:"Spin Maria 360 degrees"}).click();await p.waitForFunction(()=>document.querySelector("[data-character-turn]").getAnimations().length>0);
 await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="motion"][data-value="reduce"]').click();await p.goto(base+"?mundo=1");
 assert.equal(await p.locator(".mundo-portrait").first().evaluate(n=>getComputedStyle(n).animationName),"none");
 await p.goto(base);await p.getByRole("button",{name:"Spin Javier 360 degrees"}).waitFor();await p.locator('[data-page="display"]:visible').first().click();await p.locator('[data-key="motion"][data-value="system"]').click();await p.goto(base);
 await p.getByRole("button",{name:"Spin Javier 360 degrees"}).click();await p.waitForFunction(()=>document.querySelector(".home-stage .facil-teacher").getAnimations().some(a=>a.effect?.getKeyframes().some(k=>k.rotate?.includes("360deg"))));
 assert.equal(await p.evaluate(()=>audioTest.overlap),false);assert.deepEqual(errors,[]);
 console.log("PASS",mobile?"mobile":"desktop","all 12 adventures, resume, repeat audio with no overlap, weekly progress, coin idempotence, private synthetic import/remove/reload, journal escaping, dark mode and unchanged course progress");await c.close();
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());

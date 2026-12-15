const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg",".webmanifest":"application/manifest+json",".glb":"model/gltf-binary"};
const server=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/Facil\//,"")||"index.html",file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);});
function wave(){const rate=16000,count=rate*5,b=Buffer.alloc(44+count*2);b.write("RIFF",0);b.writeUInt32LE(b.length-8,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(count*2,40);for(let i=0;i<count;i++)b.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*220/rate)*8000*(.6+.4*Math.sin(i/rate*7))),44+i*2);return b;}
(async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port+"/Facil/";
 const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader"],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{for(const mobile of [false,true]){
  const c=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:"block",deviceScaleFactor:mobile?3:1});
  const requests=[],errors=[];await c.route("**/*",r=>{const u=r.request().url();if(u.includes("/course-audio/manifest"))return r.fulfill({json:{version:1,recordings:{}},headers:{"Access-Control-Allow-Origin":"*"}});if(u.endsWith(".mp3")&&!u.endsWith("-bark.mp3"))return r.fulfill({contentType:"audio/wav",body:wave(),headers:{"Access-Control-Allow-Origin":"*"}});return u.startsWith(base)?r.continue():r.abort();});
  const p=await c.newPage();p.on("pageerror",e=>errors.push(e.message));p.on("request",r=>requests.push(r.url()));p.on("console",m=>{if(m.type()==="warning")console.log(m.text().slice(0,220));});
  await p.goto(base+"?mundo=1&l3d=4");await p.getByRole("heading",{name:"Mi Mundo",exact:true}).waitFor();
  const loc=(a,v)=>p.locator('[data-action="mundo-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')+':visible').first();
  const before=await p.evaluate(()=>JSON.stringify({completed:Facil.progress.completedLessons,mastered:Facil.progress.mastered,xp:Facil.progress.xp}));
  assert.equal(await p.locator("canvas[aria-hidden=true]").count(),0);
  await loc("difficulty","starter").click();await loc("start","l").click();
  const stage=p.locator('[data-cast="l"] .mundo-character-view');
  await stage.locator("canvas").waitFor({timeout:60000});await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dReady==="true",null,{timeout:60000});
  assert.equal(await stage.locator("canvas").count(),1);if(mobile)assert.ok(await stage.locator("canvas").evaluate(e=>e.width/e.clientWidth>=2));assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.waitForFunction(()=>Number(document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dBlink)>.3,null,{timeout:15000});
  const sport=async(name)=>{await p.getByRole("button",{name,exact:true}).click();await p.waitForFunction(n=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dSport===n,name.toLowerCase(),{timeout:5000});};
  await sport("Dribble");await p.waitForFunction(()=>{const d=document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset;return d?.l3dBallRadius==="0.105"&&d.l3dContact==="true"&&Number(d.l3dContactError)<.055;},null,{timeout:15000});await p.waitForFunction(()=>Number(document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dBallY)<.24,null,{timeout:5000});
  await sport("Shoot");await p.waitForFunction(()=>{const d=document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset;return d?.l3dPhase==="flight"&&Number(d.l3dHeading)>1.9&&Number(d.l3dBallY)>1.55;},null,{timeout:15000});
  await p.screenshot({path:"l3d-"+(mobile?"mobile":"desktop")+"-basketball.png",timeout:90000});
  await sport("Pass");await p.waitForFunction(()=>document.querySelector('[data-l3d-phase="hold"][data-l3d-contact="true"]'),null,{timeout:15000});await sport("Catch");await p.waitForFunction(()=>document.querySelector('[data-l3d-phase="caught"][data-l3d-contact="true"]'),null,{timeout:15000});
  await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dSport==="idle",null,{timeout:20000});
  await p.evaluate(()=>{Math.random=()=>.72;});
  await loc("audio").click();await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dClip==="talk",null,{timeout:30000});
  await p.waitForFunction(()=>{const d=document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset;return d?.l3dMouth&&d.l3dMouth!=="rest";},null,{timeout:10000});
  await p.screenshot({path:"l3d-"+(mobile?"mobile":"desktop")+"-talk.png",timeout:90000});
  await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dClip==="idle",null,{timeout:20000});
  await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dClip==="walk",null,{timeout:30000});
  await p.waitForFunction(()=>Math.abs(Number(document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dTravel||0))>.02,null,{timeout:15000});
  await loc("answer","0").click();await p.locator(".adventure-feedback.good").waitFor();
  await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dReaction==="cheer",null,{timeout:60000}).catch(async e=>{console.error("Reaction diagnostic",await p.locator('[data-cast="l"]').evaluate(n=>({stage:n.className,view:n.querySelector(".mundo-character-view")?.outerHTML.slice(0,700)})));await p.screenshot({path:"l3d-reaction-failure.png"});throw e;});
  await p.screenshot({path:"l3d-"+(mobile?"mobile":"desktop")+"-cheer.png",timeout:90000});
  await p.emulateMedia({reducedMotion:"reduce"});await p.waitForFunction(()=>document.querySelector('[data-cast="l"] .mundo-character-view')?.dataset.l3dClip==="reduced",null,{timeout:5000});
  assert.ok(await p.getByRole("button",{name:"Dribble",exact:true}).isDisabled());assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>JSON.stringify({completed:Facil.progress.completedLessons,mastered:Facil.progress.mastered,xp:Facil.progress.xp})),before);assert.ok(!requests.some(u=>/\/voice(?:\?|$)|\/generate(?:\?|$)/.test(u)));
  console.log((mobile?"mobile":"desktop")+" 3D loading, timed audio visemes, walk, cheer, reduced motion, course progress PASS");await c.close();
 }
 const c=await browser.newContext({serviceWorkers:"block"});const p=await c.newPage();
 await c.route("**/models/Facil_L_Talking_V2.glb",r=>r.abort());await p.goto(base+"?mundo=1&l3d=4");await p.getByRole("button",{name:"Visit L",exact:true}).click();
 await p.waitForTimeout(1500);assert.ok(await p.locator('[data-cast="l"] .mundo-portrait').isVisible());assert.equal(await p.locator('[data-cast="l"] canvas').count(),0);await c.close();console.log("Missing asset fallback PASS");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exit(1);});

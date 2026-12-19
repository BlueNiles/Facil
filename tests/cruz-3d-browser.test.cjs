const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg",".webmanifest":"application/manifest+json",".glb":"model/gltf-binary"};
const server=http.createServer((req,res)=>{const name=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/Facil\//,"")||"index.html",file=path.resolve(root,name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);});
function wave(){const rate=16000,count=rate*5,b=Buffer.alloc(44+count*2);b.write("RIFF",0);b.writeUInt32LE(b.length-8,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(count*2,40);for(let i=0;i<count;i++)b.writeInt16LE(Math.round(Math.sin(i*2*Math.PI*220/rate)*8000*(.6+.4*Math.sin(i/rate*7))),44+i*2);return b;}
const out=process.env.CRUZ_SHOTS||".";
(async()=>{
 await new Promise(r=>server.listen(0,"127.0.0.1",r));const base="http://127.0.0.1:"+server.address().port+"/Facil/";
 const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader","--autoplay-policy=no-user-gesture-required"],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{for(const mobile of [false,true]){
  const c=await browser.newContext({viewport:mobile?{width:375,height:812}:{width:1280,height:900},serviceWorkers:"block",deviceScaleFactor:mobile?3:1});
  const errors=[];await c.route("**/*",r=>{const u=r.request().url();if(u.includes("/course-audio/manifest"))return r.fulfill({json:{version:1,recordings:{}},headers:{"Access-Control-Allow-Origin":"*"}});if(u.endsWith(".mp3")&&!u.endsWith("-bark.mp3"))return r.fulfill({contentType:"audio/wav",body:wave(),headers:{"Access-Control-Allow-Origin":"*"}});return u.startsWith(base)?r.continue():r.abort();});
  const p=await c.newPage();p.on("pageerror",e=>errors.push(e.message));p.on("console",m=>{if(m.type()==="warning"||m.type()==="error")console.log(m.text().slice(0,220));});
  await p.goto(base+"?mundo=1&cruz3d=1");await p.getByRole("heading",{name:"Mi Mundo",exact:true}).waitFor();
  const loc=(a,v)=>p.locator('[data-action="mundo-'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')+':visible').first();
  const before=await p.evaluate(()=>JSON.stringify({completed:Facil.progress.completedLessons,mastered:Facil.progress.mastered,xp:Facil.progress.xp}));
  await loc("difficulty","starter").click();await loc("start","cruz").click();
  const view='[data-cast="cruz"] .mundo-character-view',ds=()=>p.evaluate(v=>({...document.querySelector(v)?.dataset}),view);
  await p.waitForFunction(v=>document.querySelector(v)?.dataset.cruz3dReady==="true",view,{timeout:90000});
  assert.equal(await p.locator(view+" canvas").count(),1);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await p.waitForTimeout(800);await p.locator(view).screenshot({path:path.join(out,"cruz3d-"+(mobile?"mobile":"desktop")+"-idle.png")});
  await loc("audio").click();
  await p.waitForFunction(v=>{const m=document.querySelector(v)?.dataset.cruz3dMouth;return m&&m!=="rest";},view,{timeout:20000});
  const shapes=new Set();for(let i=0;i<25;i++){shapes.add((await ds()).cruz3dMouth);await p.waitForTimeout(60);}
  console.log("mouth shapes seen:",[...shapes].join(","));assert.ok(shapes.size>=2,"mouth should change while Javier speaks");
  await p.locator(view).screenshot({path:path.join(out,"cruz3d-"+(mobile?"mobile":"desktop")+"-talk.png")});
  await p.waitForFunction(v=>document.querySelector(v)?.dataset.cruz3dMouth==="rest",view,{timeout:20000});
  await loc("answer","0").click();await p.locator(".adventure-feedback.good").waitFor();
  await p.waitForFunction(v=>document.querySelector(v)?.dataset.cruz3dClip==="jump",view,{timeout:15000});
  await p.waitForTimeout(500);await p.locator(view).screenshot({path:path.join(out,"cruz3d-"+(mobile?"mobile":"desktop")+"-cheer.png")});
  await loc("next").click();await p.waitForFunction(v=>document.querySelector(v)?.dataset.cruz3dReady==="true",view,{timeout:15000});
  assert.equal(await p.locator(view+" canvas").count(),1,"scene is reused after re-render");
  await p.emulateMedia({reducedMotion:"reduce"});await p.waitForFunction(v=>document.querySelector(v)?.dataset.cruz3dClip==="reduced",view,{timeout:5000});
  assert.deepEqual(errors,[]);assert.equal(await p.evaluate(()=>JSON.stringify({completed:Facil.progress.completedLessons,mastered:Facil.progress.mastered,xp:Facil.progress.xp})),before);
  console.log((mobile?"mobile":"desktop")+" Cruz 3D loading, mouth sync, cheer, re-render, reduced motion, course progress PASS");await c.close();
 }
 // Without the opt-in flag, or with a missing model, the approved portrait stays.
 for(const [url,block] of [["?mundo=1",false],["?mundo=1&cruz3d=1",true]]){
  const c=await browser.newContext({serviceWorkers:"block"});if(block)await c.route("**/models/Facil_Cruz_Talking.glb",r=>r.abort());const p=await c.newPage();
  await p.goto(base+url);await p.getByRole("heading",{name:"Mi Mundo",exact:true}).waitFor();
  await p.locator('[data-action="mundo-start"][data-value="cruz"]:visible').first().click();await p.waitForTimeout(2500);
  assert.ok(await p.locator('[data-cast="cruz"] .mundo-portrait').first().isVisible());assert.equal(await p.locator('[data-cast="cruz"] canvas').count(),0);await c.close();
 }
 console.log("Opt-in only and missing asset fallback PASS");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exit(1);});

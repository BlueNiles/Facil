import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const context=vm.createContext({window:{},document:{addEventListener(){},getElementById(){return null;}},localStorage:{getItem(){return null;}},console});
for(const f of ['knowledge.js','course-expansion.js','b1-curriculum.js','b2-curriculum.js','c1-c2-curriculum.js','curriculum.js','curriculum-29.js','quality.js','lesson-variants.js','adaptive.js','stories.js','vocabulary.js','conjugations.js','immersion-data.js','foundation-pilot.js','explorer.js'])vm.runInContext(read(f),context,{filename:f});
const w=context.window;
const lessons=w.FacilCurriculum.course.flatMap(u=>u.lessons),ids=new Set(lessons.map(l=>l.id));
assert.equal(ids.size,lessons.length);
let count=0;
for(const l of lessons){
 assert.ok(l.title&&l.level&&l.activities.length, l.id);
 for(const prerequisite of l.prerequisites)assert.ok(ids.has(prerequisite),l.id+' unknown prerequisite');
 for(const a of l.activities){count++;assert.ok(a.id&&a.prompt&&a.type,l.id);if(a.options)assert.ok(a.options.includes(a.answer),a.id);if(a.type==='matching')assert.ok(a.pairs.length&&a.pairs.every(p=>p.length===2&&p.every(Boolean)),a.id);if(a.type==='build')assert.ok(a.words.length&&typeof a.answer==='string',a.id);}
}
for(const row of w.FacilVocabulary)assert.ok(row.slice(0,5).length===5&&row.slice(0,5).every(x=>typeof x==='string'&&x.trim()));
for(const p of w.FacilImmersionData.passages){assert.equal(p.lines.length,p.translations.length,p.id);assert.ok(p.lines.every(Boolean)&&p.translations.every(Boolean));}
const C=w.FacilConjugations;
for(const v of C.verbs)for(const [t] of C.tenseData)assert.ok(C.forms(v,t).length===5&&C.forms(v,t).every(x=>typeof x==='string'&&x.trim()),v.infinitive+' '+t);
assert.equal(C.forms(C.verbs.find(v=>v.infinitive==='traer'),'perfect')[0],'he traído');
assert.equal(C.forms(C.verbs.find(v=>v.infinitive==='leer'),'imperfectSubj')[3],'leyéramos');
const E=w.FacilExplorer;
assert.equal(E.key(' ¿Dónde, está? '),'dónde está');
assert.equal(E.loose('MÉXICO'),'mexico');
assert.notEqual(E.loose('año'),E.loose('ano'));
assert.equal(E.rankMatch('antojo','craving / sudden desire','sudden desire'),1);
assert.equal(E.rankMatch('comer','to eat','eat'),1);
const shell=read('service-worker.js'),html=read('index.html');
const version=shell.match(/const VERSION="([^"]+)"/)[1];
assert.ok(html.includes('name="facil-build" content="'+version+'"'));
const files=JSON.parse(shell.match(/const FILES=(\[[\s\S]*?\]);/)[1]);
const referenced=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|webmanifest|png)(?:\?[^"]+)?)"/g)].map(x=>x[1]).filter(x=>!x.startsWith('http'));
for(const f of referenced)assert.ok(files.includes(f),'Not cached: '+f);
assert.equal(new Set(files).size,files.length);
const git=spawnSync('git',['ls-files','-z'],{cwd:new URL('.',root),encoding:'utf8'});
if(git.status===0){
 const tracked=git.stdout.split('\0').filter(Boolean);
 for(const f of tracked.filter(x=>/\.(js|mjs|cjs)$/.test(x))){const check=spawnSync(process.execPath,['--check',f],{cwd:new URL('.',root),encoding:'utf8'});assert.equal(check.status,0,f+': '+check.stderr);}
 for(const f of files)assert.ok(tracked.includes(f.split('?')[0]),'Missing asset: '+f);
 const lib=vm.createContext({window:{}});vm.runInContext(read('audio/javier-manifest.js'),lib);
 for(const f of Object.values(lib.window.FacilJavierLibrary)){
  assert.ok(tracked.includes('audio/'+f),'Missing bundled recording '+f);
  const b=fs.readFileSync(new URL('audio/'+f,root));assert.ok(b.length>128);
  const probe=spawnSync('ffprobe',['-v','error','-show_entries','stream=codec_name','-of','csv=p=0',path.join(new URL(root).pathname,'audio',f)],{encoding:'utf8'});
  if(!probe.error){assert.equal(probe.status,0,f+' decode error');assert.ok(probe.stdout.includes('mp3'),f);}
 }
 console.log('PASS: syntax across all tracked JS modules, offline assets and bundled recording files');
}
console.log('PASS:',lessons.length,'lesson definitions,',count,'canonical activities,',w.FacilVocabulary.length,'vocabulary rows, immersion translations,',C.verbs.length,'verbs ×',C.tenseData.length,'tenses and Explorer search');

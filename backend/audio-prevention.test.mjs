import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../experience.js',import.meta.url),'utf8');
const start=source.indexOf('const audioKey=phrase=>');
const end=source.indexOf('function acceptManifest',start);
assert.ok(start>=0&&end>start);
const context=vm.createContext({});
vm.runInContext(source.slice(start,end)+';globalThis.match=matchRecording;',context);
const file='a'.repeat(64)+'.mp3',other='b'.repeat(64)+'.mp3';
test('standalone words never default to article or sentence recordings',()=>{assert.equal(context.match({},{"la casa":file,"casa bonita":other},"casa",{wordStudy:true}),null)});
test('exact standalone recording wins',()=>{assert.equal(context.match({"la casa":file},{"casa":other},"casa",{wordStudy:true}).file,other)});
test('accents and inflections are not substituted',()=>{assert.equal(context.match({},{"si":file,"casas":other},"sí",{wordStudy:true}),null);assert.equal(context.match({},{"casas":other},"casa",{wordStudy:true}),null)});
test('remote lesson audio uses validated resolver rather than direct streaming',()=>{assert.match(source,/if\(direct\?\.local&&lesson\)/);assert.match(source,/await resolveRecording\(phrase/);});

test('question intonation remains distinct for phrases',()=>{assert.equal(context.match({},{"Cómo estás.":file},"¿Cómo estás?",{}),null)});

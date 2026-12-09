import {test} from "node:test";
import assert from "node:assert/strict";
import {buildSegmentIndex,planReuse} from "./audio-reuse-planner.mjs";
const index=buildSegmentIndex({"Mi hermano estudia medicina.":"a.mp3","la zanahoria":"b.mp3","corto":"c.mp3","sí":"d.mp3"});
test("continuous phrase retains source word boundaries",()=>{const p=planReuse("Mi hermano estudia",index);assert.equal(p.segments.length,1);assert.equal(p.segments[0].startWord,0);assert.equal(p.segments[0].endWord,3);});
test("prefer longer segments",()=>assert.equal(planReuse("Corto la zanahoria",index).segments.length,2));
test("preserve accents and reject incomplete coverage",()=>{assert.equal(planReuse("si",index).status,"incomplete");assert.equal(planReuse("corto papas",index).segments,null);});
test("never mark text-only candidates as playable",()=>assert.equal(planReuse("sí",index).status,"requires-alignment-and-quality-review"));

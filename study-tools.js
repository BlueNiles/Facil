/* Reviewed word learning: no invented dictionary definitions, no paid speech calls. */
(()=>{
"use strict";
const norm=s=>String(s??"").normalize("NFC").toLowerCase();
const words=s=>String(s??"").match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[];
const glossary={
 "la":"the (feminine singular)","el":"the (masculine singular)","las":"the (feminine plural)","los":"the (masculine plural)","un":"a / one (masculine)","una":"a / one (feminine)","unos":"some (masculine)","unas":"some (feminine)",
 "hay":"there is / there are","dos":"two","tres":"three","cuatro":"four","cinco":"five","seis":"six","siete":"seven","ocho":"eight","nueve":"nine","diez":"ten","cero":"zero",
 "taza":"cup","tazas":"cups","botella":"bottle","mesa":"table","pan":"bread","cocina":"kitchen","izquierda":"left","derecha":"right","debajo":"below / underneath","arriba":"above / up","junto":"next to / together","en":"in / on / at","de":"of / from","a":"to / at (part of many expressions)","al":"to the (a + el)","del":"of the / from the (de + el)","con":"with","sin":"without","por":"for / by / through (depends on context)","para":"for / in order to",
 "está":"is (estar)","están":"are (estar)","estoy":"I am (estar)","estamos":"we are (estar)","estás":"you are (estar)","es":"is (ser)","soy":"I am (ser)","somos":"we are (ser)","son":"are (ser)","eres":"you are (ser)",
 "dónde":"where","cuántas":"how many (feminine plural)","cuántos":"how many (masculine plural)","qué":"what / which","cómo":"how","cuándo":"when","quién":"who","cuál":"which / what",
 "completa":"complete","describe":"describe","frase":"sentence / phrase","nueva":"new (feminine)","nuevo":"new (masculine)","mira":"look","responde":"answer","di":"say / tell","nombres":"names","mirar":"to look","cosas":"things","ves":"you see","color":"color","roja":"red (feminine)","rojo":"red (masculine)","verde":"green","azul":"blue","amarillo":"yellow (masculine)","amarilla":"yellow (feminine)",
 "persona":"person","corre":"runs / run (command)","duerme":"sleeps","lee":"reads / read (command)","perro":"dog","pelota":"ball","bicicleta":"bicycle","libro":"book","manzana":"apple","plátano":"banana","naranja":"orange","fruta":"fruit","camión":"bus / truck (context)","parada":"stop","parque":"park",
 "y":"and","e":"and (before an i sound)","o":"or","pero":"but","porque":"because","si":"if","sí":"yes","no":"no / not","también":"also","más":"more","menos":"less","muy":"very","mucho":"much / a lot",
 "yo":"I","tú":"you (informal singular)","usted":"you (formal singular)","él":"he","ella":"she","ellas":"they (female group)","ellos":"they (male or mixed group)","nosotros":"we (male or mixed group)","nosotras":"we (female group)","ustedes":"you all (plural)",
 "me":"me / myself (context)","te":"you / yourself (context)","se":"reflexive or other pronoun (context)","nos":"us / ourselves (context)","mi":"my","tu":"your (informal)","su":"his / her / your / their (context)","mis":"my (plural noun)","sus":"his / her / your / their (plural noun)",
 "hola":"hello","buenos":"good (masculine plural)","buenas":"good (feminine plural)","días":"days","tardes":"afternoons","noches":"nights","gracias":"thanks","favor":"favor","gusto":"pleasure","hasta":"until","luego":"later","mañana":"tomorrow / morning","hoy":"today","ayer":"yesterday","llamo":"I call (myself with me)","llamas":"you call","llama":"calls","vive":"lives","vivo":"I live","vives":"you live","vivimos":"we live","viven":"they / you all live",
 "hablo":"I speak","hablas":"you speak","habla":"speaks","hablan":"they / you all speak","estudio":"I study","estudia":"studies","estudian":"they / you all study","trabajo":"I work / job","trabaja":"works","trabajan":"they / you all work","come":"eats","comes":"you eat","comen":"they / you all eat","como":"I eat / like or as (context)","quiero":"I want","quisiera":"I would like","puedo":"I can","puede":"can (he/she/usted)","necesito":"I need","tengo":"I have","tiene":"has / you have (formal)","tienes":"you have","agua":"water","taco":"taco","tacos":"tacos","casa":"home / house","escuela":"school","estudiante":"student","estudiantes":"students","español":"Spanish","méxico":"Mexico","amigo":"male friend","amiga":"female friend","nombre":"name","entiendo":"I understand","despacio":"slowly","repetir":"to repeat","aprendiendo":"learning","aprendo":"I learn","aprendemos":"we learn","aprenden":"they / you all learn","niño":"boy / child","niña":"girl","zapato":"shoe","jamón":"ham",
 "aquí":"here","allí":"there","cerca":"near / nearby","lejos":"far","bien":"well / fine","mal":"badly / not well","pequeña":"small (feminine)","pequeño":"small (masculine)","grande":"large","libros":"books","precio":"price","pesos":"pesos","cuenta":"bill / check / account","café":"coffee / café","buen":"good (before masculine noun)"
};
const chunks=[
 ["a la derecha de","to the right of","Use the whole expression to locate one object relative to another."],
 ["a la izquierda de","to the left of","Use the whole expression to locate one object relative to another."],
 ["a la derecha","on / to the right","Treat this as one location phrase."],["a la izquierda","on / to the left","Treat this as one location phrase."],
 ["debajo de","under / below","Debajo de links a location to a reference object."],["junto a","next to","Junto a describes things beside each other."],["junto al","next to the","Al combines a + el."],
 ["en la mesa","on the table","En can mean on, in or at depending on context."],["en casa","at home","Natural Spanish location expression."],["de las","of the","Las is feminine plural; de + las stays two words."],
 ["hay dos","there are two","Hay is unchanged for one or several things."],["me llamo","my name is","Literally I call myself."],["por favor","please","Fixed polite expression."],["buenos días","good morning","Fixed greeting."],["buenas tardes","good afternoon","Fixed greeting."],["buenas noches","good evening / night","Fixed greeting."],["mucho gusto","nice to meet you","Fixed reply when meeting someone."],["hasta luego","see you later","Fixed farewell."],["de dónde","from where","Asks about origin."],["más despacio","more slowly","Useful when asking someone to slow down."],["no entiendo","I don't understand","No goes before entiendo."]
];
const translations={
 "la botella está a la derecha de las tazas":"The bottle is to the right of the cups.",
 "hay dos tazas":"There are two cups.",
 "hay dos tazas en la mesa":"There are two cups on the table.",
 "el pan está a la izquierda":"The bread is on the left.",
 "describe la mesa con una frase nueva":"Describe the table with a new sentence.",
 "hay pan y dos tazas en la mesa":"There is bread and there are two cups on the table.",
 "la manzana es roja":"The apple is red.",
 "el plátano es amarillo":"The banana is yellow.",
 "la naranja es de color naranja":"The orange is orange.",
 "la persona corre":"The person runs.",
 "hay una pelota junto al perro":"There is a ball next to the dog.",
 "la pelota es roja":"The ball is red.",
 "el perro está junto a la pelota":"The dog is next to the ball.",
 "ellas están en casa":"They are at home (all-female group)."
};
function lookup(w){
 const k=norm(w);if(Object.hasOwn(glossary,k))return glossary[k];
 const bank=window.FacilVocabulary||[];const row=bank.find(x=>norm(x[0]).replace(/^(el|la|los|las) /,"")===k);
 return row?row[1]+" (dictionary meaning)":"Meaning depends on context; no reviewed gloss yet.";
}
// Curated sentence-level explanations: explain the pattern, not merely the translation.
const sentenceNotes={
 "la botella está a la derecha de las tazas":["Use estar for the bottle's location. Está is singular because la botella is one object.","A la derecha de is a fixed expression. Keep de before the reference object; las tazas is feminine plural.","La botella está a la izquierda de las tazas. — The bottle is to the left of the cups."],
 "hay dos tazas en la mesa":["Hay introduces something that exists; it means both ‘there is’ and ‘there are’. It does not change for plural nouns.","Dos tazas is the quantity + noun. En la mesa gives the location, and en means ‘on’ here.","Hay una taza en la mesa. — There is one cup on the table."],
 "hay dos tazas":["Hay introduces a quantity or thing that exists. Use the same verb for one cup or several cups.","Dos is ‘two’; tazas is the plural of taza.","Hay una taza. — There is one cup."],
 "el pan está a la izquierda":["Use está to describe where the singular noun el pan is located.","A la izquierda means ‘on the left’. Add de when naming another object as a reference.","El pan está a la izquierda de la botella. — The bread is to the left of the bottle."],
 "describe la mesa con una frase nueva":["Describe is the informal command addressed to tú (you). It asks you to describe, not translate.","Con una frase nueva means ‘with a new sentence’. Nueva agrees with the feminine singular noun frase."],
 "hay pan y dos tazas en la mesa":["Hay introduces both the bread and the cups. The verb is unchanged even when several things are present.","Y joins the two things; en la mesa tells us where they are.","Hay agua y tres vasos en la mesa. — There is water and there are three glasses on the table."],
 "ellas están en casa":["Ellas identifies an all-female group. Están is the plural form of estar, used for their location.","En casa is the natural way to say ‘at home’. Do not add es after están; one conjugated verb is enough.","Ella está en casa. — She is at home. / Ellas están en casa. — They are at home."],
 "me llamo ana":["Me llamo is how you introduce your name. Literally it means ‘I call myself’; me and llamo belong together.","Me llamo María. — My name is María."],
 "la manzana es roja":["Es is from ser and describes the apple's color. Roja agrees with the feminine noun manzana.","El plátano es amarillo. — The banana is yellow."],
 "el perro está junto a la pelota":["Está locates the dog. Junto a means ‘next to’ and introduces the reference object.","El perro está junto al árbol. — The dog is next to the tree. Al combines a + el."],
 "cuántas tazas hay":["Cuántas agrees with the feminine plural noun tazas. Hay asks how many exist, without changing for singular or plural."]
};
const moreTranslations={
 "cuántas tazas hay":"How many cups are there?",
 "dónde está el pan":"Where is the bread?",
 "completa la botella está de las tazas":"Complete: The bottle is ___ of the cups.",
 "me llamo ana":"My name is Ana.",
 "me llamo maría":"My name is María.",
 "buenos días":"Good morning.", "mucho gusto":"Nice to meet you.", "hasta luego":"See you later.",
 "me da dos tacos por favor":"Two tacos, please.", "sí con todo por favor":"Yes, with everything, please.", "nada más gracias":"Nothing else, thank you."
};
function breakdown(text){
 const tokens=words(text).slice(0,100),lower=tokens.map(norm).join(" ");
 const found=chunks.filter(([p])=>(" "+lower+" ").includes(" "+p+" "));
 // Do not explain a shorter expression again when its full expression already appears.
 const selected=found.filter(([p])=>!found.some(([q])=>q!==p&&(" "+q+" ").includes(" "+p+" ")));
 return {translation:translations[lower]||moreTranslations[lower]||"",tokens:tokens.map(word=>({word,meaning:lookup(word)})),chunks:selected.map(([phrase,meaning,note])=>({phrase,meaning,note})),notes:sentenceNotes[lower]||[]};
}
function audio(word,e,action="study-word"){
 return `<button type="button" class="word-audio" data-action="${action}" data-text="${e(word)}" aria-label="Hear ${e(word)}" title="Hear ${e(word)}"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg></button>`;
}
function panel(text,e,{action="study-word",label="Understand the Spanish",open=false,fullAudio=true,assisted=false,showWords=false}={}){
 const b=breakdown(text);if(!b.tokens.length)return "";
 const hasUnknown=b.tokens.some(t=>t.meaning.includes("no reviewed gloss"));
 const notes=b.notes, key=b.chunks[0], example=notes.length>1&&notes.at(-1).includes(" — ")?notes.at(-1):null;
 const reasons=example?notes.slice(0,-1):notes;
 return `<details class="word-study" ${assisted?'data-study-assisted="true"':""} ${open?"open":""}><summary>${e(label)}</summary><div class="word-study-body"><div class="word-study-model"><div><p class="word-study-sentence" lang="es-MX">${e(text)}</p>${b.translation?`<p class="word-study-translation">${e(b.translation)}</p>`:""}</div>${fullAudio?audio(text,e,action):""}</div>
 ${reasons.length?`<div class="word-study-why"><h4>Why it works</h4><ul>${reasons.map(t=>`<li>${e(t)}</li>`).join("")}</ul>${example?`<details class="word-study-example"><summary>See a similar example</summary><p>${e(example)}</p></details>`:""}</div>`:key?`<p class="word-study-quick"><strong>${e(key.phrase)}</strong> · ${e(key.meaning)}. ${e(key.note)}</p>`:""}
 ${b.chunks.length?`<details class="word-study-more"><summary>Useful expressions (${b.chunks.length})</summary><div class="word-study-chunks">${b.chunks.map(c=>`<div><div><strong lang="es-MX">${e(c.phrase)}</strong><span>${e(c.meaning)}</span><small>${e(c.note)}</small></div>${audio(c.phrase,e,action)}</div>`).join("")}</div></details>`:""}
 <details class="word-study-more word-study-words" ${showWords?"open":""}><summary>Word by word <span class="word-study-count">${b.tokens.length}</span></summary><div class="word-study-grid">${b.tokens.map(({word,meaning})=>`<div class="word-study-item"><div><strong lang="es-MX">${e(word)}</strong><span>${e(meaning.includes("no reviewed gloss")?"Not yet reviewed":meaning)}</span></div>${audio(word,e,action)}</div>`).join("")}</div>${hasUnknown?"<small>Unreviewed words are marked rather than guessed.</small>":""}<small class="word-study-foot">Tap a speaker to hear a word without selecting an answer. Javier when available; otherwise device voice.</small></details></div></details>`;
}
function audioWords(text,e,action="study-word"){
 const unique=[...new Map(words(text).map(w=>[norm(w),w])).values()];
 return `<div class="word-audio-row" aria-label="Listen to individual words">${unique.map(w=>`<span class="word-audio-chip"><span lang="es-MX">${e(w)}</span>${audio(w,e,action)}</span>`).join("")}</div>`;
}
const contextPrompts={
 "Someone says ‘Buenos días.’ What does it mean?":"It's 8 a.m. A shopkeeper greets you with ‘Buenos días.’ What did they say?",
 "Write the Spanish word for ‘thank you.’":"A neighbor holds the door open for you. Write ‘thank you’ in Spanish.",
 "Which expression means ‘Nice to meet you’?":"You meet Hannia for the first time. What would you say to be polite?",
 "How do you say ‘My name is Luis’?":"A new classmate asks your name. Introduce yourself as Luis.",
 "Build: ‘I am from Mexico.’":"Build: A friend asks where you're from. Say ‘I am from Mexico.’",
 "Complete the sentence: Yo ___ estudiante.":"You're introducing yourself at school. Complete: Yo ___ estudiante.",
 "Which pronoun means ‘we’?":"You and two friends speak together. Which pronoun refers to your group?",
 "Which plural ‘you’ is normally used in Mexico?":"You're addressing a group of friends in Mexico. Which plural ‘you’ fits?",
 "Build: ‘We are students.’":"Build: You and your classmates introduce yourselves. Say ‘We are students.’",
 "Which word means ‘where’?":"You need to ask the location of a pharmacy. Which question word means ‘where’?",
 "Write the Spanish question word for ‘why.’":"Your friend cancels plans and you want to know the reason. Write ‘why’ in Spanish.",
 "Build: ‘Where do you live?’":"Build: You meet a neighbor. Ask ‘Where do you live?’",
 "Complete: Yo ___ español. (hablar)":"You tell someone what language you speak. Complete: Yo ___ español. (hablar)",
 "Write the tú form of estudiar.":"Your friend studies at home. Complete: Tú ___ en casa. (estudiar)",
 "Build: ‘She works in Mexico.’":"Build: You explain where Hannia works. Say ‘She works in Mexico.’",
 "Complete: Nosotros ___ en Sioux Falls. (vivir)":"Your family explains where you live. Complete: Nosotros ___ en Sioux Falls. (vivir)",
 "Write the yo form of comer.":"You're telling a friend what you eat. Complete: Yo ___ fruta. (comer)",
 "Build: ‘They eat tacos.’":"Build: You see two friends at a taquería. Say ‘They eat tacos.’",
 "Complete: Mi hermana ___ médica.":"Someone asks about your sister's profession. Complete: Mi hermana ___ médica.",
 "Complete: Nosotros ___ en casa.":"A friend calls and asks where you are. Complete: Nosotros ___ en casa.",
 "Complete: Hoy yo ___ muy cansado. (estar)":"After a long shift, you describe how you feel. Complete: Hoy yo ___ muy cansado. (estar)",
 "What does ‘La cuenta, por favor’ mean?":"You're done eating and hear ‘La cuenta, por favor.’ What is the customer asking for?",
 "Build: ‘I would like water, please.’":"Build: You're at a café. Ask ‘I would like water, please.’",
 "Write ‘please’ in Spanish.":"You want to make a polite request. Write ‘please’ in Spanish."
};
const contextualize=(a,level)=>level==="A1"&&Object.hasOwn(contextPrompts,a.prompt)? {...a,prompt:contextPrompts[a.prompt]}:a;
function spanishModel(a){
 if(a.type==="matching")return "";
 if(a.audio)return a.audio;
 if(a.passage)return a.passage;
 const answer=(a.answers||[a.answer])[0];
 if(typeof answer!=="string")return "";
 return a.type==="build"||a.type==="correction"||/translate (?:into|to) spanish|write .{0,60}in spanish|^build:/i.test(a.prompt||"")||/spanish/i.test(a.prompt||"")&&words(answer).some(w=>Object.hasOwn(glossary,norm(w)))&&!a.options?answer:"";
}
function repair(value,expected,a){
 if(!spanishModel(a)||a.audio||a.passage||a.options||a.type==="matching")return null;
 const c=window.FacilQuality.correction(value,expected,a);
 if(!c.tips.length)return null;
 if(window.FacilQuality.normalize(c.answer)==="ellas están en casa"&&!window.FacilQuality.normalize(value).includes("están"))return {prompt:"Ana and María are at home: Ellas ___ en casa.",choices:["es","están","está"],answer:"están",why:"Use están for a group’s location. You only need one conjugated verb."};
 const x=c.changes.find(z=>z.from&&z.to&&words(z.from).length===1&&words(z.to).length===1&&z.from!==z.to&&words(c.answer).filter(w=>norm(w)===norm(z.to)).length===1);
 if(!x)return null;
 const target=words(c.answer).map(w=>norm(w)===norm(x.to)?"___":w).join(" ");
 return {prompt:"Recall the missing word: "+target,choices:[x.from,x.to],answer:x.to,why:c.tips[0]};
}
window.FacilStudy={words,lookup,breakdown,panel,audio,audioWords,spanishModel,repair,contextualize,contextPrompts};
})();

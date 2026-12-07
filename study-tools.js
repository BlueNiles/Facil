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
function breakdown(text){
 const tokens=words(text).slice(0,100),lower=tokens.map(norm).join(" ");
 return {translation:translations[lower]||"",tokens:tokens.map(word=>({word,meaning:lookup(word)})),chunks:chunks.filter(([p])=>(" "+lower+" ").includes(" "+p+" ")).map(([phrase,meaning,note])=>({phrase,meaning,note}))};
}
function audio(word,e,action="study-word"){
 return `<button type="button" class="word-audio" data-action="${action}" data-text="${e(word)}" aria-label="Hear ${e(word)}" title="Hear ${e(word)}">🔊</button>`;
}
function panel(text,e,{action="study-word",label="Word-by-word breakdown",open=false,fullAudio=true,assisted=false}={}){
 const b=breakdown(text);if(!b.tokens.length)return "";
 return `<details class="word-study" ${assisted?'data-study-assisted="true"':""} ${open?"open":""}><summary>${e(label)}</summary><p class="word-study-sentence" lang="es-MX">${e(text)}</p>${b.translation?`<p class="word-study-translation">${e(b.translation)}</p>`:""}${fullAudio?audio(text,e,action)+" <small>Hear whole sentence</small>":""}${b.chunks.length?`<div class="word-study-chunks">${b.chunks.map(c=>`<div><strong lang="es-MX">${e(c.phrase)}</strong> ${audio(c.phrase,e,action)}<span>${e(c.meaning)}</span><small>${e(c.note)}</small></div>`).join("")}</div>`:""}<div class="word-study-grid">${b.tokens.map(({word,meaning})=>`<div class="word-study-item"><strong lang="es-MX">${e(word)}</strong>${audio(word,e,action)}<span>${e(meaning)}</span></div>`).join("")}</div><small>Word meanings can change with the sentence. Speaker buttons play audio separately from answer selection. Javier recordings are preferred; device voice may be used when a recording is unavailable.</small></details>`;
}
function audioWords(text,e,action="study-word"){
 return `<div class="word-audio-row" aria-label="Listen to individual words">${words(text).map(w=>`<span class="word-audio-chip"><span lang="es-MX">${e(w)}</span>${audio(w,e,action)}</span>`).join("")}</div>`;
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

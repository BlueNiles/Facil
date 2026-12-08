/* Reviewed translation distractors and context-aware, accent-aware grading.
   Keep standard spelling canonical and only permit curated keyboard corrections. */
(() => {
"use strict";
const alternatives={
"It seemed to María that time was not moving.":["It seemed to María that time was passing quickly.","María thought she had arrived too late."],
"They believed they had understood the situation.":["They pretended to understand the situation.","They believed they had misunderstood the situation."],
"What changed was the deadline.":["What changed was the cost.","What stayed the same was the deadline."],
"It was Abel who confirmed the news.":["It was Abel who denied the news.","It was Abel who heard the news."],
"Good afternoon, Hannia.":["Good morning, Hannia.","Good evening, Hannia."],
"Good evening, Hoka.":["Good morning, Hoka.","Good afternoon, Hoka."],
"See you later, Isaiah.":["Nice to meet you, Isaiah.","See you tomorrow, Isaiah."],
"Hi, Pillo! How's it going?":["Hi, Pillo! Where are you going?","Bye, Pillo! See you tomorrow."],
"See you tomorrow, Cruz.":["See you later today, Cruz.","Good morning, Cruz."],
"Good afternoon, L.":["Good morning, L.","Good evening, L."],
"My name is Hannia.":["I know Hannia.","I am looking for Hannia."],
"I live in Puebla.":["I work in Puebla.","I study in Puebla."],
"I am from Mérida.":["I am going to Mérida.","I live in Mérida."],
"My name is Lupe.":["I know Lupe.","I am with Lupe."],
"Cruz studies Spanish.":["Cruz teaches Spanish.","Cruz speaks Spanish."],
"My name is L.":["I know L.","I am waiting for L."],
"Hannia and Lupe study.":["Hannia and Lupe work.","Hannia and Lupe teach."],
"Abel and Isaiah live nearby.":["Abel and Isaiah work nearby.","Abel and Isaiah live far away."],
"What is your name, Hoka?":["Where are you from, Hoka?","How old are you, Hoka?"],
"How old are you?":["How are you?","What is your name?"],
"How are you (formal)?":["Where are you (formal)?","Where are you from (formal)?"],
"Where does Pillo live?":["Where does Pillo work?","Where is Pillo from?"],
"How are you, Cruz?":["Where are you, Cruz?","Where are you from, Cruz?"],
"What does L study?":["Where does L study?","When does L study?"],
"Hannia studies at home.":["Hannia works at home.","Hannia studies at school."],
"Lupe and Maria talk a lot.":["Lupe and Maria talk a little.","Lupe and Maria work a lot."],
"You listen to music.":["You write music.","You sing songs."],
"Pillo prepares dinner.":["Pillo prepares breakfast.","Pillo eats dinner."],
"Abel eats rice.":["Abel cooks rice.","Abel eats bread."],
"We live in a small house.":["We live in a large house.","We work in a small house."],
"Isaiah opens the door.":["Isaiah closes the door.","Isaiah opens the window."],
"Maria reads a book.":["Maria writes a book.","Maria buys a book."],
"Hannia is at school.":["Hannia is at home.","Hannia is from the school."],
"Maria is from Mexico.":["Maria lives in Mexico.","Maria is going to Mexico."],
"Hoka is at home.":["Hoka is at work.","Hoka is going home."],
"Pillo is happy.":["Pillo is tired.","Pillo is worried."],
"I would like a lemonade, please.":["I would like water, please.","I would like a coffee, please."],
"Could you bring me the bill, please?":["Could you bring me the menu, please?","Could you bring me a glass, please?"],
"I would like a glass of water.":["I would like a bottle of water.","I would like a glass of juice."],
"My sister is named Hannia.":["My mother is named Hannia.","My cousin is named Hannia."],
"Abel visits his family.":["Abel calls his family.","Abel lives with his family."],
"Lupe talks to his mom.":["Lupe visits his mom.","Lupe talks to his dad."],
"Lupe talks to her mom.":["Lupe visits her mom.","Lupe talks to her dad."],
"My siblings study.":["My siblings work.","My cousins study."],
"Abel is tall.":["Abel is short.","Abel is thin."],
"Hannia has long hair.":["Hannia has short hair.","Hannia has curly hair."],
"I see Hannia.":["I hear Hannia.","I know Hannia."],
"I am looking for Maria.":["I am waiting for Maria.","I am calling Maria."],
"Isaiah helps Abel.":["Isaiah calls Abel.","Isaiah visits Abel."],
"I visit Pillo.":["I call Pillo.","I help Pillo."],
"Where is the library?":["Where is the bookstore?","Where is the school?"],
"The store is on the right.":["The store is on the left.","The store is straight ahead."],
"Where is the pharmacy?":["Where is the hospital?","Where is the supermarket?"],
"Hello, my name is Pillo.":["Hello, I am with Pillo.","Hello, I am looking for Pillo."],
"I am nine years old.":["I am nineteen years old.","I am ten years old."],
"My name is Isaiah.":["I know Isaiah.","I am looking for Isaiah."],
"Hello, I am Hoka.":["Hello, I am with Hoka.","Hello, I know Hoka."],
"It costs forty-two pesos.":["It costs twenty-four pesos.","It costs forty pesos."],
"Abel has fifty pesos.":["Abel has fifteen pesos.","Abel needs fifty pesos."],
"It costs twenty-six pesos.":["It costs sixty-two pesos.","It costs twenty pesos."],
"Today is Tuesday.":["Today is Thursday.","Tomorrow is Tuesday."],
"Pillo studies on Wednesdays.":["Pillo studies on Tuesdays.","Pillo works on Wednesdays."],
"Today is Sunday.":["Today is Saturday.","Tomorrow is Sunday."],
"It is three fifteen.":["It is three thirty.","It is five fifteen."],
"Class ends at five.":["Class starts at five.","Class ends at six."],
"Abel leaves at six.":["Abel arrives at six.","Abel leaves at seven."],
"It is seven thirty.":["It is seven fifteen.","It is eight thirty."],
"Abel arrives at six.":["Abel leaves at six.","Abel arrives at seven."],
"Hi, I'm Pillo. Tomorrow I have an appointment at ten.":["Hi, I'm Pillo. Today I have an appointment at ten.","Hi, I'm Pillo. Tomorrow I have an appointment at twelve."],
"Hannia, do you want to go to the movies?":["Hannia, do you want to go to the park?","Hannia, did you go to the movies?"],
"How about tomorrow, Abel?":["How about today, Abel?","How about next week, Abel?"],
"Of course, what time?":["Of course, where?","Sorry, what day?"],
"Lupe, do you want to have coffee?":["Lupe, do you want to have tea?","Lupe, did you have coffee?"],
"Of course, after lunch.":["Of course, before lunch.","Of course, after dinner."],
"L, can you come tomorrow?":["L, can you come today?","L, can you call tomorrow?"],
"Hi, Hoka. The food is on the table.":["Hi, Hoka. The food is in the fridge.","Hi, Hoka. The keys are on the table."],
"Thank you for your help, Isaiah.":["Thank you for your visit, Isaiah.","Sorry for being late, Isaiah."],
"Hannia, I'll arrive a little late.":["Hannia, I'll arrive a little early.","Hannia, I'll leave a little late."],
"Abel, I left the keys in the kitchen.":["Abel, I left the keys in the bedroom.","Abel, I left the phone in the kitchen."],
"What we need is more information.":["What we have is more information.","What we need is more time."],
"The person we should consult is Lupe.":["The person who should consult us is Lupe.","The person we should invite is Lupe."]
};
const normalize=s=>String(s??"").toLowerCase().normalize("NFC").replace(/[.!?¿¡,;:]/g,"").replace(/\s+/g," ").trim();
const acute=s=>s.normalize("NFD").replace(/\u0301/g,"").normalize("NFC");
// Deliberate allowlist of common words where dropping the written acute accent
// does not change the intended vocabulary item in ordinary sentence practice.
// Everything else remains strict, including conjugation and semantic accents.
const optionalAcute=new Set(["maría","méxico","mérida","martínez","josé","sofía","lucía","café","sofá","mamá","papá","menú","bebé","teléfono","música","película","sábado","miércoles","día","días","rápido","rápida","rápidos","rápidas","fácil","difícil","árbol","árboles","lápiz","lápices","médico","médica","médicos","médicas","autobús","estación","estaciones","dirección","direcciones","habitación","habitaciones","corazón","corazones","información","comunicación","situación","situaciones","reunión","reuniones","atención","canción","canciones","también","además","después","inglés","francés","español","matemáticas","número","números","próximo","próxima","último","última","públicamente","miércoles","sábado","miércoles","plátano","plátanos","océano","océanos","universidad","vacación","cómodo","cómoda","histórico","histórica","biología","tecnología","fotografía","geografía","psicología","ortografía"]);
// Número can contrast with the verb numero; omit it to preserve verb distinctions.
for(const w of ["número","médico","médica","médicos","médicas","cómodo","cómoda"])optionalAcute.delete(w);
// Only curated keyboard substitutions and extra duplicate letters are accepted.
const optionalEnye=new Set(["niño","niña","niños","niñas","español","española","españoles","españolas","mañana","mañanas","señor","señora","señores","señoras","pequeño","pequeña","pequeños","pequeñas","cumpleaños"]);
const optionalAcuteExtra=new Set(["decisión","división","televisión","conversación","participación","observación","confirmación","educación","organización","celebración","explicación","invitación","operación","preparación","presentación","traducción","producción","acción","opción","nación","solución","estación","emoción","imaginación","profesión","ocupación","automático","automática","artístico","artística","público","pública","técnico","técnica","así","aquí","allí","allá","todavía","adiós","cuánto","cuánta","cuántos","cuántas","sábado","miércoles"]);
for(const w of optionalAcuteExtra)optionalAcute.add(w);
// Accent contrasts remain strict unless the surrounding text explicitly disambiguates.
for(const w of ["público","pública","técnico","técnica","cuánto","cuánta","cuántos","cuántas"])optionalAcute.delete(w);
function duplicate(g,t){
 if(g.length!==t.length+1||t.length<4)return false;
 return [...g].some((c,i)=>i>0&&c===g[i-1]&&!/[rlñ]/.test(c)&&g.slice(0,i)+g.slice(i+1)===t);
}
function grade(value,expected,activity={},mode="balanced"){
 const given=normalize(value),targets=expected.map(normalize);
 if(targets.includes(given))return {correct:true,accent:false};
 const strict=mode==="strict"||activity.strict===true||/\b(accent|accents|accentuation|spelling|spell|stress|conjugate|conjugation|tilde|preterite|subjunctive|imperfect|past tense|present tense|future tense|imperative)\b/i.test(activity.prompt||"")||activity.type==="correction"||activity.type==="build"||activity.type==="conjugation";
 if(strict)return {correct:false,accent:false};
 if(activity.type==="translation"&&!/subject pronoun|female group|male group|\bformal\b/i.test(activity.prompt||"")){
  const firstPerson=/^(?:yo )?(?:quiero|puedo|necesito|tengo|soy|estoy|hablo|vivo|trabajo|estudio|aprendo|como|bebo|escribo|leo|voy|hago|prefiero|me llamo|me gusta|no quiero|no puedo|no entiendo)\b/;
  if(targets.some(t=>firstPerson.test(t)&&t.replace(/^yo /,"")===given.replace(/^yo /,"")))return {correct:true,accent:false};
 }
 for(const target of targets){
  const gt=given.split(" "),tt=target.split(" ");if(gt.length!==tt.length)continue;
  let changes=0,accent=false,typo=false;
  const ok=tt.every((t,i)=>{
   const g=gt[i];if(t===g)return true;
   if(acute(t)===g&&((t==="cómo"&&tt[i+1]==="estás")||(t==="estás"&&tt[i-1]==="cómo"))){changes++;accent=true;return true;}
   if(acute(t)===g&&(optionalAcute.has(t)||(t==="tú"&&(tt.length>1||/informal|pronoun|you/i.test(activity.prompt||"")))||(["está","estás","están"].includes(t)&&i===1&&["cómo","dónde"].includes(tt[0])&&String(expected[targets.indexOf(target)]).trim().startsWith("¿"))||(["qué","cuál","cuáles","quién","quiénes","cómo","dónde","adónde","cuándo","cuánto","cuánta","cuántos","cuántas"].includes(t)&&i===0&&String(expected[targets.indexOf(target)]).trim().startsWith("¿"))||mode==="relaxed"&&((t==="habló"&&tt.some(w=>["ayer","anoche"].includes(w)))||(t==="sí"&&i===0&&tt.length>1&&["gracias","claro","por"].includes(tt[1]))))){changes++;accent=true;return true;}
   if(optionalEnye.has(t)&&t.replace(/ñ/g,"n")===g){changes++;typo=true;return true;}
   if(duplicate(g,t)){changes++;typo=true;return true;}
   return false;
  });
  if(ok&&changes&&changes<=Math.max(2,Math.ceil(tt.length/3)))return {correct:true,accent,minor:true,typo,canonical:expected[targets.indexOf(target)]};
 }
 return {correct:false,accent:false};
}
// Feedback is deterministic and conservative: compare against an accepted model,
// explain reviewed patterns only, and never pretend to parse arbitrary grammar.
function correction(value,expected,activity={}){
 const targets=expected.filter(x=>typeof x==="string"&&x.trim());
 if(!targets.length)return {answer:"",changes:[],tips:[]};
 const tokens=s=>normalize(s).split(" ").filter(Boolean).slice(0,150);
 const given=tokens(value);
 function align(target){
  const t=tokens(target),m=given.length,n=t.length,d=Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=0;i<=m;i++)d[i][0]=i;
  for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(given[i-1]===t[j-1]?0:acute(given[i-1])===acute(t[j-1])?.25:1.5));
  const changes=[];let i=m,j=n;
  while(i||j){
   if(i&&j&&given[i-1]===t[j-1]){i--;j--;continue;}
   if(i&&j&&Math.abs(d[i][j]-d[i-1][j-1]-(acute(given[i-1])===acute(t[j-1])?.25:1.5))<.001){changes.push({from:given[--i],to:t[--j]});}
   else if(i&&d[i][j]===d[i-1][j]+1)changes.push({from:given[--i],to:""});
   else changes.push({from:"",to:t[--j]});
  }
  return {answer:target,changes:changes.reverse(),distance:d[m][n],t};
 }
 const best=targets.map(align).sort((a,b)=>a.distance-b.distance)[0],tips=[],t=best.t,g=new Set(given);
 const add=s=>{if(!tips.includes(s))tips.push(s);};
 const spanish=/translate (?:into|to) spanish|write (?:in )?spanish|^build:|^listen and write/i.test(activity.prompt||"")||["build","conjugation","correction","listening"].includes(activity.type);
 // The explicit female-group prompt requires the subject pronoun to show gender.
 if(spanish&&t.join(" ")==="ellas están en casa"){
  if(!g.has("ellas"))add("Ellas means ‘they’ for an all-female group. Spanish often drops subject pronouns, but the model uses ellas to show the group’s gender.");
  if(!g.has("están")||g.has("es"))add("Use están (estar) for where people are. Están already means ‘they are’; don’t add es. Write the accent on á.");
  if(!g.has("en")||g.has("in"))add("En casa is the natural Spanish expression for ‘at home’. Use en, not English in.");
 }else if(spanish){
  const ser=new Set(["soy","eres","es","somos","son"]),estar=new Set(["estoy","estás","está","estamos","están"]);
  const subjects={yo:"I",tú:"informal singular you",él:"he",ella:"she",usted:"formal singular you",nosotros:"we (male or mixed group)",nosotras:"we (female group)",ellos:"they (male or mixed group)",ellas:"they (female group)",ustedes:"plural you"};
  const articles={el:"masculine singular",la:"feminine singular",los:"masculine plural",las:"feminine plural",un:"masculine singular",una:"feminine singular",unos:"masculine plural",unas:"feminine plural"};
  // Reviewed regular present-tense paradigms; give an agreement hint only when
  // both forms belong to the same known verb, avoiding guessed conjugations.
  const regular=[["ar",["habl","trabaj","estudi","compr","camin","prepar","practic","visit","escuch","llam","tom","necesit","busc","lleg","ayud","esper","viaj"]],["er",["com","beb","aprend","vend","comprend"]],["ir",["viv","escrib","abr","compart","recib"]]];
  const endings={ar:["o","as","a","amos","an"],er:["o","es","e","emos","en"],ir:["o","es","e","imos","en"]};
  const regularVerb=(from,to)=>regular.some(([kind,stems])=>stems.some(stem=>endings[kind].some(end=>stem+end===from)&&endings[kind].some(end=>stem+end===to)));
  for(const {from,to} of best.changes){
   if(from&&to&&acute(from)===acute(to)&&from!==to){add("Write "+to+" with the exact accent shown; accents can distinguish pronunciation, meaning or verb tense.");continue;}
   if(to==="en"&&from==="in")add("Use Spanish en for ‘in’ or ‘at’ in this phrase.");
   else if(to&&subjects[to]&&!from&&/female group|male group|formal|informal/i.test(activity.prompt||""))add("Include "+to+" to show the requested subject: "+subjects[to]+".");
   else if(to&&subjects[to]&&from&&subjects[from])add(to+" refers to "+subjects[to]+"; "+from+" refers to "+subjects[from]+". Match the subject requested.");
   else if(to&&articles[to]&&from&&articles[from])add("Here "+to+" is "+articles[to]+". Match the article to the noun’s gender and number.");
   else if(to&&estar.has(to)&&ser.has(from))add("Use "+to+" (estar) in this model, not "+from+" (ser). Estar commonly describes location or a state; ser commonly describes identity, origin or classification.");
   else if(to&&ser.has(to)&&estar.has(from))add("Use "+to+" (ser) in this model, not "+from+" (estar). Ser commonly describes identity, origin or classification.");
   else if(to&&from&&((estar.has(to)&&estar.has(from))||(ser.has(to)&&ser.has(from))))add("Match the verb to the subject: use "+to+" here, rather than "+from+".");
   else if(from&&to&&regularVerb(from,to))add("Both forms are from the same verb. Match its ending to the subject in this sentence: "+to+", not "+from+".");
   else if(to==="no"&&!from)add("Include no to preserve the negative meaning of this sentence.");
  }
 }
 // A word comparison remains useful when no safe grammatical rule applies.
 // These are differences from the closest model, not a claim of a complete diagnosis.
 return {answer:best.answer,changes:best.changes.slice(0,12),tips:tips.slice(0,4)};
}
// Reviewed natural alternatives; never infer arbitrary paraphrases or change dictation/build rules.
const reviewedAlternatives={
 "me llamo hannia":["Mi nombre es Hannia."],"me llamo lupe":["Mi nombre es Lupe."],"me llamo isaiah":["Mi nombre es Isaiah."],"me llamo pillo":["Mi nombre es Pillo."],
 "yo hablo español":["Hablo español."],"tú comes fruta":["Comes fruta."],"nosotros aprendemos español":["Aprendemos español."],
 "usted trabaja aquí":["Trabaja usted aquí."],"yo trabajo":["Trabajo."],"nosotros practicamos español":["Practicamos español."],
 "quisiera una limonada por favor":["Me gustaría una limonada, por favor."],"quisiera un vaso de agua":["Me gustaría un vaso de agua."],
 "quisiera agua por favor":["Me gustaría agua, por favor."],"nos vemos mañana":["Hasta mañana."],"hasta mañana":["Nos vemos mañana."],
 "me llamo maría":["Mi nombre es María."],"me llamo ana":["Mi nombre es Ana."],"me llamo abel":["Mi nombre es Abel."],
 "me trae la cuenta por favor":["¿Me puede traer la cuenta, por favor?"],
 "qué gusto verte":["Mucho gusto de verte."],"soy de méxico":["Yo soy de México."],
 "vivo en puebla":["Yo vivo en Puebla."],"no entiendo":["No comprendo."],
 "espero que estés bien":["Espero que te encuentres bien."],"en otras palabras":["Dicho de otro modo."],
 "sin embargo":["No obstante."],"por lo tanto":["Por consiguiente."],"en resumen":["En síntesis."]
};
function acceptedAnswers(a){
 const base=(a.answers||[a.answer]).filter(x=>typeof x==="string");
 if(a.options||a.type!=="translation"||a.strict||!/^translate into spanish:/i.test(a.prompt||""))return base;
 // Exact target and task context ensure alternative preserves the intended message.
 if(/female group|male group|\bformal\b|subject pronoun|conjugat|using|with the|use the/i.test(a.prompt))return base;
 return [...new Set([...base,...base.flatMap(x=>reviewedAlternatives[normalize(x)]||[])])];
}
function options(a){const distractors=a.prompt==="What does this mean?"?alternatives[a.answer]:null;return distractors?[a.answer,...distractors]:a.options;}
const characters=["Hannia","Lupe","Hoka","Maria","María","Abel","Pillo","Isaiah","Cruz","L","Martinez","Martínez","Chico","Perro"];
const namePattern=new RegExp("\\b(?:"+characters.join("|")+")\\b","g");
function names(s){return [...new Set((String(s).match(namePattern)||[]).map(x=>acute(x.toLowerCase())))].sort().join("|");}
function matchingPairs(pairs){
 const vocative=/,\s*(?:Hannia|Lupe|Hoka|María|Abel|Pillo|Isaiah|Cruz|L)(?=[.!?]?$)/u;
 const named=pairs.filter(p=>p.every(s=>vocative.test(s)));
 if(named.length<2)return pairs;
 const revised=pairs.map(p=>p.every(s=>vocative.test(s))?p.map(s=>s.replace(vocative,", Abel")):p);
 return [0,1].every(i=>new Set(revised.map(p=>normalize(p[i]))).size===pairs.length)?revised:pairs;
}
function matchingOptions(pairs,shuffle){
 const original=pairs.map(p=>p[1]), options=shuffle(original.slice());
 if(options.length<2)return options;
 const fixed=options.map((x,i)=>x===original[i]?i:-1).filter(i=>i>=0);
 if(fixed.length>1){const first=options[fixed[0]];for(let i=0;i<fixed.length-1;i++)options[fixed[i]]=options[fixed[i+1]];options[fixed.at(-1)]=first;}
 else if(fixed.length===1){const i=fixed[0],j=(i+1)%options.length;[options[i],options[j]]=[options[j],options[i]];}
 return options;
}
window.FacilQuality={matchingOptions,matchingPairs,grade,options,names,alternatives,normalize,correction,acceptedAnswers};
})();

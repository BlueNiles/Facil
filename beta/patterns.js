/* Fácil 2.1 — curated Mexican Spanish pattern lab. No generated word guesses or API calls. */
(() => {
"use strict";
const families=[
["-tion → -ción","information|información|informar","participation|participación|participar","confirmation|confirmación|confirmar","observation|observación|observar","communication|comunicación|comunicar","education|educación|educar","invitation|invitación|invitar","organization|organización|organizar","preparation|preparación|preparar","celebration|celebración|celebrar","option|opción|optar","action|acción|actuar","operation|operación|operar","explanation|explicación|explicar","translation|traducción|traducir"],
["-sion → -sión","decision|decisión|decidir","division|división|dividir","television|televisión|","revision|revisión|revisar","expansion|expansión|expandir"],
["-ity → -idad","community|comunidad|","activity|actividad|activo","possibility|posibilidad|posible","responsibility|responsabilidad|responsable","quality|calidad|"],
["-ous → -oso/-osa","famous|famoso|famosa","curious|curioso|curiosa","generous|generoso|generosa","nervous|nervioso|nerviosa","dangerous|peligroso|peligrosa"],
["-al → -al","natural|natural|naturalmente","personal|personal|personalmente","normal|normal|normalmente","professional|profesional|profesionalmente","original|original|originalmente"],
["-ic → -ico/-ica","automatic|automático|automática","historic|histórico|histórica","artistic|artístico|artística","academic|académico|académica","economic|económico|económica"],
["-ist → -ista","artist|artista|arte","tourist|turista|turismo","pianist|pianista|piano","dentist|dentista|","specialist|especialista|especialidad"],
["-ism → -ismo","tourism|turismo|turista","optimism|optimismo|optimista","realism|realismo|realista","modernism|modernismo|modernista","capitalism|capitalismo|capitalista"],
["-ence → -encia","difference|diferencia|diferente","experience|experiencia|experimentar","presence|presencia|presente","patience|paciencia|paciente","independence|independencia|independiente"],
["-able → -able/-ible","admirable|admirable|admirar","acceptable|aceptable|aceptar","comfortable|cómodo|cómodamente","responsible|responsable|responsabilidad","visible|visible|visibilidad"]
].map(([rule,...rows])=>({rule,rows:rows.map(x=>x.split("|"))}));
const falseFriends=[
["embarazada","pregnant","embarrassed","avergonzado/a"],["actualmente","currently","actually","en realidad"],["éxito","success","exit","salida"],["asistir","attend","assist","ayudar"],["ropa","clothing","rope","cuerda"],["carpeta","folder","carpet","alfombra"],["librería","bookstore","library","biblioteca"],["sopa","soup","soap","jabón"],["sensible","sensitive","sensible","sensato/a"],["decepción","disappointment","deception","engaño"],["realizar","carry out","realize (become aware)","darse cuenta"],]
const formulas=[
["A1","Quiero","I want to","infinitive","Quiero comprar la comida.","I want to buy the food."],
["A1","Necesito","I need to","infinitive","Necesito preparar el desayuno.","I need to prepare breakfast."],
["A1","Puedo","I can","infinitive","Puedo buscar el libro.","I can look for the book."],
["A1","Voy a","I'm going to","infinitive","Voy a comprar una bebida.","I'm going to buy a drink."],
["A1","Tengo que","I have to","infinitive","Tengo que preparar la comida.","I have to prepare the food."],
["A2","Me gustaría","I would like to","infinitive","Me gustaría comprar un libro.","I would like to buy a book."],
["A2","Antes de","Before","infinitive","Antes de salir, Lupe prepara el desayuno.","Before leaving, Lupe prepares breakfast."],
["A2","Después de","After","infinitive","Después de correr, Abel toma agua.","After running, Abel drinks water."],
["A2","En lugar de","Instead of","infinitive","En lugar de salir, Pillo escucha música.","Instead of going out, Pillo listens to music."],
["A2","Acabo de","I have just","infinitive","Acabo de llegar.","I have just arrived."],
["B1","Dejar de","Stop","infinitive","Cruz dejó de fumar.","Cruz stopped smoking."],
["B1","Si + presente","If + present","present indicative","Si tienes tiempo, podemos salir.","If you have time, we can go out."],
["B2","Ojalá","Hopefully","subjunctive","Ojalá tengas tiempo.","Hopefully you have time."],
["C1","De haber","Had (conditional)","past participle","De haber sabido, habría llamado.","Had I known, I would have called."],
["C2","Por más que","No matter how much","subjunctive (hypothetical)","Por más que lo intentes, no será fácil.","No matter how hard you try, it won't be easy."]
];
const grammar=[
["Quiero comer.","I want to eat.","Same subject: querer + infinitive.","Quiero ___ (I want to eat).","comer","como","comas","A1"],
["Quiero que comas.","I want you to eat.","Desire about another person's action: querer que + subjunctive.","Quiero que tú ___ (eat).","comas","comes","comer","B1"],
["Creo que tienes razón.","I think you're right.","Affirmative belief commonly introduces the indicative.","Creo que tú ___ razón.","tienes","tengas","tener","B1"],
["No creo que tenga tiempo.","I don't think he has time.","Negated belief commonly takes the subjunctive.","No creo que él ___ tiempo.","tenga","tiene","tener","B2"],
["Espero que María llegue pronto.","I hope María arrives soon.","Hope about another person's action: subjunctive.","Espero que María ___ pronto.","llegue","llega","llegar","B1"],
["Es importante que descanses.","It's important that you rest.","An evaluation about someone's action: subjunctive.","Es importante que tú ___.","descanses","descansas","descansar","B1"],
["Dudo que Abel pueda venir.","I doubt Abel can come.","Doubt: subjunctive.","Dudo que Abel ___ venir.","pueda","puede","poder","B2"],
["Ojalá Cruz encuentre las llaves.","I hope Cruz finds the keys.","Ojalá is followed by the subjunctive, with or without que.","Ojalá Cruz ___ las llaves.","encuentre","encuentra","encontrar","B2"],
["¿Qué haces?","What are you doing?","Qué asks about the action or thing; it can precede a verb.","Translate: What are you doing?","¿Qué haces?","¿Cuál prefieres?","¿Quién eres?","A1"],
["¿Cuál prefieres?","Which one do you prefer?","Cuál asks which item from possible choices.","Translate: Which one do you prefer?","¿Cuál prefieres?","¿Qué haces?","¿Dónde estás?","A1"],
["¿Qué es una enfermera?","What is a nurse?","Qué es asks for a definition; cuál es commonly asks for identification.","Choose the question requesting a definition.","¿Qué es una enfermera?","¿Cuál es tu nombre?","¿Cuál prefieres?","A2"],
["¿Cuál es tu nombre?","What is your name?","Cuál es asks for identification, not a definition.","Translate: What is your name?","¿Cuál es tu nombre?","¿Qué haces?","¿Qué es un nombre?","A1"],
["¿Cuál opción prefieres?","Which option do you prefer?","Both cuál opción and qué opción are valid in Mexican Spanish.","Which question is valid in Mexican Spanish?","¿Cuál opción prefieres?","¿Cuála opción prefieres?","¿Quién opción prefieres?","A2"],
["Antes de salir, Lupe prepara café.","Before leaving, Lupe makes coffee.","Before the same person's action: antes de + infinitive.","Antes de ___, Lupe prepara café.","salir","sale","salgas","A2"],
["Antes de que llegue Hannia, preparo café.","Before Hannia arrives, I make coffee.","Antes de que + subjunctive introduces a separate event.","Antes de que Hannia ___, preparo café.","llegue","llega","llegar","B2"],
["Si tienes tiempo, ven.","If you have time, come.","An open condition with si takes present indicative, not present subjunctive.","Si ___ tiempo, ven (open condition).","tienes","tengas","tener","B1"],
["Si tuviera tiempo, viajaría.","If I had time, I'd travel.","Hypothetical condition: imperfect subjunctive + conditional.","Si ___ tiempo, viajaría.","tuviera","tendría","tengo","B2"],
["Aunque esté cansado, iré.","Even if I'm tired, I'll go.","Aunque + subjunctive presents a hypothetical or nonasserted circumstance.","Even if I am tired, I'll go (hypothetical).","Aunque esté cansado, iré.","Aunque estoy cansado, fui.","Aunque estar cansado, iré.","C1"],
["Por más que lo intentes, no será fácil.","No matter how hard you try, it won't be easy.","Hypothetical concession: subjunctive.","Por más que lo ___, no será fácil (hypothetical concession).","intentes","intentas","intentar","C2"]
];
const grammarChunks=[
 [["Quiero","starter"],["comer.","infinitive"]],
 [["Quiero","starter"],["que","connector"],["comas.","subjunctive"]],
 [["Creo","belief"],["que","connector"],["tienes razón.","indicative"]],
 [["No creo","negated belief"],["que","connector"],["tenga tiempo.","subjunctive"]],
 [["Espero","hope"],["que","connector"],["María llegue pronto.","subjunctive"]],
 [["Es importante","evaluation"],["que","connector"],["descanses.","subjunctive"]],
 [["Dudo","doubt"],["que","connector"],["Abel pueda venir.","subjunctive"]],
 [["Ojalá","trigger"],["Cruz encuentre las llaves.","subjunctive"]],
 [["¿Qué","question word"],["haces?","action"]],
 [["¿Cuál","selection"],["prefieres?","action"]],
 [["¿Qué es","definition"],["una enfermera?","noun"]],
 [["¿Cuál es","identification"],["tu nombre?","noun"]],
 [["¿Cuál opción","selected noun"],["prefieres?","action"]],
 [["Antes de","connector"],["salir,","infinitive"],["Lupe prepara café.","main clause"]],
 [["Antes de que","trigger"],["llegue Hannia,","subjunctive"],["preparo café.","main clause"]],
 [["Si","condition"],["tienes tiempo,","indicative"],["ven.","result"]],
 [["Si","condition"],["tuviera tiempo,","imperfect subjunctive"],["viajaría.","conditional"]],
 [["Aunque","concession"],["esté cansado,","subjunctive"],["iré.","result"]],
 [["Por más que","concession"],["lo intentes,","subjunctive"],["no será fácil.","result"]]
];
const labels={cognates:"Instant vocabulary",families:"Word families",false:"False friends",formulas:"Sentence formulas",grammar:"Grammar triggers"};
const pool=[];
const stableId=(kind,prompt,answer)=>{let h=2166136261;for(const c of prompt+"|"+answer)h=Math.imul(h^c.charCodeAt(0),16777619);return kind+"-"+(h>>>0);};
const add=(kind,level,prompt,answer,choices,explain,es,strict=false)=>pool.push({id:stableId(kind,prompt,answer),kind,level,prompt,answer,choices:[...new Set([answer,...choices.filter(x=>x&&x!==answer)])].slice(0,4),explain,es,strict});
// IDs are derived from prompt and answer; keep published prompts stable when adding rows.
const allWords=families.flatMap(f=>f.rows.map(r=>r[1]));
families.forEach((f,fi)=>f.rows.forEach(([en,es,related],i)=>{
 add("cognates","A1","Spanish for “"+en+"”?",es,[...f.rows.filter(r=>r[1]!==es).map(r=>r[1]),...allWords].slice(0,3),f.rule+" is a clue, not a universal conversion. "+en+" = "+es+".",es);
 if(related)add("families","A2","Which word is related to “"+es+"”?",related,f.rows.filter(r=>r[2]&&r[2]!==related).map(r=>r[2]).concat(["correr","dormir","beber"]).slice(0,3),es+" → "+related+". Learn real word families rather than inventing endings.",related);
}));
const falseDistractors=[["worried","tired"],["usually","eventually"],["arrival","failure"],["leave","accompany"],["fabric","shoes"],["drawer","notebook"],["bookcase","office"],["sauce","salad"],["stubborn","careless"],["confusion","suspicion"],["remember","recognize"]];
falseFriends.forEach(([es,meaning,wrong,actual],i)=>add("false","A2","What does “"+es+"” mean?",meaning,[wrong,...falseDistractors[i]],es+" means "+meaning+"; "+wrong+" is "+actual+".",es));
const formulaBlanks=[
 ["comprar","compro","compra","compras"],["preparar","preparo","prepara","preparas"],["buscar","busco","busca","busques"],
 ["comprar","compro","compraré","compras"],["preparar","preparo","prepara","preparas"],
 ["comprar","compro","comprara","compraría"],["salir","sale","salga","saliendo"],
 ["correr","corre","corra","corriendo"],["salir","sale","salgas","saliendo"],
 ["llegar","llego","llegué","llegando"],["fumar","fuma","fumó","fumando"],
 ["tienes","tengas","tener","tuviste"],["tengas","tienes","tener","tendrás"],
 ["sabido","saber","sabiendo","supo"],["intentes","intentar","intentarás","intentas"]
];
formulas.forEach(([level,starter,en,form,example,translation],i)=>{const [answer,...choices]=formulaBlanks[i];const blank=example.replace(new RegExp("\\b"+answer+"\\b"),"___");add("formulas",level,"Complete: "+blank+" ("+translation+")",answer,choices,starter+" + "+form+". "+translation,example,true);});
grammar.forEach(([es,en,ex,prompt,answer,b,c,level])=>add("grammar",level,prompt,answer,[b,c],ex,es,true));
const levels=["A1","A2","B1","B2","C1","C2"];
function stats(p,kind){const rows=Object.entries(p.patternStats||{}).filter(([id])=>pool.some(q=>q.id===id&&q.kind===kind)).map(([,r])=>r);return {attempts:rows.reduce((n,r)=>n+r.attempts,0),correct:rows.reduce((n,r)=>n+r.correct,0),minor:rows.reduce((n,r)=>n+r.minor,0),mastered:rows.filter(r=>r.streak>=2).length};}
function recommend(p,level){const kinds=Object.keys(labels).filter(k=>pool.some(q=>q.kind===k&&levels.indexOf(q.level)<=levels.indexOf(level)));return kinds.sort((a,b)=>{const score=k=>{const r=stats(p,k);return r.attempts?r.correct/r.attempts:0.55;};return score(a)-score(b)||stats(p,a).attempts-stats(p,b).attempts;})[0]||"cognates";}
function pick(p,kind,level,recent=[]){
 const cap=levels.indexOf(level),candidates=pool.filter(q=>q.kind===kind&&levels.indexOf(q.level)<=Math.max(0,cap));
 const available=candidates.filter(q=>!recent.includes(q.id));const eligible=available.length?available:candidates;
 return eligible.slice().sort((a,b)=>{const rank=q=>{const r=p.patternStats?.[q.id];return !r?1:r.streak===0?0:r.streak>=2?3:2;};return rank(a)-rank(b)||(p.patternStats?.[a.id]?.attempts||0)-(p.patternStats?.[b.id]?.attempts||0);})[0];
}
function tier(p,kind){const r=stats(p,kind);return p.adaptiveMode==="supported"?0:p.adaptiveMode==="challenge"?2:r.attempts<4?0:r.correct/r.attempts>=.85?2:r.correct/r.attempts>=.6?1:0;}
function update(p,q,result){const r=p.patternStats[q.id]||{attempts:0,correct:0,minor:0,streak:0};r.attempts++;r.correct+=Number(result.correct);r.minor+=Number(!!result.minor);r.streak=result.correct?Math.min(2,r.streak+1):0;p.patternStats[q.id]=r;return r;}
window.FacilPatterns={families,falseFriends,formulas,grammar,grammarChunks,labels,pool,levels,stats,recommend,pick,tier,update};
})();

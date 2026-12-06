/* Original branching stories. Each choice changes the subsequent dialogue; no AI calls. */
(() => {
"use strict";
const C=(es,en,next,tip,quality="good")=>({es,en,next,tip,quality});
const N=(who,es,en,choices)=>({who,es,en,choices});
const E=(title,es,en)=>({title,es,en,choices:[]});
const cast=[
["Lupe","Hardworking, devoted to his family."],["Hannia","A skilled nurse who is blunt and not particularly friendly."],["Pillo","An emo screamo fan; his dog is Chico."],["María","A mom of two boys who spends her days juggling family activities."],["Abel","A kind nurse who enjoys running."],["Martínez family","A family with a dog named Perro."],["Hoka","Curious and easygoing."],["Isaiah","Friendly and practical."],["Cruz","Outgoing and resourceful."],["L","Thoughtful and observant."]
];
const stories=[
{id:"family-morning",level:"A1",title:"A busy morning with María",scene:"María is getting her two boys ready. Help the family get out the door.",characters:["María","Lupe","Martínez family"],nodes:{
start:N("María","¡Buenos días! Tengo que preparar el desayuno para mis dos hijos. ¿Me ayudas?","Good morning! I have to prepare breakfast for my two sons. Can you help me?",[
C("Sí, preparo el desayuno.","Yes, I'll prepare breakfast.","breakfast","Preparo is a useful present-tense action."),
C("Sí, saco a Perro.","Yes, I'll take Perro outside.","dog","Sacar al perro means to take the dog out."),
C("Hoy no puedo.","I can't today.","busy","A polite refusal can change the plan.","alternate")]),
breakfast:N("Lupe","Gracias. Tengo que ir al trabajo. ¿Hay pan y fruta?","Thanks. I have to go to work. Is there bread and fruit?",[
C("Sí, hay pan y fruta.","Yes, there is bread and fruit.","ready","Hay expresses existence."),
C("No, voy a comprar pan.","No, I'm going to buy bread.","shop","Voy a + infinitive describes a plan.")]),
dog:N("María","Perro tiene mucha energía. ¿Vas al parque o a la esquina?","Perro has lots of energy. Are you going to the park or the corner?",[
C("Voy al parque.","I'm going to the park.","park","A + el = al."),
C("Voy a la esquina.","I'm going to the corner.","ready","A la is used before feminine nouns.")]),
busy:N("María","Está bien. ¿Puedes ayudar más tarde?","That's fine. Can you help later?",[
C("Sí, por la tarde.","Yes, in the afternoon.","later","Por la tarde = in the afternoon."),
C("No, mañana.","No, tomorrow.","later","Mañana can mean tomorrow.","alternate")]),
shop:E("A quick grocery run","Compras pan y Lupe se va al trabajo. ¡Gracias por ayudar!","You buy bread and Lupe goes to work. Thanks for helping!"),
park:E("Perro's walk","Perro vuelve contento. María prepara el desayuno mientras tanto.","Perro comes back happy. María prepares breakfast meanwhile."),
ready:E("Everyone is ready","Los niños desayunan y Lupe sale al trabajo. ¡Buen comienzo!","The children have breakfast and Lupe leaves for work. A good start!"),
later:E("A plan for later","María organiza la mañana y acuerdan verse más tarde.","María organizes the morning and you agree to see each other later.")
}},
{id:"pillo-chico",level:"A2",title:"Pillo, Chico and the concert",scene:"Pillo wants to go to a screamo concert, but needs a plan for Chico.",characters:["Pillo","Cruz","L"],nodes:{
start:N("Pillo","¡Qué onda! Hay un concierto de screamo esta noche. Pero Chico necesita salir. ¿Qué hacemos?","What's up! There's a screamo concert tonight. But Chico needs to go out. What should we do?",[
C("Puedo pasear a Chico antes del concierto.","I can walk Chico before the concert.","walk","Pasear a + pet or person is natural."),
C("Podemos invitar a Cruz a cuidar a Chico.","We can invite Cruz to look after Chico.","cruz","Cuidar a means to look after."),
C("Que se quede solo todo el día.","Let him stay alone all day.","repair","That overlooks Chico's needs; suggest a practical plan.","repair")]),
walk:N("Pillo","Va. ¿A qué hora podemos pasar por los boletos?","Okay. What time can we pick up the tickets?",[
C("A las seis, después del paseo.","At six, after the walk.","concert","Pasar por = pick up."),
C("Mejor mañana; hoy no puedo.","Better tomorrow; I can't today.","postponed","Mejor introduces a preference.","alternate")]),
cruz:N("Cruz","Con gusto. ¿Me dices dónde está la correa de Chico?","Gladly. Can you tell me where Chico's leash is?",[
C("Está junto a la puerta.","It's next to the door.","concert","Junto a = next to."),
C("No sé; voy a preguntarle a Pillo.","I don't know; I'll ask Pillo.","concert","Preguntarle a someone = ask them.")]),
repair:N("L","Chico necesita atención. ¿Y si nos turnamos?","Chico needs attention. What if we take turns?",[
C("Buena idea, yo lo paseo primero.","Good idea, I'll walk him first.","concert","Lo refers to Chico."),
C("Prefiero quedarme con Chico esta noche.","I'd rather stay with Chico tonight.","postponed","Prefiero + infinitive expresses preference.")]),
concert:E("Concert night","Chico queda bien atendido y Pillo disfruta el concierto.","Chico is well cared for and Pillo enjoys the concert."),
postponed:E("A quiet evening with Chico","Pillo y sus amigos cambian los planes. Chico tiene compañía.","Pillo and his friends change their plans. Chico has company.")
}},
{id:"nurse-shift",level:"B1",title:"Hannia and Abel trade shifts",scene:"Abel has a running event. Hannia, another nurse, is direct about her schedule. Negotiate courteously.",characters:["Hannia","Abel"],nodes:{
start:N("Abel","El domingo tengo una carrera. ¿Crees que podrías cambiarme el turno?","I have a race on Sunday. Do you think you could swap shifts with me?",[
C("Déjame consultar el horario primero.","Let me check the schedule first.","check","Déjame + infinitive buys time politely."),
C("Puedo preguntar si hay otro compañero disponible.","I can ask if another coworker is available.","ask","Conditional availability is useful."),
C("Sí, seguro que Hannia acepta.","Yes, I'm sure Hannia will agree.","repair","Avoid committing another person without asking.","repair")]),
check:N("Hannia","No me cambies el turno sin avisarme. Ya tengo planes.","Don't change my shift without telling me. I already have plans.",[
C("Entiendo. ¿Te parece si buscamos otra opción?","I understand. How about we look for another option?","ask","Te parece si softens a proposal."),
C("Perdona, fue un error. No haré ningún cambio.","Sorry, that was a mistake. I won't make any changes.","later","Acknowledge boundaries and apologize.")]),
ask:N("Abel","Hay alguien disponible por la tarde, pero falta confirmarlo.","Someone is available in the afternoon, but we still need to confirm it.",[
C("Entonces esperamos la confirmación antes de hacer el cambio.","Then we'll wait for confirmation before making the change.","agreed","Antes de + infinitive."),
C("Si no se confirma, mantengo el turno original.","If it isn't confirmed, I'll keep the original shift.","later","Si + present indicative for realistic conditions.")]),
repair:N("Hannia","No. A mí no me metas en eso sin preguntarme.","No. Don't involve me in that without asking me.",[
C("Tienes razón. Perdón; voy a buscar otra opción.","You're right. Sorry; I'll look for another option.","ask","Tienes razón acknowledges the concern."),
C("Entendido. Dejamos todo como está.","Understood. We'll leave everything as it is.","later","Como está = as it is.")]),
agreed:E("Confirmed arrangement","Confirman el cambio sin imponerle nada a Hannia. Abel puede correr.","They confirm the swap without imposing anything on Hannia. Abel can run."),
later:E("Respectful resolution","Mantienen el horario hasta que haya un acuerdo. Abel agradece la ayuda.","They keep the schedule until there is an agreement. Abel appreciates the help.")
}},
{id:"lupe-family",level:"B2",title:"Lupe's family Sunday",scene:"Lupe is balancing extra work and a family meal with the Martínez family.",characters:["Lupe","María","Martínez family"],nodes:{
start:N("Lupe","Me ofrecieron horas extra, pero hace rato que no convivo con mi familia. ¿Qué me aconsejas?","I was offered overtime, but I haven't spent time with my family in a while. What do you advise?",[
C("A lo mejor puedes aceptar solo una parte del turno.","Maybe you can accept only part of the shift.","compromise","A lo mejor often takes the indicative."),
C("Si puedes organizarte, reserva el domingo para tu familia.","If you can arrange it, set aside Sunday for your family.","meal","Reserva expresses advice clearly."),
C("Diles que no vas a trabajar sin consultar el horario.","Tell them you won't work without checking the schedule.","repair","Consider obligations before making promises.","repair")]),
compromise:N("Lupe","Es posible, siempre y cuando mi jefe esté de acuerdo.","It's possible, as long as my boss agrees.",[
C("Pregúntale antes de comprometerte con la familia.","Ask him before committing to the family.","meal","Antes de + infinitive here."),
C("Si no se puede, propón otra fecha para la comida.","If it doesn't work, propose another date for the meal.","reschedule","A reasonable contingency.")]),
meal:N("María","Los niños quieren jugar con Perro. ¿Qué tal si comemos después del paseo?","The kids want to play with Perro. How about eating after the walk?",[
C("Me parece perfecto, con tal de que todos puedan venir.","Sounds perfect, provided everyone can come.","together","Con tal de que takes the subjunctive."),
C("Si llueve, mejor nos reunimos en casa.","If it rains, let's meet at home instead.","inside","Natural conditional planning.")]),
repair:N("Lupe","No quiero quedar mal ni con mi jefe ni con mi familia.","I don't want to let either my boss or my family down.",[
C("Claro, busca un acuerdo antes de decidir.","Of course, seek an agreement before deciding.","compromise","Ni… ni means neither… nor."),
C("Entonces organicemos la comida para el día que tengas libre.","Then let's plan the meal for your day off.","reschedule","Use subjunctive tengas for an unspecified day.")]),
together:E("Family time","Lupe disfruta la comida con su familia y Perro corre con los niños.","Lupe enjoys the meal with his family and Perro runs with the children."),
inside:E("A rainy family meal","Llueve, pero la familia se reúne en casa y pasa un rato agradable.","It rains, but the family meets at home and enjoys their time."),
reschedule:E("A new date","Lupe confirma su horario y la familia elige otra fecha.","Lupe confirms his schedule and the family chooses another date.")
}},
{id:"cruz-neighborhood",level:"C1",title:"Cruz organizes a neighborhood meeting",scene:"Cruz, L, Hoka and Isaiah disagree about a neighborhood project. Mediate without misrepresenting anyone.",characters:["Cruz","L","Hoka","Isaiah"],nodes:{
start:N("Cruz","Hoka propone renovar el parque; Isaiah prefiere arreglar las banquetas. No quisiera que esto se volviera una discusión personal.","Hoka proposes renovating the park; Isaiah prefers fixing the sidewalks. I wouldn't want this to turn into a personal argument.",[
C("Si te parece, distingamos primero las necesidades de cada propuesta.","If you agree, let's first distinguish the needs behind each proposal.","needs","A useful diplomatic proposal."),
C("Podríamos comparar los presupuestos antes de tomar partido.","We could compare the budgets before taking sides.","budget","Antes de tomar partido = before taking sides."),
C("Demos por hecho que Isaiah se opone al parque.","Let's assume Isaiah opposes the park.","repair","His preference does not establish opposition.","repair")]),
needs:N("L","Coincido. Que alguien priorice las banquetas no significa que esté en contra del parque.","I agree. Someone prioritizing sidewalks doesn't mean they oppose the park.",[
C("Exacto; conviene no atribuirles posturas que no han expresado.","Exactly; we should not attribute views they haven't expressed.","budget","Precise language avoids overclaiming."),
C("Entonces planteemos un proyecto que contemple ambas necesidades.","Then let's propose a project that considers both needs.","pilot","Contemple is subjunctive after an unspecified project.")]),
budget:N("Isaiah","Los presupuestos son preliminares, de modo que aún no sabemos cuánto costará cada obra.","The budgets are preliminary, so we don't yet know what each project will cost.",[
C("En ese caso, acordemos solicitar estimaciones más detalladas.","In that case, let's agree to request more detailed estimates.","pilot","En ese caso links the evidence to a next step."),
C("Podemos aplazar la decisión hasta contar con cifras comparables.","We can postpone the decision until we have comparable figures.","wait","Hasta contar con = until we have.")]),
repair:N("Hoka","Eso no fue lo que dijo Isaiah. No le pongamos palabras en la boca.","That isn't what Isaiah said. Let's not put words in his mouth.",[
C("Tienes razón; reformulo la propuesta sin atribuirle esa postura.","You're right; I'll rephrase the proposal without attributing that position to him.","needs","Reformulating repairs an unsupported assumption."),
C("Prefiero pedirle que aclare su prioridad.","I'd rather ask him to clarify his priority.","budget","Pedir que + subjunctive.")]),
pilot:E("A shared next step","El grupo acuerda comparar opciones y consultar a los vecinos antes de votar.","The group agrees to compare options and consult neighbors before voting."),
wait:E("Evidence first","La decisión queda pendiente hasta que haya presupuestos comparables.","The decision remains pending until there are comparable budgets.")
}},
{id:"family-mediation",level:"C2",title:"The Martínez family plans a celebration",scene:"María, Lupe, Pillo, Hannia and Abel want different plans. Negotiate tone, preferences and uncertainty.",characters:["María","Lupe","Pillo","Hannia","Abel","Martínez family"],nodes:{
start:N("María","Quisiera celebrar en casa, pero entre los turnos de trabajo, la carrera de Abel y los planes de Pillo, no sé si coincidiremos. ¿Cómo lo planteamos?","I'd like to celebrate at home, but between work shifts, Abel's race and Pillo's plans, I don't know if we'll all be free. How should we approach it?",[
C("Más que fijar una fecha de entrada, recabemos la disponibilidad de todos.","Rather than setting a date upfront, let's gather everyone's availability.","schedule","Más que X, Y reframes the proposed approach."),
C("Sugiero que distingamos lo imprescindible de lo que se puede ajustar.","I suggest distinguishing what is essential from what can be adjusted.","priorities","Distinguish priorities rather than assume preferences."),
C("Seguro que Hannia no quiere venir; no hace falta preguntarle.","I'm sure Hannia doesn't want to come; no need to ask her.","repair","Her reserved manner does not prove her intentions.","repair")]),
schedule:N("Hannia","No prometo nada; hasta que no se confirme el turno, no puedo asegurar que vaya.","I promise nothing; until the shift is confirmed, I can't guarantee I'll go.",[
C("Lo entiendo. Dejemos tu asistencia como provisional, sin darla por descartada.","I understand. Let's leave your attendance tentative, without ruling it out.","priorities","Dar por descartado means to treat as ruled out."),
C("Podemos guardar una fecha alternativa, por si tu turno cambia.","We can keep an alternate date, in case your shift changes.","flex","Por si expresses a precaution.")]),
priorities:N("Pillo","Yo llevo música, pero no quiero que todos tengan que escuchar screamo. Chico también se pone nervioso con el ruido.","I'll bring music, but I don't want everyone to have to listen to screamo. Chico also gets nervous with noise.",[
C("Podemos reservar un rato para tu música y mantener un espacio tranquilo para los perros.","We can set aside time for your music and keep a quiet space for the dogs.","celebrate","Accommodates preferences without forcing a choice."),
C("Podríamos acordar una lista variada de antemano y dejar a los perros en un lugar tranquilo.","We could agree on a varied playlist beforehand and leave the dogs in a quiet place.","celebrate","De antemano means beforehand.")]),
repair:N("Abel","Que Hannia sea tajante no quiere decir que no le importe la familia. Mejor consultémosla.","Hannia being blunt doesn't mean she doesn't care about the family. Let's consult her instead.",[
C("De acuerdo, retiro la suposición y le pregunto directamente.","Agreed, I withdraw my assumption and ask her directly.","schedule","Distinguish manner from intent."),
C("Tienes razón; hagamos una propuesta abierta que no excluya a nadie.","You're right; let's make an open proposal that excludes no one.","priorities","Excluya is subjunctive in this context.")]),
flex:E("A flexible invitation","Dejan dos fechas posibles y esperan la confirmación de los turnos. Nadie queda excluido.","They keep two possible dates and wait for the shifts to be confirmed. Nobody is excluded."),
celebrate:E("A celebration for everyone","La familia acuerda un horario flexible, música variada y un rincón tranquilo para Chico y Perro.","The family agrees on a flexible schedule, varied music and a quiet corner for Chico and Perro.")
}}
];
const byId=new Map(stories.map(s=>[s.id,s]));
function fresh(s){return {node:"start",trail:[],endings:[],attempts:1};}
function start(id,saved,restart=false){const s=byId.get(id);if(!s)return null;const old=saved&&s.nodes[saved.node]&&Array.isArray(saved.trail)?saved:null;if(old&&!restart)return old;return {...fresh(s),endings:Array.isArray(old?.endings)?old.endings.filter(e=>s.nodes[e]?.choices.length===0):[],attempts:(old?.attempts||0)+1};}
function choose(id,saved,node,index){const s=byId.get(id),n=s?.nodes[saved?.node];if(!n||saved.node!==node||!Number.isInteger(index)||!n.choices[index])return null;const c=n.choices[index],next=s.nodes[c.next];if(!next)return null;const endings=next.choices.length?new Set(saved.endings):new Set([...saved.endings,c.next]);return {...saved,node:c.next,trail:[...saved.trail,{node,index}],endings:[...endings]};}
function validate(){
 for(const s of stories){const reached=new Set(),visit=(id,path=new Set())=>{if(!s.nodes[id])throw Error("Missing story node "+s.id+"/"+id);if(path.has(id))throw Error("Story cycle "+s.id+"/"+id);if(reached.has(id))return;reached.add(id);for(const c of s.nodes[id].choices)visit(c.next,new Set([...path,id]));};visit("start");if(reached.size!==Object.keys(s.nodes).length)throw Error("Unreachable node: "+s.id);if(Object.values(s.nodes).filter(n=>!n.choices.length).length<2)throw Error("Needs multiple endings");}
 return true;
}
window.FacilStories={stories,cast,byId,start,choose,validate};
})();

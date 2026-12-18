/* Fácil 5.0 Mi Mundo — curated interactive neighborhood, local-only portrait pack. */
(()=>{
"use strict";
const Q=(id,es,en,prompt,choices,why,action="choose")=>({id,es,en,prompt,choices:[en,...choices],why,action});
const rows=[
 Q("broom","la escoba","Broom","Lupe needs a tool for sweeping. Listen and pick the item.",["Mop","Vacuum"],"La escoba means broom.","tool"),
 Q("mop","el trapeador","Mop","Select the cleaning tool on Lupe's list.",["Broom","Towel"],"Trapeador is a common Mexican term for mop.","tool"),
 Q("vacuum","la aspiradora","Vacuum","Which item should you bring?",["Broom","Soap"],"Aspiradora means vacuum cleaner.","tool"),
 Q("quote","la cotización","Quote / estimate","Which document did the new customer ask for?",["Invoice","Schedule"],"Cotización means a price estimate.","document"),
 Q("invoice","la factura","Invoice","Which document closes the job?",["Quote","Appointment"],"Factura means invoice.","document"),
 Q("schedule","¿Tiene un horario disponible?","Do you have an available time?","What is the customer asking?",["Do you have a vacuum?","What is the price?"],"Horario can mean a schedule or available time."),
 Q("clean","La mesa está limpia.","The table is clean.","Choose the completed task.",["The floor is wet.","The window is open."],"Limpia agrees with the feminine noun mesa.","tool"),
 Q("cleanpast","Yo limpié la casa ayer.","I cleaned the house yesterday.","What task is already finished?",["I will clean the house tomorrow.","I am cleaning the house now."],"Limpié is preterite and ayer means yesterday."),
 Q("breathing","la respiración","Breathing","In Maria's language workshop, identify the word.",["Appointment","Medicine"],"Respiración means breathing, or respiration.","hospital"),
 Q("cough","Tengo tos desde hace dos días.","I've had a cough for two days.","Choose the patient's message.",["I've had a headache for two days.","I've had a cough for two weeks."],"Desde hace + time states how long a situation has lasted.","hospital"),
 Q("symptom","Me duele la cabeza.","My head hurts.","Which symptom is the fictional patient describing?",["I feel dizzy.","My feet hurt."],"Me duele + singular body part communicates pain.","hospital"),
 Q("repeat","¿Puede repetir, por favor?","Could you repeat that, please?","Identify the polite clarification.",["Could you arrive earlier?","Could you bring the menu?"],"Puede is a polite usted form of poder."),
 Q("appointment","Buenos días, tengo una cita a las diez.","Good morning, I have an appointment at ten.","Choose the appointment statement.",["Good morning, my appointment is at eight.","Good morning, I have no appointment."],"A las diez tells the time.","hospital"),
 Q("report","Necesito revisar el informe médico.","I need to review the medical report.","Abel is practicing hospital communication. Which message matches?",["I need to change the appointment.","I need to buy a ticket."],"Informe médico means medical report.","hospital"),
 Q("name","¿Me confirma su nombre?","Could you confirm your name?","Which question confirms identity?",["Where do you live?","What time is your appointment?"],"Su is the polite possessive here.","hospital"),
 Q("doctor","el médico","Doctor","Identify the hospital profession.",["Patient","Receptionist"],"Médico means doctor.","hospital"),
 Q("patient","paciente","Patient","Choose the word for the person receiving care.",["Doctor","Relative"],"Paciente can refer to a patient.","hospital"),
 Q("recipe","la receta","Recipe","Hoka sends you to find the cooking instructions.",["Receipt","Menu"],"Receta here means recipe.","food"),
 Q("onion","la cebolla","Onion","Choose the ingredient Hoka names.",["Tomato","Potato"],"Cebolla = onion.","food"),
 Q("tortilla","la tortilla","Tortilla","Choose the ingredient for the meal.",["Cheese","Rice"],"La tortilla commonly refers to a corn or flour flatbread in Mexico.","food"),
 Q("mix","mezclar","To mix","Select the action in Hoka's recipe.",["To bake","To boil"],"Mezclar means to mix.","food"),
 Q("dinner","Estoy preparando la cena.","I am preparing dinner.","What is Hoka doing?",["I am eating breakfast.","I am cleaning the house."],"Estoy + gerund describes an action in progress.","food"),
 Q("noonion","Quisiera tacos sin cebolla.","I would like tacos without onion.","Choose the customer's order.",["I would like tacos with extra onion.","I would like soup."],"Sin means without; quisiera is a polite request.","food"),
 Q("team","el equipo","Team","L is organizing a basketball game. Pick the word for his group of players.",["Park","School"],"Equipo can mean team or equipment depending on context.","basket"),
 Q("run","correr","To run","Choose the warm-up action.",["To sit","To read"],"Correr means to run.","basket"),
 Q("park","Yo voy a correr en el parque.","I'm going to run in the park.","Where is the warm-up planned?",["I'm going to run at school.","I ran in the park yesterday."],"Ir a + infinitive expresses a planned action.","basket"),
 Q("together","Trabajamos juntos.","We work together.","Which phrase describes teamwork?",["We work alone.","We worked yesterday."],"Juntos means together.","basket"),
 Q("photo","la foto","Photo","Isaiah wants you to select the finished picture.",["Camera","Notebook"],"Foto is short for fotografía; both are feminine.","photo"),
 Q("camera","la cámara","Camera","Pick Isaiah's photography equipment.",["Picture","Phone"],"Cámara refers to a camera.","photo"),
 Q("music","Yo escucho música.","I listen to music.","Choose the studio activity.",["I watch television.","I read books."],"Escuchar means to listen to.","music"),
 Q("musicpast","Yo escuché música ayer.","I listened to music yesterday.","Choose what happened yesterday.",["I listen to music every day.","I'll listen to music tomorrow."],"Escuché is the preterite form.","music"),
 Q("lost","Perdí mi boleto.","I lost my ticket.","Cruz hears a clue. What went missing?",["I lost my key.","I found my ticket."],"Perdí is the preterite of perder.","clue"),
 Q("keys","Busqué mis llaves.","I looked for my keys.","Find the evidence described.",["I looked for my phone.","I bought my keys."],"Busqué changes c to qu before é.","clue"),
 Q("receipt","Tengo el recibo.","I have the receipt.","Which evidence does the witness have?",["I have the passport.","I have the ticket."],"Recibo means receipt.","clue"),
 Q("market","Estaba en el mercado cuando me llamó Ana.","I was at the market when Ana called me.","Locate the witness.",["I was at the hospital when Ana called.","I called Ana from home."],"Estaba gives background; llamó describes a completed action.","clue"),
 Q("blocks","Está a dos cuadras de aquí.","It's two blocks from here.","Hannia gives directions. Choose the message.",["It's one block from here.","It's across the country."],"Cuadra is a common Mexican Spanish term for a city block.","travel"),
 Q("transfer","Hay que hacer un transbordo.","You have to make a transfer.","What does the traveler need to do?",["You have to buy a ticket.","You have to change the date."],"Hay que + infinitive expresses general necessity.","travel"),
 Q("roundtrip","Quiero un boleto de ida y vuelta.","I want a round-trip ticket.","Select the travel request.",["I want a one-way ticket.","I want to cancel my ticket."],"Ida y vuelta means outbound and return trip.","travel"),
 Q("delay","El autobús a Puebla va a salir veinte minutos tarde.","The bus to Puebla will leave twenty minutes late.","Read the transport update.",["The bus to Puebla will arrive twenty minutes early.","The bus to Puebla is canceled."],"Tarde means late here.","travel"),
 Q("pet","la mascota","Pet","What is the word for a companion animal?",["Neighbor","Child"],"Mascota means pet.","pet"),
 Q("dog","el perro","Dog","Which animal is Pillo looking after?",["Cat","Bird"],"Perro means dog.","pet"),
 Q("water","el agua","Water","Pick a drink for the virtual pet.",["Milk","Juice"],"Agua is feminine but takes el in the singular because it begins with stressed a.","pet"),
 Q("walk","caminar","To walk","Which activity will you and Perro do in the park?",["To sleep","To eat"],"Caminar means to walk.","pet"),
 Q("walkpast","Ustedes caminaron al parque ayer.","You all walked to the park yesterday.","Understand the pet outing recap.",["You all will walk to the park tomorrow.","You all walked to school yesterday."],"Caminaron is third-person plural preterite.","pet"),
 Q("weather","Si llueve, cancelaremos el paseo.","If it rains, we'll cancel the outing.","Choose the weather contingency.",["If it rains, we'll go swimming.","If it is sunny, we'll cancel the outing."],"Si + present can introduce a condition followed by future.","radio"),
 Q("interview","la entrevista","Interview","Identify the radio segment.",["Recipe","Receipt"],"Entrevista means interview.","radio"),
 Q("news","Yo miro las noticias.","I watch the news.","Identify the program.",["I listen to music.","I watch a movie."],"Noticias means news.","radio"),
 Q("television","Veía televisión por la noche.","I used to watch TV at night.","What was the person's habit?",["I will watch TV tomorrow morning.","I watch TV at noon."],"Veía is imperfect, used here for a past habit.","radio"),
 Q("greeting","Mucho gusto.","Nice to meet you.","Greet a new neighbor.",["See you later.","Thank you."],"Mucho gusto is a standard introduction."),
 Q("mexico","Soy de México.","I'm from Mexico.","Understand where a character is from.",["I am going to Mexico.","I live in Mexico City."],"Ser de expresses origin.")
];
// Original situations using only existing exact Javier audio.
const expandedRows=[
  Q("ma-time","La cita es a las cuatro.","The appointment is at four.","María is checking the appointment time.",["The appointment is at six.", "The appointment is tomorrow."],"A las marks a clock time."),
  Q("ma-request","Quisiera hacer una cita.","I would like to make an appointment.","A visitor has a request.",["I would like to cancel an appointment.", "I already have an appointment."],"Quisiera + infinitive makes a polite request."),
  {...Q("ma-change","Le escribo porque necesito cambiar mi cita.","I'm writing because I need to change my appointment.","Read the patient's message.",["I need to confirm my address.", "I need to change my job."],"Porque introduces the reason."),reply:{"prompt": "Reply politely: “At what time?”", "accept": ["¿A qué hora?", "¿A qué hora es?", "¿A qué hora quiere la cita?", "¿A qué hora le queda bien?"]}},
  Q("ab-name","Dígame su nombre.","Tell me your name.","Abel practices a polite request with a fictional patient.",["Tell me your address.", "Give me your phone."],"Dígame is a formal command with me attached."),
  Q("ab-time","Tuve una cita.","I had an appointment.","The visitor describes a past event.",["I have an appointment.", "I will make an appointment."],"Tuve is the first-person preterite of tener."),
  {...Q("ab-docs","Sí, a esa hora puedo. ¿Qué documentos debo llevar?","Yes, I can at that time. What documents should I bring?","A person confirms a fictional appointment.",["No, I can't go. Where is the bus?", "Yes, I paid already."],"Debo + infinitive asks what one should do."),reply:{"prompt": "Say “Bring the receipt, please” in polite Spanish.", "accept": ["Traiga el recibo, por favor.", "Por favor, traiga el recibo.", "¿Puede traer el recibo, por favor?"]}},
  Q("ho-food","Necesitamos comprar comida.","We need to buy food.","Hoka is planning a family meal.",["We need to sell food.", "We need to clean the kitchen."],"Necesitamos + infinitive expresses a shared need."),
  Q("ho-tacos","Me gustan los tacos.","I like tacos.","A family member shares a preference.",["I don't like tacos.", "I like soup."],"Gustan agrees with the plural noun tacos."),
  {...Q("ho-dinner","Vamos a cenar.","Let's have dinner.","Hoka calls everyone to the table.",["Let's have breakfast.", "Let's go shopping."],"Vamos a + infinitive can invite others to join."),reply:{"prompt": "Tell Hoka “I'm hungry.”", "accept": ["Tengo hambre.", "Yo tengo hambre."]}},
  Q("lu-price","Cuesta treinta y cinco pesos.","It costs thirty-five pesos.","Lupe quotes the price of a supply.",["It costs fifty-three pesos.", "It costs thirty pesos."],"Cuesta expresses the cost of one thing."),
  Q("lu-plan","Yo voy a limpiar la casa.","I'm going to clean the house.","Lupe states the plan for the job.",["I cleaned the house yesterday.", "I'm going to clean the car."],"Voy a + infinitive describes a plan."),
  {...Q("lu-total","Son cien pesos.","It's one hundred pesos.","Lupe confirms the total price.",["It's ten pesos.", "It's one thousand pesos."],"Cien is used for exactly 100."),reply:{"prompt": "Ask for the invoice politely: “The invoice, please.”", "accept": ["La factura, por favor.", "Por favor, la factura.", "¿Me da la factura, por favor?", "¿Me puede dar la factura, por favor?"]}},
  Q("pi-park","El parque está entre dos escuelas.","The park is between two schools.","Pillo explains where the pet park is.",["The park is behind the hospital.", "The park is next to one school."],"Entre means between."),
  Q("pi-walk","Yo camino al parque.","I walk to the park.","Pillo tells you about his routine.",["I run to school.", "I walked to the park yesterday."],"Al combines a and el."),
  {...Q("pi-together","Aunque llueva, iremos al parque.","Even if it rains, we'll go to the park.","Pillo has a plan for the outing.",["If it rains, we'll cancel the outing.", "We went to the park yesterday."],"Aunque can introduce a possible obstacle."),reply:{"prompt": "Tell Pillo “Let's go to the park.”", "accept": ["Vamos al parque.", "Vámonos al parque."]}},
  Q("ha-ticket","Necesito un boleto a Puebla.","I need a ticket to Puebla.","A traveler needs help at Hannia's desk.",["I need a ticket to Oaxaca.", "I need a hotel in Puebla."],"Un boleto a + destination specifies where you want to go."),
  Q("ha-directions","Siga derecho dos cuadras.","Go straight for two blocks.","Hannia explains the route.",["Turn right after two blocks.", "Go straight for three blocks."],"Siga is a polite command."),
  {...Q("ha-bus","El autobús sale a las diez.","The bus leaves at ten.","The departure time is announced.",["The bus arrives at ten.", "The bus leaves at twelve."],"Sale means leaves or departs."),reply:{"prompt": "Ask “Where is the bus station?”", "accept": ["¿Dónde está la estación de autobuses?", "¿Dónde está la terminal de autobuses?", "¿Dónde queda la estación de autobuses?", "¿Dónde queda la terminal de autobuses?", "¿Dónde está la central de autobuses?", "¿Dónde queda la central de autobuses?"]}},
  Q("cr-keys","¿Has visto mis llaves?","Have you seen my keys?","Cruz interviews a neighbor.",["Have you seen my phone?", "Did you buy my keys?"],"Has visto is the present perfect of ver."),
  Q("cr-clue","Pon las llaves en la mesa.","Put the keys on the table.","Cruz gives a simple instruction.",["Put the ticket under the table.", "Take the keys to the door."],"Pon is the informal affirmative command of poner."),
  {...Q("cr-receipt","Recuerda traer el recibo.","Remember to bring the receipt.","Cruz asks you to bring evidence.",["Remember to buy the ticket.", "Remember to bring the key."],"Recuerda + infinitive means remember to do something."),reply:{"prompt": "Tell Cruz “I have the receipt.”", "accept": ["Tengo el recibo.", "Yo tengo el recibo."]}},
  Q("is-like","A ella le gusta la música.","She likes music.","Isaiah describes a friend's interests.",["She dislikes music.", "He likes photography."],"A ella clarifies whose preference it is."),
  Q("is-past","Yo escuchaba música todos los días.","I used to listen to music every day.","Isaiah describes a past habit.",["I will listen every day.", "I listened once yesterday."],"Escuchaba is imperfect for habitual past actions."),
  {...Q("is-tomorrow","Yo escucharé música mañana.","I will listen to music tomorrow.","Isaiah describes tomorrow's plan.",["I listened to music yesterday.", "I listen to music every day."],"Escucharé is first-person future."),reply:{"prompt": "Tell Isaiah “I like music.”", "accept": ["Me gusta la música.", "A mí me gusta la música."]}},
  Q("ch-park","Íbamos al parque cada domingo.","We used to go to the park every Sunday.","Listen to a memory about Chico.",["We go to the park every Monday.", "We went to the park once."],"Íbamos uses the imperfect for a past habit."),
  Q("ch-walk","Yo voy a caminar al parque.","I'm going to walk to the park.","Listen to the plan for Chico.",["I walked to school.", "I'm going to run to the store."],"Voy a introduces a future plan."),
  {...Q("ch-water","Tengo veinte pesos.","I have twenty pesos.","At the pet supply shop, a shopper explains their budget.",["I have twelve pesos.", "I have two hundred pesos."],"Veinte means twenty."),reply:{"prompt": "Ask for water: “Water, please.”", "accept": ["Agua, por favor.", "Por favor, agua.", "Un poco de agua, por favor."]}},
  Q("pe-park","El parque está entre dos escuelas.","The park is between two schools.","Find the location for Perro's outing.",["The park is behind the hospital.", "The park is between two stores."],"Entre identifies the space between two things."),
  Q("pe-past","Yo caminé al parque ayer.","I walked to the park yesterday.","A neighbor tells you about yesterday's walk.",["I'll walk tomorrow.", "I walk to the park daily."],"Caminé is first-person preterite."),
  {...Q("pe-rain","Si llueve, cancelaremos el paseo.","If it rains, we'll cancel the outing.","What happens if the weather changes?",["If it's sunny, we'll cancel.", "If it rains, we'll go swimming."],"Si + present describes a possible condition."),reply:{"prompt": "Tell your neighbor “It's raining.”", "accept": ["Está lloviendo.", "Llueve."]}},
  Q("ra-time","Hay un retraso de veinte minutos.","There is a twenty-minute delay.","Javier reads a short transport bulletin.",["There is a two-minute delay.", "There is a twenty-minute break."],"Retraso means delay."),
  Q("ra-weather","Aunque llueva, iremos al parque.","Even if it rains, we'll go to the park.","A local announcement describes a plan.",["If it rains we'll cancel.", "The park is already closed."],"Aunque + subjunctive describes a possible obstacle."),
  {...Q("ra-report","Conviene analizar la entrevista antes de llegar a una conclusión.","It's advisable to analyze the interview before reaching a conclusion.","Javier discusses how to interpret an interview.",["It's better to ignore the interview.", "We reached a conclusion before the interview."],"Conviene + infinitive suggests what is advisable."),reply:{"prompt": "Say “I listen to the news.”", "accept": ["Escucho las noticias.", "Yo escucho las noticias."]}}
];
rows.push(...expandedRows);
const expandedGroups={"maria":[["ma-time"],["ma-request"],[],["ma-change"]],"abel":[["ab-name"],["ab-time"],[],["ab-docs"]],"hoka":[["ho-food"],["ho-tacos"],[],["ho-dinner"]],"lupe":[["lu-price"],["lu-plan"],[],["lu-total"]],"pillo":[["pi-park"],["pi-walk"],[],["pi-together"]],"hannia":[["ha-ticket"],["ha-directions"],[],["ha-bus"]],"cruz":[["cr-keys"],["cr-clue"],[],["cr-receipt"]],"isaiah":[["is-like"],["is-past"],[],["is-tomorrow"]],"chico":[["ch-park"],["ch-walk"],[],["ch-water"]],"perro":[["pe-park"],["pe-past"],[],["pe-rain"]],"radio":[["ra-time"],["ra-weather"],[],["ra-report"]]};
const people=[
{id:"maria",name:"Maria",role:"Respiratory therapist",mission:"Hospital communication",place:"Hospital",icon:"🫁",tile:0,topic:"conversation",groups:[["breathing","doctor"],["cough","symptom"],["repeat","appointment"],["patient","name"]],outcome:"You helped Maria communicate clearly with a fictional patient."},
{id:"hoka",name:"Hoka",role:"Grandmother",mission:"Hoka’s kitchen",place:"Home & kitchen",icon:"🍲",tile:1,topic:"food",groups:[["recipe","mix"],["onion","tortilla"],["dinner","mix"],["noonion","tortilla"]],outcome:"Hoka’s meal is ready to share."},
{id:"abel",name:"Abel",role:"Anesthesia professional",mission:"Hospital team",place:"Hospital",icon:"🏥",tile:2,topic:"conversation",groups:[["name","appointment"],["doctor","patient"],["report"],["repeat","breathing"]],outcome:"You practiced clear communication with the hospital team."},
{id:"lupe",name:"Lupe",role:"Cleaning business owner",mission:"Cleaning company",place:"Business district",icon:"🧹",tile:3,topic:"objects",groups:[["broom","mop","vacuum"],["quote","schedule"],["clean","cleanpast"],["invoice"]],outcome:"Lupe’s cleaning job is complete, and the invoice is ready."},
{id:"pillo",name:"Pillo",role:"Chico’s owner",mission:"Chico’s day",place:"Pet park",icon:"🐶",tile:4,topic:"objects",groups:[["dog","pet"],["water"],["walk","park"],["walkpast","weather"]],outcome:"Chico enjoyed his virtual outing with Pillo."},
{id:"hannia",name:"Hannia",role:"Travel guide",mission:"Travel desk",place:"Travel & culture",icon:"🧳",tile:5,topic:"travel",groups:[["roundtrip","blocks"],["transfer","roundtrip"],["delay","blocks"],["repeat","greeting"]],outcome:"Hannia’s travelers are ready for their next adventure."},
{id:"cruz",name:"Cruz",role:"Young detective",mission:"Lost-and-found mysteries",place:"Town plaza",icon:"🔎",tile:6,topic:"past",groups:[["lost","keys"],["market","blocks"],["receipt","lost"],["repeat","greeting"]],outcome:"Cruz follows your clues to solve the mystery."},
{id:"l",name:"L",role:"Basketball player",mission:"Basketball challenge",place:"Sports court",icon:"🏀",tile:7,topic:"conversation",groups:[["team"],["run","park"],["together"],["park","run"]],outcome:"L celebrates your team’s successful practice."},
{id:"isaiah",name:"Isaiah",role:"Musician & photographer",mission:"Creative studio",place:"Music & photo studio",icon:"📷",tile:8,topic:"objects",groups:[["camera","photo"],["music","musicpast"],["photo","camera"],["interview","music"]],outcome:"Isaiah’s creative project is complete."},
{id:"chico",name:"Chico",role:"Pillo’s beagle",mission:"Chico’s pet park",place:"Pet park",icon:"🐕",tile:9,topic:"objects",groups:[["pet","dog"],["walk","park"],["water"],["walkpast","weather"]],outcome:"Chico’s virtual pet outing is complete."},
{id:"perro",name:"Perro",role:"Everyone’s Chihuahua",mission:"Walk with Perro",place:"Pet park",icon:"🐕",tile:10,topic:"objects",groups:[["dog","pet"],["walk","park"],["water"],["weather","walkpast"]],outcome:"Perro is happy after your virtual walk."},
{id:"radio",name:"Fácil Radio",role:"Javier’s listening studio",mission:"On the air",place:"Radio & TV",icon:"📻",tile:null,topic:"conversation",groups:[["interview"],["news","television"],["delay","weather"],["musicpast","greeting"]],outcome:"You completed a curated listening bulletin."}
];
const by=Object.fromEntries(people.map(p=>[p.id,p])),bank=Object.fromEntries(rows.map(q=>[q.id,q]));
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const int=(x,m=1000000)=>Number.isSafeInteger(x)&&x>=0&&x<=m;
const isDate=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x));
function canonical(x){return Array.isArray(x)?x.map(canonical):obj(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;}
const blank=()=>({records:{},misses:{},session:null,difficulty:"auto",week:null});
function rng(seed){let n=seed>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);}
const lPilot=()=>!!window.FacilLVoice;
const lLines={
 team:{...Q("team","Vamos a hacerlo juntos.","Let's do it together.","L is inviting you to work as a team. What does he say?",["Let's do it alone.","Let's stop playing."],"Juntos means together.","basket"),voice:"24"},
 run:{...Q("run","¿Estás listo? ¡Vamos a jugar básquetbol!","Are you ready? Let's play basketball!","What is L inviting you to do?",["Are you tired? Let's go home.","Are you ready? Let's read."],"Vamos a + infinitive expresses an invitation.","basket"),voice:"06"},
 park:{...Q("park","¡Voy a tirar!","I'm going to shoot!","What is L about to do?",["I'm going to run.","I already shot."],"Voy a + infinitive describes an intended action.","basket"),voice:"41"},
 together:{...Q("together","¡Pásame la pelota!","Pass me the ball!","What does L ask his teammate to do?",["Shoot the ball!","Give me your shoes!"],"Pásame is an informal command with me attached.","basket"),voice:"39"}
};
// Original Fácil exercises organized around everyday communicative objectives.
 // New L-only items reuse the exact approved voice manifest; no Javier fallback.
 const lExtra={
  "l-greeting":{...Q("l-greeting","¡Hola! ¡Qué bueno que viniste!","Hi! I'm glad you came!","L sees you arrive at the court. What does he say?",["Hi! I'm leaving now!","Hi! I lost the ball!"],"Qué bueno que + verb expresses that you're glad about something.","basket"),voice:"11"},
  "l-name":{...Q("l-name","¿Cómo te llamas?","What's your name?","What is L asking his new teammate?",["How old are you?","Where do you live?"],"Te llamas comes from llamarse, to be named.","basket"),voice:"14"},
  "l-like":{...Q("l-like","A mí me gusta jugar básquetbol.","I like playing basketball.","Which hobby does L enjoy?",["I like watching soccer.","I don't like playing basketball."],"Me gusta + infinitive expresses enjoyment of an activity. A mí adds emphasis.","basket"),voice:"17"},
  "l-practice":{...Q("l-practice","¡Vamos a practicar! Escucha y repite conmigo.","Let's practice! Listen and repeat with me.","L explains how you'll practice. Choose his instructions.",["Let's play! Run and jump with me.","Let's rest! Sit and wait for me."],"Vamos a + infinitive invites a shared action; escucha and repite are informal commands.","basket"),voice:"05"},
  "l-turn":{...Q("l-turn","Ahora te toca a ti.","Now it's your turn.","L has finished his turn. What's he telling you?",["It's still my turn.","Now it's time to leave."],"Te toca a ti means it's your turn; ahora means now.","basket"),voice:"27"},
  "l-point":{...Q("l-point","¡Vamos por otro punto!","Let's go for another point!","Your team wants to keep scoring. What does L say?",["Let's stop after that point!","Let's go to another court!"],"Otro means another; punto is a point in a game.","basket"),voice:"46"},
  "l-basket":{...Q("l-basket","¡Mira! ¡Encesté! ¿Quieres intentar tú?","Look! I made a basket! Do you want to try?","L just scored. Understand his invitation.",["Look! I missed! Do you want to leave?","Look! I passed the ball! Do you want to sit?"],"Encesté is first-person preterite; quieres intentar is an invitation to try.","basket"),voice:"03"},
  "l-almost":{...Q("l-almost","¡Casi entra!","It almost went in!","The ball narrowly misses the hoop. What does L say?",["It went straight in!","It didn't go near the hoop!"],"Casi means almost. Here entra refers to the ball going into the hoop.","basket"),voice:"43"},
  "l-thanks":{...Q("l-thanks","¡Gracias por jugar conmigo!","Thanks for playing with me!","Practice is over. How does L thank you?",["Thanks for watching me!","Thanks for waiting for me!"],"Gracias por + infinitive thanks someone for an action.","basket"),voice:"47"}
 };
 lExtra["l-thanks"].reply={prompt:"Reply to L: You’re welcome.",accept:["De nada.","No hay de qué.","Con gusto."]};
 lExtra["l-basket"].reply={prompt:"Tell L: Yes, I want to try.",accept:["Sí, quiero intentar.","Sí, quiero intentarlo.","Sí, lo quiero intentar.","Sí, quiero probar.","Sí, quiero probarlo."]};
 Object.assign(bank,lExtra);
 const lGroups=[["team","l-greeting","l-name"],["run","park","l-like","l-practice"],["together","l-turn","l-point"],["park","run","l-basket","l-almost","l-thanks"]];
 const groupsFor=(id,includeL)=>id==="l"&&includeL?lGroups:by[id].groups.map((g,i)=>[...g,...(expandedGroups[id]?.[i]||[])]);
 const isReply=(session,q)=>session?.level==="challenge"&&!!q?.reply;
 const replyKey=s=>String(s).normalize("NFC").toLocaleLowerCase("es").replace(/[¡!¿?.,;:]+/g,"").replace(/\s+/g," ").trim();
 const gradeReply=(q,value)=>!!q?.reply&&typeof value==="string"&&value.length<=240&&!!replyKey(value)&&q.reply.accept.some(x=>replyKey(x)===replyKey(value));
 const questionFor=(id,cast)=>cast==="l"?(lExtra[id]||(lPilot()&&lLines[id])||bank[id]):bank[id];
function deck(s){const rand=rng(s.seed);return s.questions.map(id=>{const q=questionFor(id,s.id);return {...q,order:q.choices.map((_,i)=>({i,n:rand()})).sort((a,b)=>a.n-b.n||a.i-b.i).map(x=>x.i)};});}
function weekKey(date){const d=new Date(date+"T12:00:00Z");d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
function clean(raw){const s=blank();if(!obj(raw))return s;
 if(["auto","starter","challenge"].includes(raw.difficulty))s.difficulty=raw.difficulty;
 for(const p of people){const r=raw.records?.[p.id];if(obj(r)&&int(r.played)&&r.played>0&&int(r.best,100)&&int(r.last,r.best))s.records[p.id]={played:r.played,best:r.best,last:r.last};}
 for(const q of Object.values(bank)){const v=raw.misses?.[q.id];if(int(v,99)&&v>0)s.misses[q.id]=v;}
 if(obj(raw.week)&&isDate(raw.week.key)&&weekKey(raw.week.key)===raw.week.key&&Array.isArray(raw.week.completed))s.week={key:raw.week.key,completed:people.filter(p=>raw.week.completed.includes(p.id)&&s.records[p.id]?.best>=75).map(p=>p.id)};
 const r=raw.session;if(obj(r)&&Object.hasOwn(by,r.id)&&int(r.seed,4294967295)&&["starter","challenge"].includes(r.level)&&Array.isArray(r.questions)&&r.questions.length===4&&r.questions.every((id,i)=>groupsFor(r.id,r.id==="l")[i].includes(id))&&Array.isArray(r.answers)&&r.answers.length<=4&&r.answers.every(x=>int(x,2))&&typeof r.pending==="boolean"&&(!r.pending||r.answers.length>0)&&(r.answers.length<4||r.pending))s.session={id:r.id,seed:r.seed,level:r.level,questions:r.questions.slice(),answers:r.answers.slice(),pending:r.pending};
 return s;
}
const valid=x=>obj(x)&&JSON.stringify(canonical(x))===JSON.stringify(canonical(clean(x)));
const stats=p=>p.mundo??=blank();
function start(p,id,seed){const st=stats(p);if(!Object.hasOwn(by,id)||!int(seed,4294967295))return false;const rand=rng(seed),rec=st.records[id],level=st.difficulty==="auto"?(rec?.last>=75||["B1","B2","C1","C2"].includes(p.pathway?.selected)?"challenge":"starter"):st.difficulty;
 const questions=[];for(const [step,g] of groupsFor(id,id==="l"&&lPilot()).entries()){const unused=g.filter(x=>!questions.includes(x)),available=unused.length?unused:g,replyPool=step===3&&level==="challenge"?available.filter(x=>questionFor(x,id)?.reply):[],options=replyPool.length?replyPool:available,best=Math.max(...options.map(x=>st.misses[x]||0)),pool=options.filter(x=>(st.misses[x]||0)===best);questions.push(pool[Math.floor(rand()*pool.length)]);}st.session={id,seed,level,questions,answers:[],pending:false};return true;}
const current=p=>{const s=stats(p).session;return s?deck(s)[s.answers.length-Number(s.pending)]||null:null;};
function answer(p,index){const s=stats(p).session,q=current(p);if(!s||!q||s.pending||!int(index,2))return false;s.answers.push(index);s.pending=true;const misses=stats(p).misses;if(index===0){if(misses[q.id]>1)misses[q.id]--;else delete misses[q.id];}else misses[q.id]=Math.min(99,(misses[q.id]||0)+1);window.FacilAdventure?.learn(p,by[s.id].topic,index===0);return true;}
function submitReply(p,value){const st=stats(p).session,q=current(p);if(!isReply(st,q)||st.pending||typeof value!=="string"||!value.trim()||value.length>240)return false;return answer(p,gradeReply(q,value)?0:1);}
function next(p,date){const st=stats(p),s=st.session;if(!s?.pending)return null;if(s.answers.length<4){s.pending=false;return {done:false};}const score=s.answers.filter(x=>x===0).length*25,record=st.records[s.id]??={played:0,best:0,last:0},first=score>=75&&record.best<75;record.played=Math.min(1000000,record.played+1);record.last=score;record.best=Math.max(record.best,score);
 if(isDate(date)){const key=weekKey(date);if(st.week?.key!==key)st.week={key,completed:[]};if(score>=75&&!st.week.completed.includes(s.id)){st.week.completed.push(s.id);st.week.completed.sort((a,b)=>people.findIndex(x=>x.id===a)-people.findIndex(x=>x.id===b));}}
 const coins=score>=75?window.FacilAdventure?.rewardWorld(p,first,date)||0:0;const result={done:true,id:s.id,level:s.level,score,coins,first,missed:deck(s).filter((_,i)=>s.answers[i]!==0)};st.session=null;return result;}
const audioTargets=()=>rows.map(q=>q.es);
const daily=(day)=>people[Number.parseInt(day.replaceAll("-",""),10)%people.length];
/* Portrait pack: exactly three generated WebP sheets, no URLs, SVG, original photos or identifying metadata. */
const packLimit=4_500_000,packSchema="facil-private-cast-v1";
function validatePack(x){return obj(x)&&Object.keys(x).sort().join(",")==="format,sheets"&&x.format===packSchema&&Array.isArray(x.sheets)&&x.sheets.length===3&&x.sheets.every(s=>typeof s==="string"&&s.length>=32&&s.length<=1_500_000&&s.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(s)&&s.startsWith("UklGR"));}
// Approved illustrated cast. Regions crop the source artwork, never the reference photos.
const approvedSheets=["mundo-character-0.webp","mundo-character-1.webp","mundo-character-2.webp"];
const approvedRegions={
 maria:[0,110,4,406,950],hoka:[0,540,15,420,945],abel:[0,970,0,470,950],
 lupe:[1,40,0,385,945],pillo:[1,445,0,525,945],hannia:[1,1020,8,480,945],
 cruz:[2,64,95,390,850],l:[2,455,38,410,905],isaiah:[2,900,0,600,945],
 chico:[1,515,540,212,255],perro:[2,1250,610,235,330]
};
function approvedPortrait(c,big){
 const [sheet,x,y,w,h]=approvedRegions[c.id],ratio=w/h;
 const css=`--portrait:url(${approvedSheets[sheet]});--px:${100*x/(1536-w)}%;--py:${100*y/(1024-h)}%;--pw:${153600/w}%;--ph:${102400/h}%;--ratio:${ratio};--card-width:${240*ratio}px;--mobile-width:${150*ratio}px;--big-width:${180*ratio}px;`;
 return `<div class="mundo-cast-frame ${big?"mundo-cast-large":""}"><div class="mundo-portrait mundo-approved" role="img" aria-label="${c.name}" style="${css}"></div></div>`;
}
const privateSlots={maria:[0,0],hoka:[0,1],abel:[0,2],lupe:[1,0],pillo:[1,1],hannia:[1,2],cruz:[2,0],l:[2,1],isaiah:[2,2],chico:[1,1],perro:[2,2]};
function db(){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(Error("Local storage unavailable"));return;}const r=indexedDB.open("facil-private-cast",1);r.onupgradeneeded=()=>r.result.createObjectStore("local");r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("Local storage blocked"));});}
async function localOp(mode,key,value){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction("local",mode),s=t.objectStore("local");let r=mode==="readonly"?s.get(key):value===undefined?s.delete(key):s.put(value,key);t.oncomplete=()=>resolve(r.result);t.onerror=t.onabort=()=>reject(t.error||Error("Could not save"));});}finally{d.close();}}
async function decodePack(x){if(!validatePack(x))throw Error("Invalid private character pack");for(const s of x.sheets){const bytes=atob(s);if(bytes.slice(0,4)!=="RIFF"||bytes.slice(8,12)!=="WEBP")throw Error("Invalid WebP sheet");const im=new Image();im.src="data:image/webp;base64,"+s;await im.decode();if(im.naturalWidth!==1536||im.naturalHeight!==1024)throw Error("Unexpected character sheet size");}return x;}
function create({e,render,navigate,getProgress,save,markStudyDay,todayKey,experience}){
 let tab="town",result=null,showText=false,audioStarted=false,token=0,timer=null,pack=null,packURLs=[],packLoaded=false,message="",journal="",journalLoaded=false,packRevision=0,journalRevision=0,localBusy=false,barkAudio=null;
 const p=()=>getProgress(),s=()=>stats(p());
 const btn=(label,a,v,cls="secondary-button",extra="")=>`<button type="button" class="${cls}" data-action="mundo-${a}" ${v===undefined?"":'data-value="'+e(String(v))+'"'} ${extra}>${label}</button>`;
 const act=()=>document.body.dataset.facilPage==="mundo";
 const redraw=()=>{if(act())render();};
 const focus=()=>{window.scrollTo?.(0,0);document.querySelector("#mundo-heading")?.focus({preventScroll:true});};
 function stop(){window.FacilLVoice?.stop();if(barkAudio){barkAudio.pause();barkAudio=null;}token++;if(timer!==null){clearTimeout(timer);timer=null;}experience.leavePage();}
 function go(t){stop();tab=t;result=null;showText=false;audioStarted=false;navigate("mundo");focus();}
 function usePack(x){for(const url of packURLs)URL.revokeObjectURL(url);packURLs=[];pack=x;if(pack)packURLs=pack.sheets.map(s=>URL.createObjectURL(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],{type:"image/webp"})));}
 function ensureLocal(){if(!packLoaded){packLoaded=true;void localOp("readonly","cast").then(async x=>{if(x){const rev=packRevision;const decoded=await decodePack(x);if(rev===0&&packRevision===0){usePack(decoded);if(tab==="town"||tab==="privacy")redraw();}}}).catch(()=>{});}if(!journalLoaded){journalLoaded=true;void localOp("readonly","journal").then(x=>{if(typeof x==="string"&&journalRevision===0){journal=x.slice(0,1000);if(tab==="journal"&&!document.querySelector("#mundo-journal")?.value)redraw();}}).catch(()=>{});}}
 function portrait(c,big=false){
  if(c.tile===null)return `<div class="mundo-radio-art" role="img" aria-label="Radio studio">📻</div>`;
  if(!pack)return approvedPortrait(c,big);
  const local=pack&&privateSlots[c.id],slot=local?privateSlots[c.id]:null;
  const css=local?`--portrait:url(${packURLs[slot[0]]});--px:${slot[1]*50}%;--py:0%;--pw:300%;--ph:100%`:`--portrait:url(mundo-cast.webp);--px:${(c.tile%4)*100/3}%;--py:${Math.floor(c.tile/4)*50}%;--pw:400%;--ph:300%`;
  if(local&&["perro","chico"].includes(c.id)){const dog=c.id==="perro"?[2,99,84,480,320]:[1,33,87,349,233];return `<div class="mundo-portrait mundo-private-dog ${big?"mundo-big":""}" role="img" aria-label="${e(c.name)}" style="--portrait:url(${packURLs[dog[0]]});--px:${dog[1]}%;--py:${dog[2]}%;--pw:${dog[3]}%;--ph:${dog[4]}%"></div>`;}
  return `<div class="mundo-portrait ${local?"mundo-private":""} ${big?"mundo-big":""}" role="img" aria-label="${e(c.name)}" style="${css}"></div>`;
 }
 function characterStage(c,big=false,mood="idle"){
  if(c.tile===null)return portrait(c,big);
  const dog=["perro","chico"].includes(c.id);
  if(c.id==="l"&&lPilot())return `<div class="mundo-character-stage mood-${mood} l-natural-stage" data-cast="l"><div class="mundo-character-view" data-setting="green" ${big?'data-action="mundo-lhello" role="button" tabindex="0" aria-label="Tap L"':""}>${portrait(c,big)}</div></div>`;
  return `<div class="mundo-character-stage mood-${mood}" data-cast="${e(c.id)}"><div class="mundo-character-view" data-character-turn tabindex="0" aria-label="Turn ${e(c.name)} with left and right arrow keys" role="group">${portrait(c,big)}</div><div class="mundo-character-controls"><button type="button" data-character-spin class="character-action" aria-label="Spin ${e(c.name)} 360 degrees" title="Spin 360°">↻</button>${dog?btn("🔊","bark",c.id,"character-action",'aria-label="Hear '+e(c.name)+' bark" title="Hear bark"'):""}</div></div>`;
 }
 function bark(id){
  if(!["chico","perro"].includes(id))return;
  stop();
  const status=document.querySelector("#mundo-bark-status");
  if(status)status.textContent="";
  const a=new Audio("audio/"+id+"-bark.mp3");barkAudio=a;
  a.addEventListener("ended",()=>{if(barkAudio===a)barkAudio=null;},{once:true});
  a.play().catch(()=>{if(barkAudio===a){barkAudio=null;if(status)status.textContent="Bark unavailable. Please try again.";}});
 }
 document.addEventListener("click",ev=>{if(act()&&lPilot()&&ev.target?.closest?.("[data-action=mundo-lhello]")){stop();window.FacilLVoice.greet();}});
 document.addEventListener("keydown",ev=>{if((ev.key==="Enter"||ev.key===" ")&&ev.target?.matches?.("[data-action=mundo-lhello]")){ev.preventDefault();ev.target.click();}});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&barkAudio){barkAudio.pause();barkAudio=null;}});
 const bar=()=>`<nav class="adventure-nav" aria-label="Mi Mundo navigation"><button class="text-button" data-page="world">← Explore México</button>${btn("Neighborhood","town")}${btn("Weekly adventures","week")}${btn("Journal","journal")}${btn("Private characters","privacy")}</nav>`;
 function town(){const st=s(),d=daily(todayKey()),complete=people.filter(c=>st.records[c.id]?.best>=75).length;return `<div class="mundo-header"><div><h1 id="mundo-heading" tabindex="-1">Mi Mundo</h1><p>Meet your neighbors. Learn Spanish by helping them.</p></div><strong class="adventure-wallet">🪙 ${p().adventure?.coins||0}</strong></div><div class="mundo-today"><div><h2>Today's adventure</h2><p>${e(d.name)} · ${e(d.mission)}</p></div>${btn("Visit","start",d.id,"primary-button")}</div>${st.session?'<div class="world-resume"><strong>Continue your adventure with '+e(by[st.session.id].name)+'</strong>'+btn("Resume","resume",undefined,"primary-button")+'</div>':""}<div class="world-level"><span>Difficulty</span><div>${["auto","starter","challenge"].map(v=>btn(v==="auto"?"Adaptive":v==="starter"?"Starter":"Challenge","difficulty",v,st.difficulty===v?"primary-button":"secondary-button",'aria-pressed="'+(st.difficulty===v)+'"')).join("")}</div></div><div class="mundo-grid">${people.map(c=>{const r=st.records[c.id],done=r?.best>=75;return `<article class="mundo-card">${characterStage(c)}<div class="mundo-card-info"><div class="mundo-place">${c.icon} ${e(c.place)}</div><h2>${e(c.name)}</h2><p>${e(c.role)}</p><strong>${e(c.mission)}</strong><small>${done?"✓ Mission completed":r?"Best "+r.best+"%":"New adventure"}</small>${btn("Visit "+e(c.name),"start",c.id,"primary-button")}</div></article>`;}).join("")}</div><p class="world-footer">${complete}/${people.length} neighborhood adventures mastered · coins are virtual. ${pack?"Private character pack active on this browser.":""}</p>`;}
 function week(){const st=s(),key=weekKey(todayKey()),count=st.week?.key===key?st.week.completed.length:0;return `<div class="mundo-header"><div><h1 id="mundo-heading" tabindex="-1">Weekly adventures</h1><p>Complete four different neighborhood missions this week.</p></div><strong>${Math.min(count,4)}/4</strong></div><progress value="${Math.min(count,4)}" max="4" aria-label="Weekly adventure progress"></progress>${count>=4?"<h2>¡Excelente! Weekly star earned.</h2>":""}<div class="mundo-week">${people.map(c=>`<div><strong>${c.icon} ${e(c.name)}</strong><small>${st.week?.key===key&&st.week.completed.includes(c.id)?"Completed this week":e(c.mission)}</small>${btn("Play","start",c.id)}</div>`).join("")}</div><p class="world-footer">New weekly progress starts on Monday. Previously earned rewards stay saved.</p>`;}
 function privacy(){return `<div class="mundo-panel"><h1 id="mundo-heading" tabindex="-1">Private characters</h1><p>The approved illustrated cast is available to everyone by default. You can optionally import separate character art; the pack is stored only in this browser, never sent to Fácil's server or included in a progress backup.</p><p><strong>${pack?"Private artwork is active.":"Public characters are active."}</strong></p><label class="mundo-file">Choose your private character pack (.json)<input type="file" id="mundo-pack" accept="application/json,.json"></label>${btn("Import pack","import",undefined,"primary-button")} ${pack?btn("Remove private pack","remove"):''}<p role="status" id="mundo-local-status">${e(message)}</p><p>Keep your private file separately. Clearing browser data removes local artwork. Only people who have access to this browser/device can see the imported images; this is not password-protected or encrypted storage.</p></div>`;}
 function journalPage(){return `<div class="mundo-panel"><h1 id="mundo-heading" tabindex="-1">Mi diario</h1><p>Write a few sentences about your day in Spanish.</p><p>Try: <strong lang="es-MX">Hoy fui a... / Aprendí... / Mañana voy a...</strong></p><label for="mundo-journal">Your private journal</label><textarea id="mundo-journal" rows="8" maxlength="1000" placeholder="Hoy...">${e(journal)}</textarea>${btn("Save locally","save-journal",undefined,"primary-button")}<p role="status" id="mundo-local-status">${e(message)}</p><p>Stored only in this browser, excluded from backups; not sent to an AI. For grammar help, open the existing writing workshop.</p><button class="secondary-button" data-page="writing">Writing practice</button></div>`;}
 const status=()=>'<p role="status" id="mundo-audio-status" class="adventure-audio-note"></p>';
 function replyControl(done,show){return '<div class="mundo-reply"><label for="mundo-reply">Your reply in Spanish</label><input id="mundo-reply" lang="es-MX" type="text" maxlength="240" autocomplete="off" autocapitalize="sentences" placeholder="Escribe tu respuesta…" '+(done?"disabled":"")+'><p class="mundo-reply-note">Use accent marks where needed. Your reply is checked against taught alternatives.</p>'+btn("Check reply","reply",undefined,"primary-button",done||(!show&&!audioStarted)?"disabled":"")+'</div>';}
 function mission(){if(result)return resultPage();const st=s().session;if(!st)return town();const c=by[st.id],q=current(p()),idx=st.answers.length-Number(st.pending),done=st.pending,ok=done&&st.answers.at(-1)===0,show=showText||st.level==="starter"||done,score=st.answers.filter(x=>x===0).length,writing=isReply(st,q);
 const interaction=c.id==="l"?`<div class="mundo-activity" aria-label="${score} baskets earned">${Array.from({length:4},(_,i)=>`<span class="${i<score?"lit":""}">🏀</span>`).join("")}</div>`:c.id==="lupe"?`<div class="mundo-activity" aria-label="Job checklist">${["Prepare","Customer","Clean","Invoice"].map((x,i)=>`<span class="${i<st.answers.length?"lit":""}">${i<st.answers.length?"✓":"○"} ${x}</span>`).join("")}</div>`:`<div class="mundo-activity" aria-label="Adventure steps">${Array.from({length:4},(_,i)=>`<span class="${i<st.answers.length?"lit":""}">${i<st.answers.length?"✓":i+1}</span>`).join("")}</div>`;
 return `<div class="mundo-mission"><div class="world-mission-top"><span>${c.icon} ${e(c.mission)} · ${e(c.name)}</span><strong>${idx+1}/4</strong></div><progress class="world-progress" value="${idx+Number(done)}" max="4" aria-label="Mission progress"></progress><h1 id="mundo-heading" tabindex="-1">${e(writing?q.reply.prompt:q.prompt)}</h1>${["maria","abel"].includes(c.id)?'<p class="world-notice">Fictional language practice only; not medical advice or clinical training.</p>':""}<div class="mundo-dialog">${characterStage(c,true,done?(ok?"cheer":"encourage"):"idle")}<div class="mundo-dialog-text"><span class="mundo-speaker">${c.id==="l"&&(lPilot()||lExtra[q.id])?"L":"Javier narrates"}</span><div class="mundo-phrase">${btn("🔊","audio",q.id,"adventure-audio",(c.id==="l"&&(lPilot()||lExtra[q.id])?'aria-label="Listen to L"':'aria-label="Listen to Javier"'))}<strong lang="es-MX">${show?e(q.es):"Listen carefully."}</strong></div>${!show?btn("Show transcript","transcript",undefined,"text-button"):""}</div></div>${interaction}${writing?replyControl(done,show):`<div class="world-options">${q.order.map(i=>btn(e(q.choices[i]),"answer",i,"adventure-option"+(done&&i===0?" right":done&&st.answers.at(-1)===i?" wrong":""),(done||(!show&&!audioStarted))?"disabled":"")).join("")}</div>`}${done?`<div class="adventure-feedback ${ok?"good":"miss"}" id="mundo-feedback" tabindex="-1"><strong>${ok?"¡Muy bien!":"Vamos a repasarlo."}</strong><p><strong lang="es-MX">${e(q.es)}</strong> · ${e(q.en)}</p><p>${e(q.why)}</p>${writing?modelReply(q):""}${btn(idx===3?"Finish adventure":"Continue","next",undefined,"primary-button")}</div>`:""}${status()}</div>`;}
 function modelReply(q){return q.reply?'<p><strong>Model reply:</strong> <span lang="es-MX">'+e(q.reply.accept[0])+'</span></p>':"";}
 function resultPage(){const c=by[result.id];return `<div class="mundo-mission"><h1 id="mundo-heading" tabindex="-1">${result.score>=75?"Adventure complete!":"Try again"}</h1>${characterStage(c,true,result.score>=75?"cheer":"encourage")}<h2>${result.score}% ${result.coins?"+ "+result.coins+" virtual coins":""}</h2><p>${result.score>=75?e(c.outcome):"Review the missed phrases and try again."}</p>${result.missed.map(q=>`<div class="adventure-review"><strong lang="es-MX">${e(q.es)}</strong> ${btn("🔊","audio",q.id,"adventure-audio",(c.id==="l"&&(lPilot()||lExtra[q.id])?'aria-label="Listen to L"':'aria-label="Listen to Javier"'))}<p>${e(q.en)} · ${e(q.why)}</p>${result.level==="challenge"?modelReply(q):""}</div>`).join("")}${status()}${btn("Neighborhood","town",undefined,"primary-button")} ${btn("Replay","start",c.id)}</div>`;}
 function page(){ensureLocal();return `<section class="page adventure-page mundo-page">${bar()}${tab==="mission"?mission():tab==="week"?week():tab==="privacy"?privacy():tab==="journal"?journalPage():town()}<p id="mundo-bark-status" role="status" class="adventure-audio-note"></p></section>`;}
 function play(id){const cast=result?.id||s().session?.id,q=questionFor(id,cast);if(!q||!Object.hasOwn(bank,id))return;stop();const now=token,status=document.querySelector("#mundo-audio-status"),portrait=document.querySelector(".mundo-dialog .mundo-portrait");if(status)status.textContent="";
 const isL=cast==="l"&&lPilot();
 if(cast==="l"&&lExtra[id]&&!isL){if(status)status.textContent="Open the L 3D pilot to hear this approved recording, or use the transcript.";return;}
 const unavailable=()=>{if(now!==token)return;if(timer!==null){clearTimeout(timer);timer=null;}if(status)status.textContent=(isL?"L":"Javier")+" is unavailable right now. Use the transcript or try again.";};
 const started=()=>{if(now!==token)return;if(timer!==null){clearTimeout(timer);timer=null;}audioStarted=true;document.querySelectorAll('[data-action="mundo-answer"],[data-action="mundo-reply"]').forEach(b=>{if(!s().session?.pending)b.disabled=false;});if(portrait){portrait.classList.remove("mundo-react");void portrait.offsetWidth;portrait.classList.add("mundo-react");}};
 timer=setTimeout(unavailable,11000);
 if(isL){if(!window.FacilLVoice.play(q.voice,started,unavailable))unavailable();return;}
 void experience.speakLesson(q.es,1,false,true,false,false,started);}
 function speakCurrentL(){const st=s().session;if(st?.id==="l"&&!st.pending&&lPilot()){const q=current(p());if(q)play(q.id);}}
 function begin(id){if(!Object.hasOwn(by,id))return;if(s().session?.id===id){go("mission");speakCurrentL();return;}if(s().session&&!confirm("Replace the unfinished adventure? Earned progress stays saved."))return;if(start(p(),id,Math.floor(Math.random()*4294967296))){save();go("mission");speakCurrentL();}}
 function localMessage(text){message=text;if(tab==="privacy"||tab==="journal")redraw();}
 async function importPack(file){if(localBusy)return;if(!file||file.size>packLimit){localMessage("Choose a valid private pack under 4.5 MB.");return;}localBusy=true;packRevision++;try{const x=await decodePack(JSON.parse(await file.text()));await localOp("readwrite","cast",x);usePack(x);localMessage("Private characters imported on this device.");}catch{localMessage("Could not import this file. The existing cast was not changed.");}finally{localBusy=false;}}
 document.addEventListener("keydown",event=>{if(event.key==="Enter"&&event.target?.id==="mundo-reply"){event.preventDefault();handle("mundo-reply",{});}});
 function handle(action,d){if(!action.startsWith("mundo-"))return false;const a=action.slice(6),v=d.value;
 if(["town","week","journal","privacy"].includes(a)){message="";go(a);return true;}
 if(a==="start"){begin(v);return true;}if(a==="resume"&&s().session){go("mission");speakCurrentL();return true;}
 if(a==="difficulty"&&["auto","starter","challenge"].includes(v)){s().difficulty=v;save();redraw();return true;}
 if(a==="lhello"&&lPilot()){stop();window.FacilLVoice.greet();return true;}if(a==="bark"){bark(v);return true;}if(a==="audio"){play(v);return true;}if(a==="transcript"){stop();showText=true;redraw();return true;}
 if(a==="answer"||a==="reply"){const st=s().session,q=current(p());if(!st||!q||st.pending||st.level==="challenge"&&!showText&&!audioStarted)return true;
 if(isReply(st,q)!==(a==="reply"))return true;
 const value=document.querySelector("#mundo-reply")?.value||"";
 if(a==="reply"&&!value.trim()){document.querySelector("#mundo-reply")?.focus();return true;}
 if(a==="reply"?submitReply(p(),value):answer(p(),Number(v))){const correct=st.answers.at(-1)===0;stop();save();redraw();if(correct&&["chico","perro"].includes(st.id))bark(st.id);if(st.id==="l")window.FacilLVoice?.react(correct?"cheer":"encourage");document.querySelector("#mundo-feedback")?.focus({preventScroll:true});}return true;}
 if(a==="next"){const r=next(p(),todayKey());if(r){stop();audioStarted=false;showText=false;result=r.done?r:null;if(r.done&&r.score>0)markStudyDay(false);save();redraw();focus();if(!r.done)speakCurrentL();else if(r.id==="l"&&lPilot())window.FacilLVoice.react(r.score>=75?"cheer":"encourage");}return true;}
 if(a==="import"){void importPack(document.querySelector("#mundo-pack")?.files?.[0]);return true;}
 if(a==="remove"){if(!localBusy&&confirm("Remove this browser’s private character pack? Your downloaded file and game progress stay intact.")){localBusy=true;packRevision++;void localOp("readwrite","cast",undefined).then(()=>{usePack(null);localMessage("Public characters restored.");}).catch(()=>localMessage("Could not remove the pack.")).finally(()=>{localBusy=false;});}return true;}
 if(a==="save-journal"){journalRevision++;const text=document.querySelector("#mundo-journal")?.value.slice(0,1000)||"";void localOp("readwrite","journal",text).then(()=>{journal=text;localMessage("Journal saved locally.");}).catch(()=>localMessage("Could not save the journal."));return true;}
 return true;}
 return{page,handle,leave:stop,reset:()=>{stop();tab="town";result=null;showText=false;audioStarted=false;}};
}
window.FacilMundo={create,people,rows,bank,blank,clean,valid,stats,deck,start,current,answer,submitReply,gradeReply,isReply,next,daily,weekKey,audioTargets,validatePack};
})();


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
const normalize=s=>String(s??"").toLowerCase().normalize("NFC").replace(/[.!?¿¡,;:]/g," ").replace(/\s+/g," ").trim();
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
// Explicit reviewed alternatives for open translation only; never used for dictation or form drills.
const translationAlternatives=new Map([["Hola, ¿cómo estás?","Hola, ¿qué tal?","Hola, ¿cómo está?","Hola, ¿cómo te va?"],["Me llamo Ana.","Mi nombre es Ana.","Soy Ana."],["¿Cómo estás?","¿Cómo está?","¿Qué tal?","¿Cómo te va?"],["Yo trabajo.","Trabajo."],["Como fruta.","Yo como fruta."],["Soy enfermero.","Soy enfermera.","Yo soy enfermero.","Yo soy enfermera."],["Soy enfermera.","Soy enfermero.","Yo soy enfermera.","Yo soy enfermero."],["Quisiera un café.","Me gustaría un café.","Querría un café."],["Veo a María.","Yo veo a María."],["¿Dónde está el baño?","¿En dónde está el baño?"],["Hola, me llamo Elena.","Hola, mi nombre es Elena.","Hola, soy Elena."],["Cuesta treinta y cinco pesos.","Cuesta 35 pesos."],["Son las dos y media.","Son las dos treinta."],["Las casas son grandes.","Son grandes las casas."],["Hay una silla en la cocina.","En la cocina hay una silla."],["Tengo veinticinco años.","Tengo 25 años.","Yo tengo veinticinco años."],["Voy al supermercado.","Yo voy al supermercado."],["Quiero aprender español.","Yo quiero aprender español."],["Me gusta el café.","A mí me gusta el café."],["Me levanto a las siete.","Yo me levanto a las siete."],["Siempre desayuno en casa.","Desayuno siempre en casa.","Yo siempre desayuno en casa."],["No entiendo la pregunta.","Yo no entiendo la pregunta."],["¿Tiene una talla más grande?","¿Tienes una talla más grande?"],["Necesito un boleto a Puebla.","Necesito un billete a Puebla.","Yo necesito un boleto a Puebla."],["¿Puede repetir, por favor?","¿Puedes repetir, por favor?","¿Podría repetir, por favor?","¿Podrías repetir, por favor?"],["Me duele la cabeza.","Tengo dolor de cabeza."],["Hoy hace mucho calor.","Hace mucho calor hoy."],["¿Quieres ir al cine?","¿Quiere ir al cine?"],["Hola, Ana. Llego a las ocho.","Hola, Ana. Yo llego a las ocho."],["¿Tienes el boleto? Sí, lo tengo.","¿Tiene el boleto? Sí, lo tengo."],["Quiero un kilo de arroz.","Yo quiero un kilo de arroz."],["Disculpe, ¿puede ayudarme?","Disculpa, ¿puedes ayudarme?","Disculpe, ¿me puede ayudar?","Disculpa, ¿me puedes ayudar?"],["Me gusta el café porque es delicioso.","Me gusta el café porque está delicioso.","Me gusta el café porque es rico."],["La farmacia está enfrente del banco.","La farmacia está frente al banco."],["El autobús sale a las ocho.","El camión sale a las ocho."],["¿Quieres ir al cine el viernes?","¿Quiere ir al cine el viernes?"],["Espere aquí, por favor.","Espera aquí, por favor."],["Soy Clara y vivo en Monterrey.","Me llamo Clara y vivo en Monterrey."],["Primero me levanto a las siete.","Me levanto primero a las siete."],["¿Bueno? ¿Hablo con Ana?","¿Hola? ¿Hablo con Ana?","¿Bueno? ¿Estoy hablando con Ana?"],["Hola, te escribo porque tengo una pregunta.","Hola, le escribo porque tengo una pregunta."],["Es una cosa para escribir.","Es algo para escribir."],["¿Entonces a las seis?","¿Así que a las seis?"],["Ayer trabajé hasta las seis.","Trabajé hasta las seis ayer."],["Comí con mi familia.","Yo comí con mi familia."],["Fui al supermercado.","Yo fui al supermercado."],["Busqué mis llaves.","Yo busqué mis llaves."],["De niña jugaba en el parque.","De niño jugaba en el parque.","Cuando era niña jugaba en el parque.","Cuando era niño jugaba en el parque."],["Dormía cuando sonó el teléfono.","Estaba durmiendo cuando sonó el teléfono."],["¿Compraste las frutas? Sí, las compré.","¿Compró las frutas? Sí, las compré."],["Te lo mando mañana.","Te lo envío mañana.","Se lo mando mañana."],["Estoy preparando la cena.","Estoy haciendo la cena."],["He aprendido mucho.","Yo he aprendido mucho."],["¿Alguna vez has viajado en avión?","¿Has viajado alguna vez en avión?","¿Alguna vez has volado en avión?"],["Voy a estudiar esta noche.","Esta noche voy a estudiar."],["Tengo que trabajar mañana.","Mañana tengo que trabajar."],["El tren es más rápido que el autobús.","El tren es más rápido que el camión."],["¿Te queda bien el jueves?","¿Te viene bien el jueves?","¿Te sirve el jueves?","¿Le queda bien el jueves?"],["Quisiera reservar un boleto a Oaxaca.","Me gustaría reservar un boleto a Oaxaca."],["Tengo una reserva a nombre de Torres.","Tengo una reservación a nombre de Torres."],["Perdí mi boleto.","He perdido mi boleto."],["Quisiera hacer una cita.","Me gustaría hacer una cita.","Quisiera agendar una cita."],["Pase por aquí, por favor.","Pasa por aquí, por favor."],["Compré esta camisa ayer.","Ayer compré esta camisa."],["Creo que este libro es útil.","Pienso que este libro es útil."],["Estoy de acuerdo contigo.","Estoy de acuerdo con usted."],["Mi amiga es paciente y amable.","Mi amigo es paciente y amable."],["Estudio español porque me gusta.","Yo estudio español porque me gusta."],["Mientras esperaba, empezó a llover.","Empezó a llover mientras esperaba."],["La reunión se cambió al jueves.","Cambiaron la reunión al jueves."],["Le escribo porque necesito cambiar mi cita.","Te escribo porque necesito cambiar mi cita."],["La oficina estará cerrada hasta el lunes.","La oficina permanecerá cerrada hasta el lunes."],["Iba a salir, pero empezó a llover.","Iba a salir, pero comenzó a llover."],["Llovía cuando salí de casa.","Estaba lloviendo cuando salí de casa."],["Nunca he visitado Oaxaca.","Jamás he visitado Oaxaca."],["Antes solía caminar al trabajo.","Antes caminaba al trabajo."],["Mañana saldré temprano.","Saldré temprano mañana."],["¿Podría cambiar mi reservación?","¿Podría cambiar mi reserva?"],["Si tienes tiempo, llámame.","Si tiene tiempo, llámeme."],["A lo mejor está en el tráfico.","Quizá esté atorado en el tráfico.","Quizá esté atorada en el tráfico."],["Quiero que hables despacio.","Quiero que hable despacio."],["Te recomiendo que descanses.","Le recomiendo que descanse."],["Creo que tiene razón.","Pienso que tiene razón."],["Pon las llaves en la mesa.","Ponga las llaves en la mesa."],["Hay un problema con mi pedido.","Tengo un problema con mi pedido."],["Llegué tarde por el tráfico.","Llegué tarde a causa del tráfico."],["Llovía; sin embargo, salimos.","Llovía, pero salimos.","Aunque llovía, salimos."],["No fui porque estaba enferma.","No fui porque estaba enfermo."],["Dijo que estaba ocupada.","Ella dijo que estaba ocupada."],["Mi vuelo se retrasó dos horas.","Mi vuelo tuvo un retraso de dos horas."],["Se prohíbe estacionarse aquí.","Está prohibido estacionarse aquí.","No se permite estacionarse aquí."],["Sugiero que salgamos más temprano.","Propongo que salgamos más temprano."],["Mientras esperaba, se fue la luz.","Se fue la luz mientras esperaba."],["Te recomiendo que llames antes.","Te recomiendo llamar antes."],["Si tuviera más tiempo, estudiaría otro idioma.","Si tuviese más tiempo, estudiaría otro idioma."],["Si hubiera estudiado más, habría aprobado.","Si hubiese estudiado más, habría aprobado.","Si hubiera estudiado más, hubiera aprobado."],["¿Dónde estará mi mochila?","¿Dónde podría estar mi mochila?"],["Aunque está lejos, vamos cada semana.","Aunque está lejos, vamos todas las semanas."],["Te mando el mapa para que no te pierdas.","Te envío el mapa para que no te pierdas."],["Busco un departamento que tenga balcón.","Busco un apartamento que tenga balcón."],["Me pidió que esperara afuera.","Me pidió que esperase afuera."],["Se venden boletos en línea.","Los boletos se venden en línea.","Se venden entradas en línea."],["Las entradas están agotadas.","Los boletos están agotados.","Se agotaron las entradas."],["Llevo dos años aprendiendo español.","Hace dos años que aprendo español."],["Entiendo tu punto, pero hay otra opción.","Entiendo su punto, pero hay otra opción."],["¿Qué le parece si buscamos otra fecha?","¿Qué te parece si buscamos otra fecha?"],["En resumen, el cambio todavía no es definitivo.","En resumen, el cambio aún no es definitivo."],["Cuando llegué, ya habían cerrado.","Ya habían cerrado cuando llegué."],["El tema del que hablamos es importante.","El tema sobre el que hablamos es importante."],["Se suponía que llegaría temprano.","Se esperaba que llegara temprano."],["Desde mi punto de vista, la propuesta es viable.","En mi opinión, la propuesta es viable."],["Cabe la posibilidad de que cambien los plazos.","Es posible que cambien los plazos."],["Si bien hay avances, queda mucho por hacer.","Aunque ha habido avances, queda mucho por hacer."],["La revisión del informe llevará dos días.","La revisión del informe tomará dos días."],["Dicha medida entrará en vigor en enero.","Esa medida entrará en vigor en enero."],["Me preocupa que no se haya consultado al equipo.","Me preocupa que no hayan consultado al equipo."],["Volvió a presentar la solicitud.","Presentó la solicitud de nuevo."],["A juicio de la autora, faltan datos.","Según la autora, faltan datos."],["Claro, con mucho gusto.","Por supuesto, con mucho gusto."],["Dicho de otro modo, el proceso tiene dos etapas.","En otras palabras, el proceso tiene dos etapas."],["Le escribo en relación con la solicitud anterior.","Le escribo con respecto a la solicitud anterior."],["¿Me avisas cuando puedas?","¿Me puede avisar cuando pueda?","¿Puedes avisarme cuando puedas?"],["Me queda un poco lejos.","Me queda algo lejos."],["¿Me echas la mano con esto?","¿Me puedes ayudar con esto?","¿Me das una mano con esto?"],["¡Qué puntual! Llegaste una hora tarde.","¡Qué puntual! Llegó una hora tarde."],["La entrega queda sujeta a la confirmación del pago.","La entrega está sujeta a la confirmación del pago."],["Propusieron posponer la reunión.","Propusieron aplazar la reunión."],["En términos generales, el resultado es favorable.","En general, el resultado es favorable."],["Los dos informes coinciden en el diagnóstico general.","Ambos informes coinciden en el diagnóstico general."],["Entiendo que te preocupa el calendario.","Entiendo que le preocupa el calendario."],["A la luz de los datos, conviene una prueba limitada.","A la luz de los datos, es aconsejable realizar una prueba limitada."],["La noticia abrió una puerta que creíamos cerrada.","La noticia abrió una puerta que pensábamos que estaba cerrada."],["No es poca cosa terminarlo a tiempo.","Terminarlo a tiempo no es poca cosa."],["A María le parecía que el tiempo no avanzaba.","A María le parecía que el tiempo no pasaba."],["Los resultados sugieren una posible mejora.","Los resultados apuntan a una posible mejora."],["La reunión se pospuso hasta el lunes.","La reunión se aplazó hasta el lunes."],["Lo que cambió fue el plazo.","El plazo fue lo que cambió."],["Ambas partes coinciden en que hubo un retraso.","Las dos partes coinciden en que hubo un retraso."],["Si te entiendo bien, te preocupa el plazo.","Si le entiendo bien, le preocupa el plazo."],["A la luz de los datos disponibles, conviene esperar.","A la luz de los datos disponibles, es aconsejable esperar."]].map(([canonical,...answers])=>[normalize(canonical),answers]));
for(const [canonical,...answers] of [["La mesa está limpia.","Está limpia la mesa."],["Esta camisa es azul.","Es azul esta camisa."],["Una mesa para dos, por favor.","Por favor, una mesa para dos."],["Era sábado y hacía buen tiempo.","Era sábado y el tiempo estaba agradable."],["Me visto antes de desayunar.","Antes de desayunar me visto."],["Tenemos una escala en Monterrey.","Hacemos una escala en Monterrey."],["Me duele la garganta desde ayer.","Desde ayer me duele la garganta."],["Ayer compré el boleto, pero lo perdí.","Compré el boleto ayer, pero lo perdí."],["Prefiero este boleto porque es más barato.","Prefiero este billete porque es más barato."],["Primero compré los boletos y luego busqué un asiento.","Primero compré los boletos y después busqué un asiento."],["Te presto el libro para que estudies.","Le presto el libro para que estudie."],["Te mando el mensaje. Te lo mando.","Te envío el mensaje. Te lo envío."],["El libro que compré es interesante.","Es interesante el libro que compré."],["Me comunico para solicitar información.","Me pongo en contacto para solicitar información."],["¿Me podría comunicar con recepción?","¿Podría comunicarme con recepción?","¿Me podría pasar con recepción?"],["Me encargo de revisar los informes.","Soy responsable de revisar los informes.","Me corresponde revisar los informes."],["Hay una fuga debajo del lavabo.","Hay una fuga debajo del lavamanos."],["En mi opinión, el horario es conveniente.","A mi juicio, el horario es conveniente."],["El tren es más cómodo que el autobús.","El tren es más cómodo que el camión."],["Según el comunicado, habrá cambios.","De acuerdo con el comunicado, habrá cambios."],["¿Qué onda? ¿Cómo has estado?","¿Qué tal? ¿Cómo has estado?"],["La reunión se pospuso por motivos de trabajo.","La reunión se aplazó por razones de trabajo."],["Los vecinos propusieron mejorar el parque.","Los vecinos sugirieron mejorar el parque."],["Al principio me costaba entender.","Al principio me resultaba difícil entender."],["Resulta que el pedido llegó incompleto.","Resulta que llegó incompleto el pedido."],["Según el comunicado, habrá cambios en el horario.","De acuerdo con el comunicado, habrá cambios en el horario."],["El costo aumentó; por lo tanto, ajustamos el presupuesto.","El costo aumentó; por consiguiente, ajustamos el presupuesto."],["Me comunico para dar seguimiento a mi solicitud.","Me pongo en contacto para dar seguimiento a mi solicitud."],["Si entendí bien, la cita sería el jueves.","Si entendí correctamente, la cita sería el jueves."],["La medida puede ser útil si se aplica gradualmente.","La medida puede ser útil si se aplica de forma gradual."],["Según el aviso, el servicio se reanudará el martes.","De acuerdo con el aviso, el servicio se reanudará el martes."],["El aumento coincide con un cambio de horario.","El incremento coincide con un cambio de horario."],["No sé si sería posible adelantar la reunión.","No sé si se podría adelantar la reunión."],["Desde la perspectiva de los usuarios, el horario no es suficiente.","Desde el punto de vista de los usuarios, el horario no es suficiente."]])translationAlternatives.set(normalize(canonical),answers);
function translationTargets(expected,activity){
 if(activity.type!=="translation"||activity.strict===true||/\b(formal|informal|literal|using|use the|with the|conjugat|spelling|accent)\b/i.test(activity.prompt||""))return expected;
 return [...new Set(expected.flatMap(t=>[t,...(translationAlternatives.get(normalize(t))||[])]))];
}
// Match omitted accents on explicit interrogative words within an actual question.
const interrogatives=new Set(["qué","cuál","cuáles","quién","quiénes","cómo","dónde","adónde","cuándo","cuánto","cuánta","cuántos","cuántas"]);
function questionWordAt(raw,index){
 let offset=0;
 for(const part of String(raw).split(/([¿?])/)){
  if(part==="¿"||part==="?")continue;
  const count=normalize(part).split(" ").filter(Boolean).length;
  if(index>=offset&&index<offset+count){
   // Only a segment preceded by an opening question mark is eligible.
   const segments=String(raw).split(/([¿?])/);let pos=0,inside=false;
   for(const segment of segments){
    if(segment==="¿"){inside=true;continue;}if(segment==="?"){inside=false;continue;}
    const n=normalize(segment).split(" ").filter(Boolean).length;
    if(index>=pos&&index<pos+n)return inside;
    pos+=n;
   }
  }
  offset+=count;
 }
 return false;
}
function grade(value,expected,activity={},mode="balanced"){
 expected=translationTargets(expected,activity);
 const given=normalize(value),targets=expected.map(normalize);
 if(targets.includes(given))return {correct:true,accent:false};
 const strict=mode==="strict"||activity.strict===true||/\b(accent|accents|accentuation|spelling|spell|stress|conjugate|conjugation|tilde|preterite|subjunctive|imperfect|past tense|present tense|future tense|imperative)\b/i.test(activity.prompt||"")||activity.type==="correction"||activity.type==="build"||activity.type==="conjugation";
 if(strict)return {correct:false,accent:false};
 for(const target of targets){
  const gt=given.split(" "),tt=target.split(" ");if(gt.length!==tt.length)continue;
  let changes=0,accent=false,typo=false;
  const ok=tt.every((t,i)=>{
   const g=gt[i];if(t===g)return true;
   if(acute(t)===g&&(optionalAcute.has(t)||(t==="tú"&&(tt.length>1||/informal|pronoun|you/i.test(activity.prompt||"")))||(["está","estás","están"].includes(t)&&i>0&&["cómo","dónde"].includes(tt[i-1])&&questionWordAt(expected[targets.indexOf(target)],i))||(interrogatives.has(t)&&questionWordAt(expected[targets.indexOf(target)],i))||mode==="relaxed"&&((t==="habló"&&tt.some(w=>["ayer","anoche"].includes(w)))||(t==="sí"&&i===0&&tt.length>1&&["gracias","claro","por"].includes(tt[1]))))){changes++;accent=true;return true;}
   if(optionalEnye.has(t)&&t.replace(/ñ/g,"n")===g){changes++;typo=true;return true;}
   if(duplicate(g,t)){changes++;typo=true;return true;}
   return false;
  });
  if(ok&&changes&&changes<=Math.max(2,Math.ceil(tt.length/3)))return {correct:true,accent,minor:true,typo,canonical:expected[targets.indexOf(target)]};
 }
 return {correct:false,accent:false};
}
function options(a){const distractors=a.prompt==="What does this mean?"?alternatives[a.answer]:null;return distractors?[a.answer,...distractors]:a.options;}
const characters=["Hannia","Lupe","Hoka","Maria","María","Abel","Pillo","Isaiah","Cruz","L","Martinez","Martínez","Chico","Perro"];
const namePattern=new RegExp("\\b(?:"+characters.join("|")+")\\b","g");
function names(s){return [...new Set((String(s).match(namePattern)||[]).map(x=>acute(x.toLowerCase())))].sort().join("|");}
function matchingOrder(pairs,shuffle){
 const left=shuffle(pairs.map((_,i)=>i)),right=shuffle(pairs.map((_,i)=>i));
 // Keep original pair identities; avoid giving away every answer by row.
 if(left.length>1&&left.every((id,i)=>pairs[id][1]===pairs[right[i]][1])){
  const j=right.findIndex(id=>pairs[id][1]!==pairs[right[0]][1]);
  if(j>0)[right[0],right[j]]=[right[j],right[0]];
 }
 return {left,right:right.map(i=>pairs[i][1])};
}
window.FacilQuality={grade,options,names,alternatives,normalize,matchingOrder};
})();

/* Original alternate practice: named characters recur in different everyday contexts.
   Canonical lesson and exercise IDs never change. No AI or backend is needed. */
(() => {
const curated={
"a1-1-greetings-and-first-expressions":[
 [["Buenas tardes, Hannia.","Good afternoon, Hannia."],["Hasta mañana, Abel.","See you tomorrow, Abel."],["¡Qué gusto verte, Lupe!","Great to see you, Lupe."],["Buenas noches, Hoka.","Good evening, Hoka."]],
 [["¡Hola, Pillo! ¿Qué tal?","Hi, Pillo! How's it going?"],["Nos vemos luego, Isaiah.","See you later, Isaiah."],["Mucho gusto, María.","Nice to meet you, Maria."],["Que tengas un buen día, Hannia.","Have a good day, Hannia."]]],
"a1-1-introduce-yourself":[
 [["Me llamo Hannia.","My name is Hannia."],["Soy de Guadalajara.","I am from Guadalajara."],["Me llamo Abel y soy enfermero.","My name is Abel and I am a nurse."],["Vivo en Puebla.","I live in Puebla."]],
 [["Me llamo Lupe.","My name is Lupe."],["Soy de Mérida.","I am from Mérida."],["Me llamo Hoka y vivo en México.","My name is Hoka and I live in Mexico."],["Pillo es mi amigo.","Pillo is my friend."]]],
"a1-1-subject-pronouns":[
 [["Hannia y Lupe estudian.","Hannia and Lupe study."],["Yo hablo español.","I speak Spanish."],["Usted trabaja aquí.","You work here (formal)."],["Abel y Isaiah viven cerca.","Abel and Isaiah live nearby."]],
 [["Nosotros aprendemos español.","We learn Spanish."],["Tú comes fruta.","You eat fruit (informal)."],["Ellas están en casa.","They are at home (female group)."],["Ustedes hablan español.","You all speak Spanish."]]],
"a1-1-ask-simple-questions":[
 [["¿Cómo te llamas, Hoka?","What is your name, Hoka?"],["¿Dónde trabaja Abel?","Where does Abel work?"],["¿De dónde eres, Hannia?","Where are you from, Hannia?"],["¿Cuántos años tienes?","How old are you?"]],
 [["¿Dónde vive Pillo?","Where does Pillo live?"],["¿Cómo está usted?","How are you (formal)?"],["¿De dónde es María?","Where is Maria from?"],["¿Qué estudia Isaiah?","What does Isaiah study?"]]],
"a1-2-regular-ar-verbs":[
 [["Hannia estudia en casa.","Hannia studies at home."],["Abel trabaja los lunes.","Abel works on Mondays."],["Nosotros practicamos español.","We practice Spanish."],["Lupe y María hablan mucho.","Lupe and Maria talk a lot."]],
 [["Pillo prepara la cena.","Pillo prepares dinner."],["Tú escuchas música.","You listen to music."],["Hoka camina al parque.","Hoka walks to the park."],["Isaiah y Abel compran pan.","Isaiah and Abel buy bread."]]],
"a1-2-regular-er-and-ir-verbs":[
 [["Abel come arroz.","Abel eats rice."],["Lupe bebe agua.","Lupe drinks water."],["Hannia escribe una carta.","Hannia writes a letter."],["Vivimos en una casa pequeña.","We live in a small house."]],
 [["María lee un libro.","Maria reads a book."],["Isaiah abre la puerta.","Isaiah opens the door."],["Pillo y Hoka aprenden español.","Pillo and Hoka learn Spanish."],["Compartimos la comida.","We share the food."]]],
"a1-2-ser-or-estar-in-context":[
 [["Hannia está en la escuela.","Hannia is at school."],["Abel es enfermero.","Abel is a nurse."],["La sopa está caliente.","The soup is hot."],["María es de México.","Maria is from Mexico."]],
 [["Pillo está contento.","Pillo is happy."],["Hoka está en casa.","Hoka is at home."],["Lupe es trabajador.","Lupe is hardworking."],["Los libros son de Isaiah.","The books belong to Isaiah."]]],
"a1-2-food-and-ordering":[
 [["Quisiera una limonada, por favor.","I would like a lemonade, please."],["¿Me da dos tacos?","Could you give me two tacos?"],["Lupe pide una sopa.","Lupe orders a soup."],["La comida está deliciosa.","The food is delicious."]],
 [["Quisiera un vaso de agua.","I would like a glass of water."],["¿Me trae la cuenta, por favor?","Could you bring me the bill, please?"],["Pillo pide tres quesadillas.","Pillo orders three quesadillas."],["Sin cebolla, por favor.","Without onion, please."]]],
"a1-3-family-and-possessives":[
 [["Mi hermana se llama Hannia.","My sister is named Hannia."],["Tus primos viven cerca.","Your cousins live nearby."],["Nuestra casa es grande.","Our house is big."],["Abel visita a su familia.","Abel visits his family."]],
 [["Mis hermanos estudian.","My siblings study."],["Lupe habla con su mamá.","Lupe talks to his mom."],["Nuestro perro juega.","Our dog plays."],["Sus libros están en la mesa.","Their books are on the table."]]],
"a1-3-describe-people":[
 [["Una niña alta.","A tall girl."],["Dos amigos simpáticos.","Two friendly male friends."],["Un niño pequeño.","A small boy."],["Una mujer amable.","A kind woman."]],
 [["Hannia tiene el pelo largo.","Hannia has long hair."],["Abel es alto.","Abel is tall."],["María y Lupe son amables.","Maria and Lupe are kind."],["Isaiah tiene ojos cafés.","Isaiah has brown eyes."]]],
"a1-3-the-personal-a":[
 [["Veo a Hannia.","I see Hannia."],["Abel llama a Lupe.","Abel calls Lupe."],["Conozco a Hoka.","I know Hoka."],["Busco a María.","I am looking for Maria."]],
 [["Visito a Pillo.","I visit Pillo."],["Isaiah ayuda a Abel.","Isaiah helps Abel."],["Lupe conoce a Hannia.","Lupe knows Hannia."],["Veo la casa.","I see the house."]]],
"a1-3-around-town-and-directions":[
 [["¿Dónde está la biblioteca?","Where is the library?"],["Gira a la izquierda.","Turn left."],["Hoka está cerca del mercado.","Hoka is near the market."],["Sigue todo derecho.","Go straight ahead."]],
 [["¿Dónde está la farmacia?","Where is the pharmacy?"],["La tienda está a la derecha.","The store is on the right."],["Abel busca la estación.","Abel is looking for the station."],["El parque queda enfrente.","The park is across the street."]]],
"a1-4-spanish-sounds-and-spelling":[
 [["Hola, me llamo Pillo.","Hello, my name is Pillo."],["Me llamo Hannia.","My name is Hannia."],["¿Cómo se escribe Lupe?","How is Lupe spelled?"],["Tengo nueve años.","I am nine years old."]],
 [["Hola, soy Hoka.","Hello, I am Hoka."],["Me llamo Isaiah.","My name is Isaiah."],["La niña come chocolate.","The girl eats chocolate."],["México es un país.","Mexico is a country."]]],
"a1-4-numbers-and-prices":[
 [["Cuesta cuarenta y dos pesos.","It costs forty-two pesos."],["Tengo quince pesos.","I have fifteen pesos."],["Hannia compra dos boletos.","Hannia buys two tickets."],["Son ochenta pesos.","It's eighty pesos."]],
 [["Cuesta veintiséis pesos.","It costs twenty-six pesos."],["Abel tiene cincuenta pesos.","Abel has fifty pesos."],["Son noventa y nueve pesos.","It's ninety-nine pesos."],["¿Cuánto cuestan tres tacos?","How much do three tacos cost?"]]],
"a1-4-dates-and-weekdays":[
 [["Hoy es martes.","Today is Tuesday."],["Mañana es jueves.","Tomorrow is Thursday."],["Lupe trabaja el viernes.","Lupe works on Friday."],["Mi cumpleaños es el cinco de mayo.","My birthday is May fifth."]],
 [["Hoy es domingo.","Today is Sunday."],["Pillo estudia los miércoles.","Pillo studies on Wednesdays."],["Nos vemos el sábado.","See you on Saturday."],["La reunión es el doce de junio.","The meeting is June twelfth."]]],
"a1-4-telling-the-time":[
 [["Son las tres y cuarto.","It is three fifteen."],["Hannia llega a las nueve.","Hannia arrives at nine."],["Es la una de la mañana.","It is one in the morning."],["La clase termina a las cinco.","Class ends at five."]],
 [["Son las siete y media.","It is seven thirty."],["Abel sale a las seis.","Abel leaves at six."],["Es mediodía.","It is noon."],["Nos vemos a las cuatro de la tarde.","See you at four in the afternoon."]]]
};
Object.assign(curated,{
"a1-9-reading-and-writing-short-messages":[
 [["Hola, soy Hannia. Hoy no puedo ir porque estudio.","Hi, I'm Hannia. I can't go today because I study."],["¿Podemos vernos el viernes?","Can we meet on Friday?"],["Gracias por avisarme, Lupe.","Thanks for letting me know, Lupe."],["Abel llega a las seis.","Abel arrives at six."]],
 [["Hola, soy Pillo. Mañana tengo cita a las diez.","Hi, I'm Pillo. Tomorrow I have an appointment at ten."],["¿Podemos reunirnos después de comer?","Can we meet after lunch?"],["Isaiah manda un mensaje a Hoka.","Isaiah sends Hoka a message."],["Hasta mañana, María.","See you tomorrow, Maria."]]],
"a1-11-an-invitation-and-a-reply":[
 [["Hannia, ¿quieres ir al cine?","Hannia, do you want to go to the movies?"],["Sí, con gusto.","Yes, gladly."],["No puedo hoy porque trabajo.","I can't today because I work."],["¿Qué tal mañana, Abel?","How about tomorrow, Abel?"]],
 [["Lupe, ¿quieres tomar un café?","Lupe, do you want to have coffee?"],["Claro, ¿a qué hora?","Of course, what time?"],["Lo siento, tengo clase.","Sorry, I have class."],["Nos vemos a las cinco, Pillo.","See you at five, Pillo."]]],
"a1-12-writing-an-everyday-note":[
 [["Hola, Hoka. La comida está en la mesa.","Hi, Hoka. The food is on the table."],["María, regreso a las ocho.","Maria, I'll be back at eight."],["Por favor, cierra la puerta.","Please close the door."],["Gracias por tu ayuda, Isaiah.","Thank you for your help, Isaiah."]],
 [["Abel, dejé las llaves en la cocina.","Abel, I left the keys in the kitchen."],["Hannia, llego un poco tarde.","Hannia, I'll arrive a little late."],["Compra pan, por favor.","Buy bread, please."],["Nos vemos esta noche, Lupe.","See you tonight, Lupe."]]]
});
// Append new decks; prior deck IDs and contents remain intact.
curated["a1-1-greetings-and-first-expressions"].push([
 ["Hola, Cruz. ¿Cómo estás?","Hi, Cruz. How are you?"],
 ["Buenas tardes, L.","Good afternoon, L."],
 ["Hasta mañana, Cruz.","See you tomorrow, Cruz."],
 ["Mucho gusto, L.","Nice to meet you, L."]]);
curated["a1-1-introduce-yourself"].push([
 ["Me llamo Cruz.","My name is Cruz."],
 ["Me llamo L.","My name is L."],
 ["Cruz estudia español.","Cruz studies Spanish."],
 ["L vive en México.","L lives in Mexico."]]);
curated["a1-1-ask-simple-questions"].push([
 ["¿Dónde vive Cruz?","Where does Cruz live?"],
 ["¿Qué estudia L?","What does L study?"],
 ["¿Cómo estás, Cruz?","How are you, Cruz?"],
 ["¿De dónde eres, L?","Where are you from, L?"]]);
curated["a1-11-an-invitation-and-a-reply"].push([
 ["Cruz, ¿quieres ir al mercado?","Cruz, do you want to go to the market?"],
 ["L, ¿puedes venir mañana?","L, can you come tomorrow?"],
 ["Claro, después de comer.","Of course, after lunch."],
 ["Nos vemos a las seis, L.","See you at six, L."]]);
const id=(l,v,i)=>l.id+"-alt"+v+"-q"+(i+1);
const text=(prompt,answers,explain,type="translation")=>({type,prompt,answers:[answers],explain});
const build=(p)=>({type:"build",prompt:"Build: "+p[1],words:p[0].split(" "),answer:p[0],explain:p[0]+" = "+p[1]});
const listen=p=>({type:"listening",prompt:"Listen and write what you hear.",audio:p[0],answers:[p[0]],meaning:p[1],explain:p[0]+" = "+p[1]});
const translate=p=>text("Translate into Spanish: "+p[1],p[0],p[0]+" = "+p[1]);
const meaning=(p,others)=>{const a={type:"mcq",prompt:"What does this mean?",passage:p[0],answer:p[1],options:[p[1],...others.map(x=>x[1])],explain:p[0]+" = "+p[1]};a.options=window.FacilQuality?.options(a)||a.options;if(p[0]==="Abel y Isaiah viven cerca.")a.explain+=" Both forms can be correct: Abel y Isaiah viven cerca if Isaiah begins with the English eye sound; Abel e Isaiah viven cerca if Isaiah begins with the Spanish ee (/i/) sound. The rule depends on pronunciation, not spelling. Compare Abel e Isabel and padre e hijo.";return a;};
const match=ps=>({type:"matching",prompt:"Match the expressions.",pairs:ps,explain:ps.map(p=>p.join(" = ")).join("; ")});
const uniquePairs=ps=>ps.filter((p,i)=>ps.findIndex(x=>x[0]===p[0]||x[1]===p[1])===i);
function variants(l){
 if(l.assessment||!l.examples?.length)return [l.activities];
 const own=curated[l.id],result=[l.activities];
 for(let k=0;k<(own?.length||2);k++){
  const examples=uniquePairs((own?.[k]||l.examples).map(p=>p.slice(0,2)));
  if(examples.length<3)continue;
  const p=examples[k%examples.length],q=examples[(k+1)%examples.length],r=examples[(k+2)%examples.length],s=examples[(k+3)%examples.length];
  // Alternate exercise formats, avoid changing a lesson's pass threshold.
  const fresh=[meaning(p,[q,r]),translate(q),build(r),listen(s),match([q,r,p]),meaning(s,examples.filter(x=>x!==s).slice(0,2)),translate(p)];
  // For non-curated lessons keep the original grammar checks, vary the applied exercise formats.
  if(l.id==="a1-9-reading-and-writing-short-messages"){
   fresh[0]=k===0?{type:"reading",passage:examples[0][0],prompt:"Why can't Hannia go today?",answer:"She is studying.",options:["She is studying.","She is traveling.","She is working."],explain:"Porque estudio means because I study."}:{type:"reading",passage:examples[0][0],prompt:"What time is Pillo's appointment?",answer:"Ten o’clock.",options:["Ten o’clock.","Eight o’clock.","Six o’clock."],explain:"A las diez means at ten."};
  }
  const core=l.activities.slice(0,3);
  const deck=own?fresh:k===0?[fresh[0],core[1],fresh[1],core[2],fresh[2],core[0],fresh[3]]:[fresh[2],core[2],fresh[3],core[0],fresh[4],core[1],fresh[5]];
  result.push(deck.slice(0,l.activities.length).map((a,i)=>({...a,id:id(l,k+1,i),explain:["A1","A2","B1"].includes(l.level)&&a.explain&&a.explain.includes(" = ")&&a.type!=="matching"?a.explain+"\n"+l.teaching:a.explain})));
 }
 return result;
}
function buildDecks(lessons){
 const out=new Map(lessons.map(l=>[l.id,variants(l)]));
 const lookup=new Map(lessons.map(l=>[l.id,l]));
 for(const l of lessons.filter(x=>x.assessment)){
  const decks=out.get(l.id);
  for(let v=1;v<=2;v++){
   decks.push(l.activities.map((a,i)=>{
    const source=lookup.get(a.sourceLesson),bank=out.get(a.sourceLesson);
    const idx=source?.activities.findIndex(q=>q.prompt===a.prompt&&JSON.stringify(q.answer??q.answers??q.pairs)===JSON.stringify(a.answer??a.answers??a.pairs));
    const q=bank?.[v%bank.length]?.[idx];
    return {...(q||a),id:id(l,v,i),sourceLesson:a.sourceLesson,hint:undefined};
   }));
  }
 }
 return out;
}
window.FacilLessonVariants={variants,curated,buildDecks};
})();

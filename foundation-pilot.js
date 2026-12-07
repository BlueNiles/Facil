/* Pre-A1 Lesson 1: deliberately authored communication practice.
   No new audio requests, lesson IDs, or paid services. */
(() => {
"use strict";
const choice=(prompt,answer,options,why,extra={})=>({kind:"choice",prompt,answers:[answer],options,why,...extra});
const typed=(prompt,answers,why,hint,extra={})=>({kind:"text",prompt,answers,why,hint,...extra});
const build=(prompt,answer,tiles,why)=>({kind:"build",prompt,answers:[answer],tiles,why});
const listen=(audio,prompt,answer,options,why)=>choice(prompt,answer,options,why,{kind:"listen",audio});
const stages=[
 {phrase:"Buenos días.",meaning:"Good morning.",tip:"Use this when you greet someone in the morning. The vowels have clear, steady sounds.",q:choice("It’s 8 a.m. You walk into a café. What do you say?","Buenos días.",["Buenos días.","Mucho gusto.","Hasta luego."],"Buenos días is a greeting for the morning. Hasta luego is for leaving.")},
 {phrase:"Me llamo Ana.",meaning:"My name is Ana.",tip:"Me llamo + your name introduces you. You can replace Ana with your own name.",q:build("Introduce yourself as María.","Me llamo María.",["Me","llamo","María","gusto","Hasta"],"Me llamo + your name means my name is. The order matters."),support:choice("Introduce yourself as María.","Me llamo María.",["Me llamo María.","Mucho gusto, María.","Hasta luego, María."],"Me llamo introduces your own name. Mucho gusto means nice to meet you.")},
 {phrase:"Mucho gusto.",meaning:"Nice to meet you.",tip:"Say this when someone introduces themselves.",q:listen("Me llamo Ana.","What does Javier say?","My name is Ana.",["Nice to meet you, Ana.","My name is Ana.","See you later, Ana."],"Me llamo means my name is. Ana is the speaker’s name.")},
 {phrase:null,q:typed("Write in Spanish: Good morning.",["Buenos días."],"Buenos días is plural and días has an accent on í.","Think: buenos + the word for days.",{accent:true}),support:choice("Choose the greeting you learned for the morning.","Buenos días.",["Hasta luego.","Buenos días.","Me llamo Ana."],"Buenos días means good morning.")},
 {phrase:"Hasta luego.",meaning:"See you later.",tip:"Use this when you leave. In Mexican Spanish, the h in hasta is silent.",q:choice("You’re leaving the café. What fits?","Hasta luego.",["Mucho gusto.","Me llamo Ana.","Hasta luego."],"Hasta luego is a farewell, not an introduction.")},
 {phrase:null,q:typed("Ana introduces herself: «Me llamo Ana.» Reply ‘Nice to meet you.’",["Mucho gusto."],"Mucho gusto is a natural reply to an introduction.","Two words: mucho + gusto."),support:choice("Ana introduces herself: «Me llamo Ana.» Reply politely.","Mucho gusto.",["Hasta luego.","Mucho gusto.","Buenos días."],"Mucho gusto is what you say after hearing someone’s name.")}
];
const repairs=[
 choice("It’s 9 a.m. You enter a shop. Greet the person working there.","Buenos días.",["Mucho gusto.","Hasta luego.","Buenos días."],"Buenos días works in shops and cafés in the morning."),
 choice("You are introducing yourself as Abel. Which phrase says that?","Me llamo Abel.",["Hasta luego, Abel.","Me llamo Abel.","Mucho gusto, Abel."],"Me llamo + your name tells the other person who you are."),
 choice("Read: Me llamo Ana. What did Ana tell you?","Her name.",["Her name.","Her plans for tomorrow.","That she is leaving."],"Me llamo introduces a name."),
 choice("How do you greet someone at 7 a.m.?","Buenos días.",["Buenas noches.","Hasta luego.","Buenos días."],"Use Buenos días in the morning."),
 choice("Your friend is about to go home. Say see you later.","Hasta luego.",["Buenos días.","Hasta luego.","Mucho gusto."],"Hasta luego is used when parting."),
 choice("A new classmate introduces herself. Say nice to meet you.","Mucho gusto.",["Me llamo Ana.","Mucho gusto.","Hasta luego."],"Mucho gusto is a polite reply to an introduction.")
];
const count=stages.length;
const valid=s=>s&&s.v===1&&Number.isInteger(s.step)&&s.step>=0&&s.step<count+(s.missed?.length||0)&&Number.isInteger(s.points)&&s.points>=0&&s.points<=Math.min(s.step,count)&&Array.isArray(s.missed)&&s.missed.length<=count&&new Set(s.missed).size===s.missed.length&&s.missed.every(i=>Number.isInteger(i)&&i>=0&&i<Math.min(s.step,count))&&s.points+s.missed.length===Math.min(s.step,count);
const clean=s=>valid(s)?{v:1,step:s.step,points:s.points,missed:[...s.missed]}:null;
const fresh=()=>({v:1,step:0,points:0,missed:[]});
function current(s,mode="auto"){
 if(s.step>=count)return repairs[s.missed[s.step-count]];
 const x=stages[s.step];
 return x.support&&(mode==="supported"||(mode!=="challenge"&&s.points<(x.q.kind==="build"?s.step:s.step-1)))?x.support:x.q;
}
function advance(s,correct){
 const n={...s,step:s.step+1,missed:[...s.missed]};
 if(s.step<count){if(correct)n.points++;else n.missed.push(s.step);}
 return n;
}
window.FacilFoundationPilot={stages,repairs,count,valid,clean,fresh,current,advance};
})();

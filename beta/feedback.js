/* Local feedback: no network, no AI quota, no recording. */
(() => {
 "use strict";
 const key="beta:facil-feedback-sounds-v1";
 let enabled=true,ctx=null;
 try{enabled=localStorage.getItem(key)!=="off";}catch{}
 function prime(){
  if(!enabled)return null;
  try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx||=new C();if(ctx.state==="suspended")void ctx.resume().catch(()=>{});return ctx;}catch{return null;}
 }
 function play(correct){
  if(typeof correct!=="boolean")return;
  const c=prime();if(!c)return;
  try{
   const notes=correct?[523.25,659.25,783.99]:[349.23,261.63];
   notes.forEach((hz,i)=>{const t=c.currentTime+.015+i*.105,osc=c.createOscillator(),gain=c.createGain();osc.type="sine";osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.014);gain.gain.exponentialRampToValueAtTime(.0001,t+.14);osc.connect(gain);gain.connect(c.destination);osc.start(t);osc.stop(t+.15);osc.onended=()=>{osc.disconnect();gain.disconnect();};});
  }catch{}
 }
 function toggle(){enabled=!enabled;try{localStorage.setItem(key,enabled?"on":"off");}catch{}if(enabled)prime();return enabled;}
 // These patterns target high-confidence introductory errors, not arbitrary free-text grading.
 const rules=[
  [/\b(?:yo)\s+(?:es|eres|son)\b/giu,"Yo soy","Use soy with yo."],
  [/\byo\s+(?:tiene|tienes|tienen)\b/giu,"Yo tengo","Use tengo with yo."],
  [/\byo\s+(?:quiere|quieres|quieren)\b/giu,"Yo quiero","Use quiero with yo."],
  [/\byo\s+(?:está|estas|estás|están)\b/giu,"Yo estoy","Use estoy with yo."],
  [/\bme llamo es\b/giu,"Me llamo","Me llamo already means my name is."],
  [/\bmucho gracias\b/giu,"Muchas gracias","Gracias is feminine plural."],
  [/\bla problema\b/giu,"el problema","Problema is masculine."],
  [/\bvoy a el\s+(?:mercado|parque|museo|banco|cine|trabajo)\b/giu,m=>m.replace(/a el/iu,"al"),"Combine a + el into al."],
  [/\bsoy\s+(\d{1,3})\s+años\b/giu,m=>m.replace(/^soy/iu,"Tengo"),"Use tener to express age."]
 ];
 function writing(draft){
  const text=String(draft||"").trim();
  if(!text)return null;
  const words=text.match(/\p{L}+/gu)||[];
  const suggestions=[];
  for(const [pattern,replacement,reason] of rules){
   for(const m of text.matchAll(pattern)){if(suggestions.length>=12)break;suggestions.push({before:m[0],after:typeof replacement==="function"?replacement(m[0]):replacement,reason});}
  }
  const first=text.match(/\p{L}/u)?.[0],caps=!!first&&first===first.toLocaleUpperCase("es-MX"),ending=/[.!?…]["'»”\s]*$/u.test(text),pairs=(text.match(/¿/g)||[]).length===(text.match(/\?/g)||[]).length&&(text.match(/¡/g)||[]).length===(text.match(/!/g)||[]).length;
  const checks=[{ok:caps,label:"Starts with a capital letter",tip:"Capitalize the first word."},{ok:ending,label:"Ends with sentence punctuation",tip:"Finish with a period, question mark or exclamation mark."},{ok:pairs,label:"Spanish question/exclamation marks are paired",tip:"Use ¿…? or ¡…! when needed."},{ok:!suggestions.length,label:"No listed common grammar errors found",tip:"Review the specific corrections below."}];
  return {words:words.length,checks,suggestions,score:checks.filter(x=>x.ok).length};
 }
 window.FacilFeedback={prime,play,toggle,get enabled(){return enabled;},writing};
})();

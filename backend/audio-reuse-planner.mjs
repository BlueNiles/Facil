// Offline reuse planner. Text matches are candidates, never validated audio.
export const tokens=s=>String(s).normalize("NFC").toLocaleLowerCase("es-MX").match(/[\p{L}\p{M}]+/gu)||[];
export function buildSegmentIndex(recordings){
 const index=new Map();
 for(const [source,file] of Object.entries(recordings)){
  const t=tokens(source);
  for(let i=0;i<t.length;i++)for(let j=i+1;j<=Math.min(t.length,i+12);j++){
   const key=t.slice(i,j).join(" "),candidate={source,file,startWord:i,endWord:j,wordCount:t.length};
   const old=index.get(key);
   if(!old||old.wordCount>t.length)index.set(key,candidate);
  }
 }
 return index;
}
export function planReuse(text,index){
 const t=tokens(text),dp=Array(t.length+1).fill(null);dp[0]=[];
 for(let i=0;i<t.length;i++)if(dp[i])for(let j=i+1;j<=t.length;j++){
  const hit=index.get(t.slice(i,j).join(" "));
  if(hit&&(!dp[j]||dp[j].length>dp[i].length+1))dp[j]=[...dp[i],{...hit,text:t.slice(i,j).join(" ")}];
 }
 return {text,segments:dp[t.length],status:dp[t.length]?"requires-alignment-and-quality-review":"incomplete"};
}

/* Version 3: reusable rig behavior and basketball interactions. No generated assets or audio requests. */
export function setupPlay(s, T, startIdle, reduced) {
 const bones=new Map();s.root.traverse(o=>{if(o.isBone)bones.set(o.name.replace(/^.*:/,''),o);});
 // GLTFLoader sanitizes colons on some releases; support both.
 const bone=n=>bones.get(n)||[...bones].find(([k])=>k.endsWith(n))?.[1];
 const head=bone('Head'),spine=bone('Spine2');
 const arms=['Right','Left'].map(side=>({upper:bone(side+'Arm'),lower:bone(side+'ForeArm'),hand:bone(side+'Hand')}));
 const p=new T.Vector3(),q=new T.Quaternion(),r=new T.Quaternion(),v1=new T.Vector3(),v2=new T.Vector3(),eyeTargets=[];
 const axisX=new T.Vector3(1,0,0),axisY=new T.Vector3(0,1,0);
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
 // Add an eye-only morph to the existing dense head mesh; rest, face textures and rig remain unchanged.
 for(const m of s.morphs){
  const g=m.geometry,positions=g.attributes.position,dict=m.morphTargetDictionary;
  if(!positions||positions.count<20000||!g.morphTargetsRelative||!g.morphAttributes.position)continue;
  const delta=new Float32Array(positions.count*3);
  for(let i=0;i<positions.count;i++){
   const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);let dy=0;
   for(const [cx,cy] of [[-.0519,1.0729],[.0359,1.0760]]){
    const rx=Math.abs(x-cx)/.033,ry=Math.abs(y-cy)/.026;
    const env=clamp((1-rx)/.30,0,1)*clamp((1-ry)/.40,0,1)*clamp((z-.068)/.012,0,1);
    dy+=(cy-y)*.93*env;
   }
   delta[i*3+1]=dy;
  }
  const a=new T.BufferAttribute(delta,3);a.name='Blink';const idx=g.morphAttributes.position.length;g.morphAttributes.position.push(a);
  m.morphTargetDictionary={...dict,Blink:idx};m.morphTargetInfluences.push(0);eyeTargets.push([m,idx]);
 }
 const props=new T.Group();s.scene.add(props);
 const ball=new T.Group();props.add(ball);const radius=.075;
 const leather=new T.MeshStandardMaterial({color:0xc76625,roughness:.82});
 ball.add(new T.Mesh(new T.SphereGeometry(radius,32,24),leather));
 const seamMat=new T.MeshStandardMaterial({color:0x382018,roughness:.93});
 for(const rotation of [[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){
  const seam=new T.Mesh(new T.TorusGeometry(radius*.995,.0019,6,56),seamMat);
  seam.rotation.set(...rotation);ball.add(seam);
 }
 ball.visible=false;
 const hoop=new T.Group();props.add(hoop);hoop.visible=false;
 const rim=new T.Mesh(new T.TorusGeometry(.116,.007,8,44),new T.MeshStandardMaterial({color:0xd3662a,roughness:.7}));
 rim.rotation.x=Math.PI/2;hoop.add(rim);
 const netMat=new T.LineBasicMaterial({color:0xd8d6c9,transparent:true,opacity:.8});
 const net=[];for(let i=0;i<12;i++){let a=i*Math.PI/6,b=a+Math.PI/6;
  for(const j of [-1,1]){net.push(Math.cos(a)*.113,0,Math.sin(a)*.113,Math.cos(a+j*.26)*.068,-.15,Math.sin(a+j*.26)*.068);}
  net.push(Math.cos(a)*.068,-.15,Math.sin(a)*.068,Math.cos(b)*.068,-.15,Math.sin(b)*.068);
 }
 const netGeo=new T.BufferGeometry();netGeo.setAttribute('position',new T.Float32BufferAttribute(net,3));hoop.add(new T.LineSegments(netGeo,netMat));
 let mode=null,started=0,blinkAt=1.15,nextBlink=1.15,aimX=0,aimY=0,lookX=0,lookY=0,controls=null,played=0;
 let status;
 const labels={dribble:'Dribble',shoot:'Shoot',pass:'Pass',catch:'Catch'};
 const duration={dribble:3.1,shoot:2.5,pass:1.8,catch:1.8};
 const pose=(limb,target,weight=1)=>{
  if(!limb.hand||!limb.lower||!limb.upper)return;
  // Limited two-joint CCD solves wrist position, not orientation; preserve body animation and elbow bounds.
  for(let iter=0;iter<3;iter++)for(const b of [limb.lower,limb.upper]){
   b.updateWorldMatrix(true,true);b.getWorldPosition(p);limb.hand.getWorldPosition(v1);v1.sub(p).normalize();v2.copy(target).sub(p).normalize();
   if(v1.lengthSq()<.01||v2.lengthSq()<.01)continue;
   q.setFromUnitVectors(v1,v2);
   const angle=2*Math.acos(clamp(Math.abs(q.w),0,1));if(angle>.28)q.slerp(new T.Quaternion(),1-.28/angle);
   b.parent.getWorldQuaternion(r);q.premultiply(r.clone().invert()).multiply(r);b.quaternion.premultiply(q);b.updateWorldMatrix(true,true);
  }
 };
 const setMode=(name)=>{
  if(reduced()||s.talking||!labels[name]||s.disposed||!s.host.isConnected)return false;
  mode=name;started=performance.now()/1000;played++;s.travel=null;s.spin=0;s.root.position.x=0;s.root.rotation.y=0;startIdle(s);s.next=s.elapsed+duration[name]+3.5;
  s.host.dataset.l3dSport=name;s.host.dataset.l3dSportCount=String(played);ball.visible=true;
  if(status)status.textContent=labels[name]+' animation';
  return true;
 };
 const cancel=()=>{mode=null;ball.visible=false;hoop.visible=false;s.host.dataset.l3dSport='idle';if(status)status.textContent='';};
 const attach=()=>{
  controls?.remove();const par=s.host.closest('[data-cast]');if(!par)return;
  controls=document.createElement('div');controls.setAttribute('role','group');controls.setAttribute('aria-label','L basketball moves');
  controls.className='l-basketball-controls';controls.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:5px';
  for(const [id,label] of Object.entries(labels)){
   const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.lSport=id;b.style.cssText='font:600 11px system-ui;min-height:32px;border:1px solid #c8d9cc;border-radius:7px;background:#f0f5ef;color:#234b39;padding:2px';b.addEventListener('click',()=>setMode(id));controls.append(b);
  }
  status=document.createElement('span');status.setAttribute('role','status');status.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';controls.append(status);par.append(controls);
  s.host.dataset.l3dSport=mode||'idle';
  for(const b of controls.querySelectorAll('button'))b.disabled=reduced();
 };
 const pointer=e=>{if(e.pointerType==='touch')return;const rect=s.host.getBoundingClientRect();aimX=clamp((e.clientX-rect.left-rect.width/2)/Math.max(1,rect.width/2),-1,1);aimY=clamp((e.clientY-rect.top-rect.height*.35)/Math.max(1,rect.height),-.6,.6);};
 const leave=()=>{aimX=aimY=0;};
 let pointerHost=null;
 const reattach=()=>{if(pointerHost){pointerHost.removeEventListener('pointermove',pointer);pointerHost.removeEventListener('pointerleave',leave)}pointerHost=s.host;pointerHost.addEventListener('pointermove',pointer);pointerHost.addEventListener('pointerleave',leave);attach()};
 const tick=(dt,voice,mood)=>{
  if(reduced()){cancel();return}
  if(voice?.active||mood!=='idle')cancel();
  if(controls)for(const b of controls.querySelectorAll('button')){const disabled=!!voice?.active||mood!=="idle"||reduced();if(b.disabled!==disabled)b.disabled=disabled;}
  const t=s.elapsed;
  if(t>=nextBlink){blinkAt=t;nextBlink=t+2.7+Math.random()*2.8}
  const phase=t-blinkAt, blink=phase>=0&&phase<.18?Math.sin(Math.PI*phase/.18)**1.5:0;
  for(const [m,i] of eyeTargets)m.morphTargetInfluences[i]=blink;
  s.host.dataset.l3dBlink=blink.toFixed(3);
  const facing=s.clip==='idle'&&!s.travel&&!mode;
  lookX+=( (facing?aimX:0)-lookX)*(1-Math.exp(-dt*5));lookY+=((facing?aimY:0)-lookY)*(1-Math.exp(-dt*5));
  if(head&&facing){head.quaternion.multiply(q.setFromAxisAngle(axisY,lookX*.085));head.quaternion.multiply(q.setFromAxisAngle(axisX,lookY*.07));}
  if(spine&&facing)spine.quaternion.multiply(q.setFromAxisAngle(axisX,.009*Math.sin(t*2.1)));
  if(!mode)return;
  const elapsed=performance.now()/1000-started;
  if(elapsed>=duration[mode]){cancel();s.next=t+2.5;return;}
  const edge=clamp(s.camera.right*.79,.20,.49),bx=Math.min(.21,edge*.55),target=new T.Vector3(),right=new T.Vector3(),left=new T.Vector3();
  const fade=smooth(elapsed/.25)*smooth((duration[mode]-elapsed)/.22);
  let touch=1;
  if(mode==='dribble'){
   const u=(elapsed% .62)/.62,h=.09+.46*Math.abs(Math.cos(Math.PI*u));
   target.set(-bx,h,.22);right.set(-bx,.61-.06*Math.sin(Math.PI*u),.19);left.set(.16,.57,.10);
  }else if(mode==='shoot'){
   hoop.visible=true;hoop.position.set(edge,.91,.08);
   const release=.72,p=smooth(elapsed/release),f=clamp((elapsed-release)/1.1,0,1);
   if(elapsed<release){target.set(0,.65+.34*p,.24-.025*p);right.copy(target).add(new T.Vector3(-.07,0,-.015));left.copy(target).add(new T.Vector3(.07,0,-.015));}
   else{target.set(edge*f, .99*(1-f)+.91*f+.38*4*f*(1-f),.215*(1-f)+.08*f);if(elapsed>release+1.1)target.y=.91-.7*smooth((elapsed-release-1.1)/.55);right.set(-.08,.94,.18);left.set(.08,.92,.18);touch=1-smooth((elapsed-release)/.7);}
  }else{
   const p=mode==='pass'?smooth(elapsed/.75):1-smooth(elapsed/.85);
   target.set(edge*p,.72+.05*Math.sin(Math.PI*p),.23);right.set(target.x-.07,.72,.21);left.set(target.x+.07,.72,.21);
   touch=mode==='pass'?1-smooth((elapsed-.50)/.30):smooth((elapsed-.40)/.45);
  }
  if(arms.every(a=>a.hand)&&fade*touch>.001){
   for(const [a,tg] of [[arms[0],right],[arms[1],left]]){
    const saved=[a.upper.quaternion.clone(),a.lower.quaternion.clone()];
    pose(a,tg,fade*touch);a.upper.quaternion.slerp(saved[0],1-fade*touch);a.lower.quaternion.slerp(saved[1],1-fade*touch);a.upper.updateWorldMatrix(true,true);
   }
  }
  ball.position.copy(target);ball.rotation.x+=dt*3;ball.rotation.z+=dt*.9;ball.visible=true;
  s.host.dataset.l3dBallY=target.y.toFixed(3);
 };
 return {reattach,tick,cancel,active:()=>!!mode,reduce(){cancel();for(const [m,i] of eyeTargets)m.morphTargetInfluences[i]=0;if(controls)for(const b of controls.querySelectorAll('button'))b.disabled=true;},dispose(){controls?.remove();if(pointerHost){pointerHost.removeEventListener('pointermove',pointer);pointerHost.removeEventListener('pointerleave',leave)}props.removeFromParent();props.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});}};
}

/* Version 10: contact-aware basketball court and ballistic flight. Reuses approved L model. */
export function setupPlay(s, T, startIdle, reduced) {
 const bones=new Map();s.root.traverse(o=>{if(o.isBone)bones.set(o.name.replace(/^.*:/,''),o);});
 // GLTFLoader sanitizes colons on some releases; support both.
 const bone=n=>bones.get(n)||[...bones].find(([k])=>k.endsWith(n))?.[1];
 const head=bone('Head'),spine=bone('Spine2'),neck=bone('Neck'),midSpine=bone('Spine1');
 // Capture the untwisted bind-pose rotations before the idle animation starts.
 const neutralTorso=['Hips','Spine','Spine1','Spine2','Neck','Head'].map(n=>bone(n)).filter(Boolean).map(b=>[b,b.quaternion.clone()]);
 const neutralBody=neutralTorso.filter(([b])=>b!==head&&b!==neck);
 const neutralHead=neutralTorso.filter(([b])=>b===head||b===neck);
 // The imported Idle clip actually twists the pelvis by tens of degrees and
 // shifts weight from foot to foot. Keep the bind-pose stance planted, and
 // take a relaxed arm pose from the first part of Idle, not its turning section.
 const bindPose=[...bones.values()].map(b=>({b,p:b.position.clone(),rot:b.quaternion.clone()}));
 const idleClip=s.actions?.get('idle')?.getClip();
 const armPattern=/(?:Shoulder|Arm|ForeArm|Hand.*)$/;
 let relaxedArms=new Map();
 if(idleClip){const sampler=new T.AnimationMixer(s.root);const a=sampler.clipAction(idleClip);a.play();sampler.setTime(.10);
  for(const {b} of bindPose)if(armPattern.test(b.name))relaxedArms.set(b,b.quaternion.clone());
  sampler.stopAllAction();sampler.uncacheRoot(s.root);
  for(const {b,p,rot} of bindPose){b.position.copy(p);b.quaternion.copy(rot);}
 }
 const stancePose=bindPose.filter(({b})=>/(?:Hips|Spine[12]?|UpLeg|Leg|Foot|ToeBase|Toe_End)$/.test(b.name));
 let quietWeight=0;
 const idleX=new T.Vector3(1,0,0),idleZ=new T.Vector3(0,0,1),idleQ=new T.Quaternion();
 const quietStance=(dt,t,idle)=>{
  // Transition in/out of the authored motions smoothly. On the quiet idle,
  // the whole lower body is held together, not independently counter-swaying.
  quietWeight+=((idle?1:.94)-quietWeight)*(1-Math.exp(-dt*10));
  for(const {b,p,rot} of stancePose){b.position.lerp(p,quietWeight);b.quaternion.slerp(rot,quietWeight);}
  if(idle)for(const [b,rot] of relaxedArms)b.quaternion.slerp(rot,quietWeight);
  // Small, layered breathing and posture changes: both feet stay planted.
  const breath=Math.sin(t*1.72),shift=.032*Math.sin(t*.87)+.012*Math.sin(t*.43+.7);
  if(spine)spine.quaternion.multiply(idleQ.setFromAxisAngle(idleX,(idle?.042:.012)*breath*quietWeight));
  if(idle&&midSpine)midSpine.quaternion.multiply(idleQ.setFromAxisAngle(idleZ,shift*quietWeight));
  s.root.updateWorldMatrix(true,true);
  // A few millimetres of knee flex, solving both legs to preserve their foot positions.
  if(idle)crouch((.004+.003*Math.sin(t*1.72-.35))*quietWeight);
 };

 s.root.updateWorldMatrix(true,true);
 const headFacing=head?s.root.getWorldQuaternion(new T.Quaternion()).invert().multiply(head.getWorldQuaternion(new T.Quaternion())):null;
 const calmHead=(amount)=>{for(const [b,rest] of neutralHead)b.quaternion.slerp(rest,amount*.45);if(head&&headFacing){head.parent.updateWorldMatrix(true,false);const desired=head.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(s.root.getWorldQuaternion(new T.Quaternion())).multiply(headFacing);head.quaternion.slerp(desired,amount);}};
 const steadyTorso=(amount)=>{for(const [b,rest] of neutralTorso)b.quaternion.slerp(rest,amount);s.root.updateWorldMatrix(true,true);};
 const arms=['Right','Left'].map(side=>({upper:bone(side+'Arm'),lower:bone(side+'ForeArm'),hand:bone(side+'Hand'),tip:bone(side+'HandMiddle4')}));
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
 const ball=new T.Group();props.add(ball);const radius=.105;
 const leather=new T.MeshStandardMaterial({color:0xc76625,roughness:.82});
 ball.add(new T.Mesh(new T.SphereGeometry(radius,32,24),leather));
 const seamMat=new T.MeshStandardMaterial({color:0x382018,roughness:.93});
 for(const rotation of [[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){
  const seam=new T.Mesh(new T.TorusGeometry(radius*.995,.0019,6,56),seamMat);
  seam.rotation.set(...rotation);ball.add(seam);
 }
 ball.visible=false;
 const hoop=new T.Group();props.add(hoop);hoop.visible=false;
 const rim=new T.Mesh(new T.TorusGeometry(.165,.007,8,44),new T.MeshStandardMaterial({color:0xd3662a,roughness:.7}));
 rim.rotation.x=Math.PI/2;hoop.add(rim);
 const netMat=new T.LineBasicMaterial({color:0xd8d6c9,transparent:true,opacity:.8});
 const net=[];for(let i=0;i<12;i++){let a=i*Math.PI/6,b=a+Math.PI/6;
  for(const j of [-1,1]){net.push(Math.cos(a)*.165,0,Math.sin(a)*.165,Math.cos(a+j*.26)*.112,-.22,Math.sin(a+j*.26)*.112);}
  net.push(Math.cos(a)*.112,-.22,Math.sin(a)*.112,Math.cos(b)*.112,-.22,Math.sin(b)*.112);
 }
 const netGeo=new T.BufferGeometry();netGeo.setAttribute('position',new T.Float32BufferAttribute(net,3));hoop.add(new T.LineSegments(netGeo,netMat));
 // Child-height practice rim with board oriented toward the shooter.
 const rimCenter=new T.Vector3(.65,1.55,-.37);
 const hoopYaw=Math.atan2(rimCenter.x,rimCenter.z);
 const backboard=new T.Mesh(new T.BoxGeometry(.49,.32,.027),new T.MeshStandardMaterial({color:0xf1f2e9,roughness:.6}));
 const pole=new T.Mesh(new T.CylinderGeometry(.018,.024,1.64,12),new T.MeshStandardMaterial({color:0x52665b}));
 hoop.add(backboard,pole);backboard.position.set(0,.14,.22);pole.position.set(0,-.74,.26);
 const boxLine=new T.LineLoop(new T.BufferGeometry().setFromPoints([new T.Vector3(-.11,.025,.203),new T.Vector3(.11,.025,.203),new T.Vector3(.11,.16,.203),new T.Vector3(-.11,.16,.203)]),new T.LineBasicMaterial({color:0xbc512b}));hoop.add(boxLine);
 hoop.position.copy(rimCenter);hoop.rotation.y=hoopYaw;
 const floor=new T.Mesh(new T.CircleGeometry(1.48,80),new T.MeshStandardMaterial({color:0xcc9c69,roughness:.92}));
 floor.rotation.x=-Math.PI/2;floor.position.y=-.008;floor.visible=false;props.add(floor);
 const markings=new T.Group();props.add(markings);markings.visible=false;
 const lineMat=new T.MeshBasicMaterial({color:0xf9f1df,transparent:true,opacity:.86,depthWrite:false});
 const line=(a,b,width=.014)=>{const length=Math.hypot(b[0]-a[0],b[1]-a[1]);const m=new T.Mesh(new T.PlaneGeometry(length,width),lineMat);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(b[1]-a[1],b[0]-a[0]);m.position.set((a[0]+b[0])/2,-.004,(a[1]+b[1])/2);markings.add(m);};
 const ring=(x,z,r,w=.014,start=0,end=Math.PI*2)=>{const m=new T.Mesh(new T.RingGeometry(r-w/2,r+w/2,64,1,start,end-start),lineMat);m.rotation.x=-Math.PI/2;m.position.set(x,-.003,z);markings.add(m);};
 ring(0,0,1.40,.022);ring(-.48,.18,.30);
 const side=v=>[v[0]*Math.cos(hoopYaw)+v[1]*Math.sin(hoopYaw)+rimCenter.x,-v[0]*Math.sin(hoopYaw)+v[1]*Math.cos(hoopYaw)+rimCenter.z];
 const corners=[[-.24,.23],[.24,.23],[.24,-.65],[-.24,-.65]].map(side);
 for(let i=0;i<4;i++)line(corners[i],corners[(i+1)%4]);
 ring(...side([0,-.65]),.24);
 const groundShadow=new T.Mesh(new T.CircleGeometry(.19,32),new T.MeshBasicMaterial({color:0x62472d,opacity:.18,transparent:true,depthWrite:false}));
 groundShadow.rotation.x=-Math.PI/2;groundShadow.position.y=.001;props.add(groundShadow);groundShadow.visible=false;
 const shadow=new T.Mesh(new T.CircleGeometry(radius*.85,24),new T.MeshBasicMaterial({color:0x513d2c,opacity:.23,transparent:true,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.002;shadow.visible=false;props.add(shadow);
 const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const gravity=9.81, bounce=.78;
 const local=(x,y,z)=>s.root.localToWorld(v(x,y,z));
 const palm=a=>{const w=a.hand.getWorldPosition(v()),f=a.tip?a.tip.getWorldPosition(v()):w.clone().add(v(0,.10,0));return w.lerp(f,.48);};
 const align=(b,from,to)=>{if(from.lengthSq()<1e-9||to.lengthSq()<1e-9)return;const rot=new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize()),parent=b.parent.getWorldQuaternion(new T.Quaternion());b.quaternion.premultiply(parent.clone().invert().multiply(rot).multiply(parent));b.updateWorldMatrix(true,true);};
 const wristAim=(a,dir)=>{const w=a.hand.getWorldPosition(v()),tip=a.tip?.getWorldPosition(v());if(tip)align(a.hand,tip.sub(w),dir.clone());};
 // Solve shoulder and elbow, then orient the wrist to place the center of the palm.
 // The elbow pole follows the animated elbow rather than bending the joint backwards.
 const reach=(a,target,dir,shooting=false)=>{
  if(!a.hand||!a.lower||!a.upper)return;
  const shoulder=a.upper.getWorldPosition(v()),elbow=a.lower.getWorldPosition(v()),wrist=a.hand.getWorldPosition(v());
  const l1=shoulder.distanceTo(elbow),l2=elbow.distanceTo(wrist),hand=a.tip? a.tip.getWorldPosition(v()).distanceTo(wrist)*.48:.045;
  dir=dir.clone().normalize();const goal=target.clone().addScaledVector(dir,-hand),delta=goal.clone().sub(shoulder);
  const d=clamp(delta.length(),Math.abs(l1-l2)+.001,l1+l2-.002),axis=delta.normalize();
  const pole=shooting?v(a===arms[0]?-1:1,-.8,.25).applyAxisAngle(axisY,s.root.rotation.y):elbow.clone().sub(shoulder);pole.addScaledVector(axis,-pole.dot(axis));if(pole.lengthSq()<.00001){pole.set(0,-1,.05);pole.addScaledVector(axis,-pole.dot(axis));}pole.normalize();
  const along=(l1*l1+d*d-l2*l2)/(2*d),offset=Math.sqrt(Math.max(0,l1*l1-along*along));
  const bend=shoulder.clone().addScaledVector(axis,along).addScaledVector(pole,offset),end=shoulder.clone().addScaledVector(axis,d);
  align(a.upper,elbow.clone().sub(shoulder),bend.clone().sub(shoulder));
  const e=a.lower.getWorldPosition(v()),w=a.hand.getWorldPosition(v());align(a.lower,w.sub(e),end.sub(e));
  wristAim(a,dir);
 };
 const grasp=(center,dir,shoot=false,stable=false)=>{
  const right=arms[0],left=arms[1],side=v(-1,0,0).applyAxisAngle(axisY,s.root.rotation.y);
  const nR=shoot?side.clone().multiplyScalar(.45).add(v(0,-.893,0)):side;
  const nL=side.clone().negate();
  // Shooting fingers point mainly upward, keeping wrists below and behind the ball
  // rather than crossing the face as the ball rises. Guide hand stays to the side.
  const rDir=shoot?dir.clone().multiplyScalar(.27).add(v(0,.96,0)).normalize():dir;
  const lDir=shoot?dir.clone().multiplyScalar(.28).add(v(0,.96,0)).normalize():dir;
  reach(right,center.clone().addScaledVector(nR,radius),rDir,shoot||stable);
  reach(left,center.clone().addScaledVector(nL,radius),lDir,shoot||stable);
  // Actual palm positions are the authoritative prop attachment, even if reach is limited.
  const r=palm(right).addScaledVector(nR,-radius),l=palm(left).addScaledVector(nL,-radius);
  const c=r.clone().lerp(l,.5);
  reach(right,c.clone().addScaledVector(nR,radius),rDir,shoot||stable);reach(left,c.clone().addScaledVector(nL,radius),lDir,shoot||stable);
  const a=palm(right).addScaledVector(nR,-radius),b=palm(left).addScaledVector(nL,-radius);
  const out=a.clone().lerp(b,.5);s.host.dataset.l3dContactError=(a.distanceTo(b)/2).toFixed(4);return out;
 };
 const cameraCourt=()=>{const aspect=Math.max(.35,s.host.clientWidth/Math.max(1,s.host.clientHeight)),shooting=mode==="shoot"||s.host.dataset.setting==='court',half=Math.max(shooting?1.16:.82,(shooting?.95:.78)/aspect),cx=shooting?.22:.10,cy=shooting?.94:.68;s.camera.left=-half*aspect;s.camera.right=half*aspect;s.camera.top=half;s.camera.bottom=-half;s.camera.position.set(cx,cy+.19,3);s.camera.lookAt(cx,cy,0);s.camera.updateProjectionMatrix();};
 const cameraHome=()=>{const a=s.host.clientWidth/Math.max(1,s.host.clientHeight);s.camera.left=-.8*a;s.camera.right=.8*a;s.camera.top=.8;s.camera.bottom=-.8;s.camera.position.set(0,.73,3);s.camera.lookAt(0,.64,0);s.camera.updateProjectionMatrix();};
 // Lower the pelvis while leaving both soles at their animated floor positions.
 const hips=bone('Hips'),legs=['Right','Left'].map(side=>({upper:bone(side+'UpLeg'),lower:bone(side+'Leg'),foot:bone(side+'Foot')}));
 const crouch=amount=>{
  if(!hips||amount<=.001||legs.some(l=>!l.upper||!l.lower||!l.foot))return;
  const feet=legs.map(l=>({pos:l.foot.getWorldPosition(v()),rot:l.foot.getWorldQuaternion(new T.Quaternion())}));
  const hp=hips.getWorldPosition(v()).add(v(0,-amount,0));hips.position.copy(hips.parent.worldToLocal(hp));hips.updateWorldMatrix(true,true);
  for(let i=0;i<legs.length;i++){
   const l=legs[i],a=l.upper.getWorldPosition(v()),k=l.lower.getWorldPosition(v()),f=l.foot.getWorldPosition(v()),l1=a.distanceTo(k),l2=k.distanceTo(f);
   const axis=feet[i].pos.clone().sub(a),d=clamp(axis.length(),Math.abs(l1-l2)+.001,l1+l2-.001);axis.normalize();
   const pole=v(0,0,1).applyAxisAngle(axisY,s.root.rotation.y);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   const x=(l1*l1+d*d-l2*l2)/(2*d),bend=a.clone().addScaledVector(axis,x).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-x*x)));
   align(l.upper,k.sub(a),bend.sub(a));const nk=l.lower.getWorldPosition(v());align(l.lower,l.foot.getWorldPosition(v()).sub(nk),feet[i].pos.clone().sub(nk));
   l.foot.quaternion.copy(l.foot.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(feet[i].rot));l.foot.updateWorldMatrix(true,true);
  }
 };
 let release=null, cycle=-1;
 let mode=null,started=0,blinkAt=1.15,nextBlink=1.15,aimX=0,aimY=0,lookX=0,lookY=0,controls=null,played=0;
 let status;
 const labels={dribble:'Dribble',shoot:'Shoot',pass:'Pass',catch:'Catch'};
 const duration={dribble:3.8,shoot:3.6,pass:2.5,catch:2.7};
 const setMode=(name)=>{
  if(reduced()||s.talking||!labels[name]||s.disposed||!s.host.isConnected)return false;
  if(s.closeup){s.closeup=false;document.getElementById?.("close-up")?.setAttribute("aria-pressed","false");s.resize?.();}mode=name;release=null;cycle=-1;started=s.elapsed;played++;s.travel=null;s.spin=0;s.root.position.x=0;s.root.rotation.y=0;startIdle(s);s.next=s.elapsed+duration[name]+2;
  s.host.dataset.l3dSport=name;s.host.dataset.l3dSportCount=String(played);ball.visible=true;floor.visible=s.host.dataset.setting==='court';shadow.visible=true;hoop.visible=name==='shoot'||s.host.dataset.setting==='court';markings.visible=floor.visible;delete s.host.dataset.l3dPhase;
  if(status)status.textContent=labels[name]+' animation';
  return true;
 };
 const cancel=()=>{if(mode&&s.host.dataset.setting!=='court')cameraHome();mode=null;ball.visible=false;hoop.visible=s.host.dataset.setting==='court';floor.visible=hoop.visible;markings.visible=floor.visible;groundShadow.visible=floor.visible;shadow.visible=false;release=null;s.host.dataset.l3dSport='idle';if(status)status.textContent='';};
 const attach=()=>{controls?.remove();controls=null;status=null;s.host.dataset.l3dSport=mode||'idle';};
 const pointer=e=>{if(e.pointerType==='touch')return;const rect=s.host.getBoundingClientRect();aimX=clamp((e.clientX-rect.left-rect.width/2)/Math.max(1,rect.width/2),-1,1);aimY=clamp((e.clientY-rect.top-rect.height*.35)/Math.max(1,rect.height),-.6,.6);};
 const leave=()=>{aimX=aimY=0;};
 let pointerHost=null;
 const reattach=()=>{if(pointerHost){pointerHost.removeEventListener('pointermove',pointer);pointerHost.removeEventListener('pointerleave',leave)}pointerHost=s.host;pointerHost.addEventListener('pointermove',pointer);pointerHost.addEventListener('pointerleave',leave);attach()};
 const tick=(dt,voice,mood)=>{
  if(reduced()){cancel();return}
  const court=s.host.dataset.setting==='court';
  if(voice?.active||mood!=='idle'){if(mode)cancel();}
  const showCourt=court;
  floor.visible=showCourt;markings.visible=showCourt;hoop.visible=court||mode==='shoot';groundShadow.visible=showCourt;groundShadow.position.x=s.root.position.x;
  if(court&&!s.closeup)cameraCourt();
  if(controls)for(const b of controls.querySelectorAll('button'))b.disabled=!!voice?.active||mood!=="idle"||reduced();
  const t=s.elapsed;
  if(t>=nextBlink){blinkAt=t;nextBlink=t+2.7+Math.random()*2.8}
  const phase=t-blinkAt, blink=phase>=0&&phase<.24?(phase<.085?smooth(phase/.085):1-smooth((phase-.085)/.155)):0;
  for(const [m,i] of eyeTargets)m.morphTargetInfluences[i]=blink;
  s.host.dataset.l3dBlink=blink.toFixed(3);
  const facing=(s.clip==='idle'||s.clip==='talk')&&!s.travel&&!mode;
  if(facing)quietStance(dt,t,s.clip==='idle');
  else {quietWeight=0;if((s.clip==='idle'||s.clip==='talk')&&!s.travel){for(const [b,rest] of neutralBody)b.quaternion.slerp(rest,.40);s.root.updateWorldMatrix(true,true);}}

  lookX+=( (facing?aimX:0)-lookX)*(1-Math.exp(-dt*1.5));lookY+=((facing?aimY:0)-lookY)*(1-Math.exp(-dt*1.5));
  if(facing){calmHead(s.clip==='idle'?.97:.72);if(head){head.quaternion.multiply(q.setFromAxisAngle(axisY,lookX*.023));head.quaternion.multiply(q.setFromAxisAngle(axisX,lookY*.016+(s.clip==='idle'?.012*Math.sin(t*1.11):0)));}}

  if(!mode)return;
  const elapsed=t-started;
  if(elapsed>=duration[mode]){cancel();s.next=t+1.5+Math.random();return;}
  if(!arms.every(a=>a.hand&&a.lower&&a.upper)){cancel();return}
  cameraCourt();let target=v(),contact=false,phaseName='';
  const forward=()=>v(0,0,1).applyAxisAngle(axisY,s.root.rotation.y);
  const dribblePalm=(x,y,z)=>{const dir=forward();reach(arms[0],local(x,y,z),dir);return palm(arms[0]).add(v(0,-radius,0));};
  if(mode==='dribble'){
   crouch(.025);
   const c=Math.floor(elapsed/.90),u=elapsed-c*.90;
   if(c!==cycle){cycle=c;release=null}
   // Press down, bounce with gravity and restitution, receive the returning ball.
   const x=-.19,z=.19,releaseAt=.20,dropSpeed=2.7;
   if(u<releaseAt){target=dribblePalm(x,.69-.105*smooth(u/releaseAt),z);contact=true;release=target.clone();phaseName='push';}
   else{
    if(!release)release=dribblePalm(x,.585,z);
    const t=u-releaseAt,h=Math.max(.01,release.y-radius),hit=(-dropSpeed+Math.sqrt(dropSpeed*dropSpeed+2*gravity*h))/gravity,up=bounce*(dropSpeed+gravity*hit);
    const f=t-hit;
    target=release.clone();target.y=t<hit?release.y-dropSpeed*t-.5*gravity*t*t:radius+up*f-.5*gravity*f*f;
    const catchAt=hit+up/gravity;
    if(t>=catchAt){target=dribblePalm(x,radius+up*up/(2*gravity)+radius+(.69-(radius+up*up/(2*gravity)+radius))*smooth((t-catchAt)/Math.max(.01,.70-catchAt)),z);contact=true;phaseName='receive';}
    else {reach(arms[0],target.clone().setY(Math.max(target.y+radius,.49)),forward());phaseName=t<hit?'fall':'bounce';}
   }
   reach(arms[1],local(.19,.55,.11),forward());
  }else if(mode==='shoot'){
   const yaw=hoopYaw*smooth(elapsed/.80);s.root.rotation.y=yaw;
   // Do not combine the strongly twisting idle clip with the shooting pose.
   // Restore the spine and neck to a stable neutral posture while the whole body turns.
   steadyTorso(1);hoop.visible=true;
   crouch(.068*smooth((elapsed-.35)/.33)*(1-smooth((elapsed-.72)/.4)));
   const load=smooth((elapsed-.55)/.67),releaseAt=1.30,flight=.77;
   if(elapsed<releaseAt){target=grasp(local(0,.73+.285*load,.27+.015*load),forward(),true);release=target.clone();contact=true;phaseName='aim';}
   else{
    if(!release)release=grasp(local(0,1.015,.285),forward(),true);
    const t=elapsed-releaseAt,velocity=rimCenter.clone().sub(release).multiplyScalar(1/flight);velocity.y+=gravity*flight/2;
    target=release.clone().addScaledVector(velocity,t);target.y-=.5*gravity*t*t;
    const hit=(velocity.y+Math.sqrt(velocity.y**2+2*gravity*(release.y-radius)))/gravity;
    if(t>=hit){let d=t-hit,up=(gravity*hit-velocity.y)*.57;target.copy(release).addScaledVector(velocity,hit);
     // Damped rebound; horizontal travel continues after floor contact and then settles.
     target.addScaledVector(v(velocity.x,0,velocity.z),.30*(1-Math.exp(-d*3.5)));
     for(let bounceN=0;bounceN<5;bounceN++){const period=2*up/gravity;if(d<=period){target.y=radius+up*d-.5*gravity*d*d;break;}d-=period;up*=.57;target.y=radius;}
    }
    // Maintain right-handed follow-through, then lower both arms outward.
    const lift=smooth(t/.18),lower=smooth((t-.47)/.95);
    const rightTarget=local(-.055-.145*lower,1.005+.105*lift-.49*lower,.29-.12*lower);
    const leftTarget=local(.12+.10*lower,1.045-.48*lower,.285-.13*lower);
    const rDir=forward().multiplyScalar(.28+.50*lower).add(v(0,.96*(1-lower)-.62*lower,0)).normalize();
    const lDir=forward().multiplyScalar(.28+.50*lower).add(v(0,.96*(1-lower)-.62*lower,0)).normalize();
    reach(arms[0],rightTarget,rDir,true);reach(arms[1],leftTarget,lDir,true);
    phaseName=t<flight?'flight':t<flight+.22?'through-rim':'rebound';
   }
  }else if(mode==='pass'){
   // A modest anticipatory turn, stable chest, two-handed extension and relaxed recovery.
   const releaseAt=.86,flight=.30,turn=.42;
   s.root.rotation.y=turn*smooth(elapsed/.32)*(1-smooth((elapsed-1.28)/.95));
   steadyTorso(.94);
   crouch(.027*smooth(elapsed/.24)*(1-smooth((elapsed-.52)/.34)));
   const extension=smooth((elapsed-.27)/(releaseAt-.27));
   const passDir=()=>forward().multiplyScalar(.96).add(v(0,.12,0)).normalize();
   if(elapsed<releaseAt){
    target=grasp(local(0,.745+.035*extension,.235+.115*extension),passDir(),false,true);
    release=target.clone();contact=true;phaseName='hold';
   }else{
    if(!release)release=grasp(local(0,.78,.35),passDir(),false,true);
    const t=elapsed-releaseAt,heading=v(0,0,1).applyAxisAngle(axisY,turn);
    const vel=heading.clone().multiplyScalar(1.55);vel.y=.5*gravity*flight;
    const hit=(vel.y+Math.sqrt(vel.y**2+2*gravity*(release.y-radius)))/gravity;
    target=release.clone().addScaledVector(vel,Math.min(t,hit));target.y-=.5*gravity*Math.min(t,hit)**2;
    if(t>=hit){let d=t-hit,up=(gravity*hit-vel.y)*.46;target.addScaledVector(heading,.22*(1-Math.exp(-d*4)));
     for(let n=0;n<5;n++){const period=2*up/gravity;if(d<=period){target.y=radius+up*d-.5*gravity*d*d;break;}d-=period;up*=.46;target.y=radius;}}
    const follow=smooth(t/.16),relax=smooth((t-.18)/.77);
    const dir=forward().multiplyScalar(1-.85*relax).add(v(0,.12-.93*relax,0)).normalize();
    for(let i=0;i<2;i++){const sign=i===0?-1:1;reach(arms[i],local(sign*(.105+.04*follow+.055*relax),.78-.28*relax,.35+.012*follow-.22*relax),dir,true);}
    phaseName=t<hit?'pass-flight':'pass-rebound';
   }
  }else{
   const flight=.52,endpoint=v(.60,.73,.22),rest=local(0,.72,.25);
   if(elapsed<flight){const t=elapsed,vel=rest.clone().sub(endpoint).multiplyScalar(1/flight);vel.y+=gravity*flight/2;target=endpoint.clone().addScaledVector(vel,t);target.y-=.5*gravity*t*t;reach(arms[0],rest.clone().add(v(-radius,0,0)),forward());reach(arms[1],rest.clone().add(v(radius,0,0)),forward());phaseName='incoming';}
   else{target=grasp(local(0,.72-.06*smooth((elapsed-flight)/.22),.25-.05*smooth((elapsed-flight)/.22)),forward());contact=true;phaseName='caught';}
  }
  if(contact&&mode==='dribble')s.host.dataset.l3dContactError=Math.abs(palm(arms[0]).distanceTo(target)-radius).toFixed(4);
  if(!contact)s.host.dataset.l3dContactError='';
  target.y=Math.max(radius,target.y);ball.position.copy(target);if(!contact){ball.rotation.x+=dt*(mode==='shoot'?-7.1:mode==='dribble'?3.4:4.4);ball.rotation.z+=dt*(mode==='shoot'?.35:1.6);}
  ball.visible=true;shadow.position.x=target.x;shadow.position.z=target.z;shadow.material.opacity=.24/(1+target.y*1.5);
  s.host.dataset.l3dContact=String(contact);s.host.dataset.l3dPhase=phaseName;s.host.dataset.l3dHeading=s.root.rotation.y.toFixed(3);s.host.dataset.l3dBallRadius=String(radius);
  s.host.dataset.l3dBallY=target.y.toFixed(3);
 };
 return {reattach,tick,cancel,start:setMode,blinkNow(){blinkAt=s.elapsed;nextBlink=s.elapsed+3.3;},active:()=>!!mode,reduce(){cancel();for(const [m,i] of eyeTargets)m.morphTargetInfluences[i]=0;if(controls)for(const b of controls.querySelectorAll('button'))b.disabled=true;},dispose(){controls?.remove();if(pointerHost){pointerHost.removeEventListener('pointermove',pointer);pointerHost.removeEventListener('pointerleave',leave)}props.removeFromParent();props.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});}};
}

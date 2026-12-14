/* Sonic World - Inside the machine: hall, lenses, beams, river of light
   (source: Sonic_World_v13.html, script lines 623-710) */
// ---- INSIDE THE MACHINE: brass hall, pipes, gears, rails, the sieve arm ----
var holdP=-1,tourPending=false,onPipEnd=null;const dvu=[];let gt=0;
dv.add(new T.Mesh(new T.SphereGeometry(95,24,12),new T.MeshBasicMaterial({color:0x050f0e,side:T.BackSide,fog:false})));
const mtl=(c,e,i,r)=>new T.MeshStandardMaterial({color:c,roughness:r==null?.5:r,metalness:.55,emissive:e||0,emissiveIntensity:i||0,fog:false}),brass=mtl(0xb98a3a,0x3a2608,.3),steel=mtl(0x2b3d3b),dark=mtl(0x14201f);
const ab=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);dv.add(o);return o},
 ac2=(r1,r2,h,m,x,y,z,rx,rz)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,20),m);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;dv.add(o);return o};
ab(150,44,1,steel,0,11,-14);ab(150,1,70,dark,0,-.5,10);ab(150,1,70,steel,0,26,10);ab(1,44,70,steel,-72,11,10);ab(1,44,70,steel,72,11,10);
for(let i=-6;i<=6;i++)ab(.9,44,.7,brass,i*11,11,-13.4);
[4,9,19,23].forEach((y,k)=>{ac2(.5,.5,150,k%2?brass:mtl(0x3a7a72,0x2fbf9a,.5),0,y,-13,0,Math.PI/2);for(let i=-6;i<=6;i++)ac2(.8,.8,.5,brass,i*11+5.5,y,-13,0,Math.PI/2)});
{const g=new T.GridHelper(150,75,0x6a5a2a,0x23261f);g.material.fog=false;g.position.y=.02;dv.add(g)}
const GEARS=[[-38,14,3.2,1],[36,8,4.6,-1],[-12,22,2.6,-1],[16,18,3.6,1],[56,18,2.8,-1]].map(([x,y,r,d])=>{const g=new T.Group();g.position.set(x,y,-12.4);dv.add(g);const b=new T.Mesh(new T.CylinderGeometry(r,r,.8,24),brass);b.rotation.x=Math.PI/2;g.add(b);
 const n=Math.round(r*4);for(let i=0;i<n;i++){const a=i/n*6.283,t=new T.Mesh(new T.BoxGeometry(.7,.9,.8),brass);t.position.set(Math.cos(a)*(r+.3),Math.sin(a)*(r+.3),0);t.rotation.z=a;g.add(t)}
 const h=new T.Mesh(new T.CylinderGeometry(r*.3,r*.3,1,12),dark);h.rotation.x=Math.PI/2;g.add(h);return[g,d,r]});
dvu.push((t,dt)=>{gt+=dt*(playing&&holdP<0?.6:.15);GEARS.forEach(([g,d,r])=>g.rotation.z=d*gt*3/r)});
[0,ZO].forEach(z=>{ab(66,.16,1.1,brass,0,B0,z);ab(66,.06,.4,mtl(0x1a6a60,0x2fe0c0,1),0,B0+.1,z);for(let i=-6;i<=6;i++)ac2(.14,.18,B0,brass,i*5.4,B0/2,z)});
ac2(1.4,.5,2.4,brass,-34.6,B0,0,0,Math.PI/2);ac2(.5,1.4,2.4,brass,34.6,B0,ZO,0,Math.PI/2);        // intake funnel, outlet horn
ab(140,.6,.9,brass,0,24,0);
const car=new T.Group();car.position.set(0,24,0);dv.add(car);car.add(new T.Mesh(new T.BoxGeometry(2.2,1.2,1.6),brass));
{const r=new T.Mesh(new T.CylinderGeometry(.14,.14,1,10),brass);r.scale.y=14.3;r.position.y=-7.75;car.add(r)}
const bar=new T.Mesh(new T.BoxGeometry(1,.22,.5),brass);bar.position.y=-14.9;car.add(bar);                // the sieve arm: its bar holds the cloud row
[-26,0,26].forEach(x=>{ac2(.06,.06,4,dark,x,24,4);ac2(.2,1.1,.9,brass,x,21.6,4);const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffd79a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.scale.setScalar(7);s.position.set(x,21,4);dv.add(s);const L=new T.PointLight(0xffd9a0,.5,45);L.position.set(x,20,4);dv.add(L)});
const steam=[-30,-12,14,32].map((x,i)=>[puff(dv,0xdfeeee,x,1.2,-9,5,.12),i]);
dvu.push(t=>steam.forEach(([s,i])=>{const q=(t*.35+i*.25)%1;s.position.y=1.2+q*7;s.material.opacity=.14*Math.sin(q*Math.PI)}));
ab(40,10.6,.4,dark,0,13.5,-9.6);[[0,18.9,40,.3],[0,8.1,40,.3],[-20,13.5,.3,10.6],[20,13.5,.3,10.6]].forEach(([x,y,w,h])=>ab(w,h,.6,brass,x,y,-9.4));   // the machine's monitor
const hous=new T.Mesh(new T.SphereGeometry(.7,16,12),new T.MeshStandardMaterial({color:0xcfeeff,transparent:true,opacity:.2,roughness:.1,fog:false,depthWrite:false})),hring=new T.Mesh(new T.TorusGeometry(.7,.06,8,20),brass);dv.add(hous);dv.add(hring);

function fillIn(){for(let m=0;m<NX;m++){setP(rin,m,smp(WIN,m));rin.setColorAt(m,cc.copy(cr).lerp(hot,Math.min(1,Math.abs(smp(WIN,m)-smp(WCL,m))/[.35,.2,.3,.35][WI])));rout.setColorAt(m,mint);hideP(rout,m)}
rin.instanceColor.needsUpdate=rout.instanceColor.needsUpdate=true}fillIn();
// lenses (the kernel, one glowing cloud per tap) + beams
const lens=[],bA=[],bB=[],mkBeam=c=>{const m=new T.Mesh(new T.CylinderGeometry(1,1,1,6,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));dv.add(m);return m};
const spr=c=>{const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));dv.add(s);return s};
function beam(m,a,b,r,o,c){m.visible=o>.01;if(!m.visible)return;vd.subVectors(b,a);const L=vd.length();m.position.copy(a).addScaledVector(vd,.5);m.quaternion.setFromUnitVectors(UP,vd.normalize());m.scale.set(r,L,r);m.material.opacity=o;if(c)m.material.color.setHex(c)}
for(let i=0;i<KM;i++){lens.push(spr(0xffc83a));bA.push(mkBeam(0xfff3d6));bB.push(mkBeam(0xffc83a))}
const bD=mkBeam(0x6fffd0),Msp=spr(0xffffff);
// the river of light: the whole clip, noisy (gold) and filtered (teal)
const river=(c,y)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(RC*6),3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:c,fog:false}));l.frustumCulled=false;dv.add(l);return[g,y]};
function fillR([g,y],a){const p=g.attributes.position.array;for(let c=0;c<RC;c++){let lo=1,hi=-1;for(let i=Math.floor(c*LEN/RC);i<Math.floor((c+1)*LEN/RC);i++){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i])}const x=-RX+c/RC*2*RX;p.set([x,y+lo*2.2,-8,x,y+hi*2.2,-8],c*6)}g.attributes.position.needsUpdate=true}
const rvN=river(0xffc83a,11),rvF=river(0x6fffd0,16);fillR(rvN,WIN);
const head=new T.Mesh(new T.PlaneGeometry(.12,10),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false,fog:false}));head.position.set(0,13.5,-8);head.visible=false;dv.add(head);
const mark=new T.Mesh(new T.OctahedronGeometry(.35,0),new T.MeshBasicMaterial({color:0xfff3d6,fog:false}));mark.position.set(-RX+S0/LEN*2*RX,8.2,-8);dv.add(mark);
// state
let dSig=2,dH,dR,dY,dBuf,nBuf,stepN=0,stepT=0,playing=true,spd=1,done=false,over=false,dphase='off',dmt=0,camX=0,ok=false,shown=-1,restored=false,dl=0,src=null,pt0=0,mx=[0,0];
const mkBuf=a=>{if(!ac)return null;const b=ac.createBuffer(1,LEN,SR);b.copyToChannel(Float32Array.from(a),0);return b};
function play(b){unlock();if(!b)return;if(src)try{src.stop()}catch(e){}src=ac.createBufferSource();src.buffer=b;src.connect(mgBus.music);src.start();pt0=ac.currentTime}
function meters(){mx=metrics(dY);ok=mx[0]>=TH()&&mx[1]>=TH();[['m1',0],['m2',1]].forEach(([id,k])=>{const b=$(id).firstChild;b.style.width=mx[k]*100+'%';b.style.background=mx[k]>=TH()?'#7dffb0':'#f0b64a'})}
function restart(){stepN=nA;stepT=0;done=false;shown=-1;for(let m=0;m<NX;m++)hideP(rout,m);if(dTap)for(let m=0;m<nA;m++)setP(rout,m,smp(dY,m));rin.material.opacity=1;rout.material.opacity=1}
function setKer(s){dTap=null;kOff=0;lens.forEach(L=>L.material.color.setHex(0xffc83a));if(WI===3){dH=echoRemovalKernel(BD,BA,2);dSig=BD;dTap=[[0,1],[BDP,-BA]]}else if(WI===2){ringHz=dSig=Math.min(6000,Math.max(500,Math.round(s/50)*50));dH=nth(ringHz)}else if(WI){dSig=Math.min(6,Math.max(0,Math.round(s)));dH=hk(dSig)}else{dSig=Math.min(8,Math.max(.5,s));dH=gk(dSig)}if(dTap){dR=0;nA=BDP+3;nB=NX-1;kLen=BDP+1;kOff=BDP*PS/2;dY=convZ(WIN,dH).subarray(0,LEN)}else{dR=(dH.length-1)/2;nA=dR;nB=NX-1-dR;kLen=dH.length;dY=conv(WIN,dH).subarray(dR,dR+LEN)}dBuf=mkBuf(dY);fillR(rvF,dY);$('sg').textContent=WI===3?'echo '+Math.round(BD/SR*1000)+' ms (2 taps)':WI===2?'ring '+ringHz+' Hz ('+dH.length+' taps)':WI?'boost '+dSig+' ('+dH.length+' taps)':'cloud '+dSig.toFixed(1)+' ('+dH.length+' taps)';meters();restart()}
function say(t,p){lastS=[t,p];$('msg').textContent=fmt(T_(t),p)}
function stageUpdate(t,dt){
 dvu.forEach(f=>f(t,dt));
 if(playing&&!done){stepT+=dt;const T0=1/(2.5*spd);if(stepT>=T0){stepT-=T0;setP(rout,stepN,smp(dY,stepN));tone(220+(stepN-nA)*12,.09,'triangle',.04);if(++stepN>nB){done=true;stepN=nB}}}
 const n=stepN,T0=1/(2.5*spd),pp=done?0:holdP>=0?holdP:Math.min(1,stepT/T0),yv=smp(dY,n);let sum=0;
 vc.set(X(n),MY,0);vo.set(X(n),B0+yv*AM,ZO);
 car.position.x+=(X(n)-car.position.x)*.25;bar.scale.x=kLen*PS+1.2;bar.position.x=-kOff;car.visible=!done;hous.position.copy(vc);hring.position.copy(vc);hous.visible=hring.visible=!done;
 for(let i=0;i<KM;i++){
  if(i>=(dTap?dTap.length:dH.length)||done){lens[i].visible=false;bA[i].visible=false;bB[i].visible=false;continue}
  const m=dTap?n-dTap[i][0]:n+i-dR,w=dTap?dTap[i][1]:dH[i];
  if(m<0){lens[i].visible=false;bA[i].visible=false;bB[i].visible=false;continue}
  const xv=smp(WIN,m),pr=w*xv;sum+=pr;
  va.set(X(m),B0+xv*AM,0);vb.set(X(m),LY,0);const L=lens[i];L.visible=true;L.position.copy(vb);L.scale.setScalar(.4+Math.abs(dTap?w:w/dH[dR])*1.7);if(dTap)L.material.color.setHex(w>=0?0xffc83a:0x6fc8ff);
  beam(bA[i],va,vb,.025,Math.min(1,pp*4)*.6);beam(bB[i],vb,vc,.03+Math.abs(pr)*1.3,Math.min(1,Math.max(0,(pp-.25)*4))*.85,pr>=0?0xffc83a:0x6fc8ff)}
 const g=done?0:Math.min(1,Math.max(0,(pp-.3)*4));Msp.visible=!done;Msp.position.copy(vc);Msp.scale.setScalar(.6+Math.abs(sum)*3*g);Msp.material.opacity=g;
 beam(bD,vc,vo,.07,done?0:Math.min(1,Math.max(0,(pp-.5)*4))*.9);
 if(!done)setP(rout,n,yv*Math.min(1,Math.max(0,(pp-.55)*3)));
 if(done){rin.material.opacity=.3;if(shown!==-2){shown=-2;say(['Done! Look how the new pillars are smoother than the noisy ones.','Done! Look how the new pillars are sharper and sparkle again.','Done! Look how the new pillars lost the steady zigzag but kept the tune.','Done! Look how the new pillars lost the echoes and only the bell is left.'][WI]);if(ok&&!restored&&!WI)restore()}}
 else if(n!==shown){shown=n;if(dTap)say('Step {n}: the bell now and the bell a moment ago send light through the lenses, it all adds up into ONE new pillar.',{n:n-nA+1});else say('Step {n}: {k} pillars send light through the cloud, it all adds up into ONE new pillar.',{n:n-dR+1,k:dH.length})}
 const ph=ac&&src?(ac.currentTime-pt0)/(LEN/SR):-1;head.visible=ph>=0&&ph<=1;head.position.x=-RX+ph*2*RX}
function restore(){restored=true;islands[0].children.forEach(o=>{if(o.isSprite&&(o.userData.oc||o.material.color.getHex())===0x1d2a2a){if(o.userData.so==null)o.userData.so=o.material.opacity;o.material.opacity=.08}if(o.isPoints&&o.material.size===.5&&(o.userData.oc||o.material.color.getHex())===0xfff2a0)o.visible=false});chime([523,659,784,1047])}
// camera: fly in, follow the lens, pull back to see the river
function diveCam(){const rp=cam.position.clone(),rq=cam.quaternion.clone();camX+=((over?0:X(stepN)-kOff)-camX)*.05;
 cam.position.set(camX,OY+(over?15:12),over?31:28+kLen*.12);cam.lookAt(camX,OY+(over?5:4.3),over?0:3);
 const sp=cam.position.clone(),sq=cam.quaternion.clone();let k=1;if(dphase==='in')k=eo(Math.min(1,dmt/3));else if(dphase==='out')k=1-eo(Math.min(1,dmt/1.6));
 cam.position.lerpVectors(rp,sp,k);cam.position.y+=Math.sin(k*Math.PI)*8;cam.quaternion.copy(rq).slerp(sq,k)}
function diveTick(t){const dt=Math.min(.1,t-dl);dl=t;if(!diving)return;dmt+=dt;dv.visible=true;
 if(dphase==='in'&&dmt>3){dphase='stage';if(tourPending){tourPending=false;onPipEnd=()=>{if(diving&&dphase==='stage'){dphase='out';dmt=0;holdP=-1;over=false;playing=false}};pipStart([PAGES3,PAGES3H,PAGES3F,PAGES3E][WI],false)}}
 if(dphase==='out'&&dmt>1.6){diving=false;dphase='off';dv.visible=false;document.body.classList.remove('dive');if(fromWork){fromWork=false;startWork(true);return}visit(WI);return}
 stageUpdate(t,dt)}
function startDive(){unlock();if(!dH)setKer(3);diving=true;dphase='in';dmt=0;camX=X(nA)-kOff;document.body.classList.add('dive');restart();say(['Dive in! Every pillar is one real sample of the noisy drum.','Dive in! Every pillar is one real sample of the dull harp.','Dive in! Every pillar is one real sample of the whistling pipes.','Dive in! Every pillar is one real sample of the echoing bell, picked every little while.'][WI])}
$('dive').onclick=startDive;
$('bPlay').onclick=()=>{if(done)restart();playing=!playing;$('bPlay').textContent=T_(playing?'\u275A\u275A PAUSE':'\u25B6 PLAY')};
$('bStep').onclick=()=>{playing=false;$('bPlay').textContent=T_('\u25B6 PLAY');if(done)restart();stepT=1/(2.5*spd)}
$('bSpd').onclick=()=>{spd=spd>=4?.5:spd*2;$('bSpd').textContent='SPEED \u00D7'+spd};
$('bMinus').onclick=()=>setKer(dSig-[.5,1,300,0][WI]);$('bPlus').onclick=()=>setKer(dSig+[.5,1,300,0][WI]);
$('bView').onclick=()=>{over=!over;$('bView').textContent=T_(over?'ZOOM IN':'PULL BACK')};
$('bOrig').onclick=()=>{if(!nBuf)nBuf=mkBuf(noisy);play(nBuf)};$('bFilt').onclick=()=>play(dBuf);
$('bExit').onclick=()=>{if(dphase==='stage'){dphase='out';dmt=0;if(src)try{src.stop()}catch(e){}}};
setKer(3);


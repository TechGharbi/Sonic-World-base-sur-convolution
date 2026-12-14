/* Sonic World - Echo island and echo map
   (source: Sonic_World_v13.html, script lines 1005-1066) */
// ===== ECHO ISLAND (the Bell): a mint amphitheatre of cliffs at dawn; echo rings ripple out and the mist lifts once the echoes are gone =====
const E3=new T.Group();iw.add(E3);E3.visible=false;const STN=[];
{const rb=(()=>{let a=33;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})(),
 H4=new T.Color(0xbdeedd),BC=[0x5f8f86,0x4c7a74,0x6fa59a,0x3f6a66,0x7fb8a8],BX=[-5.3,-1.4],
 gt=(x,z)=>{const d=Math.hypot(x,z),m=sstep(1,2.3,Math.hypot(x/14,(z-1)/11));return(Math.sin(x*.06+1)*Math.cos(z*.05)*2+Math.sin(x*.12+z*.08))*m+sstep(46,80,Math.hypot(x*.85,z+8))*(24+10*Math.sin(Math.atan2(z,x)*4+d*.03))},
 LM=(c,e,ei)=>new T.MeshStandardMaterial({color:c,emissive:e||0,emissiveIntensity:ei||0,flatShading:true,roughness:.9,fog:false});
 {const c=document.createElement('canvas');c.width=2;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
  [[0,'#06141f'],[.3,'#0f4550'],[.45,'#3a9a92'],[.49,'#a8e8d0'],[.5,'#bdeedd'],[1,'#bdeedd']].forEach(([o,k])=>gr.addColorStop(o,k));g.fillStyle=gr;g.fillRect(0,0,2,256);
  E3.add(new T.Mesh(new T.SphereGeometry(420,24,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.BackSide,fog:false})))}
 const sn=new T.Mesh(new T.SphereGeometry(16,24,16),new T.MeshBasicMaterial({color:0xf4fff0,fog:false}));sn.position.set(-60,26,-290);E3.add(sn);
 const sh=new T.Sprite(new T.SpriteMaterial({map:glow,color:0x9fffd0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));sh.scale.setScalar(150);sh.position.copy(sn.position);E3.add(sh);
 {const g=new T.PlaneGeometry(520,520,110,110);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=gt(x,z);p.setY(i,h);c.setHex(h<1.5?0x4a9a62:h<4?0x5aa872:BC[Math.floor(h/2.4)%5]);c.lerp(H4,sstep(80,250,Math.hypot(x,z)));col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();E3.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,fog:false})))}
 {const TN=160,fo=new T.InstancedMesh(new T.ConeGeometry(1.4,3.4,6),LM(0xffffff),TN),tk=new T.InstancedMesh(new T.CylinderGeometry(.18,.24,1.2,5),LM(0x5a4a34),TN),o3=new T.Object3D(),c=new T.Color(),G=[0x2a7a52,0x35906a,0x2a6a56];let n=0;
  for(let i=0;n<TN&&i<3000;i++){const a=rb()*6.283,r=18+rb()*70,x=Math.cos(a)*r,z=Math.sin(a)*r,h=gt(x,z);if(h<-.3||h>12||z>7||Math.hypot(x/15,(z-1)/12)<1.4)continue;const s=.6+rb()*.8;
   o3.position.set(x,h+.6*s,z);o3.scale.setScalar(s);o3.updateMatrix();tk.setMatrixAt(n,o3.matrix);o3.position.set(x,h+2.8*s,z);o3.updateMatrix();fo.setMatrixAt(n,o3.matrix);fo.setColorAt(n,c.setHex(G[n%3]).lerp(H4,sstep(40,110,r)*.5));n++}
  fo.count=tk.count=n;E3.add(fo,tk)}
 // the echo stones: a horseshoe of slabs; each one lights up when an echo ring reaches it
 for(let i=0;i<10;i++){const a=Math.PI+.15+i*(Math.PI-.3)/9,x=Math.cos(a)*16,z=1+Math.sin(a)*13,h=3.6+rb()*2.4,st=ad(E3,bx(1.1,h,.9,LM(0x3f6a66)),x,h/2,z);st.rotation.y=-a+Math.PI/2;
  const gl=ad(E3,bx(1.14,.16,.94,LM(0xbfffe0,0x7dffb0,1)),x,h*.72,z);gl.rotation.y=st.rotation.y;STN.push([gl,Math.hypot(x-BX[0],z-BX[1])])}
 const pd=new T.Mesh(new T.CircleGeometry(5.5,40),new T.MeshStandardMaterial({color:0x8ff0d8,emissive:0x2fbf9a,emissiveIntensity:.3,transparent:true,opacity:.9,roughness:.1,fog:false}));pd.rotation.x=-Math.PI/2;pd.position.set(-12,.06,6);E3.add(pd);
 ad(E3,new T.Mesh(new T.TorusGeometry(5.6,.18,6,40),LM(0x5f8f86)),-12,.1,6).rotation.x=Math.PI/2;
 [[-1.2,6.6],[8,5.8]].forEach(([x,z])=>{ad(E3,bx(.12,2.2,.12,wood),x,1.1,z);ad(E3,bx(.4,.5,.4,mat(0xd8ffe8,0x7dffb0,1)),x,2.35,z);const l=new T.Sprite(new T.SpriteMaterial({map:glow,color:0x7dffb0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));l.scale.setScalar(2.2);l.position.set(x,2.35,z);E3.add(l)});
 ad(E3,bx(.14,1.6,.14,wood),-1.6,.8,6.7);{const sp4=plate(['ECHO ISLAND'],2.2,1.1);sp4.position.set(-1.6,2.1,6.78);E3.add(sp4)}
 ad(E3,cy(2.6,2.9,.3,LM(0x4c7a74),24),BX[0],.15,BX[1]);ad(E3,new T.Mesh(new T.TorusGeometry(2.75,.06,6,36),glowMat(0x7dffb0,.9)),BX[0],.34,BX[1]).rotation.x=Math.PI/2;
 const bg=new T.Group();bg.position.set(BX[0],.3,BX[1]);bg.scale.setScalar(.85);E3.add(bg);INST[3](bg,wu);notes(bg,wu,0x7dffb0);
 const ms=[];for(let i=0;i<26;i++){const a=rb()*6.283,r=10+rb()*45;ms.push([puff(E3,0x9fe8d0,Math.cos(a)*r,.8+rb()*3,6-Math.abs(Math.sin(a))*r,12+rb()*12,.5),rb()*6])}
 const MN=60,mp=new Float32Array(MN*3),mq=new T.BufferGeometry();mq.setAttribute('position',new T.BufferAttribute(mp,3));const mm=new T.PointsMaterial({size:.4,map:glow,color:0xbfffe0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:0}),mpt=new T.Points(mq,mm);mpt.frustumCulled=false;E3.add(mpt);
 const L3=new T.PointLight(0x9fffd0,.5,60);L3.position.set(0,12,6);E3.add(L3);
 // echo rings: one ring is born at every real attack in the sound you are hearing (the strike, then each echo)
 const RG=[0,1,2,3,4,5].map(()=>{const r=ad(E3,new T.Mesh(new T.RingGeometry(.92,1,56),glowMat(0xa8ffd0,0)),BX[0],.45,BX[1]);r.rotation.x=-Math.PI/2;r.userData={age:9,o:0};return r});
 const onsets=a=>{if(a._on)return a._on;const B=441,e=[],o=[];let pk=0;for(let j=0;j*B<LEN;j++){let s=0;for(let i=j*B;i<Math.min(LEN,(j+1)*B);i++)s+=a[i]*a[i];e.push(Math.sqrt(s/B));pk=Math.max(pk,e[j])}
  for(let j=1;j<e.length;j++)if(e[j]>1.5*e[j-1]&&e[j]>.12*pk)o.push([j*B/SR,Math.min(1,e[j]/pk)]);return a._on=o};
 let rgT=0,rgI=0,rgP=-.001;
 wu.push(t=>{const k=wa,dt=Math.min(.1,t-rgT);rgT=t;
  const hs=wMode==='goal'?WCL:wMode==='orig'?WIN:fsel<0?WIN:wY,ph=wSrc&&ac&&WI===3?(ac.currentTime-wPt)%(LEN/SR):-1;
  if(ph>=0){if(rgP>ph)rgP=-.001;onsets(hs).forEach(([ot,s])=>{if(ot>rgP&&ot<=ph){const r=RG[rgI++%RG.length];r.userData.age=0;r.userData.o=s}});rgP=ph}else rgP=-.001;
  RG.forEach(r=>{const u=r.userData;u.age+=dt;const p=u.age/2.2;r.visible=p<1;r.scale.setScalar(2.6+u.age*9);r.material.opacity=Math.max(0,1-p)*u.o*(.35+.65*k)});
  STN.forEach(([g,d])=>{let b=0;RG.forEach(r=>{const u=r.userData;if(u.age<2.2){const q=(2.6+u.age*9-d)/2;b+=Math.exp(-q*q)*u.o}});g.material.emissiveIntensity=.15+.5*k+1.6*Math.min(1,b)});
  ms.forEach(([m,p2])=>{m.material.opacity=.03+(1-k)*.3;m.position.x+=Math.sin(t*.2+p2)*.004});mm.opacity=k;mpt.visible=k>.05;L3.intensity=.3+.7*k;sh.scale.setScalar(150+60*k);pd.material.emissiveIntensity=.3+.8*k;
  for(let i=0;i<MN;i++){const a=i*2.4+t*.5,r=1+(i%7)*.55;mp.set([BX[0]+Math.cos(a)*r,.6+(t*.5+i*.37)%7,BX[1]+Math.sin(a)*r],i*3)}mq.attributes.position.needsUpdate=true})}
// ---- Pip on Echo Island ----
const PAGESE=[
['Welcome to *Echo Island*! This is the *Echo Bell*. Listen: it rings, and then it rings again, and again!','sad'],
['That is an *echo*: a quieter copy of the sound that comes back a little late. See the glowing rings spreading out? Each ring is the bell being heard.','happy'],
['Look at the *echo map* on the left. Time goes sideways. The first bump is the real strike, and the smaller bumps after it are the echoes!','happy'],
['The echoes always come back after the same wait. Drag the *golden line* onto the first echo to measure the wait.','happy'],
['Tap the Sound Machine and pick the filter that removes sounds that repeat. Careful: smoothing the bell will not erase its echo!','wow']];
// ---- the echo map: the real waveform of the sound you hear, plus the golden line that measures the wait ----
var eCur=null,eCol='#ffd070';
function emapDraw(){const c=$('emapC'),g=c.getContext('2d'),W=c.width,H=c.height,y=eCur,sc=H/2/.9;g.fillStyle='#06141a';g.fillRect(0,0,W,H);g.fillStyle='#103038';g.fillRect(0,H/2-.5,W,1);g.fillStyle=eCol;
 for(let x=0;x<W;x++){let lo=0,hi=0;for(let i=Math.floor(x/W*SR);i<Math.floor((x+1)/W*SR)&&i<LEN;i++){lo=Math.min(lo,y[i]);hi=Math.max(hi,y[i])}g.fillRect(x,H/2-hi*sc,1,Math.max(1,(hi-lo)*sc))}
 const a=BT0*W,b=(BT0+gapS/SR)*W;g.fillStyle='#ffe27a';g.fillRect(a,H-7,Math.max(1,b-a),2);g.fillRect(a,H-12,2,12)}
function emapUpdate(){if(WI!==3)return;const goal=wMode==='goal',bf=wMode==='orig'||(fsel<0&&!goal),y=goal?WCL:bf?WIN:fy[fsel];if(!y)return;eCur=y;eCol=bf?'#ffd070':'#7dffb0';emapDraw();
 $('emapN').textContent=goal?T_('ECHO MAP: GOAL'):bf?T_('ECHO MAP: BEFORE'):T_('ECHO MAP: AFTER')}
function gapUI(){if(WI!==3)return;$('eline').style.left=(BT0+gapS/SR)*100+'%';$('eGap').textContent=Math.round(gapS/SR*1000)+' ms';if(eCur)emapDraw()}
function gapApply(){if(WI!==3||!inWork)return;gapUI();delete fy[3];if(fsel===3){fsel=-1;sel(3)}else emapUpdate()}
PLATES.push(emapUpdate);
{const sb=$('emapB');let dr=false,rt=0;const mv=e=>{const r=sb.getBoundingClientRect(),ms=Math.round(((e.clientX-r.left)/r.width-BT0)*200)*5;gapS=Math.round(Math.max(40,Math.min(600,ms))*SR/1000);gapUI()};
 sb.addEventListener('pointerdown',e=>{if(!inWork)return;dr=true;sb.setPointerCapture(e.pointerId);mv(e)});sb.addEventListener('pointermove',e=>{if(dr)mv(e)});sb.addEventListener('pointerup',()=>{if(dr){dr=false;gapApply()}});
 const nd=d=>{gapS=Math.max(Math.round(.04*SR),Math.min(Math.round(.6*SR),gapS+Math.round(d*SR/1000)));gapUI();clearTimeout(rt);rt=setTimeout(gapApply,350)};$('eLt').onclick=()=>nd(-10);$('eRt').onclick=()=>nd(10)}

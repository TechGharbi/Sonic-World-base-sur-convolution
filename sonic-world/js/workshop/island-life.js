/* Sonic World - Workshop: flowers, camp, Pip on island, storm and confetti
   (source: Sonic_World_v13.html, script lines 826-892) */
// ---- life on the island: flowers, grass, mushrooms, rocks, lanterns, signpost, friends, fireflies ----
const FLW=[];
const okp=(x,z)=>x*x/169+(z-1)*(z-1)/100<1&&Math.hypot(x+4.6,z+1.4)>3.2&&!(x>-2.8&&x<9.2&&z>-1.8&&z<6.6);
const spot=()=>{for(let k=0;k<60;k++){const x=(rnd()*2-1)*13,z=1+(rnd()*2-1)*10;if(okp(x,z))return[x,z]}return[-7,-3]};
{const o3=new T.Object3D(),fl=new T.InstancedMesh(new T.IcosahedronGeometry(.075,0),mat(0xffffff),150),sm=new T.InstancedMesh(new T.CylinderGeometry(.02,.02,.3,5),mat(0x2f8a3a),150),gr=new T.InstancedMesh(new T.ConeGeometry(.07,.8,4),mat(0x3a6a34),420),FC=[0xe8e0c8,0xd9c27a,0xb7a6d6,0xc98a8a,0xe8e0c8].map(c=>new T.Color(c));
 for(let i=0;i<150;i++){const[x,z]=spot();o3.scale.setScalar(.8+rnd()*.6);o3.position.set(x,.3,z);o3.updateMatrix();fl.setMatrixAt(i,o3.matrix);fl.setColorAt(i,FC[i%5]);o3.position.set(x,.14,z);o3.updateMatrix();sm.setMatrixAt(i,o3.matrix)}
 for(let i=0;i<420;i++){const[x,z]=spot();o3.position.set(x,.38,z);o3.rotation.y=rnd()*6;o3.scale.setScalar(.7+rnd()*.8);o3.updateMatrix();gr.setMatrixAt(i,o3.matrix)}
 iw.add(fl,sm,gr);FLW.push(fl,sm)}
for(let i=0;i<0;i++){const[x,z]=spot(),g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(.8+rnd()*.6);ad(g,cy(.09,.12,.35,mat(0xfff0d0),8),0,.17,0);ad(g,new T.Mesh(new T.SphereGeometry(.3,10,6,0,6.283,0,1.57),mat(0xd9453a)),0,.33,0);iw.add(g)}
for(let i=0;i<8;i++){const[x,z]=spot();ad(iw,new T.Mesh(new T.IcosahedronGeometry(.3+rnd()*.35,0),mat(0x6e7068)),x,.15,z)}
[[-.4,6.4],[7.2,5.6]].forEach(([x,z])=>{ad(iw,bx(.12,2.2,.12,wood),x,1.1,z);ad(iw,bx(.4,.5,.4,mat(0xffe08a,0xffc040,1)),x,2.35,z);const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffc860,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.scale.setScalar(2.2);s.position.set(x,2.35,z);iw.add(s)});
ad(iw,bx(.14,1.6,.14,wood),-1.6,.8,6.7);{const sp2=plate(['NOISY','ISLAND'],2.2,1.1);sp2.position.set(-1.6,2.1,6.78);iw.add(sp2)}
// ---- a lived-in camp: stepping stones, crates, barrel, fence, campfire ----
for(let i=0;i<14;i++){const t=i/13,o=ad(iw,cy(.4+rnd()*.25,.45+rnd()*.25,.07,mat(0x7c7a70),9),-4.4+t*4.6+Math.sin(i*2.1)*.3,.04,4.3+Math.sin(t*3.1)*1.1+t*1.4);o.rotation.y=rnd()*3}
[[-9.2,.45,-1.6,.9],[-8.1,.45,-1.9,.9],[-8.7,1.35,-1.7,.9]].forEach(([x,y,z,s])=>{ad(iw,bx(s,s,s,mat(0x7a5a38)),x,y,z).rotation.y=rnd()*.6});
ad(iw,cy(.42,.42,.95,mat(0x6a4a2a),14),-8.4,.47,.3);[.25,.7].forEach(y=>ad(iw,new T.Mesh(new T.TorusGeometry(.43,.03,5,14),mat(0x2a2a2a)),-8.4,y,.3).rotation.x=Math.PI/2);
for(let i=0;i<7;i++){const x=-13+i*1.7;ad(iw,cy(.07,.09,1.2,wood,6),x,.6,-6.5);if(i<6)[.45,.9].forEach(y=>ad(iw,bx(1.7,.08,.06,wood),x+.85,y,-6.5))}
const FX=-7.6,FZ=5.4;for(let i=0;i<8;i++){const a=i/8*6.283;ad(iw,new T.Mesh(new T.IcosahedronGeometry(.2,0),mat(0x6e7068)),FX+Math.cos(a)*.7,.1,FZ+Math.sin(a)*.7)}
[0,1,2].forEach(i=>{const l=ad(iw,cy(.09,.09,.9,wood,6),FX,.18,FZ);l.rotation.z=Math.PI/2;l.rotation.y=i*1.05});
const fire=[0xff9a3a,0xffc860,0xff6a2a].map((c,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.position.set(FX+(i-1)*.15,.6,FZ);iw.add(s);return s});
const fireL=new T.PointLight(0xff9a50,0,14);fireL.position.set(FX,1.2,FZ);iw.add(fireL);
wu.push(t=>{const k=Math.max(0,(wa-.4)/.6);fire.forEach((s,i)=>{s.scale.setScalar((.9+.35*Math.sin(t*9+i*2)+.2*Math.sin(t*17+i))*(.7+.5*k)*(i===1?1.2:1));s.material.opacity=.15+.85*k});fireL.intensity=k*(1+.3*Math.sin(t*13))});

const FF=40,ffp=new Float32Array(FF*3),ffg=new T.BufferGeometry();ffg.setAttribute('position',new T.BufferAttribute(ffp,3));
const ffs=new T.Points(ffg,new T.PointsMaterial({size:.35,map:glow,color:0xfff2a0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));ffs.frustumCulled=false;iw.add(ffs);
const ffb=Array.from({length:FF},()=>{const a=rnd()*6.283,r=Math.sqrt(rnd())*9;return[Math.cos(a)*r,1+rnd()*5,Math.sin(a)*r,rnd()*6]});
wu.push(t=>{ffb.forEach((b,i)=>ffp.set([b[0]+Math.sin(t*.5+b[3])*.8,b[1]+Math.sin(t*.7+b[3]*2)*.5,b[2]+Math.cos(t*.4+b[3])*.8],i*3));ffg.attributes.position.needsUpdate=true});
// ---- Pip guides you on this island ----
var pipSeen=[false,false,false,false];
const PAGES2=[
['This is *Noisy Island*! See the Great Drum? It sounds all fuzzy and hissy...','sad'],
['Every sound has a clean version. Press the green *GOAL* button on the front console to hear how it SHOULD sound.','happy'],
['Now press the red *BEFORE* button. Hear that hiss? That is the problem we must fix!','wow'],
['See the glowing machine? That is the *Sound Machine*. Tap it to zoom in and read its signs.','happy'],
['It has *4 filters*. Each one fixes a different problem. Read the signs and ask: what is wrong with this sound?','happy'],
['Tap a glass chamber, or the button under it, to try that filter. Press *RESULT* to hear what comes out.','happy'],
['Pick the wrong filter and the sound gets *WORSE*. No worries, just try another one!','wow'],
['Curious how a filter really works? Press *SEE HOW IT WORKS* and watch it slide along the sound!','happy'],
['Fix the sound and the storm will clear. I believe in you! Press *ASK PIP* if you need me.','happy']];
const PAGESH=[
['Welcome to *Muffled Island*, under the Moon! This is the *Moon Harp*. Hear how dull and sleepy it sounds?','sad'],
['The harp is dull because the *sparkle* is missing: the fast, high wiggles of the sound are gone.','sad'],
['Press the green *GOAL* button to hear how the harp SHOULD sound. Then press the red *BEFORE* button.','happy'],
['Tap the Sound Machine and try the filters. Which one lets the fast, high sparkle come through?','happy'],
['Careful: a smoothing cloud makes it even duller! Think of a gate that only lets fast wiggles pass. I believe in you!','wow']];
const PAGESF=[
['Welcome to *Whistling Island*! These are the *Wind Pipes*. Oh no, listen to that shrill, piercing whistle!','sad'],
['Look at the *sound map* on the left. Time goes sideways and pitch goes up. Do you see the thin *bright line*? That is the whistle!','happy'],
['A whistle is just ONE pitch, played all the time. So we do not need to change the whole sound. We only need to catch that one line.','happy'],
['Tap the Sound Machine and pick the filter that blocks one steady beep. Then drag the *golden ring* onto the bright line!','happy'],
['Press the green *GOAL* button to hear how the pipes SHOULD sound. Careful: a smoothing cloud also dulls the tune!','wow']];
function pipStart(p,r){PG=p;start(r)}
$('hPip').onclick=()=>{if(wph==='stage'&&!talking)pipStart([PAGES2,PAGESH,PAGESF,PAGESE][WI],true)};
// ---- a dying sky: grey clouds, drizzle; flowers and fireflies only when the island lives ----
const gcl=[];for(let i=0;i<16;i++)gcl.push(puff(iw,0x7d8ea3,(rnd()*2-1)*90,22+rnd()*28,-20-rnd()*75,50+rnd()*25,0));
const RN=350,rp=new Float32Array(RN*3),rg=new T.BufferGeometry();for(let i=0;i<RN;i++)rp.set([(rnd()-.5)*50,rnd()*28,(rnd()-.5)*40],i*3);rg.setAttribute('position',new T.BufferAttribute(rp,3));
const rm=new T.PointsMaterial({size:.2,color:0xaac4dd,transparent:true,depthWrite:false,fog:false,opacity:0}),rs=new T.Points(rg,rm);rs.frustumCulled=false;iw.add(rs);let rt=0;
wu.push(t=>{const d=Math.min(.1,t-rt);rt=t;gcl.forEach(c=>c.material.opacity=(1-wa)*.8);rm.opacity=(1-wa)*.55;rs.visible=wa<.98;
 for(let i=0;i<RN;i++){rp[i*3+1]-=16*d;if(rp[i*3+1]<0)rp[i*3+1]=28}rg.attributes.position.needsUpdate=true;FLW.forEach(m=>m.visible=wa>.5);ffs.visible=wa>.6});
// ---- storm, crackle, lightning, confetti ----
const storm=[[-6,12,-3,16],[0,13,-5,20],[6,12,-2,16],[-3,11,3,12],[4,11.5,3,12]].map(([x,y,z,s])=>puff(iw,0x1d2a2a,x,y,z,s,.7));
const lite=new T.PointLight(0xfff2c0,0,50);lite.position.set(0,11,2);iw.add(lite);
const SK=150,skp=new Float32Array(SK*3),skg=new T.BufferGeometry();skg.setAttribute('position',new T.BufferAttribute(skp,3));
const skm=new T.PointsMaterial({size:.45,map:glow,color:0xfff2a0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}),sks=new T.Points(skg,skm);sks.frustumCulled=false;iw.add(sks);
const CF=100,cfp=new Float32Array(CF*3),cfv=new Float32Array(CF*3),cfg=new T.BufferGeometry();cfg.setAttribute('position',new T.BufferAttribute(cfp,3));let cfl=0;
const cfm=new T.PointsMaterial({size:.7,map:glow,color:0xffe07a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:0}),cfs=new T.Points(cfg,cfm);cfs.frustumCulled=false;iw.add(cfs);
function burst(){for(let i=0;i<CF;i++){cfp.set([8.9,3,1.2],i*3);cfv.set([(Math.random()-.3)*7,4+Math.random()*7,(Math.random()-.5)*6],i*3)}cfl=3}

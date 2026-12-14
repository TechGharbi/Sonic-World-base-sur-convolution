/* Sonic World - Finale: fireworks, dancing islands, Pip's farewell
   (source: Sonic_World_v13.html, script lines 1209-1299) */
// ===== FINALE: all four islands healed =====
var finTc=-1,lastBeat=-1,SONGBUF=null,finSrc=null,finG=null,finT0=0,fwT=0;
const FBT=60/112;
function buildSong(){
 // Hyrule-style victory theme: heroic brass melody, harp arpeggios, warm strings, timpani. Every phrase ends by settling on C.
 const NBAR=16,L=Math.round(SR*FBT*4*NBAR),y=new Float32Array(L),hy=new Float32Array(L),TP=6.283185;
 const add=(a,t0,d,fn)=>{const s=Math.round(t0*SR),n=Math.round(d*SR);for(let i=0;i<n&&s+i<L;i++)a[s+i]+=fn(i/SR)};
 const CH={C:[48,[60,64,67]],F:[41,[57,60,65]],G:[43,[59,62,67]],A:[45,[57,60,64]],D:[38,[57,62,65]],B:[46,[58,62,65]],E:[40,[59,64,67]]},
  PR='CFGCADBCFGEAFGCC'.split('');   // C F G C | Am Dm Bb C (the heroic flat-seven) | F G Em Am | F G C C
 const MEL=[
  [[0,67,.75],[.75,72,.25],[1,76,2],[3,74,.5],[3.5,72,.5]],
  [[0,77,1.5],[1.5,76,.5],[2,74,1],[3,72,1]],
  [[0,71,1],[1,74,1],[2,79,1.5],[3.5,77,.5]],
  [[0,76,1.5],[1.5,74,.5],[2,72,2]],
  [[0,69,.5],[.5,72,.5],[1,76,.5],[1.5,81,2.5]],
  [[0,77,1],[1,74,.5],[1.5,77,.5],[2,81,2]],
  [[0,82,1.5],[1.5,79,.5],[2,77,1],[3,74,1]],
  [[0,79,2],[2,76,1],[3,72,1]],
  [[0,72,.5],[.5,77,.5],[1,81,1],[2,84,2]],
  [[0,83,1],[1,79,1],[2,74,1],[3,79,1]],
  [[0,76,.5],[.5,79,.5],[1,83,1],[2,88,2]],
  [[0,84,1],[1,81,1],[2,79,1],[3,76,1]],
  [[0,77,1],[1,81,1],[2,84,2]],
  [[0,83,.75],[.75,84,.25],[1,86,1],[2,86,2]],
  [[0,84,1.5],[1.5,79,.5],[2,76,1],[3,79,1]],
  [[0,84,3.5]]];
 const timp=(a,t,v)=>add(a,t,.55,s=>(Math.sin(TP*(55*s+45*(1-Math.exp(-14*s))/14))*Math.exp(-s*5.5)*.8+(Math.random()*2-1)*Math.exp(-s*70)*.12)*v);
 const BW=[1,.6,.45,.3,.2];
 for(let b=0;b<NBAR;b++){const t0=b*4*FBT,[root,tri]=CH[PR[b]],arr=[tri[0],tri[1],tri[2],tri[0]+12,tri[1]+12,tri[2]+12];
  if(b===0||b===8||b===12||b===15)add(y,t0,2.2,s=>(Math.random()*2-1)*Math.exp(-s*2.4)*.2*Math.min(1,s*40));
  // timpani on 1 and 3, with a rolling build into the end of each phrase
  for(let k=0;k<4;k++){const t=t0+k*FBT;
   if(k%2===0)timp(y,t,k?.8:1);
   if(k===3&&(b===3||b===7||b===11))for(let j=0;j<6;j++)timp(y,t+j*FBT/6,.3+.12*j);
   [0,.5].forEach(o=>add(y,t+o*FBT,.05,s=>(Math.random()*2-1)*Math.exp(-s*75)*(o?.05:.08)))}
  if(b%2===0)add(hy,t0,1.2,s=>Math.sin(TP*mid(96)*s)*Math.exp(-s*4)*.035);
  // bass: root, fifth, root
  const fR=mid(root),fF=mid(root+7);
  add(y,t0,FBT*1.5,s=>(Math.sin(TP*fR*s)+.3*Math.sin(2*TP*fR*s))*Math.exp(-s*2.2)*.45*Math.min(1,s*200));
  add(y,t0+2*FBT,FBT*1.1,s=>(Math.sin(TP*fF*s)+.3*Math.sin(2*TP*fF*s))*Math.exp(-s*3)*.38*Math.min(1,s*200));
  add(y,t0+3*FBT,FBT*.9,s=>(Math.sin(TP*fR*2*s))*Math.exp(-s*4)*.22*Math.min(1,s*200));
  // strings pad: the whole bar, slow swell
  const D=4*FBT;
  tri.forEach(n=>{const f=mid(n);add(y,t0,D+.15,s=>(Math.sin(TP*f*1.003*s)+Math.sin(TP*f*.997*s)+.35*Math.sin(2*TP*f*s))*Math.min(1,s/.3)*Math.min(1,Math.max(0,(D+.15-s)/.3))*.032)});
  // harp: gentle rolling arpeggio, eighth notes up and down
  [0,1,2,3,4,5,4,3].forEach((idx,j)=>{const g=mid(arr[idx]);add(hy,t0+j*FBT/2,.5,s=>(Math.sin(TP*g*s)+.3*Math.sin(2*TP*g*s))*Math.exp(-s*5)*.075*Math.min(1,s*600))});
  // the melody: heroic brass, with a horn an octave below from the bridge on
  MEL[b].forEach(([bt,n,d])=>{const f=mid(n),t=t0+bt*FBT,dd=d*FBT;
   const env=s=>Math.min(1,s/.03)*(s<dd?1-.25*Math.min(1,s/dd):.75*Math.exp(-(s-dd)*14));
   add(hy,t,dd+.3,s=>{let v=0;const ph=TP*f*s+.12*Math.sin(TP*5.2*s)*Math.min(1,Math.max(0,(s-.25)*3));for(let k=0;k<5;k++)v+=BW[k]*Math.sin((k+1)*ph);return v*env(s)*.2});
   if(b>=8){const g=mid(n-12);add(y,t,dd+.3,s=>{let v=0;for(let k=0;k<3;k++)v+=BW[k]*Math.sin((k+1)*TP*g*s);return v*env(s)*.1})}});
  // a shimmering run of bells right before the last chord
  if(b===15)[76,79,84,88,91,96].forEach((n,j)=>{const g=mid(n);add(hy,t0+j*FBT/4,1.4,s=>(Math.sin(TP*g*s)+.3*Math.sin(TP*g*2.76*s))*Math.exp(-s*3)*.07*Math.min(1,s*600))})}
 const DL=Math.round(SR*FBT*.75);for(let i=DL;i<L;i++)hy[i]+=.28*hy[i-DL];
 let pk=0;for(let i=0;i<L;i++){y[i]+=hy[i];pk=Math.max(pk,Math.abs(y[i]))}for(let i=0;i<L;i++)y[i]*=.85/pk;
 return y}
function songPlay(){unlock();if(!ac)return;
 if(!SONGBUF){const y=buildSong(),b=ac.createBuffer(1,y.length,SR);b.copyToChannel(y,0);SONGBUF=b}
 if(finSrc)try{finSrc.stop()}catch(e){}
 finSrc=ac.createBufferSource();finSrc.buffer=SONGBUF;finSrc.loop=true;finG=ac.createGain();finG.gain.value=0;finG.gain.setTargetAtTime(1,ac.currentTime,.25);finSrc.connect(finG);finG.connect(mgBus.music);finSrc.start();finT0=ac.currentTime}
function songStop(){if(!finSrc||!ac)return;const s=finSrc;finG.gain.setTargetAtTime(0,ac.currentTime,.7);setTimeout(()=>{try{s.stop()}catch(e){}},3500);finSrc=null}
const beatPhase=t=>finSrc&&ac?(ac.currentTime-finT0)/FBT:t/FBT;
// fireworks
const FW=8,FP=70,fwp=new Float32Array(FW*FP*3),fwc=new Float32Array(FW*FP*3),fwv=new Float32Array(FW*FP*3),fwl=new Float32Array(FW),fwcol=[],fwg=new T.BufferGeometry(),FWC=[0xffc83a,0x6fc8ff,0xffe27a,0x7dffb0,0xff7ab8,0xffffff,0x9d8bff];
fwg.setAttribute('position',new T.BufferAttribute(fwp,3));fwg.setAttribute('color',new T.BufferAttribute(fwc,3));
const fws=new T.Points(fwg,new T.PointsMaterial({size:2.2,map:glow,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));fws.frustumCulled=false;scene.add(fws);
let fwi=0;
function firework(){const b=fwi++%FW,a=Math.random()*6.283,r=30+Math.random()*40,cx=Math.cos(a)*r,cy=14+Math.random()*26,cz=Math.sin(a)*r;fwl[b]=1;fwcol[b]=new T.Color(FWC[Math.floor(Math.random()*FWC.length)]);
 for(let k=0;k<FP;k++){const i=(b*FP+k)*3,th=Math.random()*6.283,ph2=Math.acos(2*Math.random()-1),s=9+Math.random()*5;fwp[i]=cx;fwp[i+1]=cy;fwp[i+2]=cz;fwv[i]=Math.sin(ph2)*Math.cos(th)*s;fwv[i+1]=Math.cos(ph2)*s;fwv[i+2]=Math.sin(ph2)*Math.sin(th)*s}}
function fwStep(dt){const d=1-Math.min(1,dt*1.6);for(let b=0;b<FW;b++){const l=Math.max(0,fwl[b]-dt*.42),c=fwcol[b],f=l*l;fwl[b]=l;
 for(let k=0;k<FP;k++){const i=(b*FP+k)*3;fwv[i]*=d;fwv[i+1]=fwv[i+1]*d-5*dt;fwv[i+2]*=d;fwp[i]+=fwv[i]*dt;fwp[i+1]+=fwv[i+1]*dt;fwp[i+2]+=fwv[i+2]*dt;
  if(c){fwc[i]=c.r*f;fwc[i+1]=c.g*f;fwc[i+2]=c.b*f}else fwc[i]=fwc[i+1]=fwc[i+2]=0}}
 fwg.attributes.position.needsUpdate=fwg.attributes.color.needsUpdate=true}
// islands dance to the beat
function dance(g,i,t){if(g.scale.x!==1)g.scale.setScalar(1);if(g.rotation.z)g.rotation.z=0}
function finaleTick(t){const dt=Math.min(.1,t-fwT);fwT=t;fwStep(dt);if(!finaleOn)return;
 const bi=Math.floor(beatPhase(t));if(bi!==lastBeat){lastBeat=bi;if(bi%4===0||Math.random()<.28)firework()}}
const PAGESFIN=[
['IT WORKED!! You did it! All *4 islands* are singing again!','wow',()=>{firework();firework()}],
['The drum, the harp, the pipes and the bell... I can hear every single one of them. The whole sky is full of music!','happy'],
['The *Static Storm* is gone, and it is all thanks to *you*. Thank you, thank you, THANK YOU!','wow',()=>{firework();firework();firework()}],
['You learned how a filter *slides, multiplies and adds*. That is *convolution*, and you used it to heal real sounds. You are a true *Sound Hero*!','happy'],
['Listen! The islands wrote a song just for you. Come on, let us *DANCE*!','wow',()=>{$('go').textContent=T_("Let's dance!");firework();firework()}]];
function startFinale(){if(finaleOn||diving||inWork)return;unlock();finalePending=false;finaleOn=true;finTc=-1;lastBeat=-1;
 document.body.classList.add('fin');home();$('finX').style.display='none';songPlay();firework();setTimeout(firework,350);setTimeout(firework,700);
 setTimeout(()=>{if(!finaleOn)return;$('win').textContent='♫ '+T_('THE SONG OF THE ISLANDS')+' ♫';$('win').classList.add('on');setTimeout(()=>$('win').classList.remove('on'),4500)},300);
 setTimeout(()=>{if(finaleOn&&!talking){onPipEnd=()=>{if(finaleOn)$('finX').style.display='block'};pipStart(PAGESFIN,false)}},4200)}
function endFinale(){if(!finaleOn)return;finaleOn=false;finTc=-1;songStop();$('finX').style.display='none';document.body.classList.remove('fin');
 if(talking)finish();else if(mode==='party'){mode='out';mt=0}
 home();$('ask').classList.add('on')}
$('finX').onclick=endFinale;$('finR').onclick=startFinale;

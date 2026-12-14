/* Sonic World - Broken-world look, saved progress, island music layers
   (source: Sonic_World_v13.html, script lines 711-765) */
// ===== LIFE & MUSIC: broken-world look, wind, island sounds, the finale =====
var restoredI=[false,false,false,false];
try{const v=JSON.parse(localStorage.getItem('sonicWorldRestored')||'[]');if(Array.isArray(v))v.forEach((b,i)=>{if(i<4)restoredI[i]=!!b})}catch(e){}
const GB=new T.Color(0x5d6f86),it=restoredI.map(b=>b?1:0),ik=it.slice();let finalePending=false,ls=-1,lti=-1,al=0,ll=0,amb=null;
// grade an island between lifeless grey-blue (k=0) and its real colours (k=1)
function grade(i,k){islands[i].traverse(o=>{
 if(o.isLight){if(o.userData.oi==null)o.userData.oi=o.intensity;o.intensity=o.userData.oi*(.25+.75*k);return}
 let m=o.material;if(!m||Array.isArray(m))return;
 if(!o.userData.g){const c=m.color?m.color.clone():null;o.material=m=m.clone();o.userData.g={c,e:m.emissive?m.emissive.clone():null,ei:m.emissiveIntensity};o.userData.oc=c?c.getHex():0}
 const g=o.userData.g;if(g.c)m.color.copy(g.c).lerp(GB,(1-k)*.72).multiplyScalar(.65+.35*k);
 if(g.e){m.emissive.copy(g.e).lerp(GB,(1-k)*.8);m.emissiveIntensity=(g.ei||0)*(.2+.8*k)}})}
for(let i=0;i<4;i++)grade(i,ik[i]);
function markRestored(i){restoredI[i]=true;it[i]=1;try{localStorage.setItem('sonicWorldRestored',JSON.stringify(restoredI))}catch(e){}if(i===0&&!restored)restore();if(restoredI.every(Boolean))finalePending=true}
window.restoreIsland=markRestored;window.restoreAll=()=>[0,1,2,3].forEach(markRestored);
if(restoredI[0]&&!restored)restore();
// the four island sounds (+ a warm pad that only joins in the finale), all one 4.8 s loop so they stay in time
const L2=LEN*2,mid=n=>440*Math.pow(2,(n-69)/12);
function layer(f){const y=new Float32Array(L2);f(y);let pk=0;for(let i=0;i<L2;i++)pk=Math.max(pk,Math.abs(y[i]));if(pk>0)for(let i=0;i<L2;i++)y[i]/=pk/.7;return y}
const tw=(y,t0,d,fn)=>{const s=Math.round(t0*SR);for(let i=0;i<d*SR&&s+i<L2;i++)y[s+i]+=fn(i/SR)};
const LAY=[
 layer(y=>{y.set(clean,0);y.set(clean,LEN)}),
 layer(y=>{[[57,60,64,69,64,60,64,60],[53,57,60,65,60,57,60,57]].forEach((b,bi)=>b.forEach((n,k)=>{const f=mid(n);tw(y,bi*2.4+k*.3,1.4,t=>(Math.sin(6.283*f*t)*Math.exp(-t*3.2)+.3*Math.sin(12.566*f*t)*Math.exp(-t*7))*Math.min(1,t*200))}))}),
 layer(y=>{[[76,0],[79,1.2],[72,2.4],[69,3.6]].forEach(([n,t0])=>{const f=mid(n),d=1.15;tw(y,t0,d+.2,t=>{const e=Math.min(1,t/.18)*Math.exp(-Math.max(0,t-d)*14);return(Math.sin(6.283*f*t)+.25*Math.sin(12.566*f*t)+.04*(rnd()*2-1))*e*(.8+.2*Math.sin(t*30))*.5})})}),
 layer(y=>{[[81,0],[77,2.4]].forEach(([n,t0])=>{const f=mid(n);tw(y,t0,2.4,t=>(Math.sin(6.283*f*t)+.5*Math.sin(6.283*f*2.76*t)*Math.exp(-t*3)+.3*Math.sin(6.283*f*5.4*t)*Math.exp(-t*6))*Math.exp(-t*1.4)*Math.min(1,t*300))})}),
 layer(y=>{[[[45,52,57],0],[[41,48,53],2.4]].forEach(([ns,t0])=>ns.forEach(n=>{const f=mid(n);tw(y,t0,2.4,t=>Math.sin(6.283*f*t)*Math.min(1,t/.4)*Math.min(1,(2.4-t)/.4)*.5)}))})];
function ambInit(){if(amb||!ac)return;
 const nb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;const wg=ac.createGain();wg.gain.value=0;wg.connect(mgBus.wind);
 // real wind is uneven: a low rumble + thin whistles that glide in pitch, swelling in gusts with long lulls between
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=160;lp.Q.value=.7;const gR=ac.createGain();gR.gain.value=.12;ns.connect(lp);lp.connect(gR);gR.connect(wg);
 const mkW=(f,Q)=>{const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=Q;const g=ac.createGain(),pn=ac.createStereoPanner?ac.createStereoPanner():null;ns.connect(bp);bp.connect(g);if(pn){g.connect(pn);pn.connect(wg)}else g.connect(wg);g.gain.value=.08;return{bp,g,pn}};
 const WA=mkW(420,9),WB=mkW(900,13);ns.start();
 const t0=ac.currentTime+.1,gains=LAY.map(a=>{const b=ac.createBuffer(1,a.length,SR);b.copyToChannel(a,0);const s=ac.createBufferSource();s.buffer=b;s.loop=true;const g=ac.createGain();g.gain.value=0;s.connect(g);g.connect(mgBus.music);s.start(t0);return g});amb={wg,gains,gR,WA,WB,next:0}}
function finale(){startFinale()}
function ambTick(t){ambInit();
 for(let i=0;i<4;i++)if(Math.abs(ik[i]-it[i])>.002){ik[i]+=(it[i]-ik[i])*.03;grade(i,ik[i])}
 if(t-al<.25||!amb)return;al=t;const now=ac.currentTime,mode=diving?'stage':inWork?'work':finaleOn?'finale':'map',fin=restoredI.every(Boolean);
 if(fin&&finalePending&&mode==='map'&&!talking)finale();$('finR').classList.toggle('on',fin&&mode==='map'&&!talking&&focus<0&&!$('start'));
 amb.wg.gain.setTargetAtTime(mode==='map'?.5:mode==='finale'?.12:mode==='work'?(restoredI[WI]?.08:.22):.06,now,.8);
 if(now>=amb.next){const k=.4+Math.random()*.6,rise=1.5+Math.random()*2,hold=.4+Math.random(),fall=2.5+Math.random()*3,fA=330+Math.random()*450,fB=fA*(1.7+Math.random()*.9);
  [[amb.gR.gain,.12,.8*k],[amb.WA.g.gain,.08,1.6*k],[amb.WB.g.gain,.06,1.2*k*Math.random()]].forEach(([P,b,pk])=>{P.cancelScheduledValues(now);P.setValueAtTime(P.value,now);P.setTargetAtTime(pk,now,rise/3);P.setTargetAtTime(b,now+rise+hold,fall/3)});
  [[amb.WA.bp,fA],[amb.WB.bp,fB]].forEach(([f,v])=>{f.frequency.cancelScheduledValues(now);f.frequency.setValueAtTime(f.frequency.value,now);f.frequency.setTargetAtTime(v,now,rise/2);f.frequency.setTargetAtTime(v*.72,now+rise+hold,fall/2)});
  if(amb.WA.pn){amb.WA.pn.pan.setTargetAtTime(Math.random()*1.4-.7,now,rise/2);amb.WB.pn.pan.setTargetAtTime(Math.random()*1.4-.7,now,rise/2)}
  amb.next=now+rise+hold+fall*.6+1+Math.random()*4}
 const LG=[.2,.17,.15,.15];LG.forEach((v,i)=>amb.gains[i].gain.setTargetAtTime(mode==='map'&&restoredI[i]?v*(fin?1.4:1):0,now,.6));
 amb.gains[4].gain.setTargetAtTime(mode==='map'&&fin?.16:0,now,1.2)}
// the colour of the whole picture: dead and blue when broken, full colour when alive
const LT=[[0xffe2a8,0x1f5a4a,0xffd58a,30,50,25],[0x6f86d8,0x151a45,0x9fb4ff,-35,20,12],[0xffb27a,0x6a2f3f,0xff9d52,-40,16,-10],[0xcfffe6,0x1d4a52,0xbfffe0,-30,35,10]].map(a=>({h:new T.Color(a[0]),g:new T.Color(a[1]),s:new T.Color(a[2]),p:a.slice(3)}));let ltc='';
function lights(w,k){const a=LT[w],hi=[.95,.3+.25*k,.75,.45+.4*k][w],si=[1.3,.55+.4*k,1.1,.6+.5*k][w];hemi.color.lerp(a.h,.1);hemi.groundColor.lerp(a.g,.1);hemi.intensity+=(hi-hemi.intensity)*.1;sun.color.lerp(a.s,.1);sun.intensity+=(si-sun.intensity)*.1;sun.position.x+=(a.p[0]-sun.position.x)*.1;sun.position.y+=(a.p[1]-sun.position.y)*.1;sun.position.z+=(a.p[2]-sun.position.z)*.1}
function look(t){const dt=Math.min(.1,t-ll);ll=t;lights(inWork&&!diving?WI:0,inWork?wa:0);const tc=inWork&&!diving&&WI===2?'#a8703c':'#5f7fae';if(tc!==ltc){ltc=tc;$('tint').style.background=tc}let sat=1,br=1,ti=0;
 if(diving){}else if(inWork){wa+=((restoredI[WI]?1:0)-wa)*(1-Math.exp(-dt*.6));sat=.25+.75*wa;br=.78+.22*wa;ti=(1-wa)*.65}
 else{const pr=restoredI.filter(Boolean).length/4;sat=.6+.4*pr;br=.82+.18*pr;ti=.4*(1-pr)}
 if(Math.abs(sat-ls)+Math.abs(ti-lti)>.003){ls=sat;lti=ti;cv.style.filter='saturate('+sat.toFixed(3)+') brightness('+br.toFixed(3)+')';$('tint').style.opacity=ti.toFixed(3)}}

// ===== WORKSHOP: drum and the 4-filter Sound Machine =====

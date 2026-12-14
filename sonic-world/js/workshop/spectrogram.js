/* Sonic World - Sound map: FFT spectrogram and catching ring
   (source: Sonic_World_v13.html, script lines 1145-1186) */
// ---- the sound map: a real spectrogram of the sound you are hearing, plus the golden catching ring ----
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a),h=len>>1;for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<h;k++){const p=i+k,q=p+h,vr=re[q]*cr-im[q]*ci,vi=re[q]*ci+im[q]*cr;re[q]=re[p]-vr;im[q]=im[p]-vi;re[p]+=vr;im[p]+=vi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}}
const SPC=v=>v<.4?[10+v*150,10,42+v*220]:v<.7?[70+(v-.4)*620,26+(v-.4)*300,130-(v-.4)*250]:[255,116+(v-.7)*430,55+(v-.7)*400];
function specDraw(y){const c=$('specC'),g=c.getContext('2d'),F=512,hop=256,nb=Math.round(6000/SR*F),nf=Math.floor((LEN-F)/hop)+1,im=g.createImageData(nf,nb),re=new Float32Array(F),ii=new Float32Array(F);
 for(let f=0;f<nf;f++){for(let k=0;k<F;k++){re[k]=y[f*hop+k]*(.5-.5*Math.cos(2*Math.PI*k/F));ii[k]=0}fft(re,ii);
  for(let b=0;b<nb;b++){const mg=Math.hypot(re[b],ii[b])/(F/4),v=Math.max(0,Math.min(1,(20*Math.log10(mg+1e-6)+55)/55)),col=SPC(v),p=((nb-1-b)*nf+f)*4;im.data[p]=Math.min(255,col[0]);im.data[p+1]=Math.min(255,col[1]);im.data[p+2]=Math.min(255,col[2]);im.data[p+3]=255}}
 c.width=nf;c.height=nb;g.putImageData(im,0,0)}
function specUpdate(){emapUpdate();if(WI!==2)return;const goal=wMode==='goal',bf=wMode==='orig'||(fsel<0&&!goal),y=goal?WCL:bf?WIN:fy[fsel];if(!y)return;specDraw(y);
 $('specN').textContent=goal?T_('SOUND MAP: GOAL'):bf?T_('SOUND MAP: BEFORE'):T_('SOUND MAP: AFTER')}
function ringUI(){$('ring').style.top=(1-ringHz/6000)*100+'%';$('rHz').textContent=ringHz+' Hz'}
function ringApply(){if(WI!==2||!inWork)return;ringUI();if(fsel===2){fsel=-1;delete fy[2];sel(2)}else{delete fy[2];specUpdate()}}
{const sb=$('specB');let dr=false,rt=0;const mv=e=>{const r=sb.getBoundingClientRect();ringHz=Math.round(Math.max(300,Math.min(5900,(1-(e.clientY-r.top)/r.height)*6000))/50)*50;ringUI()};
 sb.addEventListener('pointerdown',e=>{if(!inWork)return;dr=true;sb.setPointerCapture(e.pointerId);mv(e)});sb.addEventListener('pointermove',e=>{if(dr)mv(e)});sb.addEventListener('pointerup',()=>{if(dr){dr=false;ringApply()}});
 const nudge=d=>{ringHz=Math.max(300,Math.min(5900,ringHz+d));ringUI();clearTimeout(rt);rt=setTimeout(ringApply,350)};$('rUp').onclick=()=>nudge(100);$('rDn').onclick=()=>nudge(-100)}
function startWork(skip){unlock();if(!skip)wa=restoredI[WI]?1:0;if(restoredI[WI]&&fsel<0)quietWin();inWork=true;wph=skip?'stage':'in';wmt=skip?9:0;document.body.classList.add('work');if(skip){wsay(fsel<0?HINT:lastK,mood,lastP);playW(fsel<0?'orig':'res')}else if(restoredI[WI])wsay(HINT2,'happy')}
$('dive').onclick=()=>{setW(focus<0?0:focus);startWork()};
const wcp=new T.Vector3(.8,OW+7.5,20.5),wcl=new T.Vector3(.8,OW+2,1),dp=new T.Vector3(),dl2=new T.Vector3();
function workCam(){const rp=cam.position.clone(),rq=cam.quaternion.clone();
 if(closeUp){dp.set(3.4,OW+4.9,11.6);dl2.set(3.4,OW+2.5,1.8)}else{dp.set(Math.sin(wst*.2)*1.2+.8,OW+7.5,20.5);dl2.set(.8,OW+2,1)}
 wcp.lerp(dp,.07);wcl.lerp(dl2,.07);cam.position.copy(wcp);cam.lookAt(wcl);
 const sp=cam.position.clone(),sq=cam.quaternion.clone();let k=1;if(wph==='in')k=eo(Math.min(1,wmt/3));else if(wph==='out')k=1-eo(Math.min(1,wmt/1.6));
 cam.position.lerpVectors(rp,sp,k);cam.position.y+=Math.sin(k*Math.PI)*8;cam.quaternion.copy(rq).slerp(sq,k)}
function workTick(t){const dt=Math.min(.1,t-wl);wl=t;if(!inWork)return;wmt+=dt;wst=t;iw.visible=true;
 if(wph==='in'&&wmt>3){wph='stage';wsay(restoredI[WI]?HINT2:HINT,restoredI[WI]?'happy':'sad');playW(restoredI[WI]?'res':'orig');if(!pipSeen[WI]&&!restoredI[WI]){pipSeen[WI]=true;pipStart([PAGES2,PAGESH,PAGESF,PAGESE][WI],false)}}
 if(wph==='out'&&wmt>1.6){inWork=false;wph='off';iw.visible=false;cv.style.cursor='';closeUp=false;document.body.classList.remove('work');visit(WI);return}
 wu.forEach(f=>f(t));
 const tg=1-wa;
 
 storm.forEach(s=>s.material.opacity+=((.08+.65*tg)-s.material.opacity)*.05);
 skm.opacity=tg;for(let i=0;i<SK;i++)if(Math.random()<.3){bz(WA,Math.random(),tv);skp.set([tv.x+(Math.random()-.5)*1.4,tv.y+(Math.random()-.5)*1.4,tv.z+(Math.random()-.5)*1.4],i*3)}skg.attributes.position.needsUpdate=true;
 flash=Math.max(flash*.88,Math.random()<.02*tg?3:0);lite.intensity=flash;
 const base=Math.floor(wSrc&&ac?((ac.currentTime-wPt)%(LEN/SR))*SR:(t*SR*.12)%LEN);stream(sA,WA,WIN,base,1.5);stream(sB,WB,wMode==='goal'?WCL:fsel<0?WIN:wY,base,1.5);
 inn.forEach((g,i)=>{const a=fsel===i;glassM[i].emissiveIntensity+=((a?.9:0)-glassM[i].emissiveIntensity)*.12;const s=a?1.3:.85;g.scale.setScalar(g.scale.x+(s-g.scale.x)*.12);g.rotation.y=t*(a?2.4:.6);
  if(i===0)g.children.forEach((c,k)=>{c.scale.setScalar(1.1+.15*Math.sin(t*1.5+k*2));c.position.set(Math.cos(t*.5+k*1.6)*.3,Math.sin(t*.7+k)*.25,Math.sin(t*.5+k*1.6)*.3)})});
 btnF.forEach((b,i)=>b.material.emissiveIntensity=fsel===i?1:.06);Object.keys(btn).forEach(m=>btn[m].material.emissiveIntensity=wMode===m?1:.06);
 red*=.93;pipeM.color.setRGB(.18+red*.8,.6-red*.4,.56-red*.4);
 gv+=((fsel===WI?1:0)-gv)*.05;hornL.intensity=gv*2.2;nt.visible=fsel===WI;
 tap.visible=!seen&&!closeUp;tap.position.y=7.4+Math.sin(t*3)*.25;
 if(cfl>0){cfl-=dt;for(let i=0;i<CF;i++){cfv[i*3+1]-=9*dt;cfp[i*3]+=cfv[i*3]*dt;cfp[i*3+1]+=cfv[i*3+1]*dt;cfp[i*3+2]+=cfv[i*3+2]*dt}cfg.attributes.position.needsUpdate=true}cfm.opacity=Math.max(0,Math.min(1,cfl));
 const lb=T_(closeUp?'\u25C0 BACK':'LEAVE');if($('hExit').textContent!==lb)$('hExit').textContent=lb}


/* Sonic World - Workshop state: choose a filter, hear the result
   (source: Sonic_World_v13.html, script lines 1067-1144) */
// ---- state: choose a filter, hear the result ----
let wa=0,wph='off',wmt=0,wst=0,wl=0,wY=noisy,wSrc=null,wPt=0,wMode='',wDone=false,fromWork=false,flash=0,brT=0,mT=0,mood='sad',gv=0,red=0,cx=0;
const fy=[],fb=[],bufs={};let HINT='The drum sounds fuzzy and hissy! TAP THE MACHINE, then pick the right filter to fix it.';
function wsay(t,m,p){lastK=t;lastP=p;$('wsay').textContent=fmt(T_(t),p).replace(/\n/g,' ');mood=m}
function playW(m){unlock();if(!ac)return;if(wSrc)try{wSrc.stop()}catch(e){}
 const b=m==='orig'?(bufs.o||(bufs.o=mkBuf(WIN))):m==='goal'?(bufs.g||(bufs.g=mkBuf(WCL))):fsel<0?(bufs.o||(bufs.o=mkBuf(WIN))):fb[fsel];if(!b)return;
 wSrc=ac.createBufferSource();wSrc.buffer=b;wSrc.loop=true;wSrc.connect(mgBus.music);wSrc.start();wPt=ac.currentTime;wMode=m;specUpdate()}
function stopW(){if(wSrc)try{wSrc.stop()}catch(e){}wSrc=null;wMode='';specUpdate()}
const YES=['YES!! The {n} fixed the drum! Hear how clean it is now!','YES!! The {n} let the sparkle through! Hear the harp sing again!','YES!! The {n} caught the whistle! Hear how pure the pipes sound now!','YES!! The {n} erased the echoes! Hear how clean the bell rings now!'],
 OUCH=['OUCH! The {n} made the drum sound WORSE! Try another one.','OUCH! The {n} made the harp even DULLER! Try another one.','Hmm, the {n} changed the whole sound, not just the whistle! Try another one.','Hmm, the {n} changed the bell, but the echoes are still there! Try another one.'];
function sel(i){unlock();if(i===fsel)return;fsel=i;if(WI===2&&i===2&&Math.abs(ringHz-WHZ)<=250){ringHz=WHZ;ringUI()}if(WI===3&&i===3&&Math.abs(gapS-BD)<=441){gapS=BD;gapUI()}if(!fy[i]||(WI===2&&i===2)||(WI===3&&i===3)){fy[i]=FILS[WI][i].run();fb[i]=mkBuf(fy[i])}wY=fy[i];playW('res');const okk=i===WI&&(WI!==2||Math.abs(ringHz-WHZ)<=250)&&(WI!==3||gapS===BD);
 const nm=FIL[i].n.replace('\n',' ');
 if(okk){wsay(YES[WI],'happy',{n:FIL[i].n});chime([523,659,784,1047,1319]);burst();$('win').textContent='\u266B '+T_('ISLAND SAVED!')+' \u266B';$('win').classList.add('on');setTimeout(()=>$('win').classList.remove('on'),3200);if(!wDone){wDone=true;markRestored(WI);setTimeout(()=>{if(inWork&&wph==='stage'&&!talking&&!diving)startTour()},5200)}}
 else if(WI===3&&i===3){wsay('Right tool, wrong wait! Drag the golden line until it sits right on the first echo.','ouch');tone(220,.3,'triangle',.05)}else if(WI===2&&i===2){wsay('Right tool, wrong spot! Drag the golden ring up or down until it sits right on the bright line.','ouch');tone(220,.3,'triangle',.05)}else{wsay(OUCH[WI],'ouch',{n:FIL[i].n});tone(110,.35,'sawtooth',.06);tone(82,.45,'sawtooth',.05,.12);red=1}}
const rc2=new T.Raycaster(),nd2=new T.Vector2();
const pick=e=>{nd2.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc2.setFromCamera(nd2,cam);const h=rc2.intersectObjects(hits,false);return h.length?h[0].object:null};
cv.addEventListener('pointerdown',e=>{if(!inWork||wph!=='stage'||talking)return;const o=pick(e);if(!o)return;unlock();
 if(o.userData.b){const m=o.userData.b;wMode===m?stopW():playW(m);o.position.y-=.12;setTimeout(()=>o.position.y+=.12,140)}
 else if(!closeUp){closeUp=true;seen=true;wsay('This is the Sound Machine! Tap a glowing glass chamber (or its button) to try that filter.','happy')}
 else if(o.userData.f!=null){sel(o.userData.f);const i=o.userData.f;btnF[i].position.y-=.1;setTimeout(()=>btnF[i].position.y+=.1,140)}});
cv.addEventListener('pointermove',e=>{if(inWork&&wph==='stage'){const o=pick(e);cv.style.cursor=o?'pointer':''}});
const H_=p=>()=>{playing=false;holdP=p;if(done)restart()};
const PAGES3=[
['Welcome *INSIDE* the Sound Machine! Hold on tight, it is busy in here!','happy',()=>{restart();playing=false;holdP=0;over=false;spd=1}],
['This glowing belt carries the sound. Every crystal is one tiny piece of it, called a *sample*. Tall crystal = loud.','happy',H_(0)],
['See the orange crystals? That is the *hiss*, mixed into the drum. It makes the belt bumpy and jagged.','sad',H_(0)],
["Now meet the *Noise Cleaner*: a row of soft clouds hanging from the machine's arm. Big cloud = big say. Small cloud = small say.",'happy',H_(.3)],
['Step 1, *MULTIPLY*: each crystal sends light into its cloud. Big clouds let lots of light through, small clouds only a little.','happy',H_(.55)],
['Step 2, *ADD*: all that light gathers into ONE glowing ball.','wow',H_(.7)],
['Step 3: the ball drops and builds ONE new crystal on the clean belt. Look, it is smoother!','wow',H_(1)],
['Now the arm slides one step along and does it all again. Watch it go!','happy',()=>{holdP=-1;playing=true;spd=1.3}],
['See? The bumpy hiss got mixed away and the new belt is smooth. *Slide, multiply, add*: that is called *convolution*!','wow',()=>{spd=4;over=true}],
['And that is how the Noise Cleaner fixed the drum. You now know how a real filter works. Great job!','happy',()=>{spd=4}]];
const PAGES3H=[
['Welcome *INSIDE* the Sound Machine! The Moon Harp was dull, so let us see how the gate brings the sparkle back!','happy',()=>{restart();playing=false;holdP=0;over=false;spd=1}],
['This glowing belt carries the harp sound. Every crystal is one tiny piece of it, a *sample*. Tall crystal = loud.','happy',H_(0)],
['See how slow and smooth the belt is? The fast, high wiggles are gone. That is why the harp sounds dull.','sad',H_(0)],
['Now meet the *Deep Sound Cutter*: a row of lenses on the arm. One BIG gold lens in the middle, and small blue lenses on both sides.','happy',H_(.3)],
['Step 1, *MULTIPLY*: each crystal sends light into its lens. Gold lenses add light, blue lenses take light away from the blurry neighbours.','happy',H_(.55)],
['Step 2, *ADD*: all the gold and blue light gathers into ONE glowing ball.','wow',H_(.7)],
['Step 3: the ball drops and builds ONE new crystal. Look, it is sharper and wiggles more!','wow',H_(1)],
['Now the arm slides one step along and does it all again. Watch it go!','happy',()=>{holdP=-1;playing=true;spd=1.3}],
['See? The belt got its fast wiggles back and the harp sparkles. *Slide, multiply, add*: that is *convolution* again!','wow',()=>{spd=4;over=true}],
['And that is how the Deep Sound Cutter fixed the harp. Try the + and - buttons to change the boost!','happy',()=>{spd=4}]];
const PAGES3F=[
['Welcome *INSIDE* the Sound Machine! The Wind Pipes had a whistle, so let us see how the Beep Blocker catches it!','happy',()=>{restart();playing=false;holdP=0;over=false;spd=1}],
['This glowing belt carries the sound of the pipes. Every crystal is one tiny piece of it, a *sample*. Tall crystal = loud.','happy',H_(0)],
['See the belt zigzagging up and down in a steady, never-ending wobble? That wobble is the whistle, hiding inside the tune.','sad',H_(0)],
['Now meet the *Beep Blocker*: a row of lenses with one BIG gold lens in the middle and small gold and blue lenses alternating on both sides, like a little wave.','happy',H_(.3)],
['Step 1, *MULTIPLY*: each crystal sends light into its lens. Gold lenses add light, blue lenses take light away.','happy',H_(.55)],
['Step 2, *ADD*: gold and blue light meet in ONE ball. The whistle wobbles at the same speed as the lenses, so its gold and blue cancel out!','wow',H_(.7)],
['Step 3: the new crystal is built without the zigzag. The tune keeps its shape because it wobbles at a different speed!','wow',H_(1)],
['Now the arm slides one step along and does it all again. Watch it go!','happy',()=>{holdP=-1;playing=true;spd=1.3}],
['See? The steady zigzag is gone and the tune is still there. *Slide, multiply, add*: that is *convolution* again!','wow',()=>{spd=4;over=true}],
['And that is how the Beep Blocker caught the whistle. Try the + and - buttons to move the ring and see what happens when it misses!','happy',()=>{spd=4}]];
const PAGES3E=[
['Welcome *INSIDE* the Sound Machine! The Echo Bell kept repeating itself, so let us see how the Echo Remover cleans it up!','happy',()=>{restart();playing=false;holdP=0;over=false;spd=1}],
['This glowing belt carries the bell sound. Every crystal is a real *sample* of it. We look at one every little while, because the echo comes late. Tall crystal = loud.','happy',H_(0)],
['See the orange crystals? That is the *echo*: a quieter copy of the bell, ringing again after a short wait.','sad',H_(0)],
['Now meet the *Echo Remover*: just two lenses. A BIG gold lens for *now*, and a small blue lens that looks *back* in time to where the echo comes from.','happy',H_(.3)],
['Step 1, *MULTIPLY*: the crystal under the gold lens sends light in. The crystal from a moment ago sends its light into the blue lens.','happy',H_(.55)],
['Step 2, *ADD*: gold light adds, blue light takes away. The echo was a copy of that older sound, so it gets cancelled!','wow',H_(.7)],
['Step 3: the ball drops and builds ONE new crystal. The echo crystal is gone!','wow',H_(1)],
['Now the arm slides one step along and does it all again. Watch it go!','happy',()=>{holdP=-1;playing=true;spd=1.3}],
['See? The echoes vanished and only the bell is left. *Slide, multiply, add*: that is *convolution* again!','wow',()=>{spd=4;over=true}],
['And that is how the Echo Remover cleaned the bell. You can undo an effect with another filter. Great job!','happy',()=>{spd=4}]];
function startTour(){stopW();inWork=false;iw.visible=false;document.body.classList.remove('work');fromWork=true;setKer(WI===2?ringHz:KD[WI]);startDive();playing=false;holdP=0;tourPending=true}
$('hLook').onclick=()=>{if(wph==='stage'&&!talking)startTour()};

$('hExit').onclick=()=>{if(wph!=='stage')return;if(closeUp){closeUp=false;wsay(fsel<0?HINT:lastK,mood,lastP)}else{wph='out';wmt=0;stopW()}};
let HINT2='The drum sounds great now! Try the other filters if you are curious.';
function quietWin(){fsel=WI;if(!fy[WI]){fy[WI]=FILS[WI][WI].run();fb[WI]=mkBuf(fy[WI])}wY=fy[WI];wDone=true;specUpdate()}
let wInit=false;
const WIS=[noisy,dull,whis,bellE],WCS=[clean,harp,flute,bellC],KD=[3,5,0,0],
 HN=['The drum sounds fuzzy and hissy! TAP THE MACHINE, then pick the right filter to fix it.','The harp sounds dull and sleepy! TAP THE MACHINE, then pick the filter that brings the sparkle back.','A shrill whistle covers the pipes! Look at the sound map: the bright line is the whistle. TAP THE MACHINE and find the filter that blocks one steady beep.','The bell rings again and again! Look at the echo map. TAP THE MACHINE and find the filter that removes sounds that repeat.'],
 HN2=['The drum sounds great now! Try the other filters if you are curious.','The harp sparkles again! Try the other filters if you are curious.','The pipes are pure again! Try the other filters if you are curious.','The bell rings clean again! Try the other filters if you are curious.'];
function setW(i){if(wInit&&WI===i)return;wInit=true;WI=i;WIN=WIS[i];WCL=WCS[i];fsel=-1;fy.length=0;fb.length=0;delete bufs.o;delete bufs.g;nBuf=null;wY=WIN;wDone=!!restoredI[i];closeUp=false;HINT=HN[i];HINT2=HN2[i];
 E0.visible=i===0;E1.visible=i===1;E2.visible=i===2;E3.visible=i===3;document.body.classList.toggle('sp',i===2);document.body.classList.toggle('ep',i===3);STR=i===3?BSTR:1;if(i===2)ringHz=restoredI[2]?WHZ:1000;if(i===3)gapS=restoredI[3]?BD:Math.round(SR*.1);fillIn();fillR(rvN,WIN);setKer(i===2?ringHz:KD[i]);if(i===2){ringUI();specUpdate()}if(i===3){gapUI();specUpdate()}}

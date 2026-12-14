/* Sonic World - Pip dialogue script, typewriter, intro flow
   (source: Sonic_World_v13.html, script lines 493-549) */
// what Pip says: [text, mood]. *stars* make gold words
const PAGES=[
['Whoa, you made it! I\'m *Pip*, a little Sound Sprite. I\'ve been looking everywhere for a helper!','happy'],
['Long ago, every island *sang*. Birds, chimes and giggling rivers filled the sky with music.','happy'],
['Then a *Static Storm* tangled up all the sounds. Now the islands have lost their voices...','sad'],
['There are *4 islands*. One is crackly, one is sleepy, one has a shrill whistle, and one repeats everything!','wow'],
['You can fix them with *Sound Filters*. They\'re magic tools that clean up a messy sound!','happy'],
['Here\'s the secret: a filter is a tiny pattern that *slides* along the sound wave, mixing it as it goes.','happy'],
['That slide-and-mix trick is called *convolution*. Big word, easy idea, and you\'ll see it happen!','wow'],
['On every island: *listen* to the sound, *look* at its wave, *pick* a tool, then hear the difference!','happy'],
['Fix a sound and the island comes alive again, and its creatures will cheer for you!','happy'],
['Ready? *Drag* the sky to look around, then *tap an island* to land. I\'ll be right here if you need me!','happy']];
let PG=PAGES;
const MOOD={happy:[0xffd27a,0],sad:[0x7fb0d8,-.3],wow:[0xfff0a0,.2]};
let pg=0,chars=[],ci=0,typing=false,acc=0,replay=false,mode='off',mt=0,last=0,pk='',pipMood='happy',spinT=0,bl2=0;
const mc=new T.Color(),eo=u=>1-Math.pow(1-u,3);
const parse=s=>{const o=[];let h=0;for(const ch of s){if(ch==='*')h^=1;else o.push([ch,h])}return o};
function paint(){let h='',o=0;for(let k=0;k<ci;k++){const[c,b]=chars[k];if(b&&!o){h+='<b>';o=1}if(!b&&o){h+='</b>';o=0}h+=c}if(o)h+='</b>';$('txt').innerHTML=h}
function showPage(i){pg=i;chars=parse(T_(PG[i][0]));ci=0;acc=0;typing=true;paint();$('more').style.visibility='hidden';$('opts').classList.remove('on');pipMood=PG[i][1];if(PG[i][2])PG[i][2]();if(pipMood==='wow'&&!reduce)spinT=.01}
function typed(){typing=false;ci=chars.length;paint();if(pg===PG.length-1)$('opts').classList.add('on');else $('more').style.visibility='visible'}
function adv(){if(!talking||mode!=='talk')return;if(typing)typed();else if(pg<PG.length-1){tone(880,.08,'triangle',.05);showPage(pg+1)}}
function start(r){unlock();replay=r;talking=true;document.body.classList.add('talk');$('ask').classList.remove('on');home();pip.visible=true;mode='in';mt=0;pk=''}
function finish(){if(!talking)return;talking=false;typing=false;$('dlg').classList.remove('on');document.body.classList.remove('talk');$('ask').classList.add('on');mode=finaleOn?'party':'out';mt=0;$('go').textContent=T_($('go').dataset.en||"Let's go!");chime([784,659,523]);if(onPipEnd){const f=onPipEnd;onPipEnd=null;f()}}

function pipUpdate(t){
 const dt=Math.min(.1,t-last);last=t;
 if(mode==='off')return;
 mt+=dt;
 const ex=((inWork||diving)?-3.3:-2.2)*Math.min(1,cam.aspect),ey=(inWork||diving)?2.5:1.5;
 let x=ex,y=ey,z=-8.5,fl=9,tilt=0;
 if(mode==='in'){const D=reduce?.01:replay?1.8:3.6,u=Math.min(1,mt/D),e=eo(u),r=(1-e)*5,a=e*11;
  x=-32*(1-e)+ex*e+Math.cos(a)*r;y=15*(1-e)+ey*e+Math.sin(a)*r*.6;z=-72*(1-e)-8.5*e;fl=18;tilt=-(1-e)*.6;
  if(u>=1){mode='talk';mt=0;chime([523,659,784,1047]);$('dlg').classList.add('on');showPage(0)}}
 else if(mode==='out'){const u=Math.min(1,mt/1.6),e=u*u;x=ex+e*45;y=ey+e*24;z=-8.5-e*60;fl=18;tilt=e*.5;
  if(u>=1){mode='off';pip.visible=false;clearTrail();return}}
 else if(mode==='party'){pipMood='happy';x=Math.sin(t*.9)*3.4*Math.min(1,cam.aspect);y=2.4+Math.sin(t*1.9)*.9;tilt=Math.cos(t*.9)*.3;fl=16;const q=Math.floor(t/3.4);if(q!==pPart){pPart=q;if(!reduce)spinT=.01}}
 else y+=Math.sin(t*2.2)*.22+MOOD[pipMood][1];
 const sp=typing&&mode==='talk',sq=1+(sp?Math.abs(Math.sin(t*20))*.07:0);
 pip.position.set(x,y,z);pip.rotation.z=tilt+(mode==='talk'?Math.sin(t*1.3)*.08:0);pip.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
 eyes.forEach(g=>g.scale.y=(t%4)<.15?.1:1);wings.forEach(([p,s])=>p.rotation.z=s*(.3+.5*Math.sin(t*fl)));
 rings.forEach((r,i)=>{const p=(t*.9+i*.5)%1;r.scale.setScalar(1+p*1.1);r.material.opacity=sp?(1-p)*.45:0});
 mc.setHex(MOOD[pipMood][0]);halo.material.color.lerp(mc,.1);lamp.color.lerp(mc,.1);
 if(spinT>0){spinT+=dt;const u=Math.min(1,spinT/.9);pip.rotation.y=eo(u)*6.283;if(u>=1){spinT=0;pip.rotation.y=0}}
 if(mode==='talk'){
  const open=sp&&Math.floor(t*10)%2===0?1:0,bl=(t%4)<.15?1:0,k=open*2+bl;if(k!==pk){pk=k;drawPor(open,bl)}
  if(typing){acc+=dt*42;const n=Math.floor(acc);if(n){acc-=n;ci=Math.min(chars.length,ci+n);paint();bl2^=1;if(bl2&&chars[ci-1]&&chars[ci-1][0]!==' ')tone(540+Math.random()*160,.045,'square',.03);if(ci>=chars.length)typed()}}}
 trailStep(mode!=='talk'||(sp&&Math.random()<.4))}


$('ask').onclick=()=>start(true);
$('skip').onclick=finish;$('dbox').onclick=adv;$('go').onclick=finish;
$('again').onclick=()=>{tone(880,.08,'triangle',.05);showPage(0)};
cv.addEventListener('pointerup',()=>{if(talking&&moved<6)adv()});
addEventListener('keydown',e=>{if(!talking)return;
 if(e.key===' '||e.key==='Enter'){e.preventDefault();pg===PG.length-1&&!typing?finish():adv()}else if(e.key==='Escape')finish()});



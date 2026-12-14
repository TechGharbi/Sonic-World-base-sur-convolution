/* Sonic World - Main menu and sound settings
   (source: Sonic_World_v13.html, script lines 1187-1208) */
// ===== MENU & SOUND SETTINGS =====
const SND=Object.assign({master:.8,wind:.6,music:.8,fx:.8},(()=>{try{return JSON.parse(localStorage.getItem('sonicWorldSound')||'{}')}catch(e){return{}}})());
function applyVol(){if(!ac||!mgBus)return;const n=ac.currentTime,q=(v,d)=>Math.pow(v/d,2);mg.gain.setTargetAtTime(.6*q(SND.master,.8),n,.05);mgBus.wind.gain.setTargetAtTime(.35*q(SND.wind,.6),n,.05);mgBus.music.gain.setTargetAtTime(q(SND.music,.8),n,.05);mgBus.fx.gain.setTargetAtTime(q(SND.fx,.8),n,.05)}
const saveSnd=()=>{try{localStorage.setItem('sonicWorldSound',JSON.stringify(SND))}catch(e){}};
[['sMaster','master'],['sWind','wind'],['sMusic','music'],['sFx','fx']].forEach(([id,k])=>{const el=$(id),out=el.parentNode.querySelector('em');el.value=Math.round(SND[k]*100);out.textContent=el.value;
 el.oninput=()=>{SND[k]=el.value/100;out.textContent=el.value;saveSnd();applyVol()};el.onchange=()=>{unlock();if(k!=='wind')tone(660,.12,'triangle',.08)}});
const sndOpen=()=>{unlock();applyVol();$('snd').classList.add('on');$('sWind').focus()},sndClose=()=>$('snd').classList.remove('on');
$('gear').onclick=sndOpen;$('mSnd').onclick=sndOpen;$('sndBack').onclick=sndClose;$('snd').onclick=e=>{if(e.target===$('snd'))sndClose()};
const hasSave=()=>restoredI.some(Boolean)||(()=>{try{return localStorage.getItem('sonicWorldStarted')==='1'}catch(e){return false}})();
$('mCont').disabled=!hasSave();
function unrestore(){islands[0].children.forEach(o=>{if(o.isSprite&&(o.userData.oc||o.material.color.getHex())===0x1d2a2a&&o.userData.so!=null)o.material.opacity=o.userData.so;if(o.isPoints&&o.material.size===.5&&(o.userData.oc||o.material.color.getHex())===0xfff2a0)o.visible=true})}
function resetWorld(){restoredI.fill(false);it.fill(0);ik.fill(0);for(let i=0;i<4;i++)grade(i,0);try{localStorage.removeItem('sonicWorldRestored')}catch(e){}unrestore();restored=false;finalePending=false;wDone=false;fsel=-1;wa=0;pipW=false}
function beginGame(){unlock();applyVol();$('start').remove()}
$('mCont').onclick=()=>{if($('mCont').disabled)return;beginGame();document.body.classList.remove('talk');home();$('ask').classList.add('on')};
const doNew=()=>{resetWorld();try{localStorage.setItem('sonicWorldStarted','1')}catch(e){}beginGame();start(false)};
$('mNew').onclick=()=>{unlock();if(hasSave()){$('mm').style.display='none';$('mConf').style.display='flex';$('mNo').focus()}else doNew()};
$('mYes').onclick=doNew;$('mNo').onclick=()=>{$('mConf').style.display='none';$('mm').style.display='flex';$('mNew').focus()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('snd').classList.contains('on')){sndClose();return}
 if(!$('start')||$('snd').classList.contains('on'))return;const bs=[...$('start').querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled),i=bs.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus()}});
setTimeout(()=>{if($('start'))($('mCont').disabled?$('mNew'):$('mCont')).focus()},50);


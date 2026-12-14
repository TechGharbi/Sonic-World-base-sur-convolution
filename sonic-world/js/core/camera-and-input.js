/* Sonic World - Camera rig, pointer/keyboard input, resize
   (source: Sonic_World_v13.html, script lines 405-427) */
// camera rig
const tgt=new T.Vector3(),tT=new T.Vector3();let th=.7,ph=1.36,rad=58,dth=th,dph=ph,drad=rad,focus=-1,drag=false;
const rc=new T.Raycaster(),ndc=new T.Vector2();
var diving=false,inWork=false,finaleOn=false;function visit(i){if(talking||diving||inWork||finaleOn)return;focus=i;const p=islands[i].position;tT.set(p.x,p.y+1,p.z);const a=Math.atan2(p.x,p.z);dth=th+((a-th+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;dph=1.3;drad=27;
 const d=DATA[i];$('cn').innerHTML=T_(d.name)+'<br><span style="font-size:.5em;letter-spacing:.22em;opacity:.9">\u266A '+T_(INSTN[i])+'</span>';$('cp').textContent=T_(restoredI[i]?'The island is alive again! Its music drifts across the sky.':d.problem);$('ct').textContent=restoredI[i]?fmt('Healed with: {x}',{x:['the Noise Cleaner, a soft cloud that smooths the wave.','the Deep Sound Cutter, a gate that lets the sparkle through.','the Beep Blocker, a ring that catches the whistle.','the Echo Remover.'][i]}):T_(d.tool);$('card').style.setProperty('--a',d.css);$('card').classList.add('on');$('dive').style.display='';$('hint').style.opacity=0}
function home(){focus=-1;tT.set(0,0,0);dph=1.36;drad=58;$('card').classList.remove('on');$('hint').style.opacity=.8}
$('back').onclick=home;
const ptr=new Map();let moved=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;drag=true});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
 if(ptr.size===1){const dx=e.clientX-p[0],dy=e.clientY-p[1];dth-=dx*.006;dph=Math.min(1.6,Math.max(.5,dph-dy*.005));moved+=Math.abs(dx)+Math.abs(dy)}
 else if(ptr.size===2){const o=[...ptr.entries()].find(([k])=>k!==e.pointerId)[1];drad=Math.min(95,Math.max(16,drad*Math.hypot(p[0]-o[0],p[1]-o[1])/Math.max(1,Math.hypot(e.clientX-o[0],e.clientY-o[1]))));moved+=9}
 p[0]=e.clientX;p[1]=e.clientY});
const up=e=>{ptr.delete(e.pointerId);if(ptr.size)return;drag=false;if(e.type==='pointerup'&&moved<6){
 ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc.setFromCamera(ndc,cam);
 const h=rc.intersectObjects(islands,true)[0];if(h){let o=h.object;while(o&&o.userData.i===undefined)o=o.parent;if(o)visit(o.userData.i)}}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();drad=Math.min(95,Math.max(16,drad*(1+e.deltaY*.001)))},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape')home()});

function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?72:50;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();


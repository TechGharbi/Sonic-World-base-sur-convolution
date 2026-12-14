/* Sonic World - Web Audio engine: unlock(), tone(), chime()
   (source: Sonic_World_v13.html, script lines 486-492) */
// sound (Web Audio, unlocked by the first tap)
let ac,mg;
var mgBus=null;function unlock(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.6;mgBus={wind:ac.createGain(),music:ac.createGain(),fx:ac.createGain()};Object.values(mgBus).forEach(b=>b.connect(mg));const c=ac.createDynamicsCompressor();mg.connect(c);c.connect(ac.destination);applyVol()}if(ac.state==='suspended')ac.resume()}catch(e){}}
function tone(f,d,type,v,delay){if(!ac)return;const t0=ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.value=f;
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.04,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(mgBus.fx);o.start(t0);o.stop(t0+d+.02)}
const chime=a=>a.forEach((f,i)=>tone(f,.35,'triangle',.07,i*.09));


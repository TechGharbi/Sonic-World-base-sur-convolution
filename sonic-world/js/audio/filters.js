/* Sonic World - Drum groove, noise and the four real FIR filters
   (source: Sonic_World_v13.html, script lines 550-577) */
// ===== AUDIO: a drum groove with HF hiss + four real FIR filters =====
const SR=22050,LEN=Math.round(SR*2.4),NX=110,S0=Math.round(SR*.012);
var STR=1,dTap=null,nA=0,nB=0,kOff=0,kLen=1;function smp(a,m){const j=S0+m*STR;return j>=0&&j<LEN?a[j]:0}   // pillar m = sample S0+m*STR (STR=1 except on Echo Island)
const rnd=(()=>{let a=7;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();
const clean=new Float32Array(LEN),noisy=new Float32Array(LEN);
function hit(t0,len,f){const s0=Math.round(t0*SR);let lp=0;for(let i=0;s0+i<LEN&&i<len*SR;i++){const n=rnd()*2-1;lp+=(n-lp)*.35;clean[s0+i]+=f(i/SR,lp)}}
const kick=t=>Math.sin(2*Math.PI*(48*t+95*(1-Math.exp(-30*t))/30))*Math.exp(-t*8)*.9,
 snare=(t,n)=>Math.sin(2*Math.PI*185*t)*Math.exp(-t*20)*.4+n*Math.exp(-t*14)*1.1,
 tom=t=>Math.sin(2*Math.PI*(95+40*Math.exp(-t*20))*t)*Math.exp(-t*10)*.6;
[0,1.2].forEach(t=>hit(t,.45,kick));hit(.9,.4,tom);hit(1.75,.4,tom);[.6,1.8].forEach(t=>hit(t,.3,snare));
{let pk=0;for(let i=0;i<LEN;i++)pk=Math.max(pk,Math.abs(clean[i]));for(let i=0;i<LEN;i++)clean[i]*=.8/pk}
const raw=Float32Array.from(clean);
{let a=0,b=0;for(let i=0;i<LEN;i++){const c=rnd()*2-1;noisy[i]=raw[i]+(a-2*b+c)*.13;a=b;b=c}}   // pure high-pitched hiss
function gk(s){if(s<.3)return Float32Array.of(1);const r=Math.ceil(3*s),h=new Float32Array(2*r+1);let q=0;for(let n=-r;n<=r;n++){h[n+r]=Math.exp(-n*n/(2*s*s));q+=h[n+r]}for(let i=0;i<h.length;i++)h[i]/=q;return h}
function conv(x,h){const y=new Float32Array(x.length+h.length-1);for(let n=0;n<y.length;n++){let s=0;for(let k=0;k<h.length;k++){const i=n-k;if(i>=0&&i<x.length)s+=x[i]*h[k]}y[n]=s}return y}
function sincLP(fc,taps){const f=fc/SR,M=taps-1,h=new Float32Array(taps);let q=0;for(let n=0;n<taps;n++){const m=n-M/2,s=m===0?2*f:Math.sin(2*Math.PI*f*m)/(Math.PI*m);h[n]=s*(.54-.46*Math.cos(2*Math.PI*n/M));q+=h[n]}for(let n=0;n<taps;n++)h[n]/=q;return h}
function notchK(c,bw,taps){const lo=sincLP(c-bw/2,taps),hi=sincLP(c+bw/2,taps),h=new Float32Array(taps);for(let n=0;n<taps;n++)h[n]=-(hi[n]-lo[n]);h[(taps-1)/2]+=1;return h}
const cen=(y,r)=>y.subarray(r,r+LEN);
// the four machine filters, each a fixed kernel applied by real convolution
const ED=Math.round(SR*.2),EA=.8;
const FIL=[
 {n:'NOISE\nCLEANER',s:['removes fuzzy','hiss and noise'],run:()=>Float32Array.from(clean)},                       // Gaussian low-pass
 {n:'DEEP SOUND\nCUTTER',s:['removes low,','deep rumbles'],run:()=>{const l=gk(2),h=new Float32Array(l.length);for(let i=0;i<h.length;i++)h[i]=-l[i];h[(h.length-1)/2]+=1;return cen(conv(noisy,h),(h.length-1)/2)}}, // high-pass
 {n:'BEEP\nBLOCKER',s:['blocks one','steady beep'],run:()=>{const h=notchK(110,120,501);return cen(conv(noisy,h),250)}},                                   // notch
 {n:'ECHO\nREMOVER',s:['removes sounds','that repeat'],run:()=>{const y=new Float32Array(LEN);for(let i=0;i<LEN;i++){y[i]=noisy[i]-(i>=ED?EA*noisy[i-ED]:0)+(i>=2*ED?EA*EA*noisy[i-2*ED]:0)}return y}}]; // echo inverse
const rms=(a,b)=>{let s=0;for(let i=0;i<LEN;i++){const d=a[i]-(b?b[i]:0);s+=d*d}return Math.sqrt(s/LEN)};
let WI=0,WIN=noisy,WCL=clean;
function metrics(y){return[1-rms(y,WCL)/rms(WIN,WCL),1]}

/* Sonic World - Harp, pan pipes and echo-bell sound synthesis
   (source: Sonic_World_v13.html, script lines 578-614) */
// ===== MOON HARP sound: plucked strings, then smoothed so the high sparkle is lost =====
const hf=n=>440*Math.pow(2,(n-69)/12),harp=new Float32Array(LEN);
[[64,0],[69,.25],[72,.5],[76,.75],[81,1],[76,1.25],[84,1.5],[88,1.8]].forEach(([n,t0])=>{const f=hf(n),s0=Math.round(t0*SR);for(let i=0;s0+i<LEN&&i<1.2*SR;i++){const t=i/SR;let v=0;for(let k=1;k*f<5500;k++)v+=Math.sin(6.283*f*k*t)/Math.pow(k,.8)*Math.exp(-t*(2+k*.9));harp[s0+i]+=v*Math.min(1,t*800)}});
{let pk=0;for(let i=0;i<LEN;i++)pk=Math.max(pk,Math.abs(harp[i]));for(let i=0;i<LEN;i++)harp[i]*=.8/pk}
const dull=cen(conv(harp,gk(2.2)),7);   // heavy smoothing: only the lowest partials survive
const HC=[1,2,3,4,6,8,12],hkc={},hk=lv=>hkc[lv]||(hkc[lv]=(()=>{const M=15,h=new Float32Array(31),N=256;for(let n=-M;n<=M;n++){let v=0;for(let k=0;k<N;k++){const w=Math.PI*(k+.5)/N;v+=Math.min(Math.exp(w*w*2.2*2.2/2),HC[lv])*Math.cos(w*n)}h[n+M]=v/N*(.54+.46*Math.cos(Math.PI*n/(M+1)))}return h})());   // sparkle gate: boosts the highs, up to HC[level] times
const FILH=[
 {run:()=>cen(conv(dull,gk(2)),6)},
 {run:()=>cen(conv(dull,hk(5)),15)},
 {run:()=>{const h=notchK(2000,800,301);return cen(conv(dull,h),150)}},
 {run:()=>{const y=new Float32Array(LEN);for(let i=0;i<LEN;i++)y[i]=dull[i]-(i>=ED?EA*dull[i-ED]:0)+(i>=2*ED?EA*EA*dull[i-2*ED]:0);return y}}];
// ===== PAN PIPES (flute): a little tune, with a shrill steady whistle (3300 Hz) mixed on top =====
const WHZ=3300,flute=new Float32Array(LEN),whis=new Float32Array(LEN);let ringHz=1000;
[[392,0,.4],[494,.35,.3],[587,.65,.4],[659,1.05,.3],[587,1.35,.3],[494,1.65,.3],[659,1.95,.45]].forEach(([f,t0,d])=>{const s0=Math.round(t0*SR),n=Math.round((d+.15)*SR);let lp=0;for(let i=0;i<n&&s0+i<LEN;i++){const t=i/SR,env=Math.min(1,t/.05)*Math.exp(-Math.max(0,t-d)*18),ph=2*Math.PI*f*(1+.004*Math.sin(2*Math.PI*5.5*t))*t;lp+=((rnd()*2-1)-lp)*.2;flute[s0+i]+=env*(Math.sin(ph)+.8*Math.sin(2*ph)+.6*Math.sin(3*ph)+.4*Math.sin(4*ph)+.1*lp)}});
{let pk=0;for(let i=0;i<LEN;i++)pk=Math.max(pk,Math.abs(flute[i]));for(let i=0;i<LEN;i++)flute[i]*=.6/pk}
for(let i=0;i<LEN;i++)whis[i]=flute[i]+.3*Math.sin(2*Math.PI*WHZ*i/SR)*(.85+.15*Math.sin(2*Math.PI*3*i/SR));
const nth=f0=>{const h=new Float32Array(49),w=[];let q=0;for(let n=0;n<49;n++){w[n]=.5-.5*Math.cos(2*Math.PI*n/48);q+=w[n]}for(let n=0;n<49;n++)h[n]=-(2/q)*w[n]*Math.cos(2*Math.PI*f0/SR*(n-24));h[24]+=1;return h};   // notch = delta - narrow band-pass at f0
const FILF=[
 {run:()=>cen(conv(whis,gk(3)),9)},
 {run:()=>{const l=gk(2),h=new Float32Array(l.length);for(let i=0;i<h.length;i++)h[i]=-l[i];h[(h.length-1)/2]+=1;return cen(conv(whis,h),(h.length-1)/2)}},
 {run:()=>cen(conv(whis,nth(ringHz)),24)},
 {run:()=>{const y=new Float32Array(LEN);for(let i=0;i<LEN;i++)y[i]=whis[i]-(i>=ED?EA*whis[i-ED]:0)+(i>=2*ED?EA*EA*whis[i-2*ED]:0);return y}}];
// ===== ECHO BELL: chiming bell + a feedback echo (every copy returns quieter), and the echo remover =====
// echo:   y[n] = x[n] + a*y[n-D]   (copies at D, 2D, 3D ... each a times quieter)   fix: kernel [1, 0..0, -a]  (a at index D)
let gapS=Math.round(SR*.1);
const BD=4500,BA=.6,BSTR=150,BDP=BD/BSTR,BT0=553/SR,bellC=new Float32Array(LEN),bellE=new Float32Array(LEN);
[[441,553,1],[661.5,Math.round(1.05*SR),.9],[882,Math.round(1.5*SR),.8]].forEach(([f,s0,a])=>{for(let i=0;s0+i<LEN&&i<SR;i++){const t=i/SR;let v=0;[[1,1,8],[2,.55,11],[3,.3,15],[4,.14,20]].forEach(([k,A,d])=>v+=A*Math.sin(2*Math.PI*k*f*t)*Math.exp(-t*d));bellC[s0+i]+=a*v*Math.min(1,t*400)}});
{let pk=0;for(let i=0;i<LEN;i++)pk=Math.max(pk,Math.abs(bellC[i]));for(let i=0;i<LEN;i++)bellC[i]*=.7/pk}
for(let i=0;i<LEN;i++)bellE[i]=bellC[i]+(i>=BD?BA*bellE[i-BD]:0);
function echoRemovalKernel(D,a,terms){const h=new Float32Array(D*(terms-1)+1);for(let k=0;k<terms;k++)h[k*D]=Math.pow(-a,k);return h}
function convZ(x,h){const y=new Float32Array(x.length+h.length-1);for(let k=0;k<h.length;k++){const w=h[k];if(w===0)continue;for(let i=0;i<x.length;i++)y[i+k]+=x[i]*w}return y}   // exactly conv(), but skips the zero taps (an echo kernel is almost all zeros)
const FILE=[{run:()=>cen(conv(bellE,gk(3)),9)},
 {run:()=>{const l=gk(2),h=new Float32Array(l.length);for(let i=0;i<h.length;i++)h[i]=-l[i];h[(h.length-1)/2]+=1;return cen(conv(bellE,h),(h.length-1)/2)}},
 {run:()=>cen(conv(bellE,notchK(1000,400,301)),150)},
 {run:()=>convZ(bellE,echoRemovalKernel(gapS,BA,2)).subarray(0,LEN)}];
const FILS=[FIL,FILH,FILF,FILE],TH=()=>[.6,.45,.8,.8][WI];


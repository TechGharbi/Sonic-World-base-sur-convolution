/* Sonic World - Island instruments: drum, harp, pipes, bell
   (source: Sonic_World_v13.html, script lines 312-348) */
// ===== Island instruments =====
var INSTN=['The Great Drum','The Moon Harp','The Wind Pipes','The Echo Bell'];
const noteTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.font='bold 54px serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#fff';g.shadowBlur=8;g.fillText('\u266B',32,34);return new T.CanvasTexture(c)})();
const wood=mat(0x7a5230),gld=(e)=>mat(0xd9b25a,e,.3),ad=(g,m,x,y,z)=>{m.position.set(x,y,z);g.add(m);return m},
 bx=(w,h,d,m)=>new T.Mesh(new T.BoxGeometry(w,h,d),m),cy=(a,b,h,m,n)=>new T.Mesh(new T.CylinderGeometry(a,b,h,n||24),m);
function notes(g,u,col){const ss=[0,1,2,3,4].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:noteTex,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));s.scale.set(1.4,1.4,1);g.add(s);return s});
 u.push(t=>ss.forEach((s,k)=>{const p=(t*.16+k/5)%1,a=k*2.4+t*.3;s.position.set(Math.cos(a)*2.8,3.5+p*8,Math.sin(a)*2.8);s.material.opacity=Math.sin(p*Math.PI)*.9}))}
const INST=[
// NOISY: the great drum, struck by two floating sticks
(g,u)=>{const d=new T.Group();g.add(d);d.position.y=.7;d.scale.setScalar(1.45);
 ad(d,cy(1.8,1.7,2.1,mat(0xb5442c),32),0,1.6,0);const sm=mat(0xf3e2b0,0xffc83a,.3);ad(d,cy(1.9,1.9,.22,sm,32),0,2.72,0);
 [2.68,.55].forEach(y=>ad(d,new T.Mesh(new T.TorusGeometry(1.88,.1,8,36),gld(0xffc83a)),0,y,0).rotation.x=Math.PI/2);
 for(let k=0;k<8;k++){const a=k*.785;ad(d,bx(.12,1.9,.12,gld(0)),Math.cos(a)*1.86,1.62,Math.sin(a)*1.86)}
 const rg=ad(d,new T.Mesh(new T.RingGeometry(1.2,1.4,40),glowMat(0xffe066,.8)),0,2.9,0);rg.rotation.x=-Math.PI/2;
 const st=[-1,1].map(s=>{const p=new T.Group();p.position.x=s*.8;p.rotation.z=-s*.2;d.add(p);ad(p,cy(.07,.09,2.2,wood,8),0,0,0);ad(p,new T.Mesh(new T.SphereGeometry(.17,10,8),mat(0xf3e2b0)),0,-1.1,0);return[p,s]});
 u.push(t=>{const b=(t*2.4)%1;sm.emissiveIntensity=.3+Math.exp(-b*6)*1.2;d.scale.y=1.45*(1-.05*Math.exp(-b*7));rg.scale.setScalar(.6+b*1.4);rg.material.opacity=(1-b)*.7;
  st.forEach(([p,s])=>{const q=(t*1.2+(s>0?0:.5))%1;p.position.y=3.95+1.5*Math.abs(Math.sin(q*Math.PI))})})},
// MUFFLED: the moon harp, strings shimmer one after another
(g,u)=>{const h=new T.Group();g.add(h);h.position.y=.7;h.scale.setScalar(1.4);const gd=gld(0x6fc8ff),wd=mat(0x3d4a6a,0x6fc8ff,.15);
 ad(h,bx(.3,4.1,.3,gd),-1.3,2.05,0);ad(h,bx(3,.3,.5,wd),-.05,.15,0);ad(h,bx(.5,2.7,.4,wd),1.2,1.35,0);ad(h,bx(2.85,.26,.3,gd),-.05,3.35,0).rotation.z=-.48;
 const ss=[];for(let k=0;k<10;k++){const x=-1.05+k*.23,L=4-(x+1.3)*.52-.13-.3,s=ad(h,cy(.03,.03,L,new T.MeshBasicMaterial({color:0xbfe6ff}),6),x,.3+L/2,0);s.userData.x=x;ss.push(s)}
 u.push(t=>ss.forEach((s,k)=>{const ph=(t*.5)%1.5-.25,a=Math.max(0,1-Math.abs(k/9-ph)*4);s.position.x=s.userData.x+Math.sin(t*55+k)*.05*a;s.material.color.setHSL(.55,.9,.7+.3*a);s.scale.x=1+a*2}))},
// WHISTLING: pan pipes, the whistle beam rises from the middle pipe
(g,u)=>{const p=new T.Group();g.add(p);p.position.y=.7;p.scale.setScalar(1.3);const ms=[];
 ad(p,bx(5,.9,1,wood),0,.45,0);
 for(let k=0;k<7;k++){const m=mat(0xe8cf86,0xffe27a,.1),hg=2+k*.55,x=(k-3)*.62;ms.push(m);ad(p,cy(.28,.28,hg,m,18),x,hg/2+.9,0);ad(p,new T.Mesh(new T.CircleGeometry(.19,14),new T.MeshBasicMaterial({color:0x2a2210})),x,hg+.91,0).rotation.x=-Math.PI/2}
 [1.7,2.7].forEach(y=>ad(p,bx(4.3,.16,.5,wood),0,y+.9,0));
 u.push(t=>ms.forEach((m,k)=>m.emissiveIntensity=.1+Math.max(0,Math.sin(t*3-k*.7))*.9))},
// ECHO: a swinging bell; its ringing becomes the echo rings
(g,u)=>{const b=new T.Group();g.add(b);b.position.y=.7;b.scale.setScalar(1.3);
 [-1.9,1.9].forEach(x=>ad(b,bx(.4,4.6,.4,wood),x,2.3,0));ad(b,bx(4.4,.4,.5,wood),0,4.7,0);
 const sw=new T.Group();sw.position.y=4.5;b.add(sw);
 const pr=[[.12,0],[.4,-.15],[.55,-.6],[.7,-1.3],[1,-1.9],[1.4,-2.45],[1.55,-2.7],[1.4,-2.75]].map(([x,y])=>new T.Vector2(x,y));
 sw.add(new T.Mesh(new T.LatheGeometry(pr,28),new T.MeshStandardMaterial({color:0xd9b25a,emissive:0x2fbf7a,emissiveIntensity:.3,roughness:.4,metalness:.3,side:T.DoubleSide})));
 ad(sw,new T.Mesh(new T.SphereGeometry(.3,12,10),wood),0,-2.55,0);
 u.push(t=>{sw.rotation.z=Math.sin(t*1.2566)*.4})}];


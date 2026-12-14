/* Sonic World - Workshop: world, Sound Machine, sound stream
   (source: Sonic_World_v13.html, script lines 766-825) */
$('dive').textContent='ENTER THE ISLAND \u266A';$('hLook').textContent='SEE HOW IT WORKS';
const OW=300,iw=new T.Group(),wu=[];iw.position.y=OW;iw.visible=false;scene.add(iw);
// ---- a whole world: sky, rolling hills, mountains, lake, forests, far-away islands ----
const HZ=new T.Color(0xf3dca0),sstep=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
{const c=document.createElement('canvas');c.width=2;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
 [[0,'#0b2428'],[.3,'#1f5f58'],[.44,'#4a9a8a'],[.485,'#e9b85a'],[.5,'#f3dca0'],[1,'#f3dca0']].forEach(([o,k])=>gr.addColorStop(o,k));g.fillStyle=gr;g.fillRect(0,0,2,256);
 iw.add(new T.Mesh(new T.SphereGeometry(420,24,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.BackSide,fog:false})))}
function hgt(x,z){const d=Math.hypot(x,z),m=sstep(1,2.3,Math.hypot(x/14,(z-1)/11));
 let h=(Math.sin(x*.05+1)*Math.cos(z*.06)*4+Math.sin(x*.11+z*.09)*2.2+Math.sin(z*.15-x*.07)*1.4)*m;
 h+=sstep(70,170,d)*(26+20*Math.sin(Math.atan2(z,x)*5+d*.02))*(.6+.4*Math.sin(x*.03)*Math.cos(z*.04));
 h-=sstep(16,0,Math.hypot(x+34,z-30))*6*m;return h}
{const g=new T.PlaneGeometry(520,520,120,120);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=hgt(x,z);p.setY(i,h);c.setHex(h>30?0xe8eef0:h>20?0x77776e:h>9?0x2c5a36:h<-.5?0x6a7a46:0x477a3a);c.lerp(HZ,sstep(60,260,Math.hypot(x,z)));col.set([c.r,c.g,c.b],i*3)}
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();iw.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,fog:false})))}
{const w=new T.Mesh(new T.CircleGeometry(17,32),new T.MeshStandardMaterial({color:0x5fb8d8,emissive:0x2a7aa8,emissiveIntensity:.45,transparent:true,opacity:.85,roughness:.2,fog:false}));w.rotation.x=-Math.PI/2;w.position.set(-34,-1.6,30);iw.add(w)}
{const TN=420,fo=new T.InstancedMesh(new T.ConeGeometry(1.3,3.2,6),new T.MeshStandardMaterial({flatShading:true,roughness:.9,fog:false}),TN),tk=new T.InstancedMesh(new T.CylinderGeometry(.18,.24,1.2,5),new T.MeshStandardMaterial({color:0x6b4a2a,flatShading:true,fog:false}),TN),o3=new T.Object3D(),c=new T.Color(),G=[0x254f32,0x2f6a3c,0x1f5a3a,0x3a6a3a];
 for(let i=0,n=0;n<TN&&i<4000;i++){const a=rnd()*6.283,r=16+rnd()*115,x=Math.cos(a)*r,z=Math.sin(a)*r,h=hgt(x,z);if(h<-.3||h>14||z>6||Math.hypot(x/15,(z-1)/12)<1.8)continue;const s=.6+rnd()*.7;
  o3.position.set(x,h+.6*s,z);o3.scale.setScalar(s);o3.updateMatrix();tk.setMatrixAt(n,o3.matrix);o3.position.set(x,h+1.2*s+1.6*s,z);o3.updateMatrix();fo.setMatrixAt(n,o3.matrix);
  c.setHex(G[n%4]).lerp(HZ,sstep(50,150,r)*.6);fo.setColorAt(n,c);n++}
 iw.add(fo,tk)}
[[-70,38,-110,1,0x6fc8ff],[85,30,-125,2,0xffd24a],[10,48,-170,3,0x7dffb0]].forEach(([x,y,z,i,col])=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(1.6);iw.add(g);
 ad(g,cy(7,6,1.2,mat(0x58a84a),24),0,-.6,0);ad(g,new T.Mesh(new T.ConeGeometry(6,5,8),mat(0x6b6a5c)),0,-3.7,0).rotation.x=Math.PI;INST[i](g,wu);notes(g,wu,col)});
[[-90,55,-60],[70,60,-30],[0,70,-100],[-40,45,60],[100,50,40],[-120,60,-20]].forEach(([x,y,z])=>puff(iw,0xffffff,x,y,z,45,.35));
iw.add(new T.PointLight(0xffe2a0,.35,60).translateY(9).translateZ(10));
const drumG=new T.Group();drumG.position.set(-4.6,0,-1.4);drumG.scale.setScalar(.8);iw.add(drumG);INST[0](drumG,wu);
// 3D signs: lines of text on a plate
function plate(lines,w,h,col,bg){lines=[].concat(lines);const c=document.createElement('canvas');c.width=320;c.height=Math.round(320*h/w);const t=new T.CanvasTexture(c),draw=()=>{const g=c.getContext('2d');const LN=lines.map(T_);g.direction=LANG==='ar'?'rtl':'ltr';g.fillStyle=bg||'#10302c';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#f0b64a';g.lineWidth=8;g.strokeRect(4,4,c.width-8,c.height-8);
 const R_=LANG==='ar',fs=Math.min(c.height*(LN.length>1?.34:.5)*(R_?1.2:1),c.width/ (Math.max(...LN.map(l=>l.length))*(R_?.42:.62)));g.fillStyle=col||'#ffe9a8';g.font='700 '+Math.round(fs)+"px 'Pixelify Sans','Handjet',monospace";g.textAlign='center';g.textBaseline='middle';
 LN.forEach((l,i)=>g.fillText(l,c.width/2,c.height/2+(i-(LN.length-1)/2)*fs*1.1+2));t.needsUpdate=true};PLATES.push(draw);draw();if(document.fonts)document.fonts.ready.then(draw);
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,fog:false,transparent:true}))}
// a sign: big name + a plain-words line about what the filter does
function sign(name,sub){const c=document.createElement('canvas');c.width=320;c.height=260;const t=new T.CanvasTexture(c),draw=()=>{const g=c.getContext('2d');g.direction=LANG==='ar'?'rtl':'ltr';g.fillStyle='#10302c';g.fillRect(0,0,320,260);g.strokeStyle='#f0b64a';g.lineWidth=8;g.strokeRect(4,4,312,252);
 const R_=LANG==='ar',L=T_(name).split('\n'),fs=Math.min(R_?48:54,296/(Math.max(...L.map(l=>l.length))*(R_?.40:.62)));g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(fs)+"px 'Pixelify Sans','Handjet',monospace";g.fillStyle='#ffe9a8';L.forEach((l,i)=>g.fillText(l,160,52+i*fs*1.1));
 g.fillStyle='#f0b64a';g.fillRect(40,128,240,4);g.font=(R_?'500 40px':'500 30px')+" 'Pixelify Sans','Handjet',monospace";g.fillStyle='#d9f2e6';sub.map(T_).forEach((l,i)=>g.fillText(l,160,168+i*38));t.needsUpdate=true};PLATES.push(draw);draw();if(document.fonts)document.fonts.ready.then(draw);
 return new T.Mesh(new T.PlaneGeometry(1.6,1.3),new T.MeshBasicMaterial({map:t,fog:false}))}
// ---- THE MACHINE ----
const mach=new T.Group();mach.position.set(3.4,0,1.2);iw.add(mach);
const hits=[],mk=(m,f)=>{m.userData.m=1;hits.push(m);return m},pipeM=new T.MeshStandardMaterial({color:0x2f9a90,emissive:0x2fbf9a,emissiveIntensity:.5,transparent:true,opacity:.55});
mk(ad(mach,bx(8.2,1.5,2.6,wood),0,.75,0));mk(ad(mach,bx(8.4,.18,2.8,gld(0xffc83a)),0,1.59,0));
ad(mach,cy(.18,.18,10,pipeM,16),0,2.4,0).rotation.z=Math.PI/2;
ad(mach,cy(1.0,.3,1.1,gld(0x7fc8ff),24),-5.3,2.4,0).rotation.z=Math.PI/2;ad(mach,cy(.3,1.25,1.5,gld(0x7dffb0),24),5.3,2.4,0).rotation.z=Math.PI/2;
const MX=[-2.55,-.85,.85,2.55],COL=[0x7fc8ff,0xffd24a,0xff7ab8,0x9d8bff],glassM=[],inn=[],btnF=[];let fsel=-1,closeUp=false,seen=false;
MX.forEach((x,i)=>{const gm=new T.MeshStandardMaterial({color:0xcfeeff,emissive:COL[i],emissiveIntensity:0,transparent:true,opacity:.22,roughness:.1,depthWrite:false});glassM.push(gm);
 const gl=ad(mach,cy(.74,.74,1.8,gm,28),x,2.5,0);gl.userData.f=i;hits.push(gl);[1.6,3.4].forEach(y=>ad(mach,new T.Mesh(new T.TorusGeometry(.74,.07,8,28),gld(0xffc83a)),x,y,0).rotation.x=Math.PI/2);
 const g=new T.Group();g.position.set(x,2.5,0);mach.add(g);inn.push(g);
 if(i===0)for(let k=0;k<4;k++)g.add(new T.Sprite(new T.SpriteMaterial({map:glow,color:0xaee0ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false})));
 if(i===1){ad(g,bx(.1,1.1,.1,pm(0xffd24a,0xffa820,.9)),-.22,.0,0);ad(g,bx(.1,1.1,.1,pm(0xffd24a,0xffa820,.9)),.22,0,0);ad(g,bx(.55,.1,.1,pm(0xffd24a,0xffa820,.9)),0,-.55,0)}
 if(i===2)ad(g,new T.Mesh(new T.TorusGeometry(.48,.07,10,28),pm(0xff7ab8,0xff3a98,1)),0,0,0);
 if(i===3)[0,1,2].forEach(k=>{const s=ad(g,new T.Mesh(new T.SphereGeometry(.28-k*.06,14,10),pm(0x9d8bff,0x6a4aff,1-k*.25)),-.4+k*.4,0,0)});
 const sg=sign(FIL[i].n,FIL[i].s);sg.position.set(x,4.8,.35);mach.add(sg);[-.7,.7].forEach(dx=>ad(mach,bx(.06,1.4,.06,wood),x+dx,3.8,.2));
 const b=ad(mach,cy(.42,.46,.26,pm(COL[i],COL[i],.3),24),x,.95,1.38);b.rotation.x=Math.PI/2;b.userData.f=i;hits.push(b);btnF.push(b);const bp=plate(['NOISE','DEEP','BEEP','ECHO'][i],1.5,.38);bp.position.set(x,.3,1.32);mach.add(bp)});
const con=new T.Group();con.position.set(0,0,4.1);mach.add(con);mk(ad(con,bx(5.6,.5,1.7,wood),0,.25,0));const btn={};
[['orig','BEFORE',0xd9533a,-1.8],['res','RESULT',0xffc83a,0],['goal','GOAL',0x4fd98a,1.8]].forEach(([m,n,c,x])=>{const b=ad(con,cy(.55,.6,.28,pm(c,c,.25),24),x,.62,-.1);b.userData.b=m;hits.push(b);btn[m]=b;const p=plate(n,1.5,.4);p.position.set(x,.26,.86);con.add(p)});
const tap=plate(['TAP THE MACHINE'],4,.7,'#10302c','#f0b64a');tap.position.set(0,7.6,0);mach.add(tap);
const hornG=new T.Group();hornG.position.set(5.9,2.4,0);mach.add(hornG);const hornL=new T.PointLight(0x7dffb0,0,14);hornG.add(hornL);const nt=new T.Group();nt.visible=false;hornG.add(nt);notes(nt,wu,0x7dffb0);
// ---- the sound stream (real samples, scrolling) ----
const KEEP=new Set(),NA=130,P=(x,y,z)=>new T.Vector3(x,y,z),WA=[P(-4.6,4.5,-1.4),P(-3,6,.2),P(-1.9,2.4,1.2)],WB=[P(9.3,2.4,1.2),P(11.4,2.6,1.2),P(12,7,.8)];
const mkS=c=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(NA*3),3));const p=new T.Points(g,new T.PointsMaterial({size:.75,map:glow,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.frustumCulled=false;iw.add(p);KEEP.add(p);return g},sA=mkS(0xffc83a),sB=mkS(0x6fffd0);
const tv=new T.Vector3();function bz(W,u,o){const v=1-u;return o.set(v*v*W[0].x+2*v*u*W[1].x+u*u*W[2].x,v*v*W[0].y+2*v*u*W[1].y+u*u*W[2].y,v*v*W[0].z+2*v*u*W[1].z+u*u*W[2].z)}
function stream(g,W,data,base,amp){const a=g.attributes.position.array;for(let i=0;i<NA;i++){bz(W,i/(NA-1),tv);a[i*3]=tv.x;a[i*3+1]=tv.y+data[(base+i*26)%LEN]*amp;a[i*3+2]=tv.z}g.attributes.position.needsUpdate=true}

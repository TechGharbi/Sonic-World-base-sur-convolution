/* Sonic World - Whistling island
   (source: Sonic_World_v13.html, script lines 944-1004) */
// ===== WHISTLING ISLAND: a windswept red-rock canyon at sunset; the pan pipes shriek a beam of light that fades once the whistle is caught =====
const E2=new T.Group();iw.add(E2);E2.visible=false;
{const H3=new T.Color(0xf2b27a),BC=[0xc9714a,0xb85a3a,0xd98a55,0xa84e34,0xe3a36b],
 gt=(x,z)=>{const d=Math.hypot(x,z),m=sstep(1,2.4,Math.hypot(x/13,(z-1)/10)),v=m*(5+9*Math.abs(Math.sin(x*.05+z*.03))+4*Math.sin(z*.08+1));return v*.45+Math.round(v/2.6)*2.6*.55+sstep(90,200,d)*(5+5*Math.sin(Math.atan2(z,x)*5+d*.04))},
 o3=new T.Object3D(),cl=new T.Color(),LM=(c,e,ei)=>new T.MeshStandardMaterial({color:c,emissive:e||0,emissiveIntensity:ei||0,flatShading:true,roughness:.9,fog:false}),
 fr=(x,z)=>Math.hypot(x+4.6,z+1.4)>3.6&&!(x>-1.5&&x<8.5&&z>-3.5&&z<7.5)&&Math.hypot(x+12,z-6)>7&&Math.hypot(x+1.2,z-6.6)>1&&Math.hypot(x+1.6,z-6.7)>1.5&&Math.hypot(x-9,z+10)>6,
 put=(im,c,x,y,z,sx,sy,sz,ry,col)=>{o3.position.set(x,y,z);o3.scale.set(sx,sy,sz);o3.rotation.set((rnd()-.5)*.25,ry,(rnd()-.5)*.25);o3.updateMatrix();im.setMatrixAt(c,o3.matrix);if(col!=null)im.setColorAt(c,cl.setHex(col))},
 scat=(im,n,r0,r1,zmax,fn,per)=>{let c=0;for(let i=0;c<n&&i<n*40;i++){const a=rnd()*6.283,r=r0+rnd()*(r1-r0),x=Math.cos(a)*r,z=1+Math.sin(a)*r*.8;if(z>zmax||!fr(x,z))continue;fn(x,z,gt(x,z),c++)}im.count=c*(per||1);E2.add(im)};
 // sunset sky, low sun, streaky clouds
 {const c=document.createElement('canvas');c.width=2;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
  [[0,'#1d2260'],[.25,'#5a3a8c'],[.4,'#d8607a'],[.47,'#ff9a5a'],[.5,'#ffd08a'],[1,'#ffd08a']].forEach(([o,k])=>gr.addColorStop(o,k));g.fillStyle=gr;g.fillRect(0,0,2,256);
  E2.add(new T.Mesh(new T.SphereGeometry(420,24,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.BackSide,fog:false})))}
 const sn=new T.Mesh(new T.SphereGeometry(18,24,16),new T.MeshBasicMaterial({color:0xfff0c8,fog:false}));sn.position.set(70,26,-290);E2.add(sn);
 const sh=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffb060,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));sh.scale.setScalar(150);sh.position.copy(sn.position);E2.add(sh);
 for(let i=0;i<10;i++)puff(E2,0xff9a6a,-150+rnd()*300,18+rnd()*30,-230-rnd()*40,40+rnd()*30,.4);
 // striped red-rock ground: flat plateau in the middle, terraced canyon walls around it
 {const g=new T.PlaneGeometry(520,520,120,120);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=gt(x,z);p.setY(i,h);c.setHex(h<.3?0xd8a46a:BC[Math.floor(h/2.6)%5]);if(h<.3&&Math.sin(x*1.1+z*.6)>.75)c.offsetHSL(0,0,.04);c.lerp(H3,sstep(80,250,Math.hypot(x,z)));col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();E2.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,fog:false})))}
 // far striped mesas (a gap is left where the sun sits)
 for(let i=0;i<11;i++){const a=i*Math.PI/5.5+rnd()*.2;if(Math.abs(Math.atan2(Math.sin(a+1.33),Math.cos(a+1.33)))<.35||Math.sin(a)>.3)continue;const d=110+rnd()*110,x=Math.cos(a)*d,z=Math.sin(a)*d,r=14+rnd()*14,h=16+rnd()*14,y0=gt(x,z)-2;for(let b=0;b<3;b++)ad(E2,cy(r*(.92+.04*b),r*(1-.04*b),h/3,LM(BC[(i+b)%5]),8),x,y0+h/3*(b+.5),z)}
 // wind-carved hoodoo spires around the plateau
 for(let i=0,n=0;n<12&&i<400;i++){const a=rnd()*6.283,r=13+rnd()*13,x=Math.cos(a)*r,z=1+Math.sin(a)*r*.8;if(z>6||!fr(x,z))continue;const h=3+rnd()*4,y=gt(x,z);for(let b=0;b<3;b++)ad(E2,cy(.9-.18*b,1.1-.12*b,h/3,LM(BC[(b*2+Math.abs(Math.round(x)))%5]),7),x,y+h/3*(b+.5),z);ad(E2,cy(1.5,1.1,.6,LM(0xa84e34),7),x,y+h+.3,z);n++}
 // a big natural stone arch behind the pipes
 ad(E2,new T.Mesh(new T.TorusGeometry(5,1.3,6,10,Math.PI),LM(0xb85a3a)),9,0,-10);ad(E2,bx(2.6,1.2,2.6,LM(0xa84e34)),4,.6,-10);ad(E2,bx(2.6,1.2,2.6,LM(0xa84e34)),14,.6,-10);
 // boulders, pebbles, dry grass, cacti
 const bo=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),LM(0xffffff),90);scat(bo,90,9,70,10,(x,z,h,c)=>{const q=.4+Math.pow(rnd(),2)*2.4;put(bo,c,x,h+q*.3,z,q*1.3,q*.8,q,rnd()*6,[0xb85a3a,0xa84e34,0xc9714a][c%3])});
 const pb=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),LM(0xffffff),220);scat(pb,220,3,30,12,(x,z,h,c)=>{const q=.1+rnd()*.25;put(pb,c,x,h+q*.4,z,q*1.4,q*.8,q,rnd()*6,[0xc9a070,0xa87850][c%2])});
 const gr2=new T.InstancedMesh(new T.ConeGeometry(.08,1,4),LM(0xffffff),480);scat(gr2,160,4,40,13,(x,z,h,c)=>{for(let j=0;j<3;j++){const q=.5+rnd()*1.1;put(gr2,c*3+j,x+(rnd()-.5)*.6,h+q*.5,z+(rnd()-.5)*.6,1,q,1,0,[0xd8b45a,0xc9a04a,0xe6c878][(c+j)%3])}},3);
 for(let i=0,n=0;n<7&&i<300;i++){const a=rnd()*6.283,r=12+rnd()*18,x=Math.cos(a)*r,z=1+Math.sin(a)*r*.8;if(z>9||!fr(x,z))continue;const y=gt(x,z),m=LM(0x4f7a4a);ad(E2,cy(.35,.4,3,m,7),x,y+1.5,z);[[-1,1.6],[1,2.1]].forEach(([sg,h])=>{ad(E2,cy(.2,.2,.9,m,6),x+sg*.45,y+h,z).rotation.z=Math.PI/2;ad(E2,cy(.18,.18,.9,m,6),x+sg*.9,y+h+.45,z)});n++}
 // flagstone path from the front to the pipes
 const ft=LM(0xd0905a);for(let i=0;i<13;i++){const t=i/12,x=-1+(-3.2)*t+Math.sin(t*6)*.5,z=12-10.5*t;ad(E2,bx(1,.08,.8,ft),x,.04,z).rotation.y=(rnd()-.5)*.5}
 // a small oasis with palms
 const oa=new T.Mesh(new T.CircleGeometry(5.5,40),new T.MeshStandardMaterial({color:0x6fd8ff,emissive:0x2a8ab0,emissiveIntensity:.35,roughness:.1,fog:false}));oa.rotation.x=-Math.PI/2;oa.position.set(-12,.06,6);E2.add(oa);
 ad(E2,new T.Mesh(new T.TorusGeometry(5.6,.2,6,40),LM(0xc9a070)),-12,.1,6).rotation.x=Math.PI/2;
 [[-15.5,3.5,.15],[-9,9.5,-.15],[-16,8.5,.1]].forEach(([x,z,t])=>{const y=gt(x,z),tr=ad(E2,cy(.18,.3,5,LM(0x8a5a30),6),x,y+2.5,z);tr.rotation.z=t;const tx=x-Math.sin(t)*2.5,ty=y+2.5+2.5*Math.cos(t);for(let j=0;j<7;j++)ad(E2,new T.Mesh(new T.ConeGeometry(.35,3,4),LM(0x3f8a4a)),tx,ty,z).rotation.set(0,j*.9,1.2)});
 // windsocks that stream in the wind
 const wsk=[[12,-2],[-14,1],[6,-8],[-9,-8],[14,4]].map(([x,z],i)=>{ad(E2,cy(.07,.09,5,wood,6),x,gt(x,z)+2.5,z);const g=new T.Group();g.position.set(x,gt(x,z)+4.8,z);const fm=new T.Mesh(new T.PlaneGeometry(2.2,.9),new T.MeshStandardMaterial({color:i%2?0xff6a4a:0xffd24a,side:T.DoubleSide,roughness:.9,fog:false}));fm.position.x=1.1;g.add(fm);E2.add(g);return[g,fm]});
 // lamps + sign
 [[-1.2,6.6],[8,5.8]].forEach(([x,z])=>{ad(E2,bx(.12,2.2,.12,wood),x,1.1,z);ad(E2,bx(.4,.5,.4,mat(0xffe0a0,0xffb040,1)),x,2.35,z);const l=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffc060,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));l.scale.setScalar(2.2);l.position.set(x,2.35,z);E2.add(l)});
 ad(E2,bx(.14,1.6,.14,wood),-1.6,.8,6.7);{const sp3=plate(['WHISTLING','ISLAND'],2.2,1.1);sp3.position.set(-1.6,2.1,6.78);E2.add(sp3)}
 // the pan pipes on a stone platform, the whistle beam, expanding shriek rings and the floating golden ring
 ad(E2,cy(2.4,2.7,.3,LM(0xb8794a),24),-4.6,.15,-1.4);ad(E2,new T.Mesh(new T.TorusGeometry(2.45,.06,6,36),glowMat(0xffe27a,.9)),-4.6,.34,-1.4).rotation.x=Math.PI/2;
 const pg=new T.Group();pg.position.set(-4.6,.3,-1.4);pg.scale.setScalar(.95);E2.add(pg);INST[2](pg,wu);notes(pg,wu,0xffe27a);
 const bm=ad(E2,new T.Mesh(new T.CylinderGeometry(.28,.28,60,14,1,true),glowMat(0xfff4b0,.6)),-4.6,36.6,-1.4),bh=ad(E2,new T.Mesh(new T.CylinderGeometry(.9,.9,60,14,1,true),glowMat(0xffe27a,.16)),-4.6,36.6,-1.4);
 const wr2=[0,1,2,3].map(()=>{const r=new T.Mesh(new T.TorusGeometry(1.8,.09,8,40),glowMat(0xfff0a0,.9));r.rotation.x=Math.PI/2;E2.add(r);return r});
 const gring=ad(E2,new T.Mesh(new T.TorusGeometry(1.7,.14,10,40),glowMat(0xffd24a,.95)),-4.6,9,-1.4);gring.rotation.x=Math.PI/2;
 const bs=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xfff0a0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));bs.scale.setScalar(5);bs.position.set(-4.6,6.7,-1.4);E2.add(bs);
 // wind: dust devils and drifting dust
 const DD=[[-18,-8],[16,-14],[2,-22]],DN=70,dp=new Float32Array(DD.length*DN*3),dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));
 const dm=new T.PointsMaterial({size:.8,map:glow,color:0xe8b080,transparent:true,depthWrite:false,fog:false,opacity:.5}),dv=new T.Points(dg,dm);dv.frustumCulled=false;E2.add(dv);
 const WN=160,wb=[],wp=new Float32Array(WN*3),wg=new T.BufferGeometry();for(let i=0;i<WN;i++)wb.push([rnd()*80-40,1+rnd()*6,-20+rnd()*32,rnd()]);wg.setAttribute('position',new T.BufferAttribute(wp,3));
 const wm=new T.PointsMaterial({size:.55,map:glow,color:0xffd9a0,transparent:true,depthWrite:false,fog:false,opacity:.4}),wd=new T.Points(wg,wm);wd.frustumCulled=false;E2.add(wd);
 wu.push(t=>{const k=wa,wv=.15+.85*(1-k);
  bm.material.opacity=(.5+Math.sin(t*38)*.12)*(1-k);bh.material.opacity=.16*(1-k)*(1+Math.sin(t*3)*.15);bs.material.opacity=1-k;bs.scale.setScalar(5+Math.sin(t*20)*.5);
  wr2.forEach((r,i)=>{const p=(t*.25+i/4)%1;r.position.set(-4.6,6.8+p*14,-1.4);r.rotation.z=t*2+i;r.material.opacity=.9*(1-p)*(1-k)});
  gring.position.y=9+Math.sin(t*1.5)*.4-k*2.2;
  for(let d=0;d<DD.length;d++)for(let j=0;j<DN;j++){const h=((j/DN)+t*.12*(d+1))%1,a=t*3+j*2.4,r=.4+h*2.8;dp.set([DD[d][0]+Math.cos(a)*r,h*14,DD[d][1]+Math.sin(a)*r],(d*DN+j)*3)}dg.attributes.position.needsUpdate=true;dm.opacity=.1+.5*wv;
  for(let i=0;i<WN;i++){const b=wb[i];wp.set([((b[0]+t*(3+b[3]*8)*wv+40)%80)-40,b[1]+Math.sin(t+b[3]*9)*.4,b[2]],i*3)}wg.attributes.position.needsUpdate=true;wm.opacity=.1+.35*wv;
  wsk.forEach(([g,fm],i)=>{g.rotation.y=-.3+Math.sin(t*4+i)*.3*wv;fm.rotation.z=Math.sin(t*9+i)*.15*wv});sh.scale.setScalar(150+60*k)})}


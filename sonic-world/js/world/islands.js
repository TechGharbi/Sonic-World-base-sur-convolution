/* Sonic World - Island construction and floating tags
   (source: Sonic_World_v13.html, script lines 349-386) */
const islands=[],ups=[];
DATA.forEach((d,i)=>{
 const g=new T.Group(),u=[];g.userData.i=i;
 g.add(new T.Mesh(new T.CylinderGeometry(7,7.4,1.4,32,2),mat(d.grass)));
 const rock=new T.Mesh(new T.ConeGeometry(7.4,11,18,5),mat(d.rock));rock.rotation.x=Math.PI;rock.position.y=-6.4;jit(rock.geometry,.5);g.add(rock);
 const ring=new T.Mesh(new T.TorusGeometry(7.2,.12,8,64),new T.MeshBasicMaterial({color:d.accent}));ring.rotation.x=Math.PI/2;ring.position.y=.4;g.add(ring);
 for(let k=0;k<6;k++){const a=k*1.1+i,r=4.6+(k*37%3)*.8,t=new T.Group();t.add(new T.Mesh(new T.CylinderGeometry(.12,.25,1.6,6),mat(0x4a3022)).translateY(.8));
  for(let j=0;j<3;j++){const c=new T.Mesh(new T.IcosahedronGeometry(1-j*.2,0),mat(d.leaf));c.position.set(Math.sin(j*2.1)*.4,1.9+j*.55,Math.cos(j*2.1)*.4);t.add(c)}
  t.position.set(Math.cos(a)*r,.7,Math.sin(a)*r);t.scale.setScalar(.8+(k%3)*.25);g.add(t)}
 for(let k=0;k<7;k++){const a=k*1.9+1,r=2.8+(k%4)*.9,m=new T.Group();m.add(new T.Mesh(new T.BoxGeometry(.5,1.1+(k%3)*.5,.5),mat(0x6b6a5c)).translateY(.55+(k%3)*.25));
  const cap=new T.Mesh(new T.OctahedronGeometry(.16,0),new T.MeshBasicMaterial({color:d.accent}));cap.position.set(0,.7+(k%3)*.35,.27);m.add(cap);
  m.position.set(Math.cos(a)*r,.7,Math.sin(a)*r);m.scale.setScalar(.7+(k%3)*.3);g.add(m)}
 const rocks=[0,1,2].map(k=>{const m=new T.Mesh(new T.DodecahedronGeometry(.6+k*.25,0),mat(d.rock));const a=k*2.1+i;m.userData={a,y:-1+k*2.2};g.add(m);return m});
 const pl=new T.PointLight(d.accent,1.4,34);pl.position.y=5;g.add(pl);
 d.feature(g,u);g.children.forEach(o=>{if(o.geometry&&o.geometry.type==="OctahedronGeometry"&&o.material.type==="MeshStandardMaterial"&&o.material.transparent)o.visible=false});INST[i](g,u);notes(g,u,d.accent);
 for(let k=0;k<6;k++){const a=k*1.05+i*.7,y=-3.4-(k%3)*1.7,r=7.4*((y+11.9)/11)*.93,c=new T.Mesh(new T.ConeGeometry(.28,1.5+(k%2)*.8,5),new T.MeshStandardMaterial({color:d.accent,emissive:d.accent,emissiveIntensity:.9,flatShading:true}));
  c.rotation.x=Math.PI;c.position.set(Math.cos(a)*r,y-.7,Math.sin(a)*r);g.add(c)}
 {const a=i*1.5708+.4,A=new T.Group(),st=mat(0x6b6a5c);
  [-1.5,1.5].forEach(x=>{const p=new T.Mesh(new T.BoxGeometry(.6,3.4,.6),st);p.position.set(x,1.7,0);A.add(p)});
  const l=new T.Mesh(new T.BoxGeometry(4,.6,.8),st);l.position.y=3.6;A.add(l);
  const gate=new T.Mesh(new T.PlaneGeometry(2.4,3.2),glowMat(d.accent,.28));gate.position.y=1.7;A.add(gate);
  const gem=new T.Mesh(new T.OctahedronGeometry(.28,0),new T.MeshBasicMaterial({color:d.accent}));gem.position.set(0,3.6,.45);A.add(gem);
  A.position.set(Math.cos(a)*4.6,.7,Math.sin(a)*4.6);A.rotation.y=Math.PI/2-a;g.add(A)}
 for(let k=0;k<12;k++){const a=k*.52+i,L=2+(k*7%5)*.9,x=Math.cos(a)*7.1,z=Math.sin(a)*7.1,v=new T.Mesh(new T.CylinderGeometry(.04,.05,L,5),mat(0x2f6a34));v.position.set(x,-L/2+.2,z);g.add(v);
  const lf=new T.Mesh(new T.IcosahedronGeometry(.28,0),mat(0x3f8a3c));lf.position.set(x,-L+.2,z);g.add(lf)}
 const dust=(n,size,col)=>{const p=new Float32Array(n*3),q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(p,3));g.add(new T.Points(q,new T.PointsMaterial({size,map:glow,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));return[p,q]};
 {const n=80,[p]=dust(n,.5,d.accent);for(let k=0;k<n;k++){const a=k*2.4,r=1.5+Math.sqrt(k/n)*5.2;p[k*3]=Math.cos(a)*r;p[k*3+1]=.85+(k%3)*.12;p[k*3+2]=Math.sin(a)*r}}
 {const n=70,[p,q]=dust(n,.5,d.accent),s=Float32Array.from({length:n},Math.random),fa=i*1.6+.5;
  u.push(t=>{for(let k=0;k<n;k++){const w=(s[k]+t*.12)%1,r=7.1-w*2.2;p[k*3]=Math.cos(fa)*r+Math.sin(k)*.25;p[k*3+1]=-w*14;p[k*3+2]=Math.sin(fa)*r+Math.cos(k*1.7)*.25}q.attributes.position.needsUpdate=true})}
 {const n=16,[p,q]=dust(n,1.1,0xffffff);
  u.push(t=>{for(let k=0;k<n;k++){const a=t*.35*(k%2?1:-1)+k*.4,r=8.8+(k%4)*.7;p[k*3]=Math.cos(a)*r;p[k*3+1]=2.5+(k%3)*1.4+Math.sin(t*.8+k)*1.2;p[k*3+2]=Math.sin(a)*r}q.attributes.position.needsUpdate=true})}
 const ang=(i*90+45)*Math.PI/180,by=[0,3,-1,2][i];g.position.set(Math.cos(ang)*22,by,Math.sin(ang)*22);g.userData.by=by;
 g.userData.upd=t=>{g.position.y=by+Math.sin(t*.8+i*1.7)*.8;g.rotation.y=Math.sin(t*.2+i)*.15;
  rocks.forEach((m,k)=>{const a=m.userData.a+t*.25;m.position.set(Math.cos(a)*(10+k),m.userData.y+Math.sin(t+k)*.6,Math.sin(a)*(10+k));m.rotation.x=t*.5+k});u.forEach(f=>f(t))};
 scene.add(g);islands.push(g);
 const b=document.createElement('button');b.className='tag';b.style.setProperty('--a',d.css);b.innerHTML='<span></span><i></i>';b.firstChild.textContent=d.name;b.onclick=()=>visit(i);$('tags').appendChild(b);g.userData.tag=b;
});


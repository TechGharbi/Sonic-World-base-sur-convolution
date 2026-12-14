/* Sonic World - Rope bridges and fairy dust
   (source: Sonic_World_v13.html, script lines 387-404) */
// rope bridges between the islands
const bridges=[];for(let i=0;i<4;i++){const planks=[];
 for(let k=0;k<14;k++){const m=new T.Mesh(new T.BoxGeometry(1.6,.12,.5),mat(0x7a5230));scene.add(m);planks.push(m)}
 const ropes=[0,1].map(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(45),3));const l=new T.Line(g,new T.LineBasicMaterial({color:0xcaa66a}));l.frustumCulled=false;scene.add(l);return l});
 bridges.push({A:islands[i],B:islands[(i+1)%4],planks,ropes})}
function bridgeUpdate(){bridges.forEach(({A,B,planks,ropes})=>{const dx=B.position.x-A.position.x,dz=B.position.z-A.position.z,L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,
 x0=A.position.x+ux*7,z0=A.position.z+uz*7,y0=A.position.y+.7,x1=B.position.x-ux*7,z1=B.position.z-uz*7,y1=B.position.y+.7;
 const at=(s,o)=>[x0+(x1-x0)*s-uz*o,y0+(y1-y0)*s-Math.sin(Math.PI*s)*2.4,z0+(z1-z0)*s+ux*o];
 planks.forEach((m,k)=>{m.position.set(...at((k+.5)/planks.length,0));m.rotation.y=Math.atan2(ux,uz)});
 ropes.forEach((r,j)=>{const p=r.geometry.attributes.position;for(let k=0;k<15;k++){const q=at(k/14,j?.8:-.8);p.setXYZ(k,q[0],q[1]+.55,q[2])}p.needsUpdate=true})})}

// fairy dust
const N=700,sp=new Float32Array(N*3),sc=new Float32Array(N*3),sv=new Float32Array(N);
for(let i=0;i<N;i++){sp[i*3]=(Math.random()-.5)*130;sp[i*3+1]=-10+Math.random()*45;sp[i*3+2]=(Math.random()-.5)*130;sv[i]=.4+Math.random()*1.2;
 const c=new T.Color().setHSL([.13,.1,.4,.33][i%4],.9,.72);sc.set([c.r,c.g,c.b],i*3)}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(sp,3));dg.setAttribute('color',new T.BufferAttribute(sc,3));
scene.add(new T.Points(dg,new T.PointsMaterial({size:1,map:glow,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));


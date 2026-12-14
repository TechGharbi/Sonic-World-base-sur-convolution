/* Sonic World - Renderer, scene, sky, clouds, aurora, moon, shared helpers
   (source: Sonic_World_v13.html, script lines 1-56) */
const T=THREE,$=id=>document.getElementById(id),cv=$('c');
const renderer=new T.WebGLRenderer({canvas:cv,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new T.Scene();scene.fog=new T.FogExp2(0xc4a35a,0.0068);
const cam=new T.PerspectiveCamera(50,1,.1,900);

// soft glow texture used for clouds, sparkles, storm
const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();

// twilight sky + stars
scene.add(new T.Mesh(new T.SphereGeometry(500,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 p;void main(){float h=normalize(p).y;vec3 a=vec3(1.,.74,.38),b=vec3(.16,.52,.48),c=vec3(.02,.09,.13);vec3 col=h<0.?mix(a,vec3(.7,.62,.4),-h*2.):mix(a,mix(b,c,smoothstep(.12,.75,h)),smoothstep(-.04,.3,h));gl_FragColor=vec4(col,1.);}'})));
{const n=500,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*6.283,e=.12+Math.random()*1.4,r=450;p[i*3]=Math.cos(a)*Math.cos(e)*r;p[i*3+1]=Math.sin(e)*r;p[i*3+2]=Math.sin(a)*Math.cos(e)*r}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
scene.add(new T.Points(g,new T.PointsMaterial({size:2.2,sizeAttenuation:false,color:0xfff3ff,fog:false,transparent:true,opacity:.85})))}

// lights
const hemi=new T.HemisphereLight(0xffe2a8,0x1f5a4a,.95);scene.add(hemi);
const sun=new T.DirectionalLight(0xffd58a,1.3);sun.position.set(30,50,25);scene.add(sun);

// sea of clouds: puffy billows, bright on top and shaded lilac underneath
const puffTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
[[60,78,44],[105,60,52],[150,68,50],[196,80,40],[128,86,46],[90,86,36],[170,50,34]].forEach(([x,y,r])=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.6,'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()});
g.globalCompositeOperation='source-atop';const s=g.createLinearGradient(0,20,0,120);s.addColorStop(0,'#fff6dc');s.addColorStop(.55,'#f2d9a0');s.addColorStop(1,'#6f9a82');g.fillStyle=s;g.fillRect(0,0,256,128);return new T.CanvasTexture(c)})();
const clouds=new T.Group();scene.add(clouds);const drift=[];
const addCloud=(x,y,z,sc,o)=>{const s=new T.Sprite(new T.SpriteMaterial({map:puffTex,transparent:true,opacity:o,depthWrite:false,fog:false}));s.scale.set(sc*2,sc,1);s.position.set(x,y,z);s.userData.v=.4+Math.random()*.8;clouds.add(s);drift.push(s)};
for(let i=0;i<480;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*240;addCloud(Math.cos(a)*r,-18+Math.random()*12,Math.sin(a)*r,30+Math.random()*32,.8+Math.random()*.2)}
for(let i=0;i<26;i++){const a=Math.random()*6.283,r=30+Math.random()*90;addCloud(Math.cos(a)*r,-6+Math.random()*26,Math.sin(a)*r,14+Math.random()*16,.35+Math.random()*.25)}

// aurora ribbons
const aur=new T.Mesh(new T.CylinderGeometry(420,420,120,64,1,true),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{t:{value:0}},
vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec2 u;uniform float t;void main(){float k=6.2832;float w=sin(u.x*k*7.+t*.25+sin(u.x*k*2.+t*.4)*2.)*.5+.5;float f=pow(w,3.)*smoothstep(0.,.3,u.y)*smoothstep(1.,.6,u.y);vec3 c=mix(vec3(.2,1.,.6),vec3(1.,.8,.3),u.y+sin(u.x*k+t*.2)*.3);gl_FragColor=vec4(c*f*.6,1.);}'}));
aur.position.y=55;scene.add(aur);

// moon
const moonTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
 r.addColorStop(0,'#fff');r.addColorStop(.3,'rgba(255,240,190,1)');r.addColorStop(.34,'rgba(255,200,110,.45)');r.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const moon=new T.Sprite(new T.SpriteMaterial({map:moonTex,fog:false,depthWrite:false,blending:T.AdditiveBlending}));moon.scale.set(240,240,1);moon.position.set(-170,30,-380);scene.add(moon);

// distant islets
for(let i=0;i<12;i++){const a=i*.52+Math.random()*.3,r=150+Math.random()*90,m=new T.Group();
 m.add(new T.Mesh(new T.CylinderGeometry(6,6.4,1.2,10),new T.MeshStandardMaterial({color:0x4f7a4a,flatShading:true})));
 const k=new T.Mesh(new T.ConeGeometry(6.4,9,8),new T.MeshStandardMaterial({color:0x2e3b3a,flatShading:true}));k.rotation.x=Math.PI;k.position.y=-5.1;m.add(k);
 const gl=new T.Mesh(new T.SphereGeometry(.7,8,6),new T.MeshBasicMaterial({color:0xffe9a8}));gl.position.y=1.5;m.add(gl);
 m.scale.setScalar(.8+Math.random()*1.8);m.position.set(Math.cos(a)*r,-4+Math.random()*50,Math.sin(a)*r);scene.add(m)}

// island helpers
const mat=(c,e=0,ei=0)=>new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.85,emissive:e,emissiveIntensity:ei});
const jit=(g,a)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x+Math.sin(y*2.1+z*1.7)*a,y+Math.sin(x*1.9+z*2.3)*a*.6,z+Math.sin(x*1.3+y*2.9)*a)}g.computeVertexNormals()};
const crystal=(s,c,o=.9)=>{const m=new T.Mesh(new T.OctahedronGeometry(1,0),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.85,flatShading:true,transparent:true,opacity:o}));m.scale.set(s*.6,s,s*.6);return m};
const glowMat=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
const puff=(g,c,x,y,z,s,o)=>{const p=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity:o,depthWrite:false}));p.scale.set(s*1.5,s,1);p.position.set(x,y,z);g.add(p);return p};


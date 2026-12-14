/* Sonic World - Pip the Sound Sprite: 3D model and pixel portrait
   (source: Sonic_World_v13.html, script lines 428-485) */
// ===== PIP, the Sound Sprite: intro guide =====
var talking=false,pPart=-1;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
scene.add(cam);
const pip=new T.Group();pip.visible=false;cam.add(pip);
const pm=(c,e,i,r)=>new T.MeshStandardMaterial({color:c,emissive:e||0,emissiveIntensity:i||0,roughness:r==null?.55:r});
const ol=new T.MeshBasicMaterial({color:0x0a2c2a,side:T.BackSide}),wings=[],eyes=[],sg=new T.SphereGeometry(1,28,20);
// ellipsoid helper; outline=true adds a dark cartoon outline shell
const ell=(rx,ry,rz,m,x,y,z,par,out)=>{const o=new T.Mesh(sg,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);(par||pip).add(o);
 if(out){const s=new T.Mesh(sg,ol);s.scale.setScalar(1.07);o.add(s)}return o};
{const teal=pm(0x2aa396,0x0d4f4a,.3),dk=pm(0x1f7f76,0x0d4f4a,.2),gold=i=>pm(i?0xf0b64a:0xffd26a,0xff9a20,.2),org=pm(0xf08a2a,0xe8832a,.3);
 ell(.9,.93,.82,teal,0,0,0,0,1);                          // chubby body
 ell(.58,.62,.34,pm(0xfff3d6,0xffe6b0,.25),0,-.28,.52);   // belly
 ell(.34,.12,.38,gold(0),0,-.55,-.78).rotation.x=.5;      // tail
 [-1,1].forEach(s=>{
  const eg=new T.Group();eg.position.set(s*.36,.2,.68);pip.add(eg);eyes.push(eg);
  ell(.3,.34,.16,pm(0xffffff,0xffffff,.35,.2),0,0,0,eg,1);
  ell(.18,.22,.1,pm(0x22143c,0,0,.15),0,-.03,.11,eg);
  ell(.06,.06,.04,new T.MeshBasicMaterial({color:0xffffff}),-.05,.07,.19,eg);ell(.03,.03,.03,new T.MeshBasicMaterial({color:0xffffff}),.06,-.06,.19,eg);
  ell(.14,.08,.05,pm(0xff9a8a,0xff6a6a,.35),s*.58,-.08,.62);   // blush
  ell(.17,.07,.22,org,s*.3,-.9,.32,0,1);                       // feet
  const ear=new T.Mesh(new T.ConeGeometry(.2,.55,12),dk);ear.position.set(s*.52,.84,.02);ear.rotation.z=-s*.42;pip.add(ear);
  const pv=new T.Group();pv.position.set(s*.82,-.05,-.04);pip.add(pv);
  for(let i=0;i<3;i++){const f=ell(.72-i*.06,.2,.1,gold(i),s*.62,-i*.15,0,pv,1);f.rotation.z=-s*.24*i}
  wings.push([pv,s])});
 const bk=new T.Mesh(new T.ConeGeometry(.16,.38,14),org);bk.position.set(0,-.05,1.0);bk.rotation.x=Math.PI/2;pip.add(bk);
 const gem=new T.Mesh(new T.OctahedronGeometry(.17,0),new T.MeshBasicMaterial({color:0xfff2a0}));gem.position.set(0,.7,.64);gem.scale.y=1.5;pip.add(gem);puff(pip,0xfff2a0,0,.7,.72,1.1,.8)}
const halo=puff(pip,0xffd27a,0,0,-.4,6,.3),lamp=new T.PointLight(0xffd58a,1.1,16);pip.add(lamp);
// sound rings: Pip sends out little waves while talking
const rings=[0,1].map(()=>{const r=new T.Mesh(new T.RingGeometry(1.05,1.15,40),glowMat(0xffe9a8,.8));r.position.z=-.3;pip.add(r);return r});
// sparkle trail
const TR=44,tp=new Float32Array(TR*3),tc=new Float32Array(TR*3),tg=new T.BufferGeometry(),wv=new T.Vector3();let ti=0;
tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setAttribute('color',new T.BufferAttribute(tc,3));
const trail=new T.Points(tg,new T.PointsMaterial({size:.9,map:glow,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));trail.frustumCulled=false;scene.add(trail);
function clearTrail(){for(let k=0;k<TR;k++)tp[k*3+1]=-999;trailStep(false)}
function trailStep(on){ti=(ti+1)%TR;if(on){pip.getWorldPosition(wv);tp.set([wv.x+(Math.random()-.5)*.6,wv.y+(Math.random()-.5)*.6,wv.z+(Math.random()-.5)*.6],ti*3)}else tp[ti*3+1]=-999;
 for(let k=0;k<TR;k++){const f=Math.pow(1-((ti-k+TR)%TR)/TR,2.2);tc[k*3]=f;tc[k*3+1]=.8*f;tc[k*3+2]=.4*f}
 tg.attributes.position.needsUpdate=tg.attributes.color.needsUpdate=true}
clearTrail();

// pixel-art portrait (16x16), drawn from code
//SPR
const PAL={o:'#10302c',b:'#2f9a90',h:'#fff3d6',g:'#f0b64a',w:'#ffffff',k:'#1b1030',d:'#e8832a',m:'#8a2a1a',y:'#fff2a0'};
function pipPix(open,blink){
 const G=Array.from({length:16},()=>Array(16).fill('.')),el=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,
  set=(p,c)=>p.forEach(([x,y])=>G[y][x]=c);
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const X=x+.5,Y=y+.5;if(el(X,Y,8,9.2,7.8,6.6))G[y][x]='o';if(el(X,Y,8,9.2,6.8,5.6))G[y][x]='b';if(G[y][x]==='b'&&el(X,Y,8,11.8,3.6,2.6))G[y][x]='h'}
 set([[2,0],[3,0],[2,1],[4,1],[2,2],[5,2],[12,0],[13,0],[13,1],[11,1],[13,2],[10,2]],'o');set([[3,1],[3,2],[4,2],[12,1],[12,2],[11,2]],'g');
 set([[1,9],[2,9],[1,10],[2,10],[1,11],[2,11],[13,9],[14,9],[13,10],[14,10],[13,11],[14,11]],'g');
 for(let y=6;y<=8;y++)for(const x of[3,4,5,6,9,10,11,12])G[y][x]='w';
 if(blink)set([[3,7],[4,7],[5,7],[6,7],[9,7],[10,7],[11,7],[12,7]],'o');
 else set([[4,7],[5,7],[4,8],[5,8],[10,7],[11,7],[10,8],[11,8]],'k');
 set([[7,4],[8,4]],'y');set([[7,5],[8,5]],'g');set([[7,9],[8,9],[7,10],[8,10]],'d');
 if(open)set([[7,11],[8,11]],'m');
 return G.map(r=>r.join(''))}
//ENDSPR
function drawPor(open,blink){const c=$('por').getContext('2d');c.clearRect(0,0,16,16);pipPix(open,blink).forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch!=='.'){c.fillStyle=PAL[ch];c.fillRect(x,y,1,1)}}))}


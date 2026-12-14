/* Sonic World - Island definitions (name, colours, signature feature)
   (source: Sonic_World_v13.html, script lines 284-311) */
const DATA=[
{name:'Noisy Island',problem:'A storm of crackle covers the island and the sounds are hard to hear.',tool:'Tool: Gaussian low-pass filter, a soft cloud that smooths the wave.',grass:0x5f7a3a,rock:0x4a4a45,leaf:0x3d6b34,accent:0xffc83a,css:'#ffc83a',
 feature(g,u){const L=new T.PointLight(0xffe066,0,40);L.position.y=10;g.add(L);
  for(let i=0;i<7;i++)puff(g,0x1d2a2a,Math.cos(i)*4,11+Math.sin(i*2)*1.2,Math.sin(i)*4,9,.7);
  const n=260,base=new Float32Array(n*3),pos=new Float32Array(n*3);for(let i=0;i<n*3;i+=3){const a=Math.random()*6.283,r=1+Math.random()*7;base[i]=Math.cos(a)*r;base[i+1]=1+Math.random()*9;base[i+2]=Math.sin(a)*r}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
  g.add(new T.Points(geo,new T.PointsMaterial({size:.5,map:glow,color:0xfff2a0,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
  const c=crystal(1.8,0xffd84a);c.position.y=2.6;g.add(c);let f=0;
  u.push(t=>{for(let i=0;i<n*3;i++)pos[i]=base[i]+(Math.random()-.5)*.7;geo.attributes.position.needsUpdate=true;
   if(Math.random()<.015)f=1;f*=.86;L.intensity=f*7;c.rotation.y=t*2})}},
{name:'Muffled Island',problem:'Everything sounds dull and sleepy because the sparkle is missing.',tool:'Tool: High-pass filter, a frequency gate that lets fast wiggles through.',grass:0x5a8f86,rock:0x3f5560,leaf:0x3a7f8a,accent:0x6fc8ff,css:'#6fc8ff',
 feature(g,u){const dome=new T.Mesh(new T.SphereGeometry(3.4,24,16),new T.MeshStandardMaterial({color:0xaab8cc,transparent:true,opacity:.28,roughness:1}));dome.position.y=3.4;g.add(dome);
  const c=crystal(1.7,0x6aa8d0,.75);c.position.y=3.2;g.add(c);
  for(let i=0;i<6;i++)puff(g,0xb9c4d6,Math.cos(i*1.05)*5,2+i%3,Math.sin(i*1.05)*5,6,.4);
  u.push(t=>{c.rotation.y=t*.4;c.scale.y=1.7+Math.sin(t*.8)*.1;dome.scale.setScalar(1+Math.sin(t*.8)*.03)})}},
{name:'Whistling Island',problem:'A shrill whistle pierces the air above everything else.',tool:'Tool: Notch filter, a ring that catches one single frequency.',grass:0x7fa83a,rock:0x5a4a34,leaf:0x4f8a2f,accent:0xffe27a,css:'#ffe27a',
 feature(g,u){const b1=new T.Mesh(new T.CylinderGeometry(.3,.3,50,14,1,true),glowMat(0xfff4b0,.6)),b2=new T.Mesh(new T.CylinderGeometry(.9,.9,50,14,1,true),glowMat(0xffe27a,.16));
  b1.position.y=b2.position.y=25;g.add(b1,b2);const c=crystal(1.3,0xfff0a0);c.position.y=2.3;g.add(c);
  const rings=[0,1,2].map(i=>{const r=new T.Mesh(new T.TorusGeometry(1.8,.09,8,40),glowMat(0xfff0a0,.9));r.rotation.x=Math.PI/2;g.add(r);return r});
  u.push(t=>{b1.material.opacity=.5+Math.sin(t*38)*.12;b2.scale.x=b2.scale.z=1+Math.sin(t*3)*.15;
   rings.forEach((r,i)=>{const p=((t*.25+i/3)%1);r.position.y=1.5+p*9;r.rotation.z=t*2+i;r.material.opacity=.9*(1-p)})})}},
{name:'Echo Island',problem:'Every sound is followed by fading copies of itself.',tool:'Tool: Echo reduction, a device that finds and softens the copies.',grass:0x3f9a5a,rock:0x3a4a44,leaf:0x2a7a4a,accent:0x7dffb0,css:'#7dffb0',
 feature(g,u){const c=crystal(2.1,0x7dffb0);c.position.y=3;g.add(c);
  const rings=[0,1,2,3,4].map(()=>{const r=new T.Mesh(new T.RingGeometry(1.6,1.9,48),glowMat(0xa8ffd0,.8));r.rotation.x=-Math.PI/2;r.position.y=1;g.add(r);return r});
  u.push(t=>{c.rotation.y=t*.7;c.position.y=3+Math.sin(t*1.6)*.25;
   rings.forEach((r,i)=>{const p=(((t*.4-i*.11)%1)+1)%1;r.scale.setScalar(1+p*3.4);r.material.opacity=(1-p)*(.85-i*.14)})})}}
];

